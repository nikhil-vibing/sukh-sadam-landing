"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PHOTOS } from "@/lib/people";
import { LiveCount } from "@/components/site/LiveCount";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-paper">
      {/* Background. Hairline grid + grain. No moody gradients. */}
      <div
        className="absolute inset-0 hairline-grid opacity-90 pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute inset-0 noise-bg opacity-50 pointer-events-none"
        aria-hidden
      />
      {/* One soft vignette on the right, restrained. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-0 h-[640px] w-[640px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(74,107,83,0.4), rgba(74,107,83,0) 65%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-6 lg:px-10">
        {/* Masthead strip. Issue / live count. */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex items-center justify-between border-b border-ink/10 py-5 text-[11px] font-mono uppercase tracking-[0.24em] text-ink-muted"
        >
          <span>
            Vol. 01 · No. 001 · <span className="text-ink">Mumbai</span> · 2026
          </span>
          <span className="hidden items-center gap-3 sm:flex">
            <span className="h-px w-7 bg-ink/30" />
            24×7 helpline · 9152987821
          </span>
        </motion.div>

        {/* Main grid. */}
        <div className="grid grid-cols-12 gap-x-8 gap-y-14 pb-14 pt-16 sm:pt-20 lg:gap-x-12 lg:pb-24 lg:pt-28">
          {/* Headline column. 9 cols. */}
          <div className="col-span-12 lg:col-span-9">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE }}
              className="display-headline breath -ml-[1.5vw] text-[clamp(56px,11vw,148px)] leading-[0.92] tracking-ultratight text-ink"
            >
              Quitting begins
              <br />
              <span className="text-ink-soft">quietly.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
              className="mt-9 max-w-xl text-pretty text-[17px] leading-relaxed text-ink-muted lg:text-[19px]"
            >
              Private counselling for gambling recovery, built for India.{" "}
              <span className="text-ink">No real name required.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.62, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <Link href="#self-check" className="btn-primary group">
                Begin · 60-second self-check
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="#pricing"
                className="text-[13.5px] text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                or see care plans
              </Link>
            </motion.div>
          </div>

          {/* Right column. Live count above a single counselor card. */}
          <motion.aside
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: EASE }}
            className="col-span-12 lg:col-span-3"
          >
            <div className="lg:sticky lg:top-32">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-ink-muted">
                  Right now
                </p>
                <div className="mt-3">
                  <LiveCount />
                </div>
                <p className="mt-3 max-w-[18ch] text-[12px] leading-relaxed text-ink-muted">
                  members in a session, anonymously.
                </p>
              </div>

              <div className="mt-12 hidden border-t border-ink/10 pt-8 lg:block">
                <SingleCounselor />
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Bottom hairline metadata. */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.95 }}
          className="flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-ink/10 py-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-muted"
        >
          <Meta>End-to-end encrypted</Meta>
          <Meta>No real name required</Meta>
          <Meta>हिंदी + English · 12 Indian languages</Meta>
          <Meta>First counsellor call · free</Meta>
        </motion.div>
      </div>
    </section>
  );
}

function Meta({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="h-1 w-1 rounded-full bg-forest-500" />
      {children}
    </span>
  );
}

function SingleCounselor() {
  return (
    <Link
      href="#counselors"
      className="group block"
      aria-label="See Dr. P. Sharma's profile"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-forest-700">
        <Image
          src={PHOTOS.drSharma}
          alt="Dr. P. Sharma"
          fill
          sizes="(min-width: 1024px) 22vw, 100vw"
          className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.03]"
          priority
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-transparent"
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 p-3">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-paper/75">
            Today on call
          </p>
          <p className="mt-1 font-display text-[16px] leading-tight tracking-tight text-paper">
            Dr. P. Sharma
          </p>
          <p className="mt-0.5 text-[10.5px] text-paper/75">
            Mumbai · Hindi · 8 yrs
          </p>
        </div>
      </div>
      <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-muted transition-colors group-hover:text-forest-600">
        Talk to her
        <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </p>
    </Link>
  );
}
