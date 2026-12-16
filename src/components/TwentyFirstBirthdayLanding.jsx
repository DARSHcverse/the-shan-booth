import EventLanding from "./EventLanding";
import Link from "next/link";

const PAGE = {
  path: "/21st-birthday-photo-booth-hire-melbourne",
  title: "21st Birthday Photo Booth Hire Melbourne | The Shan Booth",
  description:
    "Make the 21st one to remember. Melbourne photo booth hire with unlimited prints, custom strips, props, a guest book option and an attendant. From $400.",
  h1: "21st Birthday Photo Booth Hire in Melbourne",
  crumb: "21st birthdays",
  serviceType: "21st Birthday Photo Booth Hire",
  ctaLabel: "Get a 21st birthday quote",
  intro: (
    <>
      A 21st only happens once. A photo booth gets every guest involved, from school friends to grandparents, and
      everyone leaves with a strip.
    </>
  ),
  images: [
    {
      src: "/images/glam.webp",
      alt: "Black and white glam booth photo of two friends holding a party balloon",
      width: 1400,
      height: 932,
    },
    {
      src: "/images/boothimg7.webp",
      alt: "Friends in party outfits posing in front of a silver tinsel backdrop",
      width: 4867,
      height: 3245,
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
            <strong>A custom strip</strong> with the name, "21" and your party colours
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
      heading: "Make it yours",
      content: (
        <p>
          Match the strip to your theme, whether that is black and gold, pastel or neon, and add a backdrop from our{" "}
          <Link href="/backdrop">backdrop range</Link>. Choose the <Link href="/open-booth">open booth</Link> for big group shots,
          or the <Link href="/enclosed-booth">enclosed booth</Link> for something more private that is great late at night.
        </p>
      ),
    },
    {
      heading: "Other milestone birthdays",
      content: (
        <p>
          The same packages suit 30ths, 40ths, 50ths and 60ths. See our{" "}
          <Link href="/birthday">birthday photo booth hire</Link> page for parties of every age.
        </p>
      ),
    },
  ],
  packages: {
    heading: "21st birthday packages",
    hours: [2, 3, 4],
    notes: {
      3: "Our most popular choice for 21sts. Adds extra prints and an online gallery.",
      4: "Adds a printed guest book, a great keepsake for speeches night, plus a free USB.",
    },
  },
  faqHeading: "21st birthday photo booth FAQs",
  faqs: [
    {
      q: "Should we choose an open or enclosed booth for a 21st?",
      a: "The open booth fits big groups and suits a party crowd. The enclosed booth is more private, which guests love late at night. Both are the same price.",
    },
    {
      q: "Can we add a guest book?",
      a: "Yes. A printed guest book comes with the 4-hour and 5-hour packages. Guests stick in a strip and write a message, so you have a keepsake from the night.",
    },
    {
      q: "How much space does the booth need?",
      a: "About 3 m x 3 m of flat floor near a power point, indoors or under cover outdoors.",
    },
    {
      q: "Can you set up at a restaurant or bar?",
      a: "Yes. We set up in function rooms, restaurants and bars across Melbourne. Let us know the venue and we will check the space and power with them.",
    },
    {
      q: "When should we book?",
      a: "As soon as your date is set. Saturdays go first, so four to eight weeks ahead is ideal.",
    },
  ],
  related: [
    { href: "/18th-birthday-photo-booth-hire-melbourne", label: "18th birthday photo booth hire" },
    { href: "/engagement-party-photo-booth-hire-melbourne", label: "Engagement party photo booth hire" },
    { href: "/packages", label: "All photo booth packages" },
  ],
};

export default function TwentyFirstBirthdayLanding() {
  return <EventLanding page={PAGE} />;
}
