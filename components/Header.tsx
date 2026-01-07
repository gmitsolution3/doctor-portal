import Link from "next/link";
import Image from "next/image";
import { Clock, Phone, Mail, Youtube, Facebook } from "lucide-react";

export default function Header() {
  return (
    <header>
      {/* Header top area */}
      <section className="py-5">
        <div className="container mx-auto px-5 lg:px-0">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div>
              <Link href="/">
                <Image
                  height={300}
                  width={300}
                  src="/static/images/logo.png"
                  alt="Header Logo"
                  className="w-38"
                />
              </Link>
            </div>

            {/* Time and socials */}
            <div className="flex items-center">
              {/* doctor's time */}
              <div className="flex items-center gap-x-3 text-sm text-paragraph-third border-r border-[#E8E8E8] px-6">
                <span>
                  <Clock />
                </span>
                <div className="font-medium">
                  <p>Thursday: 01:10:44PM</p>
                  <p>09 OCT 2025</p>
                </div>
              </div>

              {/* doctor's contact */}
              <div className="flex items-center gap-x-3 text-sm text-paragraph-third border-r border-[#E8E8E8] px-6">
                <span>
                  <Phone />
                </span>
                <div className="font-medium flex flex-col">
                  <a href="tell:+0241060501-24">+0241060501-24</a>
                  <a href="tell:+0241060501-24">+0241060501-24</a>
                </div>
              </div>

              {/* doctors social */}
              <div className="px-6 flex gap-x-3">
                <a
                  href="#"
                  className="inline-flex bg-brand-primary size-8 p-2 text-white rounded-full items-center justify-center"
                >
                  <Mail size={22} />
                </a>
                <a
                  href="#"
                  className="inline-flex bg-brand-primary size-8 p-2 text-white rounded-full items-center justify-center"
                >
                  <Youtube size={22} />
                </a>
                <a
                  href="#"
                  className="inline-flex bg-brand-primary size-8 p-2 text-white rounded-full items-center justify-center"
                >
                  <Facebook size={22} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Header nav area */}
      <section></section>
    </header>
  );
}
