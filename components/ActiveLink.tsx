"use client";

import Link from "next/link";
import { INavItems } from "@/types";
import { usePathname } from "next/navigation";

export default function ActiveLink({ name, href }: INavItems) {
  const pathName = usePathname();

  const active =
    href === pathName
      ? "border-white bg-gradient-to-b from-[#06A0EA] via-[#00537C1A80] to-[#00537C1A60]"
      : "border-transparent";

  return (
    <Link
      href={href}
      className={`inline-block py-7 px-4 text-white border-b-2 ${active}`}
    >
      {name}
    </Link>
  );
}
