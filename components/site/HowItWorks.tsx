import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Sit with one question.",
    body: "Anonymous 60-second self-check. No signup.",
    note: "Anonymous",
  },
  {
    n: "02",
    title: "Meet a counselor who fits.",
    body: "Filter by language and city. First call · free.",
    note: "Free first call",
  },
  {
    n: "03",
    title: "Pick a plan. Carry it home.",
    body: "5, 15 or 30 calls + toolkit. Pay once. Recharge only if you want to.",
    note: "From ₹5,000",
  },
];

export function HowItWorks() {
  return (
    <Section id="how" index="I" eyebrow="Three steps">
      <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08}>
            <article className="group relative flex flex-col">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-[clamp(80px,9vw,120px)] leading-none tracking-tightest text-ink/15 transition-colors duration-700 group-hover:text-forest-500/40">
                  {s.n}
                </span>
                <span className="chip border-forest-500/30 text-forest-600">
                  {s.note}
                </span>
              </div>
              <div className="mt-8 h-px w-full bg-ink/15" />
              <h3 className="mt-7 font-display text-[clamp(26px,2.4vw,34px)] leading-[1.1] tracking-tight text-ink">
                {s.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-muted">
                {s.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
