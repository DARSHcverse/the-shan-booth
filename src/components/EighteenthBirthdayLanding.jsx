import EventLanding from "./EventLanding";

const PAGE = {
  path: "/18th-birthday-photo-booth-hire-melbourne",
  title: "18th Birthday Photo Booth Hire Melbourne | The Shan Booth",
  description:
    "Photo booth hire for 18th birthdays in Melbourne. Unlimited prints, props, a custom strip with the name and an attendant all night. 3 hours from $560.",
  h1: "18th Birthday Photo Booth Hire in Melbourne",
  crumb: "18th birthdays",
  serviceType: "18th Birthday Photo Booth Hire",
  ctaLabel: "Get an 18th birthday quote",
  intro: (
    <>
      Turning 18 is a big one, and the photo booth is the part everyone remembers. Friends pile in with props, take
      home their strips, and the birthday guest gets every photo afterwards.
    </>
  ),
  images: [
    {
      src: "/images/boothimg2.webp",
      alt: "Friends in heart-shaped glasses posing in front of a colourful fringe backdrop",
      width: 3360,
      height: 2240,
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
      heading: "What's included",
      content: (
        <ul className="feature-list">
          <li>
            <strong>An open, glam or enclosed booth</strong> run by an attendant
          </li>
          <li>
            <strong>Unlimited prints</strong> for every guest
          </li>
          <li>
            <strong>A custom strip</strong> with the name, "18" and your party colours
          </li>
          <li>
            <strong>A big box of props</strong>
          </li>
          <li>
            <strong>Every photo afterwards</strong> on USB or in an online gallery
          </li>
        </ul>
      ),
    },
    {
      heading: "Home, hall or venue",
      content: (
        <p>
          We set up in backyards, garages, community halls, function rooms and restaurants. All we need is about 3 m x
          3 m of flat floor near a power point, under cover if the party is outdoors.
        </p>
      ),
    },
    {
      heading: "Easy for parents",
      content: (
        <>
          <p>
            Our props are age-appropriate, and the attendant stays for the whole booking, so the booth runs itself
            while you look after the party.
          </p>
          {/* TODO(Darshan): once confirmed, add "Our attendants hold a current Working with Children Check." */}
        </>
      ),
    },
  ],
  packages: {
    heading: "18th birthday packages",
    hours: [2, 3, 4],
    notes: {
      2: "Great for home parties: unlimited photos and prints, props, a custom strip and an attendant.",
      3: "Our most popular choice for 18ths. Adds extra prints and an online gallery.",
      4: "For big parties. Adds a printed guest book and a free USB of every photo.",
    },
  },
  faqHeading: "18th birthday photo booth FAQs",
  faqs: [
    {
      q: "Can the photo booth go outside?",
      a: "Yes, as long as it is under cover on flat ground and near a power point. A patio, verandah or marquee works well.",
    },
    {
      q: "Do guests get their own prints?",
      a: "Yes. Prints are unlimited, so every guest can take home their own strips, and the birthday guest gets every photo afterwards.",
    },
    {
      q: "Is an attendant there all night?",
      a: "Yes. The attendant sets up, runs the booth for the whole booking and packs down at the end.",
    },
    {
      q: "How early should we book?",
      a: "Four to eight weeks ahead is ideal. Saturdays go first, so book as soon as you have a date.",
    },
  ],
  related: [
    { href: "/21st-birthday-photo-booth-hire-melbourne", label: "21st birthday photo booth hire" },
    { href: "/birthday", label: "Birthday party photo booths for every age" },
    { href: "/school-formal-photo-booth-hire-melbourne", label: "School formal photo booth hire" },
  ],
};

export default function EighteenthBirthdayLanding() {
  return <EventLanding page={PAGE} />;
}
