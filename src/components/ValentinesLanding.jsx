import EventLanding from "./EventLanding";
import Link from "next/link";

const PAGE = {
  path: "/valentines-day-photo-booth-hire-melbourne",
  title: "Valentine's Day Photo Booth Hire Melbourne | The Shan Booth",
  description:
    "Photo booth hire for Valentine's Day events in Melbourne: restaurants, bars, venues and Galentine's parties. Red and pink strips, props and unlimited prints.",
  h1: "Valentine's Day Photo Booth Hire in Melbourne",
  crumb: "Valentine's Day",
  serviceType: "Valentine's Day Photo Booth Hire",
  ctaLabel: "Get a Valentine's quote",
  intro: (
    <>
      Valentine's Day 2027 falls on <strong>Sunday 14 February</strong>, so the whole weekend is busy. A photo booth
      gives couples and friends something to do together and a printed keepsake to take home.
    </>
  ),
  images: [
    {
      src: "/images/wedding.webp",
      alt: "A couple laughing in the photo booth with a LOVE sign and heart props",
      width: 1000,
      height: 672,
    },
    {
      src: "/images/flowerbackdrop.webp",
      alt: "Pink and white rose flower wall photo booth backdrop",
      width: 1024,
      height: 1024,
    },
  ],
  sections: [
    {
      heading: "Who books us for Valentine's Day",
      content: (
        <ul className="feature-list">
          <li>Restaurants and bars running a Valentine's night</li>
          <li>Wedding and event venues hosting a Valentine's dinner</li>
          <li>Shopping centres and brands running an activation</li>
          <li>Galentine's and friends' parties</li>
          <li>Proposals, with a surprise strip that asks the question</li>
        </ul>
      ),
    },
    {
      heading: "What's included",
      content: (
        <ul className="feature-list">
          <li>
            <strong>Themed strips</strong> in red, pink or gold, with your venue logo if you like
          </li>
          <li>
            <strong>Heart props and a romantic backdrop</strong>, such as our{" "}
            <Link href="/backdrop">flower wall</Link>
          </li>
          <li>
            <strong>Unlimited prints</strong> for every couple and group
          </li>
          <li>
            <strong>Every photo afterwards</strong> to share on your socials
          </li>
        </ul>
      ),
    },
  ],
  packages: { heading: "Valentine's Day packages", hours: [2, 3, 4] },
  faqHeading: "Valentine's Day photo booth FAQs",
  faqs: [
    {
      q: "Can the photo strip carry our venue logo?",
      a: "Yes. Send us your logo and colours and we will design a Valentine's strip around them, so every print your guests take home shows your venue.",
    },
    {
      q: "Can we run the booth over two nights?",
      a: "Yes. Many venues run Friday 12 and Saturday 13 February as well as the Sunday. Tell us which nights and hours you need and we will quote each one.",
    },
    {
      q: "How much space does the booth need in a restaurant?",
      a: "About 3 m x 3 m of flat floor near a power point. A corner near the bar or entrance works well, and we will work around your tables.",
    },
    {
      q: "How far ahead should venues book?",
      a: "By mid-January. Valentine's weekend is one of the busiest weekends of the year, so earlier is better.",
    },
  ],
  related: [
    { href: "/engagement-party-photo-booth-hire-melbourne", label: "Engagement party photo booth hire" },
    { href: "/corporate-events", label: "Corporate event and brand activation photo booths" },
    { href: "/lunar-new-year-photo-booth-hire-melbourne", label: "Lunar New Year photo booth hire" },
  ],
};

export default function ValentinesLanding() {
  return <EventLanding page={PAGE} />;
}
