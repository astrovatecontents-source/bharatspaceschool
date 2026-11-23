import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Linkedin, Instagram, Youtube, Twitter } from "lucide-react";
import { Logo } from "./Logo";
import { useRegistrationGate } from "@/components/site/RegistrationNotice";
import { CONTACT, programs } from "@/data/site";

export function Footer() {
  const gate = useRegistrationGate();
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              India's career academy for the space economy. Learn from mission engineers, build real
              hardware and data projects, and intern on live missions.
            </p>
            <div className="mt-6 flex gap-2">
              {[Linkedin, Instagram, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="eyebrow mb-4">Programs</h4>
            <ul className="space-y-2.5 text-sm">
              {programs.map((p) => (
                <li key={p.id}>
                  <Link to="/apply" search={{ track: p.id }} onClick={gate} className="text-muted-foreground hover:text-foreground">
                    {p.abbreviation} — {p.duration}, {p.mode}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/programs" className="text-muted-foreground hover:text-foreground">
                  View programmes page
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
              <li><Link to="/outcomes" className="text-muted-foreground hover:text-foreground">Outcomes & Internships</Link></li>
              <li><Link to="/apply" search={{}} onClick={gate} className="text-muted-foreground hover:text-foreground">Apply</Link></li>
              <li><Link to="/bssti" className="text-muted-foreground hover:text-foreground">BSSTI Internship</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" />Astrovate Space Campus, Electronic City Phase 1, Bengaluru 560100</li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                <span className="flex flex-col gap-1">
                  {CONTACT.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-foreground">
                      {p.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-foreground">
                  {CONTACT.email.split("@")[0]}@<wbr />{CONTACT.email.split("@")[1]}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-border glass p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Bharat Space School</span> is an initiative of the{" "}
            <span className="text-foreground">Internship & Talent Development Dept.</span>,{" "}
            <span className="font-semibold text-primary">Astrovate Space</span>.
          </p>
          <p className="font-mono text-xs text-muted-foreground">© 2026 Astrovate Space. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
