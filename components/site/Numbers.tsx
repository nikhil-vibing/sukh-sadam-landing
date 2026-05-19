"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const NUMBERS = [
  { value: 30, suffix: "+", label: "vetted Indian counselors" },
  { value: 12, suffix: "", label: "Indian languages" },
  { value: 9, suffix: " / 10", label: "feel less alone after one call" },
  { value: 0, prefix: "₹", suffix: "", label: "first counselor call" },
];

export function Numbers() {
  return (
    <section className="relative isolate overflow-hidden bg-paper hairline hairline-b">
      <div className="absolute inset-0 noise-bg opacity-50 pointer-events-none" aria-hidden />
      <div className="relative mx-auto w-full max-w-[1320px] px-6 py-24 sm:py-32 lg:px-10 lg:py-40">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-ink-muted"
        >
          <span className="h-px w-7 bg-ink/30" />
          Numbers we&apos;ll stand behind
        </motion.p>

        <div className="mt-12 grid grid-cols-1 gap-y-16 md:mt-20 md:grid-cols-2 md:gap-x-12 md:gap-y-24 lg:grid-cols-4">
          {NUMBERS.map((n, i) => (
            <NumberBlock key={n.label} index={i} {...n} />
          ))}
        </div>
      </div>
    </section>
  );
}

function NumberBlock({
  value,
  suffix = "",
  prefix = "",
  label,
  index,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  index: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, {
      duration: 1.6,
      delay: 0.15 + index * 0.08,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, mv, value, index]);

  return (
    <div className="flex flex-col">
      <span className="font-display text-[clamp(72px,12vw,148px)] leading-[0.85] tracking-ultratight text-ink">
        {prefix}
        <motion.span ref={ref}>{rounded}</motion.span>
        <span className="text-forest-600">{suffix}</span>
      </span>
      <span className="mt-5 max-w-[22ch] text-[12px] uppercase tracking-[0.18em] text-ink-muted">
        {label}
      </span>
    </div>
  );
}
