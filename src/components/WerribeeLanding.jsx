import Link from "next/link";
import EventLanding from "./EventLanding";

const PAGE = {
  path: "/photo-booth-hire-werribee",
  parent: { name: "Melbourne suburbs", path: "/photoboothhiremelbourne" },
  title: "Photo Booth Hire Werribee, Tarneit & Point Cook | The Shan Booth",
  description:
    "Local photo booth hire in Melbourne's west, based in Tarneit. Weddings, 21sts, formals and cultural celebrations across Wyndham. Free delivery within 40 km.",
  h1: "Photo Booth Hire in Werribee, Tarneit & Point Cook",
  crumb: "Werribee, Tarneit & Point Cook",
  serviceType: "Photo Booth Hire",
  areas: ["Werribee", "Tarneit", "Point Cook", "Hoppers Crossing", "Truganina", "Williams Landing", "Wyndham Vale"],
  ctaLabel: "Get a local quote",
  intro: (
    <>
      The Shan Booth is based in Tarneit, so Melbourne's west is home ground. We set up across Werribee, Tarneit,
      Truganina, Point Cook, Hoppers Crossing, Williams Landing, Wyndham Vale, Altona and Laverton.
    </>
  ),
  images: [
    {
      src: "/images/boothimg5.webp",
      alt: "Couple in party wigs and a sombrero posing with maracas in front of a pink tinsel backdrop",
      width: 3200,
      height: 2133,
    },
    {
      src: "/images/hero-banner-2.webp",
      alt: "Group of friends dressed up for a party posing in the photo booth",
      width: 3600,
      height: 2400,
    },
  ],
  sections: [
    {
      heading: "Where we set up",
      content: (
        <>
          <p>
            Community halls, function rooms, schools, backyards and restaurants across Wyndham and Hobsons Bay. All we
            need is about 3 m x 3 m of flat floor near a power point.
          </p>
          <div>
            <iframe
              title="Tarneit, VIC"
              src="https://www.google.com/maps?q=Tarneit%20VIC&output=embed"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </>
      ),
    },
    {
      heading: "What's included",
      content: (
        <ul className="feature-list">
          <li>
            <strong>An open, glam or enclosed booth</strong> with an attendant for the whole booking
          </li>
          <li>
            <strong>Unlimited prints</strong> and a big box of props
          </li>
          <li>
            <strong>A custom strip</strong> with your names, date or logo
          </li>
          <li>
            <strong>Every photo afterwards</strong> on USB or in an online gallery
          </li>
          <li>
            <strong>Free delivery and setup</strong> within 40 km of Tarneit, which covers all of Wyndham
          </li>
        </ul>
      ),
    },
    {
      heading: "Popular in the west",
      content: (
        <ul className="feature-list">
          <li>
            <Link href="/18th-birthday-photo-booth-hire-melbourne">18th birthday photo booths</Link>
          </li>
          <li>
            <Link href="/21st-birthday-photo-booth-hire-melbourne">21st birthday photo booths</Link>
          </li>
          <li>
            <Link href="/debutante-ball-photo-booth-hire-melbourne">Debutante ball photo booths</Link>
          </li>
          <li>
            <Link href="/cultural-celebration-photo-booth-hire-melbourne">
              Cultural celebrations: Eid, Holi, Diwali, mehndi and sangeet
            </Link>
          </li>
          <li>
            <Link href="/weddings">Wedding photo booths</Link>
          </li>
        </ul>
      ),
    },
  ],
  packages: {
    heading: "Photo booth packages",
    hours: [2, 3, 4, 5],
  },
  faqHeading: "Werribee and Tarneit photo booth FAQs",
  faqs: [
    {
      q: "Do you charge travel in Wyndham?",
      a: "No. Delivery, setup and pack-down are free within 40 km of Tarneit, which covers Werribee, Point Cook, Hoppers Crossing and the rest of Wyndham.",
    },
    {
      q: "Can you set up at short notice?",
      a: "If we're free on your date, yes. Being local helps. Send us a Quick Quote and we'll let you know.",
    },
    {
      q: "How do I get a quote?",
      a: "Fill in our Quick Quote form with your date, suburb and event, and we'll send you a price.",
    },
  ],
  related: [
    { href: "/photoboothhiremelbourne", label: "Photo booth hire across Melbourne" },
    { href: "/photoboothhiregeelong", label: "Photo booth hire in Geelong" },
    { href: "/packages", label: "All photo booth packages" },
  ],
};

export default function WerribeeLanding() {
  return <EventLanding page={PAGE} />;
}
