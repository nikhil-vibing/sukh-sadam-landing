import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Voices() {
  return (
    <Section
      id="community"
      index="V"
      eyebrow="Voices · not testimonials"
      title={
        <>
          We don&apos;t do
          <br />
          before-and-after.
        </>
      }
    >
      <div className="grid grid-cols-12 gap-x-8 gap-y-16 lg:gap-x-16">
        {/* Featured quote */}
        <Reveal className="col-span-12 lg:col-span-8">
          <figure className="relative">
            <span
              className="absolute -left-2 -top-10 select-none font-display text-[160px] leading-none text-ink/10 lg:-left-6 lg:-top-16 lg:text-[220px]"
              aria-hidden
            >
              &ldquo;
            </span>
            <blockquote className="relative font-display text-[clamp(28px,4.5vw,52px)] leading-[1.08] tracking-tight text-ink">
              I didn&apos;t tell my wife I was talking to someone. Three months
              later I told her, and I told her with{" "}
              <span className="italic text-forest-600">
                two months of clean weekends
              </span>{" "}
              behind me. That order mattered.
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                R.K · Pune · 4 months in · M, 34
              </span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Two short pulls */}
        <div className="col-span-12 grid grid-cols-1 gap-12 lg:col-span-4 lg:gap-16">
          <Reveal delay={0.15}>
            <figure>
              <blockquote className="font-display italic text-[20px] leading-[1.35] text-ink-soft lg:text-[22px]">
                Having a counselor I could ping at 11pm, instead of pretending
                to be okay on a Sunday. That is what changed.
              </blockquote>
              <figcaption className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-muted">
                A.D · Hyderabad · 9 months in
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.25}>
            <figure>
              <blockquote className="font-display italic text-[20px] leading-[1.35] text-ink-soft lg:text-[22px]">
                The forum was the first room where I didn&apos;t have to explain
                anything.
              </blockquote>
              <figcaption className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-muted">
                S.V · Mumbai · 14 months in
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
