import Link from "next/link";
import EventLanding from "./EventLanding";

const PAGE = {
  path: "/cultural-celebration-photo-booth-hire-melbourne",
  title: "Cultural Celebration Photo Booth Hire Melbourne | The Shan Booth",
  description:
    "Photo booths for Lunar New Year, Eid, Holi, Diwali, mehndi and sangeet nights in Melbourne. Custom strips in your colours and language, with unlimited prints.",
  h1: "Photo Booths for Cultural Celebrations in Melbourne",
  crumb: "Cultural celebrations",
  serviceType: "Cultural Celebration Photo Booth Hire",
  ctaLabel: "Get a celebration quote",
  intro: (
    <>
      Melbourne celebrates all year. We bring a photo booth to Lunar New Year dinners, Eid gatherings, Holi parties,
      Diwali nights, mehndi and sangeet evenings, and cultural and family celebrations of every kind.
    </>
  ),
  images: [
    {
      src: "/images/newyear1.webp",
      alt: "Gold star and ribbon photo booth backdrop with fairy lights, hats and party props",
      width: 700,
      height: 954,
    },
    {
      src: "/images/hero-banner.webp",
      alt: "Big group of guests in hats and sunglasses squeezing into one photo booth shot",
      width: 3600,
      height: 2400,
    },
  ],
  sections: [
    {
      heading: "Made for your celebration",
      content: (
        <ul className="feature-list">
          <li>
            <strong>Greetings in your language</strong> on every strip, alongside English
          </li>
          <li>
            <strong>Props and backdrops for the occasion:</strong> red and gold, florals or bright colours
          </li>
          <li>
            <strong>Unlimited prints</strong> so every guest takes one home
          </li>
          <li>
            <strong>An attendant</strong> who keeps things moving at big family events
          </li>
          <li>
            <strong>An online gallery</strong> for relatives overseas
          </li>
        </ul>
      ),
    },
    {
      heading: "2027 dates to plan around",
      content: (
        <>
          <ul className="feature-list">
            <li>
              <strong>Lunar New Year:</strong> Saturday 6 February.{" "}
              <Link href="/lunar-new-year-photo-booth-hire-melbourne">Lunar New Year photo booths</Link>
            </li>
            <li>
              <strong>Eid al-Fitr:</strong> about Tuesday 9 March.{" "}
              <Link href="/eid-photo-booth-hire-melbourne">Eid photo booths</Link>
            </li>
            <li>
              <strong>Holi:</strong> Monday 22 March
            </li>
            <li>
              <strong>Eid al-Adha:</strong> about Sunday 16 May
            </li>
            <li>
              <strong>Diwali:</strong> late October
            </li>
          </ul>
          <p>Weekends either side of these dates book first, so get in touch early.</p>
        </>
      ),
    },
    {
      heading: "Mehndi, sangeet and reception nights",
      content: (
        <p>
          Wedding celebrations often run over several nights. We bring colourful backdrops, bilingual strips and longer
          bookings for big guest lists, and can cover the mehndi, the sangeet and the reception. See our{" "}
          <Link href="/weddings">wedding photo booths</Link> for the big day.
        </p>
      ),
    },
  ],
  packages: {
    heading: "Celebration packages",
    hours: [2, 3, 4, 5],
  },
  faqHeading: "Cultural celebration photo booth FAQs",
  faqs: [
    {
      q: "Can you handle 200 or more guests?",
      a: "Yes. For big guest lists we suggest 4 hours or more so everyone gets a turn, and prints are unlimited.",
    },
    {
      q: "Can the strip be in two languages?",
      a: "Yes. Send us your greeting and we'll design the strip in your language and English, in your colours.",
    },
    {
      q: "Do you cover temple and community events?",
      a: "Yes. We set up at temples, community halls, function rooms and family homes across Melbourne and Geelong.",
    },
  ],
  related: [
    { href: "/lunar-new-year-photo-booth-hire-melbourne", label: "Lunar New Year photo booth hire" },
    { href: "/eid-photo-booth-hire-melbourne", label: "Eid photo booth hire" },
    { href: "/weddings", label: "Wedding photo booth hire" },
    { href: "/photo-booth-hire-werribee", label: "Photo booth hire in Werribee, Tarneit and Point Cook" },
  ],
};

export default function CulturalLanding() {
  return <EventLanding page={PAGE} />;
}
