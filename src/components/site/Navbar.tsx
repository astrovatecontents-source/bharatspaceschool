import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { useRegistrationGate } from "@/components/site/RegistrationNotice";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/programs", label: "Programs" },
  { to: "/outcomes", label: "Outcomes & Internships" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const gate = useRegistrationGate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "glass border-x-0 border-t-0" : "border-b border-transparent",
      )}
    >
      <div className="bg-saffron py-1.5 text-center font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary-foreground">
        BSSTI 2027<span className="hidden sm:inline"> · Registration opens 1 Dec 2026</span> ·{" "}
        <Link to="/bssti" className="underline underline-offset-2">
          Learn more
        </Link>
      </div>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground bg-secondary" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="hero" size="pill" className="hidden sm:inline-flex">
            <Link to="/apply" search={{}} onClick={gate}>
              Apply Now <ArrowRight />
            </Link>
          </Button>
          <button
            className="grid size-10 place-items-center rounded-full border border-border md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="glass border-x-0 md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true }}
                className="rounded-xl px-4 py-3 text-base text-muted-foreground"
                activeProps={{ className: "text-foreground bg-secondary" }}
              >
                {l.label}
              </Link>
            ))}
            <Button asChild variant="hero" size="xl" className="mt-2">
              <Link
                to="/apply"
                search={{}}
                onClick={(e) => {
                  setOpen(false);
                  gate(e);
                }}
              >
                Apply Now <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
