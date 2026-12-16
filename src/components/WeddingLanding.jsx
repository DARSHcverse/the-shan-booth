import EventLanding from "./EventLanding";
import Link from "next/link";

const PAGE = {
  path: "/weddings",
  title: "Wedding Photo Booth Hire Melbourne from $550 | The Shan Booth",
  description:
    "Wedding photo booths across Melbourne, Geelong and the Surf Coast. Attendant, unlimited prints, online gallery and a printed guest book with 4-hour packages.",
  h1: "Wedding Photo Booth Hire in Melbourne",
  crumb: "Weddings",
  serviceType: "Wedding Photo Booth Hire",
  ctaLabel: "Check your wedding date",
  intro: (
    <>
      Your guests will talk about the speeches, the food and the dance floor. The photo booth is where they make the
      memories they take home. The Shan Booth brings a professional wedding photo booth, a friendly attendant and unlimited prints
      to weddings across Melbourne, Geelong and the Surf Coast.
    </>
  ),
  images: [
    {
      src: "/images/wedding.webp",
      alt: "Bride and groom laughing in the wedding photo booth with a LOVE sign",
      width: 1000,
      height: 672,
    },
    {
      src: "/images/wedding2.webp",
      alt: "Bride holding her bouquet next to the groom with heart props in the photo booth",
      width: 1000,
      height: 672,
    },
  ],
  sections: [
    {
      heading: "Why couples choose us",
      content: (
        <ul className="feature-list">
          <li>
            <strong>A real camera and studio lighting</strong>, so strips look sharp even in a dim reception room
          </li>
          <li>
            <strong>Unlimited prints</strong> designed to match your invitations
          </li>
          <li>
            <strong>A printed guest book</strong> where guests stick in a strip and write you a message
          </li>
          <li>
            <strong>An online gallery and USB</strong> of every photo
          </li>
          <li>
            <strong>A friendly attendant</strong> who sets up, runs the booth and packs down
          </li>
          <li>
            <strong>Free delivery and setup</strong> within 40 km
          </li>
        </ul>
      ),
    },
    {
      heading: "Booking an autumn wedding?",
      content: (
        <p>
          March, April and May are Melbourne's busiest wedding months, and Saturdays go first. Send us your venue and
          timing and we'll confirm availability.
        </p>
      ),
    },
    {
      heading: "Venues and areas",
      content: (
        <>
          <p>
            We cover greater Melbourne, Geelong, the Bellarine, the Mornington Peninsula and the Yarra Valley. Travel
            beyond 40 km is quoted upfront.
          </p>
          <p className="hint-text">
            Planning guides: <Link href="/blog/wedding-photo-booth-ideas">wedding photo booth ideas</Link> ·{" "}
            <Link href="/blog/open-vs-enclosed-photo-booth">open vs enclosed booths</Link> ·{" "}
            <Link href="/blog/photobooth-cost-australia">photo booth price guide</Link>
          </p>
        </>
      ),
    },
  ],
  packages: {
    heading: "Wedding packages",
    hours: [3, 4, 5],
    notes: {
      3: "Unlimited prints, props, a custom strip, an online gallery and an attendant.",
      4: "Adds a printed guest book and a free USB. Our most booked package for weddings.",
      5: "From cocktail hour to the last dance. Enclosed or glam booth and custom backdrops available.",
    },
  },
  faqHeading: "Wedding photo booth FAQs",
  faqs: [
    {
      q: "How many hours do we need?",
      a: "Three to four hours suits most receptions. Start the booth after dinner is served, when guests are relaxed and ready for photos.",
    },
    {
      q: "How much space does the photo booth need?",
      a: "About 3 m x 3 m of flat floor near a power point, indoors or under cover.",
    },
    {
      q: "Can the strips match our theme?",
      a: "Yes. Send us your invitation or your colours and we will design the strip to match, with your names and wedding date.",
    },
    {
      // TODO(Darshan): once a public liability certificate is confirmed, add that we can send it to the venue.
      q: "Does the venue need anything from us?",
      a: "Just the space near a power point and access for setup before guests arrive. Tell us your venue's requirements and we will work directly with their coordinator.",
    },
    {
      q: "When should we book?",
      a: "As soon as your date is set. Autumn Saturdays book out months ahead.",
    },
  ],
  related: [
    { href: "/engagement-party-photo-booth-hire-melbourne", label: "Engagement party photo booth hire" },
    { href: "/cultural-celebration-photo-booth-hire-melbourne", label: "Mehndi, sangeet and cultural celebration photo booths" },
    { href: "/backdrop", label: "Wedding backdrops, including our flower wall" },
    { href: "/packages", label: "All photo booth packages" },
  ],
};

export default function WeddingLanding() {
  return <EventLanding page={PAGE} />;
}
