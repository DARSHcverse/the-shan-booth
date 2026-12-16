import React from "react";
import Head from "next/head";
import { QUICK_QUOTE_URL } from "../lib/siteLinks";
import { faqSchema, breadcrumbSchema, JsonLd } from "../lib/serviceSchema";
import Link from "next/link";
const boothImg = '/images/boothimg4.webp';
const boothImg2 = '/images/boothimg5.webp';
const birthdayStrip = '/images/birthdaystrip.webp';

// Visible FAQ and FAQPage schema come from this one array so they can never drift apart.
const FAQS = [
  {
    q: "Which Melbourne suburbs do you cover?",
    a: "We cover greater Melbourne, from Tarneit, Werribee and Point Cook in the west to the CBD, the inner suburbs, the eastern suburbs, the bayside suburbs and the Mornington Peninsula, plus Geelong. Delivery and setup are free within 40 km.",
  },
  {
    q: "Do you offer 360 or mirror photobooths?",
    a: "Yes! We offer 360, mirror, glam and open-air photobooths to suit your event.",
  },
  {
    q: "Can photobooths be branded for corporate events?",
    a: "Yes, we can customise templates, backdrops and digital overlays with logos or branding.",
  },
  {
    q: "Do you travel outside Melbourne?",
    a: "Yes. We service Geelong, the Bellarine and the Surf Coast as well as greater Melbourne. Travel beyond 40 km is quoted upfront.",
  },
];

const PhotoboothLanding = () => {
  return (
    <>
      {/* ✅ SEO + Meta Tags */}
      <Head>
        <title>Photo Booth Hire Across Melbourne Suburbs | The Shan Booth</title>

        <meta
          name="description"
          content="Photo booth hire across Melbourne suburbs, from Tarneit and Werribee to St Kilda, Box Hill and Frankston. Weddings, birthdays and corporate events. From $400."
          key="description"
        />

        <meta
          name="keywords"
          content="photobooth hire Melbourne, wedding photobooth Melbourne, birthday photobooth hire Melbourne, corporate photobooth hire Melbourne, 360 photobooth hire Melbourne, mirror photobooth hire Melbourne"
        />

        <link rel="canonical" href="https://www.photoboothwithshan.com.au/photoboothhiremelbourne" />

        {/* Open Graph */}
        <meta property="og:title" content="Photo Booth Hire Across Melbourne Suburbs | The Shan Booth" />
        <meta
          property="og:description"
          content="Photo booth hire across Melbourne suburbs, from Tarneit and Werribee to St Kilda, Box Hill and Frankston. Weddings, birthdays and corporate events. From $400."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.photoboothwithshan.com.au/photoboothhiremelbourne" />
        <meta property="og:image" content="https://www.photoboothwithshan.com.au/images/boothimg5.webp" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Photo Booth Hire Across Melbourne Suburbs | The Shan Booth" />
        <meta
          name="twitter:description"
          content="Photo booth hire across Melbourne suburbs, from Tarneit and Werribee to St Kilda, Box Hill and Frankston. Weddings, birthdays and corporate events. From $400."
        />
        <meta name="twitter:image" content="https://www.photoboothwithshan.com.au/images/boothimg4.webp" />

        {/* ✅ Schema Markup */}
        <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: `
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "The Shan Booth",
            "description": "Photobooth hire Melbourne for weddings, birthdays, and corporate events.",
            "image": "https://www.photoboothwithshan.com.au/images/boothimg5.webp",
            "url": "https://www.photoboothwithshan.com.au",
            "telephone": "+61 414 521 425",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Melbourne",
              "addressRegion": "VIC",
              "addressCountry": "AU"
            },
            "priceRange": "$$"
          }
          ` }}
      />

        <JsonLd data={faqSchema(FAQS)} />
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Photo booth hire across Melbourne", path: "/photoboothhiremelbourne" },
          ])}
        />
      </Head>

      {/* PAGE CONTENT */}
      <div className="rd rd-landing photobooth-landing">
        <div className="floating-strip left-strip">
          <img src={birthdayStrip} alt="Birthday photobooth strip" />
        </div>

        {/* MAIN TITLE */}
        <h1>Photo Booth Hire Across Melbourne</h1>

        <div className="photobooth-section">
          <h2>Photo booths delivered to every corner of Melbourne</h2>
          <p>
            We are based in Tarneit and set up across greater Melbourne every week, from backyards in the west to
            function rooms in the CBD, the eastern suburbs, bayside and the Mornington Peninsula. Delivery, setup and
            pack-down are free within 40 km, and travel beyond that is quoted upfront. Find your area below, see our{" "}
            <Link href="/photo-booth-hire-werribee">Werribee, Tarneit and Point Cook</Link> page for the west, or our{" "}
            <Link href="/photoboothhiregeelong">Geelong photo booth hire</Link> page if you are celebrating down the coast.
          </p>
          <br />
          <p>
            The Shan Booth offers <strong>modern, affordable, and stylish photobooth rentals</strong> for every occasion — from <strong>weddings</strong> and <strong>birthday parties</strong> to <strong>corporate events</strong> and <strong>school functions</strong>. Enjoy <strong>unlimited prints</strong>, <strong>fun props</strong>, and <strong>instant digital sharing</strong> for your guests.
          </p>
          <br />
          <p>
            When you search for <Link href="/">photobooth hire Melbourne</Link>, you'll find The Shan Booth stands out as a premier provider committed to excellence. Our comprehensive service covers every aspect of your event, from initial planning to post-event delivery of digital memories. We understand that each event is unique, which is why we offer flexible packages tailored to your specific requirements and budget.
          </p>
          <br />
          <p>
            Our <Link href="/">photobooth hire Melbourne</Link> service is backed by years of experience serving clients across Melbourne, Geelong, and regional Victoria. We've perfected our approach to ensure seamless operation, professional results, and unforgettable guest experiences. Whether you're hosting an intimate gathering or a large celebration, our team brings the same dedication and expertise to every booking.
          </p>

        </div>

        {/* Gallery */}
        <div className="photobooth-gallery">
          <img src={boothImg} alt="Photobooth setup at Melbourne event" loading="lazy" />
          <img src={boothImg2} alt="Guests using props at Melbourne photobooth" loading="lazy" />
        </div>

        {/* Areas */}
        <div className="photobooth-section">
          <h2>📍 Melbourne Suburbs We Cover</h2>
          <ul className="areas-list">
            <li>Melbourne CBD & Suburbs</li>
            <li><Link href="/photo-booth-hire-werribee">Tarneit & Point Cook</Link></li>
            <li><Link href="/photo-booth-hire-werribee">Werribee & Hoppers Crossing</Link></li>
            <li><Link href="/photoboothhiregeelong">Geelong & Grovedale</Link></li>
            <li>Footscray & Sunshine</li>
            <li>St Kilda & South Yarra</li>
            <li>Brighton & Elwood</li>
            <li>Richmond & Hawthorn</li>
            <li>Collingwood & Fitzroy</li>
            <li>Northcote & Thornbury</li>
            <li>Glen Waverley & Mount Waverley</li>
            <li>Box Hill & Blackburn</li>
            <li>Mordialloc & Mentone</li>
            <li>Frankston & Mornington Peninsula</li>
            <li>Clayton & Dandenong</li>
          </ul>
        </div>

        {/* Why Choose */}
        <div className="photobooth-section">
          <h2>✨ Why Choose The Shan Booth?</h2>
          <ul className="feature-list">
            <li>📸 <strong>Unlimited Prints & Digital Sharing</strong></li>
            <li>🎉 <strong>Fun Props & Stylish Backdrops</strong></li>
            <li>💍 <strong>Perfect for All Events</strong></li>
            <li>🚗 <strong>Servicing Melbourne, Tarneit & Geelong</strong></li>
          </ul>
        </div>

        {/* Types of Booths */}
        <div className="photobooth-section">
          <h2>📸 Types of Photobooths You Can Hire</h2>
          <ul>
            <li><strong>Open-Air Photobooths</strong> – Spacious for large groups.</li>
            <li><strong>Glam Photobooths</strong> – Sleek and interactive.</li>
            <li><strong>360 Photobooths</strong> – Full-motion videos for social sharing.</li>
            <li><strong>Enclosed Photobooths</strong> – Private setup ideal for birthdays.</li>
          </ul>
        </div>

        {/* Event Sections */}
        <div className="photobooth-section">
          <h2>💍 Wedding Photobooth Hire Melbourne</h2>
          <p>
            Make your wedding day unforgettable with elegant <strong>photobooth hire Melbourne</strong> packages.  
            <Link href="/weddings"> Learn more about wedding packages.</Link>
          </p>
        </div>

        <div className="photobooth-section">
          <h2>🎂 Birthday Photobooth Hire Melbourne</h2>
          <p>
            Celebrate birthdays in style with <strong>photobooth hire Melbourne</strong>.  
            <Link href="/birthday"> Explore birthday options.</Link>
          </p>
        </div>

        <div className="photobooth-section">
          <h2>🏢 Corporate Photobooth Hire Melbourne</h2>
          <p>
            Host a corporate event or gala with professional <strong>photobooth hire Melbourne</strong>.  
            <Link href="/corporate-events"> View corporate packages.</Link>
          </p>
        </div>

        {/* Packages */}
        <div className="photobooth-section">
          <h2>📦 Our Packages</h2>
          <div className="package-list">
            <div className="package-item">
              <h3>2-Hour Package</h3>
              <p>Perfect for smaller gatherings. Includes unlimited prints & friendly attendant.</p>
            </div>
            <div className="package-item">
              <h3>3–4 Hour Premium Package</h3>
              <p>Most popular for weddings, birthdays, and corporate events.</p>
            </div>
            <div className="package-item">
              <h3>All-Night Package</h3>
              <p>Unlimited fun for gala events and large functions. <Link href="/packages">View details.</Link></p>
            </div>
          </div>
        </div>

        {/* How it works */}
        <div className="photobooth-section">
          <h2>🎬 How Our Photobooth Hire Works</h2>
          <ol>
            <li>Choose your package and confirm your date.</li>
            <li>We deliver, set up, and manage the booth on-site.</li>
            <li>Guests take unlimited photos, GIFs, and boomerangs.</li>
            <li>Instant prints and digital copies are shared immediately.</li>
          </ol>
        </div>

        {/* FAQ */}
        <div className="photobooth-section faq-section">
          <h2>❓ Frequently Asked Questions</h2>
          {FAQS.map((f) => (
            <React.Fragment key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </React.Fragment>
          ))}
        </div>

        {/* Contact & Location */}
        <div className="photobooth-section local-info">
          <h2>📌 Contact & Location</h2>
          <p>
            <strong>The Shan Booth</strong> – Photobooth Hire Melbourne  
            <br />📞 :+61 414 521 425  
            <br />📍 Melbourne, VIC, Australia
          </p>
          <p>
            Ready to book professional <strong>photobooth hire Melbourne</strong>? Contact us today to discuss your event requirements and choose the perfect package.
          </p>
          <iframe
            title="The Shan Booth Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d315178.86514602136!2d144.7722436277079!3d-37.97169239217345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577f2b77d63a4f0!2sMelbourne%20VIC!5e0!3m2!1sen!2sau!4v1694123456789"
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        <p className="hint-text">📚 Helpful guides: <Link href="/blog/photobooth-cost-australia">photo booth hire cost 2026</Link> · <Link href="/blog/graduation-photo-booth-guide">graduation guide</Link> · <Link href="/blog/end-of-year-party-planning">end-of-year party planning</Link> · <Link href="/blog/birthday-photo-booth-ideas">birthday ideas</Link></p>

        {/* CTA */}
        <div className="cta-center">
          <a href={QUICK_QUOTE_URL} className="cta-btn">📩 Get a Quick Quote</a>
          <Link href="/booking" className="cta-btn">📅 Book Now</Link>
        </div>

        {/* SEO Footer */}
        <div className="seo-keywords" aria-hidden="false">
          <strong>Popular searches:</strong> photobooth hire Melbourne • wedding photobooth Melbourne • birthday photobooth hire Melbourne • corporate photobooth hire • 360 photobooth hire Melbourne • mirror photobooth hire Melbourne
        </div>

        <div className="floating-strip right-strip">
          <img loading="lazy" decoding="async" src={birthdayStrip} alt="Birthday photobooth strip" />
        </div>
      </div>
    </>
  );
};

export default PhotoboothLanding;
