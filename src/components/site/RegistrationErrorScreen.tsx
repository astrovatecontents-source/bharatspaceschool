import { Lightbulb } from "lucide-react";
import { Logo } from "./Logo";

function ServerWarningIllustration() {
  return (
    <svg viewBox="0 0 180 160" className="h-40 w-44" aria-hidden="true">
      {[96, 76, 56].map((y, i) => (
        <g key={y}>
          <path d={`M10 ${y} L70 ${y + 30} L130 ${y} L70 ${y - 30} Z`} className="fill-notice-foreground" />
          <path d={`M10 ${y} L70 ${y + 30} L70 ${y + 44} L10 ${y + 14} Z`} className={i === 2 ? "fill-notice-foreground" : "fill-notice-muted/70"} />
          <path d={`M70 ${y + 30} L130 ${y} L130 ${y + 14} L70 ${y + 44} Z`} className="fill-notice-muted" />
          {i < 2 && [0, 1, 2].map((d) => <circle key={d} cx={92 + d * 9} cy={y + 26 - d * 4.5} r="2.2" className="fill-notice" />)}
        </g>
      ))}
      <path d="M70 26 L130 56 L70 86 L10 56 Z" className="fill-muted-foreground/20" />
      <path d="M70 30 L124 56 L70 82 L16 56 Z" fill="oklch(0.92 0.01 257)" />
      <path d="M128 70 L172 128 L130 128 Z" className="fill-notice stroke-notice-foreground" strokeWidth="3" strokeLinejoin="round" />
      <path d="M128 70 L114 128 L130 128 Z" className="fill-primary" />
      <rect x="146" y="92" width="6" height="20" rx="3" className="fill-primary" />
      <circle cx="149" cy="119" r="3.5" className="fill-primary" />
    </svg>
  );
}

export function RegistrationErrorScreen() {
  return (
    <section className="bg-notice text-notice-foreground">
      <div className="mx-auto flex min-h-[85vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
        <ServerWarningIllustration />
        <h1 className="mt-8 font-sans text-2xl font-medium sm:text-3xl">Registration Processing Error</h1>
        <p className="mt-4 text-base text-notice-muted sm:text-lg">
          We're Sorry! We are unable to process your registration at this time.
        </p>
        <span className="mt-14 inline-flex items-center gap-2 rounded-md border border-primary/30 bg-notice-tip px-4 py-1.5 text-sm text-notice-muted">
          <Lightbulb className="size-4" /> What You Can Do.
        </span>
        <p className="mt-6 text-sm leading-7 text-notice-muted sm:text-base">
          This might be a temporary issue. Please try again in a few minutes.
          <br />
          If the problem persists, you can contact our support team for assistance.
        </p>
        <div className="mt-20 rounded-xl bg-background px-4 py-2">
          <Logo />
        </div>
      </div>
    </section>
  );
}
