import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/work", label: "Work" },
  { href: "/shop", label: "Shop" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-ink/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-5">
        <Link href="/" className="font-serif text-2xl tracking-tight text-ink">
          {site.name}
        </Link>
        <nav className="flex items-center gap-6 text-sm uppercase tracking-[0.16em] text-ink/70">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
