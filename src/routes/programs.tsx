import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProgramCard } from "@/components/site/ProgramCard";
import { ProgramsComingSoon } from "@/components/site/ProgramsComingSoon";
import { programs } from "@/data/site";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programmes | Bharat Space School by Astrovate Space" },
      {
        name: "description",
        content:
          "Bharat Space Science & Technology Internship (BSSTI) — a 3-month online internship in educational collaboration with IIT Hyderabad and IIST Thiruvananthapuram.",
      },
      { property: "og:title", content: "Programmes | Bharat Space School" },
      {
        property: "og:description",
        content: "BSSTI 2027 – Batch 01: Building India's Next Generation of Space Innovators.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  return (
    <>
      <section className="hero-beam overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 lg:pt-24">
          <SectionHeading
            eyebrow="Programmes"
            title={
              <>
                Programmes built for <span className="text-gradient">India's space missions</span>
              </>
            }
            subtitle="Learn with Bharat Space School in educational collaboration with leading Indian institutes."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        {programs.length === 0 ? (
          <ProgramsComingSoon />
        ) : (
          <div className="mx-auto grid max-w-5xl items-stretch justify-center gap-8 md:grid-cols-[repeat(auto-fit,minmax(320px,520px))]">
            {programs.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
