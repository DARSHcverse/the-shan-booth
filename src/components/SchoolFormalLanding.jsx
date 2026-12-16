import Link from "next/link";
import EventLanding from "./EventLanding";

const PAGE = {
  path: "/school-formal-photo-booth-hire-melbourne",
  title: "School Formal Photo Booth Hire Melbourne | The Shan Booth",
  // Brief's meta mentioned "WWCC-checked attendants"; left out until Darshan confirms.
  description:
    "Year 10 and Year 12 formal photo booths in Melbourne. School-branded strips, unlimited prints, an attendant all night and an online gallery. From $400.",
  h1: "School Formal Photo Booth Hire in Melbourne",
  crumb: "School formals",
  serviceType: "School Formal Photo Booth Hire",
  ctaLabel: "Get a formal quote",
  intro: (
    <>
      Formals are the night students have planned for all year. We make the photo booth easy for staff and the
      highlight for students.
    </>
  ),
  images: [
    {
      src: "/images/boothimg7.webp",
      alt: "Black and white photo of three friends dressed up for a formal, posing in front of a tinsel backdrop",
      width: 4867,
      height: 3245,
    },
    {
      src: "/images/gradbooth.webp",
      alt: "Student in a graduation gown and cap celebrating in the photo booth",
      width: 840,
      height: 560,
    },
  ],
  sections: [
    {
      heading: "Built for schools",
      content: (
        <>
          <ul className="feature-list">
            <li>
              <strong>Strips with your school crest,</strong> year level and date
            </li>
            <li>
              <strong>Formal backdrops and tasteful props</strong>
            </li>
            <li>
              <strong>Unlimited prints</strong> for every student
            </li>
            <li>
              <strong>An online gallery</strong> the school can share with students and families
            </li>
            <li>
              <strong>An invoice sent to the school office</strong>
            </li>
          </ul>
          {/* TODO(Darshan): once confirmed, add "Our attendants hold a current Working with Children Check." */}
          {/* TODO(Darshan): once confirmed, add "We can send our public liability certificate to the school and venue." */}
        </>
      ),
    },
    {
      heading: "Formals all year",
      content: (
        <p>
          Mid-year Year 12 formals run from May to August, and end-of-year formals from October to December. Friday
          and Saturday nights go first, so book as soon as the venue is locked in. Running a deb ball as well? See our{" "}
          <Link href="/debutante-ball-photo-booth-hire-melbourne">debutante ball photo booths</Link>.
        </p>
      ),
    },
    {
      heading: "Graduations too",
      content: (
        <p>
          We also bring the booth to Grade 6 and Year 12 graduations, with strips that carry the school name and year.
          See our <Link href="/graduation">graduation photo booths</Link>.
        </p>
      ),
    },
  ],
  packages: {
    heading: "School formal packages",
    hours: [2, 3, 4],
  },
  faqHeading: "School formal photo booth FAQs",
  faqs: [
    {
      q: "Can you match our formal theme?",
      a: "Yes. Tell us the theme and colours and we'll design the strip to match, with the school crest and date.",
    },
    {
      q: "Can students get digital copies?",
      a: "Yes. With 3-hour and longer packages, every photo goes into an online gallery the school can share with students and families. Shorter bookings include every photo on USB.",
    },
    {
      q: "How far ahead should we book?",
      a: "As soon as the venue and date are set. Friday and Saturday nights in formal season book out first.",
    },
  ],
  related: [
    { href: "/debutante-ball-photo-booth-hire-melbourne", label: "Debutante ball photo booth hire" },
    { href: "/graduation", label: "Graduation photo booths" },
    { href: "/packages", label: "All photo booth packages" },
  ],
};

export default function SchoolFormalLanding() {
  return <EventLanding page={PAGE} />;
}
