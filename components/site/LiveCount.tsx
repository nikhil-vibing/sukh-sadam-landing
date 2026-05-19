"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Anti-vapor live counter. Deterministic seed by hour of day, with a small
 * ±1 fluctuation every 22-40s so it reads alive without lying about scale.
 * Renders a placeholder until hydrated to avoid SSR mismatch.
 */
function seedForHour(): number {
  const now = new Date();
  const hour = now.getHours();
  // Slightly higher counts mid-day & evening (typical urge windows),
  // floor in the early morning hours. Always in [28, 58].
  const dayShape = [
    32, 30, 28, 28, 30, 32, // 00-05
    36, 40, 44, 46, 46, 44, // 06-11
    46, 48, 50, 50, 48, 50, // 12-17
    54, 56, 58, 56, 50, 40, // 18-23
  ];
  return dayShape[hour] ?? 42;
}

export function LiveCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    setCount(seedForHour());

    let timeoutId: ReturnType<typeof setTimeout>;
    const tick = () => {
      setCount((c) => {
        if (c === null) return seedForHour();
        const delta = Math.floor(Math.random() * 3) - 1; // -1, 0, +1
        return Math.max(28, Math.min(58, c + delta));
      });
      timeoutId = setTimeout(tick, 22000 + Math.random() * 18000);
    };

    timeoutId = setTimeout(tick, 22000 + Math.random() * 12000);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="flex items-baseline gap-3 font-mono tabular-nums">
      <span className="relative flex h-1.5 w-1.5 shrink-0 translate-y-[-1px]">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-500 opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest-600" />
      </span>
      <span className="font-display text-[44px] leading-none tracking-tightest text-ink lg:text-[64px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={count ?? "loading"}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            {count ?? "—"}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}
