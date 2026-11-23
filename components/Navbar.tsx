"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const liens = [
  { href: "/", label: "Catalogue" },
  { href: "/equipements", label: "Équipements" },
  { href: "/emprunts", label: "Emprunts" },
  { href: "/a-propos", label: "À propos" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-6 py-3">
        <span className="mr-6 text-lg font-bold">CampusPrêt</span>
        {liens.map((lien) => (
          <Link
            key={lien.href}
            href={lien.href}
            className={`rounded-lg px-3 py-1 hover:bg-slate-700 ${
              pathname === lien.href ? "bg-blue-600 font-semibold" : ""
            }`}
          >
            {lien.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
