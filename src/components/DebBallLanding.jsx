import Link from "next/link";
import EventLanding from "./EventLanding";

const PAGE = {
  path: "/debutante-ball-photo-booth-hire-melbourne",
  title: "Debutante Ball Photo Booth Hire Melbourne | The Shan Booth",
  // Brief's meta mentioned "WWCC-checked attendants"; left out until Darshan confirms.
  description:
    "Photo booths for Year 11 debutante and presentation balls across Melbourne. Strips with your school crest, formal backdrops, unlimited prints and an attendant.",
  h1: "Debutante Ball Photo Booth Hire in Melbourne",
  crumb: "Debutante balls",
  serviceType: "Debutante Ball Photo Booth Hire",
  ctaLabel: "Get a deb ball quote",
  intro: (
    <>
      The deb ball is one of the most elegant nights of school life. Our photo booth gives every debutante, partner
      and family a keepsake from the night.
    </>
  ),
  images: [
    {
      src: "/images/photobooth.webp",
      alt: "Three friends in formal dresses smiling through a photo frame prop",
      width: 3064,
      height: 2043,
    },
    {
      src: "/images/whitebackdrop.webp",
      alt: "Elegant white draped photo booth backdrop for formal events",
      width: 1024,
      height: 1024,
    },
  ],
  sections: [
    {
      heading: "Built for schools",
      content: (
        <>
          <ul className="feature-list">
            <li>
              <strong>Strips with your school crest,</strong> year level and date
            </li>
            <li>
              <strong>Formal backdrops and tasteful props</strong>
            </li>
            <li>
              <strong>Unlimited prints</strong> for every debutante, partner and family
            </li>
            <li>
              <strong>An online gallery</strong> the school can share with families
            </li>
            <li>
              <strong>An invoice sent to the school office</strong>
            </li>
          </ul>
          {/* TODO(Darshan): once confirmed, add "Our attendants hold a current Working with Children Check." */}
          {/* TODO(Darshan): once confirmed, add "We can send our public liability certificate to the school and venue." */}
        </>
      ),
    },
    {
      heading: "Deb ball season books early",
      content: (
        <p>
          Most Victorian deb balls run in May and June, often over several nights. Friday and Saturday dates go first,
          so schools usually book in Term 1. We can cover several nights at the same venue. Planning a formal too? See
          our <Link href="/school-formal-photo-booth-hire-melbourne">school formal photo booths</Link>.
        </p>
      ),
    },
  ],
  packages: {
    heading: "Deb ball packages",
    hours: [2, 3, 4],
    notes: {
      3: "The choice for most deb balls. Everything in 2 hours, plus extra prints and an online gallery.",
    },
  },
  faqHeading: "Deb ball photo booth FAQs",
  faqs: [
    {
      q: "Can you cover two or three nights?",
      a: "Yes. Many schools run their deb ball over several nights, and we can return to the same venue for each one.",
    },
    {
      q: "Can the strip include the school crest?",
      a: "Yes. Send us the crest and we'll design the strip with it, the year level and the date.",
    },
    {
      q: "What do you need from the venue?",
      a: "About 3 m x 3 m of flat floor near a power point, and time to set up before guests arrive.",
    },
    {
      q: "How do schools pay?",
      a: "By invoice and bank transfer. We send the invoice to the school office.",
    },
  ],
  related: [
    { href: "/school-formal-photo-booth-hire-melbourne", label: "School formal photo booth hire" },
    { href: "/graduation", label: "Graduation photo booths" },
    { href: "/packages", label: "All photo booth packages" },
  ],
};

export default function DebBallLanding() {
  return <EventLanding page={PAGE} />;
}
