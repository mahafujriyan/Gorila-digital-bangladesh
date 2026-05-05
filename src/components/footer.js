import Link from "next/link";
import { navLinks } from "@/data/site-content";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08100d]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--color-highlight)]">
            Gorilla Digital Agency
          </p>
          <h2 className="max-w-xl text-2xl font-semibold text-white">
            We design high-trust digital experiences that feel premium and perform like a growth tool.
          </h2>
          <p className="max-w-xl text-sm leading-7 text-white/60">
            Strategy, design, development, and launch support for brands that want a stronger online presence.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/70 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <a href="mailto:hello@gorilladigital.dev" className="text-sm text-white/70 transition hover:text-white">
            hello@gorilladigital.dev
          </a>
          <a href="tel:+8801700000000" className="text-sm text-white/70 transition hover:text-white">
            +880 17 0000 0000
          </a>
        </div>
      </div>
    </footer>
  );
}
