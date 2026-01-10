import Link from "next/link";
import Image from "next/image";
import { Clock, Phone } from "lucide-react";
import Container from "../reusable/Container";
import { socialData } from "@/data/socialData";

export default function HeaderTopBar() {
  return (
    <section className="py-3 md:py-5 bg-white">
      <Container>
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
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

          {/* Time and socials - Desktop */}
          <div className="hidden lg:flex items-center">
            {/* doctor's time */}
            <div className="flex items-center gap-x-3 text-sm text-paragraph-third border-r border-[#E8E8E8] px-6">
              <span className="flex-shrink-0">
                <Clock />
              </span>
              <div className="font-medium">
                <p>Thursday: 01:10:44PM</p>
                <p>09 OCT 2025</p>
              </div>
            </div>

            {/* doctor's contact */}
            <div className="flex items-center gap-x-3 text-sm text-paragraph-third border-r border-[#E8E8E8] px-6">
              <span className="flex-shrink-0">
                <Phone />
              </span>
              <div className="font-medium flex flex-col">
                <a
                  href="tel:+0241060501-24"
                  className="hover:text-brand-primary transition-colors"
                >
                  +0241060501-24
                </a>
                <a
                  href="tel:+0241060501-24"
                  className="hover:text-brand-primary transition-colors"
                >
                  +0241060501-24
                </a>
              </div>
            </div>

            {/* doctors social */}
            <div className="px-6 flex gap-x-3">
              {socialData.map((socialItem) => {
                const Icon = socialItem.icon;
                return (
                  <a
                    key={socialItem.name}
                    href={socialItem.href}
                    className="inline-flex bg-brand-primary hover:bg-brand-primary/90 size-8 p-2 text-white rounded-full items-center justify-center transition-all duration-200"
                    aria-label="Email"
                  >
                    <Icon size={22} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Social icons only - Tablet */}
          <div className="hidden md:flex lg:hidden gap-x-2">
            {socialData.map((socialItem) => {
              const Icon = socialItem.icon;
              return (
                <a
                  key={socialItem.name}
                  href={socialItem.href}
                  className="inline-flex bg-brand-primary hover:bg-brand-primary/90 size-9 p-2 text-white rounded-full items-center justify-center transition-all duration-200"
                  aria-label="Email"
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>

          {/* Contact info - Mobile (compact) */}
          <div className="flex md:hidden items-center gap-2 text-xs text-paragraph-third">
            <a
              href="tel:+0241060501-24"
              className="flex items-center gap-1 hover:text-brand-primary transition-colors"
            >
              <Phone size={16} />
              <span className="font-medium">Call</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
