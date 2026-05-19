import Link from "next/link";

const COLS = [
  {
    head: "Get help",
    items: [
      ["#counselors", "Browse counselors"],
      ["#self-check", "60-second self-check"],
      ["#tools", "Recovery toolkit"],
      ["#community", "Anonymous forum"],
    ],
  },
  {
    head: "For family",
    items: [
      ["#family", "Support for spouses & parents"],
      ["#pricing", "How sponsorship works"],
      ["#counselors", "Family-system counselors"],
    ],
  },
  {
    head: "About",
    items: [
      ["#about", "Who we are"],
      ["#privacy", "Privacy & data"],
      ["#partners", "Hospital partners"],
      ["mailto:hello@sukhsadam.in", "hello@sukhsadam.in"],
    ],
  },
  {
    head: "Legal",
    items: [
      ["#terms", "Terms of service"],
      ["#privacy-policy", "Privacy policy"],
      ["#refunds", "Refund policy"],
      ["#disclosure", "Clinical disclosure"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative isolate bg-paper-50 hairline">
      <div className="absolute inset-0 noise-bg opacity-40 pointer-events-none" aria-hidden />
      <div className="relative mx-auto w-full max-w-[1320px] px-6 pt-20 pb-12 lg:px-10">
        <div className="grid grid-cols-12 gap-y-12 gap-x-8">
          <div className="col-span-12 lg:col-span-4">
            <Link href="#" className="flex items-center gap-2.5">
              <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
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
              <span className="font-display text-[22px] tracking-tight text-ink">
                Sukh<span className="text-forest-600">·</span>Sadam
              </span>
            </Link>
            <p className="mt-5 max-w-sm font-display italic text-[17px] leading-relaxed text-ink-muted">
              A home for hard days. Private gambling-recovery, built for India.
            </p>

            <div className="mt-8 rounded-2xl border border-helpline/30 bg-helpline/5 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-helpline">
                In crisis · always free
              </p>
              <div className="mt-3 space-y-1.5 text-[13px] text-ink-soft">
                <a href="tel:9152987821" className="block hover:text-helpline">
                  iCall · <span className="font-mono">9152987821</span>
                </a>
                <a href="tel:18602662345" className="block hover:text-helpline">
                  Vandrevala · <span className="font-mono">1860-2662-345</span>
                </a>
              </div>
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.head} className="col-span-6 sm:col-span-3 lg:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                {col.head}
              </p>
              <ul className="mt-5 space-y-3">
                {col.items.map(([href, label]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-[14px] text-ink-soft transition-colors hover:text-forest-600"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-12 gap-6 border-t border-ink/10 pt-8">
          <p className="col-span-12 max-w-3xl text-[12px] leading-relaxed text-ink-muted lg:col-span-8">
            Sukh Sadam is a peer-support and counselor-matching service. We are
            not a substitute for medical or psychiatric emergency care. If you
            or someone you know is in immediate danger, please call iCall on{" "}
            <a href="tel:9152987821" className="text-helpline">
              9152987821
            </a>{" "}
            or your nearest hospital. हिंदी · English available 24/7.
          </p>
          <div className="col-span-12 flex flex-wrap items-center justify-start gap-6 text-[12px] text-ink-muted lg:col-span-4 lg:justify-end">
            <button className="font-mono uppercase tracking-[0.2em] hover:text-ink">
              हिंदी
            </button>
            <span className="opacity-30">·</span>
            <button className="font-mono uppercase tracking-[0.2em] text-ink">
              English
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/8 pt-8 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
          <p>© 2026 Sukh Sadam · Made in India</p>
          <p>v3.0 · Beta · Mumbai · Pune · Bengaluru · Delhi · 24 more</p>
        </div>
      </div>
    </footer>
  );
}
