import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { bsstiSlides } from "@/data/site";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5000;

/** Masai-style auto-sliding banner of BSSTI updates at the top of the home hero. */
export function HeroUpdates() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => api.scrollNext(), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [api, paused]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Carousel setApi={setApi} opts={{ loop: true }} aria-label="BSSTI updates">
        <CarouselContent className="-ml-0">
          {bsstiSlides.map((s, i) => (
            <CarouselItem key={s.id} className="pl-0">
              <article className="relative isolate flex min-h-[340px] overflow-hidden rounded-[2rem] border border-border shadow-card sm:min-h-[300px]">
                <img
                  src={s.image}
                  alt=""
                  loading={i === 0 ? "eager" : "lazy"}
                  className="absolute inset-0 -z-20 size-full object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/70 to-background/15" />
                <div className="flex w-full flex-col justify-between gap-6 p-6 pb-12 sm:p-10 sm:pb-12 md:flex-row md:items-center">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3">
                      {s.logos?.map((l) => (
                        <span key={l.name} className="grid h-9 bg-logo-tile place-items-center rounded-lg px-2">
                          <img src={l.src} alt={l.name} className="h-6 w-auto object-contain" />
                        </span>
                      ))}
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        {s.tag}
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">{s.title}</h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{s.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.chips.map((c) => (
                        <li
                          key={c}
                          className="rounded-full border border-foreground/20 bg-background/40 px-3.5 py-1 text-sm font-medium backdrop-blur"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button asChild variant="hero" size="pill" className="self-start md:self-center">
                    <Link to="/bssti">
                      {s.cta} <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {bsstiSlides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => api?.scrollTo(i)}
            aria-label={`Show update ${i + 1}: ${s.title}`}
            aria-current={i === current}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              i === current ? "w-7 bg-foreground" : "w-2 bg-foreground/40 hover:bg-foreground/70",
            )}
          />
        ))}
      </div>
    </div>
  );
}
