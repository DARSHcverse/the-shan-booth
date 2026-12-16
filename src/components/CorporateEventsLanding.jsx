import React from "react";
import Head from "next/head";
import { QUICK_QUOTE_URL } from "../lib/siteLinks";
import { serviceSchema, breadcrumbSchema, JsonLd } from "../lib/serviceSchema";
import Link from "next/link";
const corporateImg1 = '/images/coperateimg.webp';
const corporateImg2 = '/images/photobooth.webp';
const corporateStrip = '/images/coporatestrip.webp';

const CorporateEventsLanding = () => {
  return (
    <>
      <Head>
        <title>Corporate Event Photo Booth Hire Melbourne | Branded Prints | The Shan Booth</title>
        <meta
          name="description"
          content="Branded photo booths for business functions, product activations, conferences & award nights in Melbourne & Geelong. Custom overlays & instant prints."
          key="description"
        />
        <meta
          name="keywords"
          content="corporate photo booth hire Melbourne, business event photo booth, product launch photobooth, staff party photo booth, brand activation booth Melbourne, corporate gala photo booth hire, company event photo booth Geelong"
        />
        <link
          rel="canonical"
          href="https://www.photoboothwithshan.com.au/corporate-events"
        />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Corporate Event Photo Booth Hire Melbourne | Branded Prints | The Shan Booth"
        />
        <meta
          property="og:description"
          content="Premium branded photobooths for conferences, launches & business events. Boost brand visibility and engagement with The Shan Booth Melbourne."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.photoboothwithshan.com.au/corporate-events"
        />
        <meta
          property="og:image"
          content="https://www.photoboothwithshan.com.au/images/coperateimg.webp"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Corporate Event Photo Booth Hire Melbourne | Branded Prints | The Shan Booth"
        />
        <meta
          name="twitter:description"
          content="Corporate photo booth hire for business launches, office celebrations & brand activations in Melbourne and Geelong."
        />
        <meta
          name="twitter:image"
          content="https://www.photoboothwithshan.com.au/images/photobooth.webp"
        />

        {/* Schema.org JSON-LD */}
        <JsonLd
          data={serviceSchema({
            name: "Corporate Event Photo Booth Hire Melbourne",
            serviceType: "Corporate Photo Booth Hire",
            description:
              "Corporate photo booth hire for brand activations, product launches, cultural celebrations, EOFY and end-of-year parties in Melbourne and Geelong, with branded prints and digital sharing.",
            path: "/corporate-events",
            image: "/images/coperateimg.webp",
            highPrice: 800,
          })}
        />
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Events", path: "/events" },
            { name: "Corporate events", path: "/corporate-events" },
          ])}
        />
      </Head>

      <div className="rd rd-landing corporate-landing">
        {/* Floating Corporate Strip */}
        <div className="floating-strip left-strip">
          <img src={corporateStrip} alt="Corporate event photostrip" />
        </div>

        <h1>Corporate Photo Booth Hire for Melbourne Businesses</h1>
        <p>
          Create a professional yet fun atmosphere at your next{" "}
          <strong>corporate gathering</strong>, <strong>product launch</strong>,
          or <strong>brand activation</strong> with <strong>The Shan Booth</strong>.
          Our modern photo booths make every event engaging while showcasing your company’s brand and culture.
        </p>

        <div className="corporate-gallery">
          <img src={corporateImg1} alt="Corporate photobooth at business event" loading="lazy" />
          <img src={corporateImg2} alt="Staff enjoying photobooth at Melbourne event" loading="lazy" />
        </div>

        <div className="corporate-section">
          <h2>🚀 Make Your Brand Stand Out</h2>
          <ul className="feature-list">
            <li>✨ <strong>Branded Templates</strong> – Add your logo, theme, and brand colours to every print and screen.</li>
            <li>✨ <strong>Professional Setup</strong> – Clean, modern booth design to suit business aesthetics.</li>
            <li>✨ <strong>Data Capture Options</strong> – Collect emails and insights from attendees.</li>
            <li>✨ <strong>Social Sharing</strong> – Amplify reach instantly on social media platforms.</li>
          </ul>
        </div>

        <div className="corporate-section">
          <h2>✅ Corporate-Ready Experience From Start to Finish</h2>
          <p>
            We understand corporate timelines, venue constraints, and brand expectations. Our team
            coordinates with your event manager to align bump-in times, power requirements, and on-site
            traffic flow so the booth feels seamless within your run sheet.
          </p>
          <p>
            Every booth is staffed by a professional attendant who manages guest queues, encourages
            participation, and keeps the experience polished. Your guests get a fun interaction, while
            your brand gets consistent visuals that look great both on prints and online.
          </p>
        </div>

        <div className="corporate-section">
          <h2>💼 Event Types We Cover</h2>
          <ul className="areas-list">
            <li>Corporate parties & award nights</li>
            <li>Brand activations & trade shows</li>
            <li>Networking events</li>
            <li>Staff celebrations & end-of-year functions</li>
          </ul>
          <p>
            Whether your goal is team bonding or audience engagement, we tailor the booth flow to match
            your objectives. We can place the booth near entry points for maximum visibility or close to
            the bar and lounge areas to capture the most social moments.
          </p>
        </div>

        <div className="corporate-section">
          <h2>📈 Brand Activation Ideas That Work</h2>
          <ul className="feature-list">
            <li>Step-and-repeat backdrops for a red-carpet style experience</li>
            <li>Hashtag and logo overlays for instant brand recall</li>
            <li>Email capture to follow up after the event</li>
            <li>Gifts or prizes for the best team photo</li>
            <li>On-brand props that match your campaign theme</li>
          </ul>
          <p>
            These small touches turn a fun photo booth into a measurable marketing moment. We can help
            you choose the right combination based on your audience, venue, and campaign objectives.
          </p>
        </div>

        <div className="corporate-section">
          <h2>🎁 Tailored Corporate Packages</h2>
          <div className="package-list">
            <div className="package-item">
              <h3>Business Socials Package</h3>
              <p>2-hour setup ideal for small team or client celebrations.</p>
            </div>
            <div className="package-item">
              <h3>Launch & Activation Package</h3>
              <p>Half-day hire with full branding, overlays & digital delivery.</p>
            </div>
            <div className="package-item">
              <h3>Conference & Gala Package</h3>
              <p>Full-day setup with unlimited prints, analytics & brand integration.</p>
            </div>
          </div>
        </div>

        <div className="corporate-section">
          <h2>🧭 Planning Checklist for Corporate Booths</h2>
          <ul className="feature-list">
            <li>Confirm your booth location and access for bump-in/bump-out</li>
            <li>Share brand guidelines so we can match colours and fonts</li>
            <li>Decide on print size and whether you want a digital-only option</li>
            <li>Choose a backdrop that complements your stage or media wall</li>
            <li>Plan how you want to use the photos after the event</li>
          </ul>
          <p>
            Need help? We’ll guide you through each step and recommend the best setup for your venue
            and audience.
          </p>
        </div>

        <div className="corporate-section">
          <h2>📊 Post-Event Deliverables</h2>
          <p>
            After the event, you’ll receive a curated gallery of high-resolution images for internal
            communications, social posts, and brand wrap-ups. If you choose digital sharing or email
            capture, we can also provide a report so you can track engagement and measure outcomes.
          </p>
        </div>

        <div className="corporate-section">
          <h2>Brand activations and launches</h2>
          <p>
            A photo booth gives people a reason to stop at your stand. We print your logo, colours and campaign
            hashtag on every strip and start-up screen, place the booth where foot traffic is heaviest, and our
            attendant invites passers-by in so the line keeps moving. Every guest walks away holding your brand,
            and you get every photo afterwards for your socials and campaign wrap-up.
          </p>
          <ul className="feature-list">
            <li>Product launches, store openings and shopping centre activations</li>
            <li>Trade shows, expos and conference stands</li>
            <li>Branded backdrops that match your media wall</li>
          </ul>
        </div>

        <div className="corporate-section">
          <h2>Lunar New Year and cultural events for teams</h2>
          <p>
            More Melbourne workplaces now mark Lunar New Year, Diwali, Eid and Holi with their teams. A booth with
            bilingual strips and props for the occasion brings everyone together, and the photos are great for your
            internal channels. Lunar New Year 2027 begins on Saturday 6 February, so team lunches and functions fall in
            the first two weeks of February. See our{" "}
            <Link href="/lunar-new-year-photo-booth-hire-melbourne">Lunar New Year photo booth hire</Link> page, or our{" "}
            <Link href="/cultural-celebration-photo-booth-hire-melbourne">cultural celebration photo booths</Link> for Diwali,
            Eid and Holi.
          </p>
        </div>

        <div className="corporate-section">
          <h2>End of financial year parties</h2>
          <p>
            June is the second party season for many businesses. The 2026–27 financial year ends on Wednesday
            30 June 2027, so EOFY parties and client thank-you nights cluster in the second half of June. Friday
            nights go first, so book in April or May to get your preferred date. For more ideas, read our{" "}
            <Link href="/blog/corporate-event-trends">corporate photo booth trends</Link>.
          </p>
        </div>

        <div className="corporate-section">
          <h2>📍 Service Locations</h2>
          <ul className="areas-list">
            <li>Melbourne CBD & inner suburbs</li>
            <li>Tarneit</li>
            <li>Geelong & Bellarine Peninsula</li>
          </ul>
        </div>

        <div className="cta-center">
          <a href={QUICK_QUOTE_URL} className="cta-btn">Get a Business Quote</a>
          <Link href="/booking" className="cta-btn">Book a Corporate Booth</Link>
        </div>

        <div className="seo-keywords" aria-hidden="true">
          corporate event photo booth Melbourne • brand activation photobooth • product launch booth • business photo booth hire Geelong
        </div>

        {/* Floating Corporate Strip */}
        <div className="floating-strip right-strip">
          <img loading="lazy" decoding="async" src={corporateStrip} alt="Corporate photobooth design" />
        </div>
      </div>
    </>
  );
};

export default CorporateEventsLanding;
