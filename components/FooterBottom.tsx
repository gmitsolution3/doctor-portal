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
  },
  {
    icon: Instagram,
    href: "#",
  },
  {
    icon: Linkedin,
    href: "#",
  },
  {
    icon: Twitter,
    href: "#",
  },
  {
    icon: Youtube,
    href: "#",
  },
];

export default function FooterBottom() {
  return (
    <div className="flex items-center justify-between mt-7">
      <div>
        <p className="text-paragraph">Developed by GM IT Solution.</p>
      </div>

      <div>
        <ul className="flex items-center gap-x-4">
          {socialData.map((item, i) => {
            const Icon = item.icon;
            return (
              <li key={i}>
                <a
                  href={item.href}
                  target="_blank"
                  className="text-paragraph-third"
                >
                  <Icon size={18} />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
