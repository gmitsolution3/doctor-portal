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
    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-4">
      {/* Logo and Description Section */}
      <div className="lg:basis-2/5">
        {/* Footer Logo */}
        <div className="mb-5 md:mb-7">
          <Link href="/">
            <Image
              height={150}
              width={150}
              src="/static/images/logo.png"
              alt="Footer Logo"
              className="w-24 md:w-32 lg:w-38"
              priority
            />
          </Link>
        </div>

        {/* Description */}
        <div>
          <p className="text-paragraph-secondary text-sm md:text-base max-w-md">
            Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's
            standard dummy text ever since the 1500s.
          </p>
        </div>
      </div>

      {/* Navigation Links Section */}
      <div className="lg:basis-4/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-3">
        {/* Main Menu */}
        <div>
          <h3 className="text-heading-primary font-semibold text-base md:text-lg mb-4 md:mb-5">
            Main Menu
          </h3>
          <ul className="text-paragraph-secondary text-sm md:text-base space-y-2 md:space-y-3">
            {menuitems.map((item, i) => (
              <li key={i}>
                <Link 
                  href="/"
                  className="hover:text-brand-primary transition-colors duration-200 inline-block"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Articles */}
        <div>
          <h3 className="text-heading-primary font-semibold text-base md:text-lg mb-4 md:mb-5">
            Footer Articles
          </h3>
          <ul className="text-paragraph-secondary text-sm md:text-base space-y-2 md:space-y-3">
            {articles.map((item, i) => (
              <li key={i}>
                <Link 
                  href="/"
                  className="hover:text-brand-primary transition-colors duration-200 inline-block"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Solutions */}
        <div>
          <h3 className="text-heading-primary font-semibold text-base md:text-lg mb-4 md:mb-5">
            Solutions
          </h3>
          <ul className="text-paragraph-secondary text-sm md:text-base space-y-2 md:space-y-3">
            {solutions.map((item, i) => (
              <li key={i}>
                <Link 
                  href="/"
                  className="hover:text-brand-primary transition-colors duration-200 inline-block"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Articles */}
        <div>
          <h3 className="text-heading-primary font-semibold text-base md:text-lg mb-4 md:mb-5">
            Legal Articles
          </h3>
          <ul className="text-paragraph-secondary text-sm md:text-base space-y-2 md:space-y-3">
            {legalArticles.map((item, i) => (
              <li key={i}>
                <Link 
                  href="/"
                  className="hover:text-brand-primary transition-colors duration-200 inline-block"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}