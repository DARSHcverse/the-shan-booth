import EventLanding from "./EventLanding";

const PAGE = {
  path: "/lunar-new-year-photo-booth-hire-melbourne",
  title: "Lunar New Year Photo Booth Hire Melbourne | The Shan Booth",
  description:
    "Photo booths for Lunar New Year dinners, community events and corporate celebrations in Melbourne. Red and gold strips with greetings in your language.",
  h1: "Lunar New Year Photo Booth Hire in Melbourne",
  crumb: "Lunar New Year",
  serviceType: "Lunar New Year Photo Booth Hire",
  ctaLabel: "Get a Lunar New Year quote",
  intro: (
    <>
      Lunar New Year 2027 begins on <strong>Saturday 6 February</strong>. Celebrate with family, community or your
      team, and give every guest a red and gold keepsake to take home.
    </>
  ),
  images: [
    {
      src: "/images/hero-banner.webp",
      alt: "A large group of friends posing together with props in our open photo booth",
      width: 3600,
      height: 2400,
    },
    {
      src: "/images/inclusivepack.webp",
      alt: "Guests in hats and glasses pulling faces in front of the photo booth camera",
      width: 2700,
      height: 1800,
    },
  ],
  sections: [
    {
      heading: "What's included",
      content: (
        <ul className="feature-list">
          <li>
            <strong>Bilingual strips</strong> with greetings in Chinese, Vietnamese or Korean alongside English
          </li>
          <li>
            <strong>Red and gold props and backdrop</strong> to suit the occasion
          </li>
          <li>
            <strong>Unlimited prints</strong> so every guest leaves with a strip
          </li>
          <li>
            <strong>An attendant</strong> who keeps the queue moving at big events
          </li>
          <li>
            <strong>Every photo afterwards</strong>, easy to share with family overseas
          </li>
        </ul>
      ),
    },
    {
      heading: "Who books us for Lunar New Year",
      content: (
        <p>
          Family reunion dinners, restaurants, community associations, schools and corporate teams. Whether it is
          thirty relatives at home or a few hundred guests in a function room, we set up, run the booth and pack down
          so you can enjoy the night.
        </p>
      ),
    },
  ],
  packages: { heading: "Lunar New Year packages", hours: [2, 3, 4, 5] },
  faqHeading: "Lunar New Year photo booth FAQs",
  faqs: [
    {
      q: "Can the photo strip be bilingual?",
      a: "Yes. Send us your greeting in Chinese, Vietnamese or Korean and we will design the strip with it alongside English, in red and gold or your own colours.",
    },
    {
      q: "Can you handle 200 or more guests?",
      a: "Yes. For big community or corporate events we suggest 4 or 5 hours, and our attendant keeps the line moving so everyone gets a turn.",
    },
    {
      q: "Which dates book first?",
      a: "The weekends of 6 and 13 February 2027 go first. Send us your date and venue early and we will confirm availability.",
    },
    {
      q: "Do you set up at restaurants and community halls?",
      a: "Yes. We need about 3 m x 3 m of flat floor near a power point, and we arrive early to set up before your guests do.",
    },
  ],
  related: [
    { href: "/corporate-events", label: "Corporate event photo booth hire" },
    { href: "/valentines-day-photo-booth-hire-melbourne", label: "Valentine's Day photo booth hire" },
    { href: "/cultural-celebration-photo-booth-hire-melbourne", label: "Cultural celebration photo booths" },
  ],
};

export default function LunarNewYearLanding() {
  return <EventLanding page={PAGE} />;
}
