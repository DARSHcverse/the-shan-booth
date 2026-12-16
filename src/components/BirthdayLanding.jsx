import Link from "next/link";
import EventLanding from "./EventLanding";

const PAGE = {
  path: "/birthday",
  title: "Birthday Photo Booth Hire Melbourne | The Shan Booth",
  description:
    "Birthday photo booths for 18ths, 21sts, kids’ parties & milestones in Melbourne & Geelong. Unlimited prints, fun props & an attendant. From $400.",
  h1: "Birthday Photo Booth Hire in Melbourne",
  crumb: "Birthdays",
  serviceType: "Birthday Party Photo Booth Hire",
  ctaLabel: "Get a birthday quote",
  intro: (
    <>
      Birthdays deserve more than cake. The Shan Booth brings the props, the prints and the laughs to every
      celebration, from a kids' party in the backyard to an <strong>18th</strong>, a <strong>21st</strong> or a big{" "}
      <strong>50th</strong>.
    </>
  ),
  images: [
    {
      src: "/images/joyful-young-man-wearing-party-hat-gestures-call-me-sign-standing-with-smiling-young-girl-wearing-party-hat-holding-birthday-cake-gesturing-call-me-sign-isolated-pink-wall.webp",
      alt: "Two friends in party hats holding a birthday cake against a pink wall",
      width: 1487,
      height: 1040,
    },
    {
      src: "/images/smiling-young-man-wearing-party-hat-surprised-young-girl-holds-hands-together-isolated-pink-wall.webp",
      alt: "Friends in party hats smiling at a birthday celebration",
      width: 1487,
      height: 1040,
    },
  ],
  sections: [
    {
      heading: "18th and 21st birthdays",
      content: (
        <>
          <p>
            The two big ones get their own pages, with package advice, ideas and answers for parents and party hosts.
          </p>
          <ul className="feature-list">
            <li>
              <Link href="/18th-birthday-photo-booth-hire-melbourne">18th birthday photo booth hire</Link>: home
              parties and halls, a strip with the name and "18", and an attendant all night
            </li>
            <li>
              <Link href="/21st-birthday-photo-booth-hire-melbourne">21st birthday photo booth hire</Link>: themed
              strips, backdrops and a guest book for speeches night
            </li>
          </ul>
        </>
      ),
    },
    {
      heading: "Milestone birthdays: 30th to 60th",
      content: (
        <ul className="feature-list">
          <li>
            <strong>Strips with the name and age</strong> in your party colours
          </li>
          <li>
            <strong>The enclosed booth</strong> gets even shy guests involved
          </li>
          <li>
            <strong>A printed guest book</strong> with the 4-hour package, full of messages from the night
          </li>
          <li>
            <strong>Surprise parties</strong>: we set up before the guest of honour arrives
          </li>
        </ul>
      ),
    },
    {
      heading: "Kids' parties",
      content: (
        <p>
          A 2-hour open booth with big, colourful props is plenty for most kids' parties, and the photo strip makes a
          great party favour. The attendant stays for the whole booking, and Sweet 16s are popular too. For holiday
          programs and community events, see our <Link href="/school-holiday">school holiday photo booths</Link>.
          More ideas by age are in our{" "}
          <Link href="/blog/birthday-photo-booth-ideas">birthday photo booth ideas guide</Link>.
        </p>
      ),
    },
    {
      heading: "Service areas",
      content: (
        <ul className="areas-list">
          <li>Melbourne metro & suburbs</li>
          <li>
            <Link href="/photoboothhiregeelong">Geelong & Grovedale</Link>
          </li>
          <li>Werribee & Tarneit</li>
        </ul>
      ),
    },
  ],
  packages: {
    heading: "Birthday packages",
    hours: [2, 3, 4],
    notes: {
      2: "Great for kids' parties and home parties: unlimited photos and prints, props, a custom strip and an attendant.",
      3: "Our most popular choice for 18ths and 21sts. Adds extra prints and an online gallery.",
      4: "For big milestone parties. Adds a printed guest book and a free USB of every photo.",
    },
  },
  faqHeading: "Birthday photo booth FAQs",
  faqs: [
    {
      q: "Should we choose an open or enclosed booth?",
      a: "The open booth fits big groups and suits a party crowd. The enclosed booth is more private, which shy guests and late-night crowds love. Both are the same price.",
    },
    {
      q: "Can we add a guest book?",
      a: "Yes. A printed guest book comes with the 4-hour and 5-hour packages. Guests stick in a strip and write a message for the birthday guest.",
    },
    {
      q: "How much space does the booth need?",
      a: "About 3 m x 3 m of flat floor near a power point, indoors or under cover outdoors.",
    },
    {
      q: "Can you set up at a restaurant, bar or hall?",
      a: "Yes. We set up at homes, community halls, function rooms, restaurants and bars across Melbourne and Geelong. Let us know the venue and we will check the space and power with them.",
    },
    {
      q: "When should we book?",
      a: "As soon as you have a date. Saturdays go first, so four to eight weeks ahead is ideal.",
    },
  ],
  related: [
    { href: "/18th-birthday-photo-booth-hire-melbourne", label: "18th birthday photo booth hire" },
    { href: "/21st-birthday-photo-booth-hire-melbourne", label: "21st birthday photo booth hire" },
    { href: "/packages", label: "All photo booth packages" },
  ],
};

export default function BirthdayLanding() {
  return <EventLanding page={PAGE} />;
}
