import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  index?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  tone?: "paper" | "ink" | "moss";
  /** Hide the header entirely (for editorial moments). */
  bare?: boolean;
};

export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
  className,
  containerClassName,
  tone = "paper",
  bare = false,
}: SectionProps) {
  const toneStyles = {
    paper: "bg-paper text-ink",
    ink: "bg-ink text-paper",
    moss: "bg-forest-600 text-paper",
  };

  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-hidden",
        toneStyles[tone],
        className,
      )}
    >
      {/* Off-grid oversized chapter numeral, hidden on small screens */}
      {index && !bare && (
        <span
          className={cn(
            "pointer-events-none absolute left-4 top-16 hidden select-none font-display text-[140px] leading-none tracking-tightest opacity-[0.06] md:block lg:left-8 lg:text-[200px]",
            tone === "paper" ? "text-ink" : "text-paper",
          )}
          aria-hidden
        >
          {index}
        </span>
      )}

      <div
        className={cn(
          "relative mx-auto w-full max-w-[1320px] px-6 py-20 sm:py-24 lg:px-10 lg:py-28",
          containerClassName,
        )}
      >
        {!bare && (eyebrow || title || intro) && (
          <header className="mb-12 max-w-3xl sm:mb-16">
            {eyebrow && (
              <span
                className={cn(
                  "inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em]",
                  tone === "paper" ? "text-ink-muted" : "text-paper/70",
                )}
              >
                <span
                  className={cn(
                    "h-px w-7",
                    tone === "paper" ? "bg-ink/30" : "bg-paper/30",
                  )}
                />
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="display-headline mt-5 text-4xl sm:text-5xl lg:text-[4.5rem]">
                {title}
              </h2>
            )}
            {intro && (
              <p
                className={cn(
                  "mt-5 max-w-xl text-pretty text-[15.5px] leading-relaxed",
                  tone === "paper" ? "text-ink-muted" : "text-paper/70",
                )}
              >
                {intro}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
