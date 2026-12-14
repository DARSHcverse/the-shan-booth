import { Resend } from "resend";
import Stripe from "stripe";
import { priceFor } from "./_boothPrices.js";

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const resend = new Resend(process.env.RESEND_API_KEY);

// SECURITY 14 Dec 2026:
// - Every visitor-typed value is HTML-escaped before it goes into an email. Before,
//   anyone could send a "The Shan Booth" email with their own links/HTML to ANY
//   address (phishing from our domain).
// - The price is worked out here from the booth + hours, never taken from the browser.
// - Basic per-IP rate limit and length checks (each booking creates a Stripe customer).
// - Errors no longer echo internal messages back to the visitor.

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const clip = (v, max) => String(v ?? "").trim().slice(0, max);

// Per-instance brake (serverless instances don't share memory, so it is a speed bump).
const hits = new Map();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
function tooMany(ip) {
  const now = Date.now();
  const e = hits.get(ip);
  if (!e || now - e.first > WINDOW_MS) {
    hits.set(ip, { first: now, count: 1 });
    return false;
  }
  e.count += 1;
  return e.count > MAX_PER_WINDOW;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return res.status(429).json({ error: "Too many booking requests. Please call or email us instead." });
  }

  try {
    const data = req.body || {};
    const fullName = clip(data.fullName, 100);
    const email = clip(data.email, 254).toLowerCase();
    const phoneNumber = clip(data.phoneNumber, 30);
    const eventDate = clip(data.eventDate, 20);
    const eventLocation = clip(data.eventLocation, 200);
    const packageDuration = clip(data.packageDuration, 20);
    const service = clip(data.service, 60);
    const boothType = clip(data.boothType, 40);
    const message = clip(data.message, 2000);
    const invoiceNumber = clip(data.invoiceNumber, 30);

    if (!fullName || !email || !phoneNumber || !eventDate || !eventLocation || !packageDuration || !service || !boothType || !invoiceNumber) {
      return res.status(400).json({ error: "Required fields are missing for booking." });
    }
    if (!EMAIL.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }
    if (!/^PB-\d{8}-\d{3}$/.test(invoiceNumber)) {
      return res.status(400).json({ error: "Invalid booking reference." });
    }
    const price = priceFor(boothType, packageDuration);
    if (!price) {
      return res.status(400).json({ error: "Please choose a booth and package." });
    }

    // Stripe: customer + invoice item + draft invoice (reviewed before it is sent)
    const customer = await stripe.customers.create({ name: fullName, email, phone: phoneNumber });

    await stripe.invoiceItems.create({
      customer: customer.id,
      amount: Math.round(price * 100), // cents
      currency: "aud",
      description: `${boothType} Booth - ${packageDuration} | ${service} (Invoice: ${invoiceNumber})`,
    });

    const dueDate = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60; // 7 days
    const invoice = await stripe.invoices.create({
      customer: customer.id,
      auto_advance: false,
      collection_method: "send_invoice",
      description: `Booking Invoice #${invoiceNumber}`,
      metadata: { invoice_number: invoiceNumber, boothType, eventDate, eventLocation },
      due_date: dueDate,
    });

    const h = {
      fullName: escapeHtml(fullName),
      email: escapeHtml(email),
      phoneNumber: escapeHtml(phoneNumber),
      eventDate: escapeHtml(eventDate),
      eventLocation: escapeHtml(eventLocation),
      packageDuration: escapeHtml(packageDuration),
      service: escapeHtml(service),
      boothType: escapeHtml(boothType),
      message: message ? escapeHtml(message).replace(/\n/g, "<br>") : "N/A",
      invoiceNumber: escapeHtml(invoiceNumber),
    };
    const invoiceUrl = typeof invoice.hosted_invoice_url === "string" && invoice.hosted_invoice_url.startsWith("https://")
      ? invoice.hosted_invoice_url
      : null;

    // Customer email via Resend
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [email],
      subject: `Your Booking Confirmation - ${invoiceNumber}`,
      html: `
        <h3>Hi ${h.fullName},</h3>
        <p>Thank you for booking <strong>The Shan Booth</strong>! 🎉</p>
        <p>Your booking has been confirmed.</p>
        <p><strong>Invoice Number:</strong> ${h.invoiceNumber}</p>
        <p><strong>Event Date:</strong> ${h.eventDate}</p>
        <p><strong>Location:</strong> ${h.eventLocation}</p>
        <p><strong>Booth Type:</strong> ${h.boothType}</p>
        <p><strong>Package:</strong> ${h.packageDuration} – ${h.service}</p>
        <p><strong>Total Price:</strong> AUD ${price}</p>
        ${
          invoiceUrl
            ? `<p>You can securely pay your invoice using the button below:</p>
               <p>
                 <a href="${escapeHtml(invoiceUrl)}"
                    style="background:#f5a623;color:white;padding:10px 20px;border-radius:6px;text-decoration:none;">
                    View Invoice
                 </a>
               </p>`
            : ""
        }
        <p>We look forward to making your event unforgettable!</p>
        <p>– The Shan Booth Team</p>
      `,
    });

    // Admin notification via Resend
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [process.env.RESEND_FROM_EMAIL], // send to yourself
      replyTo: email,
      subject: `New Booking Request from ${fullName.replace(/[\r\n]/g, " ")}`,
      html: `
        <h3>New Booking Details:</h3>
        <p><strong>Invoice Number:</strong> ${h.invoiceNumber}</p>
        <p><strong>Name:</strong> ${h.fullName}</p>
        <p><strong>Email:</strong> ${h.email}</p>
        <p><strong>Phone Number:</strong> ${h.phoneNumber}</p>
        <p><strong>Event Date:</strong> ${h.eventDate}</p>
        <p><strong>Event Location:</strong> ${h.eventLocation}</p>
        <p><strong>Booth Type:</strong> ${h.boothType}</p>
        <p><strong>Package Duration:</strong> ${h.packageDuration}</p>
        <p><strong>Service Type:</strong> ${h.service}</p>
        <p><strong>Price:</strong> AUD ${price}</p>
        <p><strong>Message:</strong><br>${h.message}</p>
      `,
    });

    return res.status(200).json({ message: "Booking created & draft invoice sent!" });
  } catch (err) {
    console.error("Error in booking:", err);
    return res.status(500).json({ error: "Sorry — we couldn't take that booking right now. Please call or email us." });
  }
}
