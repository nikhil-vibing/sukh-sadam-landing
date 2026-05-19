import { Phone } from "lucide-react";

export function CrisisStrip() {
  return (
    <div className="relative z-50 hairline-b bg-paper-50/70 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-6 py-2 text-[12px] text-ink-muted lg:px-10">
        <p className="hidden sm:block">
          <span className="font-medium text-ink">In crisis right now?</span>{" "}
          Talk to a trained counselor. Free, anonymous, 24/7.
        </p>
        <p className="sm:hidden font-medium text-ink">Crisis support, 24/7</p>
        <a
          href="tel:9152987821"
          className="group flex items-center gap-1.5 font-medium text-helpline transition-colors hover:text-ink"
        >
          <Phone className="h-3 w-3" />
          <span>iCall · 9152987821</span>
        </a>
      </div>
    </div>
  );
}
