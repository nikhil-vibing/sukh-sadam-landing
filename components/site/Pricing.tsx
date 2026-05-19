import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Check, ArrowUpRight } from "lucide-react";

type Tier = {
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  perCall: number;
  calls: number;
  days: number;
  description: string;
  items: string[];
  cta: string;
  featured?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "First chapter",
    tagline: "For the first 6 weeks",
    price: 5000,
    originalPrice: 10000,
    perCall: 1000,
    calls: 5,
    days: 45,
    description: "Five calls. Forty-five days. Most members step up after this.",
    items: [
      "5 counselor sessions · 30 to 45 min",
      "Full toolkit · 45 days",
      "50% off launch pricing",
    ],
    cta: "Start First chapter",
  },
  {
    name: "Steady",
    tagline: "Most members choose this",
    price: 13000,
    perCall: Math.round(13000 / 15),
    calls: 15,
    days: 120,
    description: "Four months. Through the 30, 60, 90 day milestones.",
    items: [
      "15 counselor sessions",
      "Full toolkit · 120 days",
      "Priority booking · evenings included",
      "One free family session",
    ],
    cta: "Choose Steady",
    featured: true,
  },
  {
    name: "Deep work",
    tagline: "Six months of support",
    price: 25000,
    perCall: Math.round(25000 / 30),
    calls: 30,
    days: 180,
    description: "Six months. For relapse cycles, financial repair, family rebuilding.",
    items: [
      "30 counselor sessions",
      "Full toolkit · 180 days",
      "Dedicated lead counselor",
      "Two free family sessions",
    ],
    cta: "Begin Deep work",
  },
];

export function Pricing() {
  return (
    <Section
      id="pricing"
      index="VIII"
      eyebrow="Care plans · no subscription"
      title={
        <>
          One payment.
          <br />
          Months of support.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
        {TIERS.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <PricingCard tier={t} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.4}>
        <p className="mt-14 max-w-2xl font-display text-[20px] italic leading-relaxed text-ink-muted lg:text-[22px]">
          Used the calls? The toolkit stays live until the validity window
          ends. Buy another plan only when you decide to.
        </p>
      </Reveal>
    </Section>
  );
}

function PricingCard({ tier }: { tier: Tier }) {
  const featured = tier.featured;
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 lg:p-8 ${
        featured
          ? "bg-forest-600 border-forest-700 text-paper"
          : "bg-paper-50/40 border-ink/10 text-ink"
      }`}
    >
      {featured && (
        <span className="absolute right-6 top-6 chip bg-paper/15 text-paper border-paper/20">
          Most chosen
        </span>
      )}

      <div>
        <p
          className={`font-mono text-[11px] uppercase tracking-[0.22em] ${
            featured ? "text-paper/65" : "text-ink-muted"
          }`}
        >
          {tier.name}
        </p>
        <p
          className={`mt-1 text-[13px] ${
            featured ? "text-paper/80" : "text-ink-muted"
          }`}
        >
          {tier.tagline}
        </p>
      </div>

      <div className="mt-7 flex items-baseline gap-3">
        <p
          className={`font-display text-[56px] leading-none tracking-tight lg:text-[68px] ${
            featured ? "text-paper" : "text-ink"
          }`}
        >
          ₹{tier.price.toLocaleString("en-IN")}
        </p>
        {tier.originalPrice && (
          <p
            className={`font-display text-[20px] leading-none tracking-tight line-through ${
              featured ? "text-paper/40" : "text-ink-muted/60"
            }`}
          >
            ₹{tier.originalPrice.toLocaleString("en-IN")}
          </p>
        )}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <PriceMeta
          label="Calls"
          value={`${tier.calls}`}
          featured={featured}
        />
        <PriceMeta
          label="Validity"
          value={`${tier.days} days`}
          featured={featured}
        />
        <PriceMeta
          label="Per call"
          value={`₹${tier.perCall.toLocaleString("en-IN")}`}
          featured={featured}
        />
      </div>

      <p
        className={`mt-6 text-[14px] leading-relaxed ${
          featured ? "text-paper/80" : "text-ink-muted"
        }`}
      >
        {tier.description}
      </p>

      <ul className="mt-8 space-y-3 text-[14px]">
        {tier.items.map((it) => (
          <li key={it} className="flex gap-3">
            <Check
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                featured ? "text-paper" : "text-forest-600"
              }`}
            />
            <span className={featured ? "text-paper/90" : "text-ink-soft"}>
              {it}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex-1" />

      <a
        href="#start"
        className={`group inline-flex items-center justify-between gap-2 rounded-full border px-5 py-3 text-[13.5px] font-medium tracking-wide transition-all ${
          featured
            ? "border-paper/20 bg-paper text-ink hover:bg-paper-50"
            : "border-ink/15 bg-ink text-paper hover:bg-forest-700"
        }`}
      >
        {tier.cta}
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  );
}

function PriceMeta({
  label,
  value,
  featured,
}: {
  label: string;
  value: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border px-3 py-2.5 ${
        featured
          ? "border-paper/15 bg-paper/5"
          : "border-ink/10 bg-paper/40"
      }`}
    >
      <p
        className={`font-mono text-[9.5px] uppercase tracking-widest ${
          featured ? "text-paper/55" : "text-ink-muted"
        }`}
      >
        {label}
      </p>
      <p
        className={`mt-1 font-display text-[18px] leading-none tracking-tight ${
          featured ? "text-paper" : "text-ink"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
