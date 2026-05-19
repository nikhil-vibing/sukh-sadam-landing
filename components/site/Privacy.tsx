"use client";

import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const RECEIPT = [
  ["NO REAL NAME REQUIRED", "Sign up with a phone number, walk in with a code-name."],
  ["END-TO-END ENCRYPTED", "Pgcrypto at rest. Even our engineers cannot read a session."],
  ["DELETE EVERYTHING, ONE TAP", "Account, history, payments, notes. Gone in seconds."],
  ["NEVER SHARED", "Not your employer. Not your bank. Not your family."],
];

export function Privacy() {
  return (
    <Section id="privacy" index="VII" tone="paper" bare>
      <div className="grid grid-cols-12 items-start gap-x-8 gap-y-14 lg:gap-x-16">
        <Reveal className="col-span-12 lg:col-span-5">
          <span className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            <span className="h-px w-7 bg-ink/30" />
            Privacy receipt · No. 001
          </span>
          <h2 className="mt-5 display-headline text-5xl lg:text-[5rem]">
            Your name,
            <br />
            your data,
            <br />
            your call.
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="col-span-12 lg:col-span-7">
          <div
            className="relative rounded-md border border-ink/15 bg-paper-50/70 p-7 lg:p-10"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(26,31,26,0.04) 0 1px, transparent 1px 28px)",
            }}
          >
            <div className="flex items-baseline justify-between border-b border-ink/15 pb-4 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-muted">
              <span>SUKH·SADAM</span>
              <span>STAMPED · MUMBAI · 2026</span>
            </div>

            <ul className="mt-8 space-y-7">
              {RECEIPT.map(([title, body], i) => (
                <li key={title} className="flex gap-5">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-ink">
                      {title}
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-end justify-between border-t border-ink/15 pt-6">
              <p className="max-w-[24ch] font-display text-[17px] italic leading-snug text-ink">
                If we can&apos;t explain a data decision out loud, we don&apos;t
                make it.
              </p>
              <div className="text-right font-mono text-[10.5px] uppercase tracking-widest text-ink-muted">
                <p className="text-ink">Harshit</p>
                <p>Founder</p>
              </div>
            </div>

            {/* Wax-stamp circle */}
            <span
              aria-hidden
              className="absolute -bottom-7 -right-7 hidden h-24 w-24 rotate-[-12deg] place-items-center rounded-full border-2 border-helpline/40 bg-helpline/5 text-center font-mono text-[9px] uppercase leading-tight tracking-widest text-helpline md:grid"
              style={{ display: "grid" }}
            >
              <span>
                Confidential
                <br />
                by design
                <br />
                est. 2026
              </span>
            </span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
