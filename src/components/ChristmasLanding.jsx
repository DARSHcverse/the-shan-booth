import React from "react";
import Head from "next/head";
import { QUICK_QUOTE_URL } from "../lib/siteLinks";
import Link from "next/link";
const christmasImg = '/images/christmas.webp';
const christmasImg2 = '/images/christmas2.webp';

const ChristmasLanding = () => {
  return (
    <>
      {/* ✅ SEO + Meta Tags */}
      <Head>
        <title>Christmas Photo Booth Hire Melbourne | The Shan Booth</title>
        <meta
          name="description"
          content="Festive photo booths for Christmas & end-of-year parties in Melbourne, Tarneit & Geelong. Unlimited prints, props & instant sharing. From $400."
          key="description"
        />
        <meta
          name="keywords"
          content="Christmas party photobooth hire Melbourne, Corporate end-of-year photobooth Melbourne, Geelong & Grovedale holiday party photo booth, Christmas event photo booth packages, Christmas photo booth Melbourne, Christmas party photo booth, end of year photo booth hire, corporate event photo booth Melbourne, holiday photo booth Geelong, Christmas photo booth Tarneit, festive party photobooth"
        />
        <link
          rel="canonical"
          href="https://www.photoboothwithshan.com.au/christmas"
        />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Christmas & Holiday Photo Booth Hire Melbourne 🎅 | The Shan Booth"
        />
        <meta
          property="og:description"
          content="Make your Christmas party unforgettable! The Shan Booth offers festive photo booths with unlimited prints, props & instant sharing across Melbourne & Geelong."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.photoboothwithshan.com.au/christmas"
        />
        <meta
          property="og:image"
          content="https://www.photoboothwithshan.com.au/images/christmas.webp"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Christmas & Holiday Photo Booth Hire Melbourne 🎄 | The Shan Booth"
        />
        <meta
          name="twitter:description"
          content="Book your Christmas photo booth today! Serving Melbourne, Tarneit & Geelong with festive props & unlimited prints."
        />
        <meta
          name="twitter:image"
          content="https://www.photoboothwithshan.com.au/images/christmas2.webp"
        />

        {/* Schema.org JSON-LD for seasonal landing page */}
        <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: `
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Christmas Photo Booth Hire",
            "name": "Christmas Photo Booth Hire Melbourne",
            "description": "Festive photobooth hire for Christmas parties, corporate end-of-year events and holiday celebrations across Melbourne & Geelong.",
            "image": "https://www.photoboothwithshan.com.au/images/christmas.webp",
            "url": "https://www.photoboothwithshan.com.au/christmas",
            "provider": {
              "@type": "LocalBusiness",
              "@id": "https://www.photoboothwithshan.com.au/#localbusiness",
              "name": "The Shan Booth",
              "url": "https://www.photoboothwithshan.com.au",
              "telephone": "+61 414 521 425",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Tarneit",
                "addressRegion": "VIC",
                "postalCode": "3029",
                "addressCountry": "AU"
              }
            },
            "areaServed": [
              { "@type": "City", "name": "Melbourne" },
              { "@type": "City", "name": "Geelong" },
              { "@type": "City", "name": "Tarneit" }
            ],
            "offers": {
              "@type": "Offer",
              "url": "https://www.photoboothwithshan.com.au/booking",
              "priceCurrency": "AUD",
              "price": "400",
              "availability": "https://schema.org/InStock",
              "validFrom": "2026-09-01T00:00:00+10:00",
              "validThrough": "2027-01-15T00:00:00+11:00"
            }
          }
          ` }}
      />
      </Head>

      {/* ✅ Landing Page Content */}
      <div className="rd rd-landing christmas-landing">
        <h1>Christmas Party Photo Booths for End-of-Year Events in Melbourne</h1>
        <p>
          Planning a Christmas or end-of-year party in Melbourne or Geelong? 
          Our festive photo booth experiences are designed exclusively for the holiday season, 
          featuring Christmas-themed props, seasonal backdrops, and party-ready booth setups 
          that bring teams, families, and guests together.
        </p>

        <div className="christmas-gallery">
          <img src={christmasImg} alt="Christmas photobooth setup in Melbourne" loading="lazy" />
          <img src={christmasImg2} alt="Festive Christmas photobooth props and backdrop" loading="lazy" />
        </div>

        <div className="christmas-section">
          <h2>📸 Why Choose Our Photobooths for Your Holiday Event?</h2>
          <ul className="feature-list">
            <li>✨ <strong>Festive Backdrops & Props</strong> – Christmas hats, reindeer antlers, Santa beards, and more!</li>
            <li>✨ <strong>Instant Prints & Digital Sharing</strong> – Guests can take home a keepsake or share instantly online.</li>
            <li>✨ <strong>Perfect for Any Event</strong> – Office parties, family gatherings, and large corporate galas.</li>
            <li>✨ <strong>Servicing Melbourne, Geelong & Grovedale</strong> – We bring the booth to your venue.</li>
          </ul>
        </div>

        <div className="christmas-section">
          <h2>🎉 Christmas Party Packages</h2>
          <div className="package-list">
            <div className="package-item">
              <h3>2-Hour Package</h3>
              <p>Perfect for smaller celebrations and quick end-of-day team events.</p>
            </div>
            <div className="package-item">
              <h3>3–4 Hour Premium Package</h3>
              <p>Great for Christmas parties and end-of-year events needing extra time, extra prints, and fun.</p>
            </div>
            <div className="package-item">
              <h3>Full Event Package</h3>
              <p>Unlimited fun for the whole night – ideal for big corporate galas and community events.</p>
            </div>
          </div>
          <p className="hint-text">💡 Ask about our custom holiday props and backdrops for an extra festive touch!</p>
        </div>

        <div className="christmas-section">
          <h2>📆 December 2026 — The Dates That Book Out First</h2>
          <p>
            Christmas Day 2026 falls on a <strong>Friday</strong>, which shortens the final working week
            and pushes almost every corporate function into the first three weekends of December.
            If your event needs one of these dates, book well ahead:
          </p>
          <ul className="feature-list">
            <li>🎄 <strong>Fri 4 &amp; Sat 5 December</strong> – the most requested corporate weekend</li>
            <li>🎄 <strong>Fri 11 &amp; Sat 12 December</strong> – peak demand, first to sell out</li>
            <li>🎄 <strong>Fri 18 &amp; Sat 19 December</strong> – last weekend before Christmas</li>
            <li>🎄 <strong>Fri 27 &amp; Sat 28 November</strong> – popular overflow for late bookings</li>
          </ul>
          <p>
            Worth knowing: <strong>school formals and graduation nights</strong> run through these exact
            same weekends, so corporate and school events compete for the same dates. It makes December
            our tightest month — see our{" "}
            <Link href="/graduation">graduation packages</Link> if you are booking both.
          </p>
          <p>
            Also planning New Year? <strong>NYE 2026 falls on a Thursday</strong> heading into a long
            weekend, which usually means strong turnout. See our{" "}
            <Link href="/new-year-party">New Year party packages</Link> or read the full{" "}
            <Link href="/blog/end-of-year-party-planning">end-of-year planning guide</Link>.
          </p>
        </div>

        <div className="christmas-section">
          <h2>⏰ Booking Late? Your Best Christmas 2026 Options</h2>
          <p>
            If the December Fridays and Saturdays have gone for your venue, these dates still work well:
          </p>
          <ul className="feature-list">
            <li>🎁 <strong>Midweek evenings (Mon–Thu)</strong> in December, which have much better availability than weekends</li>
            <li>🎁 <strong>Long lunches</strong>: many teams now hold their party as a daytime event</li>
            <li>🎁 <strong>Christmas Eve (Thu 24 December)</strong> for family and street parties</li>
            <li>🎁 <strong>Mon 28 December</strong>, the Boxing Day public holiday, for relaxed family get-togethers</li>
          </ul>
          <p>
            Planning ideas: <Link href="/blog/top-10-props">top 10 Christmas photo booth props</Link>,{" "}
            <Link href="/blog/christmas-hire">why a booth works for Christmas parties</Link>, and our{" "}
            <Link href="/blog/photobooth-cost-australia">2026 photo booth price guide</Link>. Prices start at
            <strong> $400 for 2 hours</strong>. Get your exact price with our <a href={QUICK_QUOTE_URL}>quick quote</a>.
          </p>
        </div>

        <div className="christmas-section">
          <h2>📍 Areas We Cover</h2>
          <ul className="areas-list">
            <li>Melbourne (CBD & suburbs)</li>
            <li>Geelong</li>
            <li>Surrounding areas</li>
          </ul>
        </div>

        <div className="christmas-section">
          <h2>🎅 Book Early for Christmas 2026</h2>
          <p>
            The holiday season is one of our busiest times of the year! Secure your booth today to avoid missing out.
          </p>
          <h3 className="available-title">📅 Available for:</h3>
          <ul className="available-list">
            <li>Christmas parties</li>
            <li>Corporate end-of-year events</li>
            <li>School functions</li>
            <li>Community & holiday festivals</li>
          </ul>
        </div>

        <div className="cta-center">
          <Link href="/booking" className="cta-btn">Book Your Christmas Photobooth Today</Link>
        </div>

        <div className="seo-keywords" aria-hidden="false">
          <strong>Popular searches:</strong> Christmas party photobooth hire Melbourne • Corporate end-of-year photobooth Melbourne • Geelong & Grovedale holiday party photo booth • Christmas event photo booth packages
        </div>
      </div>
    </>
  );
};

export default ChristmasLanding;
