import EventLanding from "./EventLanding";

const PAGE = {
  path: "/club-presentation-night-photo-booth-hire-melbourne",
  title: "Club Presentation Night Photo Booth Hire | The Shan Booth",
  description:
    "Photo booths for cricket, footy, netball and soccer club presentation nights in Melbourne. Club logo strips, unlimited prints and an attendant all night.",
  h1: "Presentation Night Photo Booth Hire for Sports Clubs",
  crumb: "Club presentation nights",
  serviceType: "Presentation Night Photo Booth Hire",
  ctaLabel: "Get a club quote",
  intro: (
    <>
      Presentation night is when the whole club celebrates the season. A photo booth gets players, partners, coaches
      and volunteers into the same shot, and everyone takes home a strip with the club logo.
    </>
  ),
  images: [
    {
      src: "/images/hero-banner.webp",
      alt: "Big group of club mates in hats and sunglasses squeezing into one photo booth shot",
      width: 3600,
      height: 2400,
    },
    {
      src: "/images/boothimg4.webp",
      alt: "Three friends in a sombrero, cowboy hat and pink wig posing in front of a tinsel backdrop",
      width: 2800,
      height: 1867,
    },
  ],
  sections: [
    {
      heading: "When clubs book",
      content: (
        <p>
          Cricket presentation nights run from March to May, and winter sports like footy, netball and soccer hold
          theirs in August and September. Club rooms and function venues get busy on those weekends, so lock in the
          booth when you lock in the venue.
        </p>
      ),
    },
    {
      heading: "What's included",
      content: (
        <>
          <ul className="feature-list">
            <li>
              <strong>Strips with your club logo</strong> and the season
            </li>
            <li>
              <strong>Unlimited prints</strong> for players, families and sponsors
            </li>
            <li>
              <strong>Team photos for the club's socials</strong>, with every photo afterwards
            </li>
            <li>
              <strong>An attendant</strong> for the whole booking
            </li>
            <li>
              <strong>An invoice to the club treasurer</strong>
            </li>
          </ul>
          {/* TODO(Darshan): once confirmed, add for junior nights: "Our attendants hold a current Working with Children Check." */}
        </>
      ),
    },
  ],
  packages: {
    heading: "Presentation night packages",
    hours: [2, 3, 4],
  },
  faqHeading: "Presentation night photo booth FAQs",
  faqs: [
    {
      q: "Can juniors and seniors share one booking?",
      a: "Yes. If the junior and senior presentations run back to back at the same venue, one longer booking covers both.",
    },
    {
      q: "Can the strip show the club logo?",
      a: "Yes. Send us the logo and colours and we'll design the strip with the club name and season.",
    },
    {
      q: "How do clubs pay?",
      a: "By invoice and bank transfer. We send the invoice to the club treasurer.",
    },
  ],
  related: [
    { href: "/corporate-events", label: "Corporate event photo booths" },
    { href: "/21st-birthday-photo-booth-hire-melbourne", label: "21st birthday photo booth hire" },
    { href: "/packages", label: "All photo booth packages" },
  ],
};

export default function ClubPresentationLanding() {
  return <EventLanding page={PAGE} />;
}
