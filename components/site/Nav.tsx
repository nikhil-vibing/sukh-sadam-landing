"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#counselors", label: "Counselors" },
  { href: "#tools", label: "Toolkit" },
  { href: "#team", label: "Built in India" },
  { href: "#pricing", label: "Plans" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-500",
        scrolled
          ? "bg-paper/85 backdrop-blur-xl hairline-b"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-8 px-6 py-5 lg:px-10">
        <Link href="#" className="flex items-center gap-2.5 group">
          <SukhMark />
          <span className="font-display text-[22px] tracking-tight text-ink">
            Sukh<span className="text-forest-600">·</span>Sadam
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group relative text-[13.5px] text-ink-muted transition-colors hover:text-ink"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-forest-600 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="#login"
            className="hidden text-[13.5px] text-ink-muted transition-colors hover:text-ink sm:block"
          >
            Sign in
          </Link>
          <Link href="#start" className="btn-primary !py-2.5 !px-5 text-[13px]">
            Begin in private
          </Link>
        </div>
      </div>
    </header>
  );
}

function SukhMark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 40 40"
      fill="none"
      className="transition-transform duration-700 group-hover:rotate-[8deg]"
    >
      <circle cx="20" cy="20" r="19" stroke="#1F3A2B" strokeWidth="1.2" />
      <path
        d="M11 24c3-6 6-9 9-9s6 3 9 9"
        stroke="#1F3A2B"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="20" cy="14" r="1.4" fill="#1F3A2B" />
    </svg>
  );
}
