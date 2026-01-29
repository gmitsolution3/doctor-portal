"use client";

import { useState } from "react";
import Container from "../reusable/Container";
import { Button } from "../ui/button";
import { INavItems } from "@/types";
import ActiveLink from "../reusable/ActiveLink";
import MobileMenu from "./MobileMenu";
import { Menu, X, Calendar } from "lucide-react";
import Link from "next/link";

export default function HeaderNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: INavItems[] = [
    { name: "Home", href: "/" },
    { name: "About Me", href: "/about-me" },
    { name: "My Services", href: "/my-services" },
    { name: "Appointment", href: "/appointment" },
    { name: "Articles", href: "/articles" },
    { name: "Biography", href: "/about-me" },
    { name: "Contact Me", href: "/contact-me" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <section className="bg-brand-primary py-1 lg:py-0">
        <Container>
          <div className="flex items-center justify-between">
            {/* Desktop Navbar */}
            <nav className="hidden lg:block">
              <ul className="flex items-center">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <ActiveLink href={item.href} name={item.name} />
                  </li>
                ))}
              </ul>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-md transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}
            </button>

            {/* CTA button */}
            <div className="ml-auto">
              <Link href="/appointment/online">
                <Button
                  className="bg-white text-primary hover:bg-white/90 transition-colors hidden lg:block"
                  size="lg"
                >
                  Online Consultancy
                </Button>
              </Link>

              <Link href="/appointment/online">
                <Button
                  className="bg-white text-primary hover:bg-white/90 transition-colors hidden md:inline-flex lg:hidden "
                  size="default"
                >
                  Online Cnsultancy
                </Button>
              </Link>

               <Link href="/appointment/online">
              <Button
                className="bg-white text-primary hover:bg-white/90 transition-colors inline-flex md:hidden lg:hidden "
                size="icon"
              >
                <span>
                  <Calendar />
                </span>
              </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={navItems}
      />
    </>
  );
}
