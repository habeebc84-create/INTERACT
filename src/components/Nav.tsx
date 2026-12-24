"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { label: "Speaker Booth", href: "#booth" },
  { label: "Pathway", href: "#pathway" },
  { label: "Who it's for", href: "#audiences" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Committees", href: "#committees" },
  { label: "FAQ", href: "#faq" },
];

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="InteractUp Nexus — home">
      <span className="flex h-9 items-end gap-[3px] rounded-lg bg-ink px-2 py-1.5 ring-1 ring-paper/20" aria-hidden="true">
        <span className="w-[3px] rounded bg-violet-bright" style={{ height: 10 }} />
        <span className="w-[3px] rounded bg-lime" style={{ height: 18 }} />
        <span className="w-[3px] rounded bg-lime" style={{ height: 24 }} />
        <span className="w-[3px] rounded bg-violet-bright" style={{ height: 14 }} />
      </span>
      <span className={`display text-lg font-bold leading-none ${dark ? "text-paper" : "text-ink"}`}>
        Interact<span className="text-lime">Up</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.3em] ${dark ? "text-paper/60" : "text-ink/50"}`}>
          Nexus
        </span>
      </span>
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-ink/92 shadow-lg shadow-black/20 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-paper/80 transition hover:bg-paper/10 hover:text-paper"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="#join"
            className="hidden rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-paper sm:inline-block"
          >
            Join free
          </a>
          <button
            type="button"
            className="rounded-lg p-2 text-paper lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open ? (
        <ul className="space-y-1 px-4 pb-5 lg:hidden">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-medium text-paper/90 hover:bg-paper/10"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#join"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-lime px-4 py-3 text-center font-bold text-ink"
            >
              Join free
            </a>
          </li>
        </ul>
      ) : null}
    </header>
  );
}
