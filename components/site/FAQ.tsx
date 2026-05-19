"use client";

import { Section } from "@/components/ui/Section";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const QUESTIONS = [
  {
    q: "Will my family find out I used this?",
    a: "No, not from us. Phone number is the only identifier we hold. No mail, no notifications, no shared identity.",
  },
  {
    q: "How does pricing actually work?",
    a: "No subscription. Three prepaid plans: ₹5,000 buys 5 calls and 45 days of toolkit access, ₹13,000 buys 15 calls and 120 days, ₹25,000 buys 30 calls and 180 days. The first counselor call is free, before any plan. Buy another one only if you want to.",
  },
  {
    q: "I gamble on fantasy apps / IPL / Dream11. Is that 'real' addiction?",
    a: "If it is affecting your sleep, your money, or your relationships, yes. Most members started on sports apps, not casinos. Our counselors know this terrain.",
  },
  {
    q: "What if I relapse?",
    a: "Most people do, at least once. Your streak resets, your counselor adjusts, no judgment. The forum has a dedicated channel for restart days.",
  },
  {
    q: "I'm not ready to talk to anyone. Can I still join?",
    a: "Yes. Use the toolkit, the journal, the mood graph and the forum without booking a single call. Many members spend weeks here before their first session. That is the design.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" index="IX" eyebrow="Honest answers">
      <div className="mx-auto max-w-3xl divide-y divide-ink/10 border-y border-ink/10">
        {QUESTIONS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-7 text-left transition-colors hover:text-forest-600"
                aria-expanded={isOpen}
              >
                <span className="font-display text-[clamp(20px,2vw,28px)] leading-[1.2] tracking-tight">
                  {item.q}
                </span>
                <span className="mt-1 shrink-0">
                  {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-8 pr-12 text-[15px] leading-relaxed text-ink-muted">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
