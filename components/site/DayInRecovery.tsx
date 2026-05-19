"use client";

import { Section } from "@/components/ui/Section";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const MOMENTS = [
  { time: "07:14", title: "Logged a 3.", note: "Mood graph asked for one line. I wrote it." },
  { time: "12:40", title: "Lunchtime urge.", note: "Opened SOS. Heard a voice. Didn't open the app." },
  { time: "18:02", title: "Counselor · 30 min.", note: "No camera. Code-name still on." },
  { time: "22:11", title: "Forum.", note: "Someone on day 41 said it gets quieter. Sleeping better." },
];

export function DayInRecovery() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ["0%", "100%"]);

  return (
    <Section id="day" index="IV" tone="ink" bare>
      <div className="mb-16 max-w-3xl">
        <span className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60">
          <span className="h-px w-7 bg-paper/30" />
          One day, inside
        </span>
        <h2 className="mt-5 display-headline text-5xl text-paper lg:text-[5rem]">
          Recovery looks like
          <br />
          four small choices.
        </h2>
      </div>

      <div ref={ref} className="relative grid grid-cols-12 gap-6 lg:gap-10">
        <div className="relative col-span-2 hidden md:block">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-paper/15" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-paper origin-top"
          />
        </div>

        <ol className="col-span-12 space-y-14 md:col-span-10 md:space-y-20">
          {MOMENTS.map((m, i) => (
            <motion.li
              key={m.time}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
              className="grid grid-cols-12 gap-4"
            >
              <span className="col-span-12 font-mono text-[12px] uppercase tracking-widest text-paper/55 md:col-span-3">
                {m.time}
              </span>
              <div className="col-span-12 md:col-span-9">
                <h3 className="font-display text-[clamp(32px,4.5vw,56px)] leading-[1.02] tracking-tight text-paper">
                  {m.title}
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-paper/65">
                  {m.note}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
