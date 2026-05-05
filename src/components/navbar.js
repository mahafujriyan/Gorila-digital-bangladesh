import Link from "next/link";
import { navLinks } from "@/data/site-content";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(10,15,14,0.72)] backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-sm font-semibold tracking-[0.35em] text-[var(--color-highlight)]">
            GD
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-white/55">
              Gorilla Digital
            </p>
            <h1 className="text-base font-semibold text-white">Premium agency systems</h1>
          </div>
        </Link>

        <div className="hidden items-center gap-6 text-sm text-white/75 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="rounded-full border border-[var(--color-highlight)]/50 bg-[var(--color-highlight)] px-5 py-2.5 text-sm font-semibold text-[#0c120f] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(197,255,110,0.25)]"
        >
          Start Project
        </Link>
      </nav>
    </header>
  );
}
