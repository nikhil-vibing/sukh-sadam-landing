"use client";

import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight, Sparkles, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { PHOTOS } from "@/lib/people";

const COUNSELORS = [
  {
    photo: PHOTOS.drSharma,
    name: "Dr. P. Sharma",
    role: "Addiction Counselor",
    city: "Mumbai",
    languages: ["Hindi", "English", "Marathi"],
    years: 8,
    rating: 4.8,
    reviews: 94,
    blurb:
      "Specializes in sports betting and fantasy-app recovery. CBT-based, family-inclusive sessions.",
  },
  {
    photo: PHOTOS.drMenon,
    name: "Dr. R. Menon",
    role: "Behavioral Therapist",
    city: "Delhi",
    languages: ["Hindi", "English"],
    years: 11,
    rating: 4.9,
    reviews: 156,
    blurb:
      "Two decades inside India's de-addiction system. Works gently with relapse cycles.",
  },
  {
    photo: PHOTOS.drIyer,
    name: "Dr. A. Iyer",
    role: "Clinical Psychologist",
    city: "Bengaluru",
    languages: ["English", "Kannada", "Tamil"],
    years: 12,
    rating: 4.7,
    reviews: 72,
    blurb:
      "Mindfulness-integrated therapy for high-functioning gamblers. IT, finance, founders.",
  },
];

export function Counselors() {
  return (
    <Section
      id="counselors"
      index="II"
      eyebrow="Counselors"
      title={
        <>
          Licensed in India.
          <br />
          Vetted in person.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {COUNSELORS.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.1}>
            <CounselorCard {...c} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-ink/10 bg-paper-50/50 p-6 md:flex-row md:items-center md:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-600 text-paper">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-[20px] tracking-tight text-ink">
                Not sure who to talk to?
              </p>
              <p className="mt-1 text-[14px] text-ink-muted">
                Answer 4 short questions. We&apos;ll match you. The first
                30-minute call is free, no plan required.
              </p>
            </div>
          </div>
          <a href="#self-check" className="btn-primary group whitespace-nowrap">
            Match me with a counselor
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}

function CounselorCard(c: (typeof COUNSELORS)[number]) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/8 bg-paper"
      style={{
        boxShadow:
          "0 1px 0 rgba(26,31,26,0.04), 0 24px 60px -40px rgba(26,31,26,0.2)",
      }}
    >
      <div className="relative aspect-[5/6] w-full overflow-hidden bg-forest-700">
        <Image
          src={c.photo}
          alt={`${c.name}, ${c.role}`}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          priority={false}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent"
          aria-hidden
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
          <span className="chip border-paper/30 bg-paper/15 text-paper backdrop-blur-md">
            <Shield className="h-3 w-3" />
            Verified
          </span>
          <span className="font-mono text-[10.5px] uppercase tracking-widest text-paper/70">
            {c.years} yrs
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-[24px] leading-tight tracking-tight text-paper">
            {c.name}
          </h3>
          <p className="mt-1 text-[12.5px] text-paper/80">
            {c.role} · {c.city}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[14px] leading-relaxed text-ink-soft">{c.blurb}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {c.languages.map((l) => (
            <span
              key={l}
              className="rounded-full border border-ink/12 px-2.5 py-0.5 text-[11px] text-ink-muted"
            >
              {l}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-ink/10 pt-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              First call · free
            </p>
            <p className="mt-1 font-display text-[15px] tracking-tight text-ink">
              Then included in plan
            </p>
          </div>
          <div className="text-right">
            <p className="font-display text-[18px] text-ink">★ {c.rating}</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              {c.reviews} reviews
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
