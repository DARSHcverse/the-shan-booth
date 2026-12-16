import EventLanding from "./EventLanding";
import Link from "next/link";

const PAGE = {
  path: "/engagement-party-photo-booth-hire-melbourne",
  title: "Engagement Party Photo Booth Hire Melbourne | The Shan Booth",
  description:
    "Engagement party photo booths in Melbourne with custom strips, a guest book for messages and unlimited prints, at home or your venue. 3 hours from $550.",
  h1: "Engagement Party Photo Booth Hire in Melbourne",
  crumb: "Engagement parties",
  serviceType: "Engagement Party Photo Booth Hire",
  ctaLabel: "Get an engagement party quote",
  intro: (
    <>
      You said yes. Now celebrate with everyone who made it happen. A photo booth gets both families mixing, and you
      go home with a strip from every guest.
    </>
  ),
  images: [
    {
      src: "/images/wedding2.webp",
      alt: "Engaged couple posing with heart and lips props in the photo booth",
      width: 1000,
      height: 672,
    },
    {
      src: "/images/glam.webp",
      alt: "Black and white glam booth photo of a couple holding a party balloon",
      width: 1400,
      height: 932,
    },
  ],
  sections: [
    {
      heading: "What's included",
      content: (
        <ul className="feature-list">
          <li>
            <strong>A custom strip</strong> with your names and the date
          </li>
          <li>
            <strong>Unlimited prints</strong>, plus an online gallery with 3 hours or more
          </li>
          <li>
            <strong>A guest book</strong> where guests stick in a strip and write you a message (4 and 5 hours)
          </li>
          <li>
            <strong>Props, a backdrop and an attendant</strong> who sets up, runs the booth and packs down
          </li>
        </ul>
      ),
    },
    {
      heading: "Planning the wedding too?",
      content: (
        <p>
          Many couples use the engagement party to try the booth before the big day. If you love it, we can bring the
          same booth, strip style and backdrop to your <Link href="/weddings">wedding</Link>. Browse our{" "}
          <Link href="/backdrop">backdrops</Link> to find the look you want.
        </p>
      ),
    },
  ],
  packages: { heading: "Engagement party packages", hours: [3, 4, 5] },
  faqHeading: "Engagement party photo booth FAQs",
  faqs: [
    {
      q: "Can the photo booth be set up at home?",
      a: "Yes. We set up in living rooms, garages and backyards. We need about 3 m x 3 m of flat floor near a power point, under cover if it is outdoors.",
    },
    {
      q: "Can the strip match our invitation?",
      a: "Yes. Send us your invitation or your colours and we will design the strip to match, with your names and the date.",
    },
    {
      q: "How soon should we book?",
      a: "As soon as you have a date. Weekends from January to April go quickly because they follow the holiday proposal season.",
    },
  ],
  related: [
    { href: "/weddings", label: "Wedding photo booth hire" },
    { href: "/21st-birthday-photo-booth-hire-melbourne", label: "21st birthday photo booth hire" },
    { href: "/backdrop", label: "Photo booth backdrops" },
  ],
};

export default function EngagementLanding() {
  return <EventLanding page={PAGE} />;
}
