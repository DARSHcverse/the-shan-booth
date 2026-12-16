import React from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { QUICK_QUOTE_URL } from "../lib/siteLinks";
import { BOOTH_PRICES } from "../../api/_boothPrices";
import { serviceSchema, faqSchema, breadcrumbSchema, JsonLd } from "../lib/serviceSchema";

const SITE_URL = "https://www.photoboothwithshan.com.au";

// Open & Enclosed booth prices (from api/_boothPrices.js) and inclusions, as listed on /packages.
// The glam booth is priced separately ($490 to $860), so pages say which booth these prices are for.
export const PACKAGES = {
  2: { price: BOOTH_PRICES["Open Booth"]["2 Hours"], text: "Unlimited photos and prints, props, a custom strip design and an attendant." },
  3: { price: BOOTH_PRICES["Open Booth"]["3 Hours"], text: "Everything in 2 hours, plus extra prints and an online gallery." },
  4: { price: BOOTH_PRICES["Open Booth"]["4 Hours"], text: "Adds a printed guest book and a free USB of every photo." },
  5: { price: BOOTH_PRICES["Open Booth"]["5 Hours"], text: "The 4-hour inclusions with an extra hour on the night." },
};

/**
 * Shared layout for event landing pages. Each page passes its copy as data so every page
 * gets the same SEO essentials: one H1, canonical, OG/Twitter, Service + FAQPage +
 * BreadcrumbList JSON-LD, a package block, quote CTAs top and bottom, and related links.
 *
 * @param {object} page
 * @param {string} page.path            e.g. "/18th-birthday-photo-booth-hire-melbourne"
 * @param {string} page.title           <title>, ideally under 60 characters
 * @param {string} page.description     meta description, 140 to 160 characters
 * @param {string} page.h1
 * @param {string} page.crumb           short name for the breadcrumb
 * @param {string} page.serviceType     schema.org serviceType
 * @param {React.ReactNode} page.intro
 * @param {{src:string, alt:string, width:number, height:number}[]} page.images  one or two
 * @param {{heading:string, content:React.ReactNode}[]} page.sections
 * @param {{heading:string, hours:number[], notes?:Record<number,string>}} page.packages
 * @param {{q:string, a:string}[]} page.faqs  plain text: also used for the FAQPage schema
 * @param {string} page.faqHeading
 * @param {{href:string, label:string}[]} page.related
 * @param {string} page.ctaLabel
 * @param {string[]} [page.areas]  schema areaServed; defaults to Melbourne, Geelong, Tarneit
 * @param {{name:string, path:string}} [page.parent]  breadcrumb parent; defaults to Events
 */
export default function EventLanding({ page }) {
  const url = `${SITE_URL}${page.path}`;
  const ogImage = `${SITE_URL}${page.images[0].src}`;
  const prices = page.packages.hours.map((h) => PACKAGES[h].price);
  const parent = page.parent || { name: "Events", path: "/events" };

  return (
    <>
      <Head>
        <title>{page.title}</title>
        <meta name="description" content={page.description} key="description" />
        <link rel="canonical" href={url} />

        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={ogImage} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.description} />
        <meta name="twitter:image" content={ogImage} />

        <JsonLd
          data={serviceSchema({
            name: page.h1,
            serviceType: page.serviceType,
            description: page.description,
            path: page.path,
            image: page.images[0].src,
            lowPrice: Math.min(...prices),
            highPrice: Math.max(...prices),
            ...(page.areas ? { areas: page.areas } : {}),
          })}
        />
        <JsonLd data={faqSchema(page.faqs)} />
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            parent,
            { name: page.crumb, path: page.path },
          ])}
        />
      </Head>

      <div className="rd rd-landing season-landing event-landing">
        <nav aria-label="Breadcrumb" className="event-crumbs">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <Link href={parent.path}>{parent.name}</Link>{" "}
          <span aria-hidden="true">›</span> <span aria-current="page">{page.crumb}</span>
        </nav>

        <h1>{page.h1}</h1>
        <p>{page.intro}</p>

        <div className="cta-center event-cta-top">
          <Link href={QUICK_QUOTE_URL} className="cta-btn" data-track="cta_click" data-track-label={`${page.crumb}: top quote`}>
            {page.ctaLabel}
          </Link>
        </div>

        <div className="season-gallery">
          {page.images.map((img, i) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(max-width: 700px) 100vw, 460px"
              priority={i === 0}
              fetchPriority={i === 0 ? "high" : undefined}
              style={{ height: "auto" }}
            />
          ))}
        </div>

        {page.sections.map((section) => (
          <div className="season-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.content}
          </div>
        ))}

        <div className="season-section">
          <h2>{page.packages.heading}</h2>
          <div className="package-list">
            {page.packages.hours.map((h) => (
              <div className="package-item" key={h}>
                <h3>
                  {h} hours · ${PACKAGES[h].price}
                </h3>
                <p>{page.packages.notes?.[h] || PACKAGES[h].text}</p>
              </div>
            ))}
          </div>
          <p className="hint-text">
            Prices are for our open and enclosed booths; the glam booth is $490 to $860. Free delivery, setup and
            pack-down within 40 km. <Link href="/packages">See everything included in each package</Link>.
          </p>
        </div>

        <div className="season-section faq-section">
          <h2>{page.faqHeading}</h2>
          {page.faqs.map((f) => (
            <React.Fragment key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </React.Fragment>
          ))}
        </div>

        <div className="season-section">
          <h2>You might also like</h2>
          <ul className="feature-list">
            {page.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>{r.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="cta-center">
          <Link href={QUICK_QUOTE_URL} className="cta-btn" data-track="cta_click" data-track-label={`${page.crumb}: bottom quote`}>
            {page.ctaLabel}
          </Link>
          <Link href="/booking" className="cta-btn">
            Book your date
          </Link>
        </div>
      </div>
    </>
  );
}
