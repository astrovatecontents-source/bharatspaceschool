import { ArrowUpRight, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_RELOCATION } from "@/data/site";
import logoAsset from "@/assets/brand/bharat-space-school-logo.png.asset.json";

export function WebsiteMoved() {
  return (
    <main className="flex min-h-svh flex-col bg-background px-6 text-foreground">
      <header className="mx-auto w-full max-w-5xl border-b border-border py-7">
        <img src={logoAsset.url} alt="Bharat Space School" width={1322} height={473} className="h-12 w-auto max-w-full object-contain" />
      </header>
      <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start justify-center py-16">
        <div className="mb-7 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-accent">
          <Megaphone className="size-4" /> Official notice
        </div>
        <p className="mb-3 text-lg font-semibold">Bharat Space School</p>
        <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">{SITE_RELOCATION.title}</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{SITE_RELOCATION.message}</p>
        <Button asChild variant="hero" size="lg" className="mt-8 h-auto min-h-12 whitespace-normal rounded-md py-3">
          <a href={SITE_RELOCATION.url}>Visit our new website <ArrowUpRight /></a>
        </Button>
        <a href={SITE_RELOCATION.url} className="mt-4 max-w-full break-all text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent">{SITE_RELOCATION.url}</a>
      </section>
      <footer className="mx-auto w-full max-w-5xl border-t border-border py-6 text-sm leading-relaxed text-muted-foreground">
        Internship &amp; Talent Development Dept. · Astrovate Space
      </footer>
    </main>
  );
}