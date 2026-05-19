import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PHOTOS } from "@/lib/people";

export function BuiltInIndia() {
  return (
    <Section id="team" index="VI" bare>
      <div className="grid grid-cols-12 items-end gap-x-8 gap-y-14 lg:gap-x-16">
        {/* Left: featured portrait */}
        <Reveal className="col-span-12 lg:col-span-7">
          <figure className="relative">
            <div className="relative aspect-[5/6] w-full overflow-hidden rounded-md bg-forest-700">
              <Image
                src={PHOTOS.founder}
                alt="Harshit, Founder of Sukh Sadam"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover grayscale transition-all duration-[1500ms] ease-out hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" aria-hidden />
              <div className="absolute bottom-6 left-6 font-mono text-[10.5px] uppercase tracking-[0.22em] text-paper">
                Harshit · Founder · Mumbai
              </div>
            </div>
          </figure>
        </Reveal>

        {/* Right: editorial label + pulled quote */}
        <Reveal delay={0.15} className="col-span-12 lg:col-span-5 lg:pb-4">
          <span className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            <span className="h-px w-7 bg-ink/30" />
            Built in India, by people who&apos;ve walked this road
          </span>
          <blockquote className="mt-7 font-display text-[clamp(28px,3.4vw,42px)] leading-[1.1] tracking-tight text-ink">
            &ldquo;I lost three years to fantasy-cricket apps.{" "}
            <span className="italic text-forest-600">
              I built this so the next person doesn&apos;t have to figure it out alone.
            </span>
            &rdquo;
          </blockquote>
          <p className="mt-8 max-w-md text-[14.5px] leading-relaxed text-ink-muted">
            Run from Mumbai. Vetted in person. Built by counselors and
            clinicians who understand Indian gambling from the inside.
          </p>
        </Reveal>
      </div>

      {/* Secondary team strip. */}
      <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-10 border-t border-ink/15 pt-14">
        <Reveal className="col-span-12 sm:col-span-6 lg:col-span-3">
          <SecondaryTeam
            photo={PHOTOS.clinicalLead}
            role="Clinical Lead"
            name="Dr. Meera N."
            note="18 yrs in de-addiction. Vets every counselor."
          />
        </Reveal>
        <Reveal delay={0.1} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <SecondaryTeam
            photo={PHOTOS.leadCounselor}
            role="Lead Counselor"
            name="Vikram J."
            note="RCI-licensed. 5 years sober from sports betting."
          />
        </Reveal>
        <Reveal delay={0.2} className="col-span-12 lg:col-span-6">
          <div className="flex h-full flex-col justify-end">
            <p className="font-display text-[20px] leading-[1.25] tracking-tight text-ink lg:text-[24px]">
              Behind these three, thirty more counselors across twelve Indian
              languages. Most of them are in recovery themselves.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function SecondaryTeam({
  photo,
  role,
  name,
  note,
}: {
  photo: string;
  role: string;
  name: string;
  note: string;
}) {
  return (
    <figure className="group">
      <div className="relative aspect-square w-full overflow-hidden rounded-md bg-forest-700">
        <Image
          src={photo}
          alt={name}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover grayscale transition-all duration-[1200ms] ease-out group-hover:grayscale-0"
        />
      </div>
      <figcaption className="mt-4">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-muted">
          {role}
        </p>
        <p className="mt-1 font-display text-[20px] tracking-tight text-ink">{name}</p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">{note}</p>
      </figcaption>
    </figure>
  );
}
