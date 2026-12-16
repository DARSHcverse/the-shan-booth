import Link from "next/link";
import EventLanding from "./EventLanding";

const PAGE = {
  path: "/eid-photo-booth-hire-melbourne",
  title: "Eid Photo Booth Hire Melbourne | The Shan Booth",
  description:
    "Photo booths for Eid al-Fitr and Eid al-Adha gatherings in Melbourne. Elegant strips with Eid Mubarak greetings, props and unlimited prints for all the family.",
  h1: "Eid Photo Booth Hire in Melbourne",
  crumb: "Eid",
  serviceType: "Eid Photo Booth Hire",
  ctaLabel: "Get an Eid quote",
  intro: (
    <>
      Eid brings the whole family together. Our photo booth gives every guest, from grandparents to the youngest
      children, a printed keepsake of the day.
    </>
  ),
  images: [
    {
      src: "/images/flowerbackdrop.webp",
      alt: "Pink and white rose flower wall backdrop for a family photo booth",
      width: 1024,
      height: 1024,
    },
    {
      src: "/images/inclusivepack.webp",
      alt: "Guests in hats and glasses laughing together in front of the photo booth camera",
      width: 2700,
      height: 1800,
    },
  ],
  sections: [
    {
      heading: "Eid dates in 2027",
      content: (
        <>
          <ul className="feature-list">
            <li>
              <strong>Eid al-Fitr:</strong> around Tuesday 9 March 2027
            </li>
            <li>
              <strong>Eid al-Adha:</strong> around Sunday 16 May 2027
            </li>
          </ul>
          <p>
            Exact dates depend on the moon sighting, so many families plan their gathering for the weekend after. Let
            us know your likely dates and we'll pencil them in.
          </p>
        </>
      ),
    },
    {
      heading: "What's included",
      content: (
        <ul className="feature-list">
          <li>
            <strong>Strips with "Eid Mubarak"</strong> in English and Arabic, with your family name if you like
          </li>
          <li>
            <strong>Elegant backdrops</strong> in gold, green or florals
          </li>
          <li>
            <strong>Modest, family-friendly props</strong> for every age
          </li>
          <li>
            <strong>Unlimited prints</strong> and an attendant for the whole booking
          </li>
          <li>
            <strong>An online gallery</strong> to share with relatives overseas
          </li>
        </ul>
      ),
    },
    {
      heading: "Homes, halls and community events",
      content: (
        <>
          <p>
            We set up at family homes, function rooms, community halls and mosque events across Melbourne, with plenty
            of experience in the west around Tarneit, Werribee and Point Cook. All we need is about 3 m x 3 m of flat
            floor near a power point.
          </p>
          {/* TODO(Darshan): once confirmed, add "We can send our public liability certificate to your venue." */}
          <p>
            Celebrating more than Eid this year? See our{" "}
            <Link href="/cultural-celebration-photo-booth-hire-melbourne">cultural celebration photo booths</Link>.
          </p>
        </>
      ),
    },
  ],
  packages: {
    heading: "Eid photo booth packages",
    hours: [2, 3, 4, 5],
  },
  faqHeading: "Eid photo booth FAQs",
  faqs: [
    {
      q: "Can we book before the Eid date is confirmed?",
      a: "Yes. We hold the likely dates for you and confirm once the moon sighting sets the day.",
    },
    {
      q: "Can the strip be in Arabic?",
      a: "Yes. We design the strip with Eid Mubarak in Arabic and English, and can add your family name or the event name.",
    },
    {
      q: "Do you cover community and mosque events?",
      a: "Yes. We cover family gatherings, community events and mosque functions across Melbourne. For big crowds, a 4 or 5 hour booking keeps the queue moving.",
    },
    {
      q: "Are the props suitable for all ages?",
      a: "Yes. Our props are modest and family-friendly, so grandparents and children can all join in.",
    },
  ],
  related: [
    { href: "/cultural-celebration-photo-booth-hire-melbourne", label: "Cultural celebration photo booths" },
    { href: "/photo-booth-hire-werribee", label: "Photo booth hire in Werribee, Tarneit and Point Cook" },
    { href: "/packages", label: "All photo booth packages" },
  ],
};

export default function EidLanding() {
  return <EventLanding page={PAGE} />;
}
