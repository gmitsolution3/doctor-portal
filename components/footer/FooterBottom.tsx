import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";

const socialData = [
  {
    icon: Facebook,
    href: "#",
    label: "Facebook",
  },
  {
    icon: Instagram,
    href: "#",
    label: "Instagram",
  },
  {
    icon: Linkedin,
    href: "#",
    label: "LinkedIn",
  },
  {
    icon: Twitter,
    href: "#",
    label: "Twitter",
  },
  {
    icon: Youtube,
    href: "#",
    label: "YouTube",
  },
];

export default function FooterBottom() {
  return (
    <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mt-6 md:mt-7">
      {/* Developer Credits */}
      <div>
        <p className="text-paragraph-secondary text-sm md:text-base text-center sm:text-left">
          Developed by GM IT Solution.
        </p>
      </div>

      {/* Social Media Links */}
      <div>
        <ul className="flex items-center justify-center sm:justify-end gap-x-3 md:gap-x-4">
          {socialData.map((item, i) => {
            const Icon = item.icon;
            return (
              <li key={i}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paragraph-third hover:text-brand-primary transition-colors duration-200 inline-flex items-center justify-center p-1"
                  aria-label={item.label}
                >
                  <Icon size={18} className="md:w-5 md:h-5" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}