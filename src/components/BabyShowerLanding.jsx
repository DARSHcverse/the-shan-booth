import EventLanding from "./EventLanding";

const PAGE = {
  path: "/baby-shower-photo-booth-hire-melbourne",
  title: "Baby Shower Photo Booth Hire Melbourne | The Shan Booth",
  description:
    "Baby shower and gender reveal photo booths in Melbourne. Soft pastel strips, props, unlimited prints and a guest book option for messages to the parents-to-be.",
  h1: "Baby Shower Photo Booth Hire in Melbourne",
  crumb: "Baby showers",
  serviceType: "Baby Shower Photo Booth Hire",
  ctaLabel: "Get a baby shower quote",
  intro: (
    <>
      A baby shower is a gentle, happy afternoon with the people who matter most. A photo booth gives every guest a
      keepsake and leaves the parents-to-be with a strip and a message from everyone who came.
    </>
  ),
  images: [
    {
      src: "/images/coperateimg.webp",
      alt: "Two friends in a party hat and novelty glasses having fun with photo booth props",
      width: 684,
      height: 456,
    },
    {
      src: "/images/whitebackdrop.webp",
      alt: "Soft white draped photo booth backdrop for a baby shower",
      width: 1024,
      height: 1024,
    },
  ],
  sections: [
    {
      heading: "What's included",
      content: (
        <ul className="feature-list">
          <li>
            <strong>Pastel or neutral strips</strong> with the baby's name or "Oh baby"
          </li>
          <li>
            <strong>Props and a backdrop</strong> to suit the day
          </li>
          <li>
            <strong>Unlimited prints</strong> for every guest
          </li>
          <li>
            <strong>A guest book of advice</strong> with 4-hour bookings, where guests stick in a strip and write a message
          </li>
          <li>
            <strong>An attendant</strong> who sets up, runs the booth and packs down
          </li>
        </ul>
      ),
    },
    {
      heading: "Gender reveals",
      content: (
        <p>
          Planning a reveal? Tell us privately and we'll design a strip that stays secret until the moment, so the
          first prints after the reveal carry the news.
        </p>
      ),
    },
    {
      heading: "Daytime friendly",
      content: (
        <p>
          Most showers run in the afternoon, so 2 or 3 hours is plenty. We set up at home, in a café or function room,
          or in the backyard under cover. All we need is about 3 m x 3 m of flat floor near a power point.
        </p>
      ),
    },
  ],
  packages: {
    heading: "Baby shower packages",
    hours: [2, 3, 4],
    notes: {
      2: "Plenty for most afternoon showers: unlimited photos and prints, props, a custom strip and an attendant.",
      3: "For a bigger group or a longer afternoon. Adds extra prints and an online gallery.",
      4: "Adds the printed guest book of messages for the parents-to-be, plus a free USB of every photo.",
    },
  },
  faqHeading: "Baby shower photo booth FAQs",
  faqs: [
    {
      q: "Is 2 hours enough?",
      a: "For most baby showers, yes. Two hours gives every guest time for a few strips. Choose 3 hours for a bigger group or a longer afternoon.",
    },
    {
      q: "Can we keep the gender reveal a surprise?",
      a: "Yes. Only the person who books needs to know. We keep the reveal strip design hidden until the moment you choose.",
    },
    {
      q: "Can you set up at home?",
      a: "Yes. We set up in living rooms, patios and backyards, as long as the spot is flat, under cover and near a power point.",
    },
  ],
  related: [
    { href: "/birthday", label: "Birthday party photo booths" },
    { href: "/engagement-party-photo-booth-hire-melbourne", label: "Engagement party photo booth hire" },
    { href: "/packages", label: "All photo booth packages" },
  ],
};

export default function BabyShowerLanding() {
  return <EventLanding page={PAGE} />;
}
