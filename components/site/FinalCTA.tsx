"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";

export function FinalCTA() {
  return (
    <section
      id="start"
      className="relative isolate overflow-hidden bg-forest-600 text-paper"
    >
      <div className="absolute inset-0 noise-bg opacity-30 pointer-events-none" aria-hidden />

      {/* Soft top horizon */}
      <div
        className="absolute -top-20 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full opacity-50 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(246,237,221,0.25), rgba(246,237,221,0) 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-6 py-32 lg:px-10 lg:py-40">
        <div className="grid grid-cols-12 gap-x-10 gap-y-12">
          <div className="col-span-12 lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60"
            >
              When you&apos;re ready. Even if ready is just curious.
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 display-headline text-[14vw] sm:text-[10vw] lg:text-[7.5rem]"
            >
              Begin
              <br />
              <span className="text-paper/70">in private.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-12 flex flex-wrap items-center gap-3"
            >
              <a
                href="#self-check"
                className="group inline-flex items-center gap-2 rounded-full bg-paper px-7 py-4 text-[14px] font-medium tracking-wide text-ink transition-all hover:scale-[1.02] hover:bg-paper-50"
              >
                Take the 60-second self-check
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://wa.me/919999999999"
                className="group inline-flex items-center gap-2 rounded-full border border-paper/30 px-7 py-4 text-[14px] font-medium tracking-wide text-paper transition-all hover:border-paper/70 hover:bg-paper/5"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp · anonymous
              </a>
            </motion.div>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:pt-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="rounded-2xl border border-paper/15 bg-paper/5 p-6 backdrop-blur-sm"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60">
                If this is an emergency
              </p>
              <p className="mt-3 font-display text-[22px] leading-[1.2] tracking-tight text-paper">
                You don&apos;t have to act on the urge alone.
              </p>
              <div className="mt-5 space-y-3 text-[13.5px] text-paper/80">
                <a
                  href="tel:9152987821"
                  className="flex items-center justify-between border-b border-paper/10 pb-3 hover:text-paper"
                >
                  <span>iCall</span>
                  <span className="font-mono">9152987821</span>
                </a>
                <a
                  href="tel:18602662345"
                  className="flex items-center justify-between border-b border-paper/10 pb-3 hover:text-paper"
                >
                  <span>Vandrevala Foundation</span>
                  <span className="font-mono">1860-2662-345</span>
                </a>
                <a
                  href="tel:9820466726"
                  className="flex items-center justify-between hover:text-paper"
                >
                  <span>AASRA</span>
                  <span className="font-mono">9820-466-726</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="mt-20 max-w-xl font-display italic text-[20px] leading-relaxed text-paper/70 lg:text-[22px]"
        >
          बेहतर कल आज से शुरू होता है। <br />
          <span className="not-italic text-paper/50">
            A better tomorrow starts today.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
