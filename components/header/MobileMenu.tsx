"use client";

import { useEffect } from "react";
import { INavItems } from "@/types";
import ActiveLink from "../reusable/ActiveLink";
import { socialData } from "@/data/socialData";
import { X } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: INavItems[];
}

export default function MobileMenu({
  isOpen,
  onClose,
  navItems,
}: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-full sm:w-80 bg-white z-50 lg:hidden transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="h-full overflow-y-auto">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-brand-primary mb-6 flex items-center justify-between">
              Menu{" "}
              <span onClick={onClose}>
                <X />
              </span>
            </h2>

            <ul className="space-y-1">
              {navItems.map((item, index) => (
                <li
                  key={item.name}
                  className="animate-slideIn"
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animationFillMode: "both",
                  }}
                >
                  <button
                    onClick={onClose}
                    className="w-full text-left"
                  >
                    <ActiveLink
                      href={item.href}
                      name={item.name}
                      isMobile={true}
                    />
                  </button>
                </li>
              ))}
            </ul>

            {/* Contact Info in Mobile Menu */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Contact Us
              </h3>
              <div className="space-y-2 text-sm">
                <a
                  href="tel:+0241060501-24"
                  className="block text-paragraph-third hover:text-brand-primary transition-colors"
                >
                  +0241060501-24
                </a>
                <a
                  href="tel:+0241060501-24"
                  className="block text-paragraph-third hover:text-brand-primary transition-colors"
                >
                  +0241060501-24
                </a>
              </div>

              {/* Social icons in mobile menu */}
              <div className="flex gap-3 mt-4">
                {socialData.map((socialItem) => {
                  const Icon = socialItem.icon;
                  return (
                    <a
                      key={socialItem.name}
                      href={socialItem.href}
                      className="inline-flex bg-brand-primary hover:bg-brand-primary/90 size-10 p-2.5 text-white rounded-full items-center justify-center transition-all duration-200"
                      aria-label="Email"
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
