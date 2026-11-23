import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { WHATSAPP_LINK } from "@/data/site";
import { useRegistrationGate } from "@/components/site/RegistrationNotice";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.05.69C5.78.69.68 5.79.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.69l6.08-1.6a11.36 11.36 0 0 0 5.39 1.37h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.34-8.05z" />
    </svg>
  );
}

export function FloatingContact() {
  const { pathname } = useLocation();
  const onApply = pathname.startsWith("/apply");
  const gate = useRegistrationGate();

  return (
    <>
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        aria-label="Join our WhatsApp community"
        className="group fixed bottom-24 right-4 z-50 flex items-center gap-2 rounded-full bg-success p-3.5 text-success-foreground shadow-card animate-pulse-ring sm:bottom-6 sm:right-6"
      >
        <WhatsAppIcon className="size-6" />
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40 sm:inline">
          Join on WhatsApp
        </span>
      </a>

      {!onApply && (
        <>
          {/* Mobile: persistent bottom apply bar */}
          <div className="glass fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-x-0 border-b-0 px-4 py-3 sm:hidden">
            <div className="leading-tight">
              <p className="text-sm font-semibold">BSSTI 2027 – Batch 01</p>
              <p className="text-xs text-muted-foreground">Registration opens 1 Dec</p>
            </div>
            <Link
              to="/apply"
              search={{}}
              onClick={gate}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-saffron px-5 text-sm font-semibold text-primary-foreground shadow-saffron"
            >
              Apply <ArrowRight className="size-4" />
            </Link>
          </div>
          {/* Desktop: persistent side tab */}
          <Link
            to="/apply"
            search={{}}
            onClick={gate}
            className="fixed right-0 top-1/2 z-40 hidden origin-bottom-right -translate-y-1/2 -rotate-90 rounded-t-xl bg-saffron px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground shadow-saffron transition-all hover:px-7 sm:block"
          >
            Apply Now
          </Link>
        </>
      )}
    </>
  );
}
