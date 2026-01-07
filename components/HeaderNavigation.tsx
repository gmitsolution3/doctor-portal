import Container from "./Container";
import Link from "next/link";
import { Button } from "./ui/button";
import { INavItems } from "@/types";
import ActiveLink from "./ActiveLink";

export default function HeaderNavigation() {
  const navItems: INavItems[] = [
    { name: "Home", href: "/" },
    { name: "About Me", href: "/about-me" },
    { name: "My Services", href: "/my-services" },
    { name: "Appointment", href: "/appointment" },
    { name: "Media Gallery", href: "/media-gallery" },
    { name: "Articles", href: "/articles" },
    { name: "Events", href: "/events" },
    { name: "Biography", href: "/biography" },
    { name: "Contact Me", href: "/contact-me" },
  ];

  return (
    <section className="bg-brand-primary">
      <Container>
        <div className="flex items-center justify-between">
          {/* Navbar */}
          <nav>
            <ul className="flex items-center">
              {navItems.map((item) => (
                <li key={item.name}>
                  <ActiveLink href={item.href} name={item.name} />
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA button */}
          <div>
            <Button
              className="bg-white text-primary hover:bg-white"
              size="lg"
            >
              Telemedicine
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
