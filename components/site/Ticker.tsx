"use client";

const STATS = [
  "9 in 10 members feel less alone after the first session",
  "First counselor call · always free",
  "हिंदी · English · Marathi · Tamil · Bengali · Kannada",
  "Built by Indians who've walked this road",
  "All plans, one payment, no auto-renewal",
  "Anonymous by default · no real name required",
];

export function Ticker() {
  return (
    <div className="hairline-b hairline relative bg-forest-600 text-paper">
      <div className="marquee-mask overflow-hidden py-4">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap pl-12 font-display text-[15px] tracking-tight">
          {[...STATS, ...STATS, ...STATS].map((s, i) => (
            <span key={i} className="flex items-center gap-12">
              <span>{s}</span>
              <span className="opacity-50" aria-hidden>
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
