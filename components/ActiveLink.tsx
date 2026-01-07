"use client";

import Link from "next/link";
import { INavItems } from "@/types";
import { usePathname } from "next/navigation";

interface ActiveLinkProps extends INavItems {
  isMobile?: boolean;
}

export default function ActiveLink({ name, href, isMobile = false }: ActiveLinkProps) {
  const pathName = usePathname();

  if (isMobile) {
    const isActive = href === pathName;
    
    return (
      <Link
        href={href}
        className={`block py-3 px-4 rounded-lg text-base font-medium transition-all duration-200 ${
          isActive
            ? "bg-brand-primary text-white"
            : "text-gray-700 hover:bg-gray-100"
        }`}
      >
        {name}
      </Link>
    );
  }
  
  const active =
    href === pathName
      ? "border-white bg-gradient-to-b from-[#06A0EA] via-[#00537C1A80] to-[#00537C1A60]"
      : "border-transparent hover:border-white/50";

  return (
    <Link
      href={href}
      className={`inline-block py-5 lg:py-7 px-3 xl:px-4 text-white border-b-2 transition-all duration-200 ${active}`}
    >
      {name}
    </Link>
  );
}