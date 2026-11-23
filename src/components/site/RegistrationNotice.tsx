import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarClock } from "lucide-react";
import { createContext, useCallback, useContext, useState, type MouseEvent, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CLASSES_START, NEXT_COHORT, REGISTRATION_FEE, REGISTRATION_OPENS, WHATSAPP_LINK } from "@/data/site";
import { isRegistrationOpen } from "@/lib/registration";

type Gate = (e: MouseEvent) => void;
const RegistrationGateContext = createContext<Gate>(() => {});

/** Wraps the site so every Apply button can show the "registration not open yet" popup. */
export function RegistrationNoticeProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const gate = useCallback<Gate>((e) => {
    if (isRegistrationOpen()) return;
    e.preventDefault();
    setOpen(true);
  }, []);

  return (
    <RegistrationGateContext.Provider value={gate}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="glass max-w-md rounded-[2rem] border-border p-7 sm:rounded-[2rem]">
          <DialogHeader className="items-center text-center sm:text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-primary/15 text-primary">
              <CalendarClock className="size-7" />
            </span>
            <p className="eyebrow mt-4">{NEXT_COHORT}</p>
            <DialogTitle className="mt-2 text-2xl font-extrabold leading-tight">
              Registration for BSSTI is not open yet
            </DialogTitle>
            <DialogDescription className="mt-2 text-base text-muted-foreground">
              Registration opens on <span className="font-semibold text-foreground">{REGISTRATION_OPENS}</span>.
              Join our WhatsApp community to get notified the moment it opens.
            </DialogDescription>
          </DialogHeader>
          <dl className="mt-2 grid grid-cols-3 gap-2 text-center">
            {[
              ["Opens", "1 Dec 2026"],
              ["Classes", CLASSES_START.replace(" February ", " Feb ")],
              ["Fee", REGISTRATION_FEE],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-border bg-secondary/40 px-2 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{k}</dt>
                <dd className="mt-1 text-sm font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-2 flex flex-col gap-2.5">
            <Button asChild variant="hero" size="pill">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                Get notified on WhatsApp <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="glass" size="pill">
              <Link to="/bssti" onClick={() => setOpen(false)}>
                Learn about BSSTI
              </Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </RegistrationGateContext.Provider>
  );
}

/** onClick handler for Apply links: shows the popup instead of navigating while registration is closed. */
export function useRegistrationGate(): Gate {
  return useContext(RegistrationGateContext);
}
