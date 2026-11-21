import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/brand/bharat-space-school-logo.png.asset.json";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Bharat Space School home">
      <img
        src={logoAsset.url}
        alt="Bharat Space School"
        width={1322}
        height={473}
        className="h-10 w-auto sm:h-12"
      />
      {!compact && (
        <span className="hidden border-l border-border pl-3 leading-tight lg:block">
          <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            by Astrovate Space
          </span>
          <span className="mt-1 block text-[11px] text-muted-foreground">Internship &amp; Talent Dev.</span>
        </span>
      )}
    </Link>
  );
}
