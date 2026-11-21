import { Link } from "@tanstack/react-router";
import { ArrowRight, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProgramsComingSoon() {
  return (
    <div className="glass relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12">
      <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-primary/15 text-primary">
        <Rocket className="size-8" />
      </span>
      <p className="eyebrow mt-6">Programmes</p>
      <h3 className="mx-auto mt-3 max-w-2xl text-2xl font-bold sm:text-3xl">
        Our programmes are being announced soon
      </h3>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
        Apply now to reserve your seat for the scholarship test. We'll share the full programme details,
        curriculum and mentors with you as soon as they're announced.
      </p>
      <div className="mt-8 flex justify-center">
        <Button asChild variant="hero" size="xl">
          <Link to="/apply" search={{}}>
            Apply & get notified <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
