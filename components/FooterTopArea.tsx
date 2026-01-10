import Link from "next/link";
import Image from "next/image";

const menuitems = [
  "About me",
  "Publications",
  "Media Gallery",
  "Services",
  "Articles",
  "Events",
  "Tele-Medicine",
];

const articles = [
  "Lorem Ipsum Set Amet",
  "Lorem Ipsum Set Amet",
  "Lorem Ipsum Set Amet",
  "Lorem Ipsum Set Amet",
  "Lorem Ipsum Set Amet",
];

const solutions = [
  "solution - 01",
  "solution - 02",
  "solution - 03",
  "solution - 04",
];

const legalArticles = [
  "Privacy Policy",
  "Terms & Conditions",
  "Cookie Policy",
  "Data Security Policy",
  "Compliance (e.g., GDPR, ISO)",
];

export default function FooterNavigation() {
  return (
    <div className="flex items-start justify-between">
      <div className="basis-2/5">
        {/* Footer Logo */}
        <div className="mb-7">
          <Link href="/">
            <Image
              height={150}
              width={150}
              src="/static/images/logo.png"
              alt="Header Logo"
              className="w-24 md:w-32 lg:w-38"
              priority
            />
          </Link>
        </div>

        {/* Description */}
        <div>
          <p className="text-paragraph-secondary max-w-4/5">
            Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's
            standard dummy text ever since the 1500s.
          </p>
        </div>
      </div>

      <div className="basis-4/5 grid grid-cols-4 gap-3">
        {/* Footer Menu */}
        <div>
          <h3 className="text-heading-primary font-semibold text-lg mb-5">
            Main Menu
          </h3>
          <ul className="text-paragraph-secondary space-y-3">
            {menuitems.map((item, i) => (
              <li key={i}>
                <Link href="/">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Menu */}
        <div>
          <h3 className="text-heading-primary font-semibold text-lg mb-5">
            Footer Articles
          </h3>
          <ul className="text-paragraph-secondary space-y-3">
            {articles.map((item, i) => (
              <li key={i}>
                <Link href="/">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Solutions */}
        <div>
          <h3 className="text-heading-primary font-semibold text-lg mb-5">
            Solutions
          </h3>
          <ul className="text-paragraph-secondary space-y-3">
            {solutions.map((item, i) => (
              <li key={i}>
                <Link href="/">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Articles */}
        <div>
          <h3 className="text-heading-primary font-semibold text-lg mb-5">
            Legal Articles
          </h3>
          <ul className="text-paragraph-secondary space-y-3">
            {legalArticles.map((item, i) => (
              <li key={i}>
                <Link href="/">{item}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
