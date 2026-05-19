"use client";

import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import { Activity, Flame, NotebookPen, Bell } from "lucide-react";

export function Tools() {
  return (
    <Section
      id="tools"
      index="III"
      eyebrow="The toolkit"
      title={
        <>
          The space between
          <br />
          sessions.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-6 lg:gap-4">
        {/* Mood, large, on dark. */}
        <Reveal className="sm:col-span-4">
          <BentoCard tone="moss" tall>
            <div className="flex items-center justify-between text-paper/65">
              <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em]">
                <Activity className="h-3.5 w-3.5" /> Mood graph
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest">●●●○○</span>
            </div>
            <p className="mt-10 font-display text-[clamp(38px,4.5vw,64px)] leading-[0.98] tracking-tight text-paper">
              One feeling,
              <br />
              <span className="text-paper/65 italic">one tap.</span>
            </p>
            <MoodChart />
          </BentoCard>
        </Reveal>

        {/* Streak. */}
        <Reveal delay={0.1} className="sm:col-span-2">
          <BentoCard tone="paper" tall>
            <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              <Flame className="h-3.5 w-3.5" /> Streak
            </span>
            <p className="mt-auto font-display text-[clamp(120px,16vw,180px)] leading-none tracking-ultratight text-forest-600">
              23
            </p>
            <p className="mt-2 text-[13px] uppercase tracking-[0.18em] text-ink-muted">
              days gambling-free
            </p>
          </BentoCard>
        </Reveal>

        {/* Journal. */}
        <Reveal delay={0.15} className="sm:col-span-3">
          <BentoCard tone="paper">
            <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              <NotebookPen className="h-3.5 w-3.5" /> Private journal
            </span>
            <p className="mt-7 font-display italic text-[clamp(20px,2.2vw,26px)] leading-[1.3] text-ink">
              &ldquo;Tuesday felt heavy. I almost opened the app. I closed it.
              That counts.&rdquo;
            </p>
            <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-muted">
              Encrypted before it leaves your phone
            </p>
          </BentoCard>
        </Reveal>

        {/* SOS. */}
        <Reveal delay={0.2} className="sm:col-span-3">
          <BentoCard tone="ink">
            <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-paper/65">
              <Bell className="h-3.5 w-3.5" /> SOS · one tap
            </span>
            <p className="mt-7 font-display text-[clamp(24px,2.6vw,32px)] leading-[1.1] tracking-tight text-paper">
              For the urge that won&apos;t wait.
            </p>
            <div className="mt-auto flex items-center gap-2 pt-10 font-mono text-[11px] uppercase tracking-widest text-helpline">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-helpline opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-helpline" />
              </span>
              Counselor on call · 24/7
            </div>
          </BentoCard>
        </Reveal>
      </div>
    </Section>
  );
}

function BentoCard({
  children,
  tone,
  tall = false,
}: {
  children: React.ReactNode;
  tone: "paper" | "moss" | "ink";
  tall?: boolean;
}) {
  const toneMap = {
    paper: "bg-paper-50/60 border-ink/10 text-ink",
    moss: "bg-forest-600 border-forest-700 text-paper",
    ink: "bg-ink border-ink text-paper",
  };
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`relative h-full overflow-hidden rounded-2xl border p-7 lg:p-8 ${
        toneMap[tone]
      } ${tall ? "min-h-[420px]" : "min-h-[280px]"}`}
    >
      <div className="absolute inset-0 noise-bg opacity-20 pointer-events-none" aria-hidden />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

function MoodChart() {
  const points = [
    { x: 0, y: 60 },
    { x: 14, y: 70 },
    { x: 28, y: 50 },
    { x: 42, y: 80 },
    { x: 56, y: 35 },
    { x: 70, y: 55 },
    { x: 84, y: 40 },
    { x: 100, y: 25 },
  ];
  const d = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `S ${p.x - 7} ${p.y - 5}, ${p.x} ${p.y}`))
    .join(" ");
  return (
    <div className="relative mt-auto pt-10">
      <svg viewBox="0 0 100 100" className="h-16 w-full" preserveAspectRatio="none">
        <path d={d} fill="none" stroke="#F6EDDD" strokeWidth="0.7" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={i === points.length - 1 ? "1.6" : "0.8"} fill="#F6EDDD" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-widest text-paper/50">
        <span>Mon</span>
        <span>Wed</span>
        <span>Fri</span>
        <span>Sun</span>
      </div>
    </div>
  );
}
