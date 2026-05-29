import { createFileRoute } from "@tanstack/react-router";
import { Trophy, ImageIcon } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { projects } from "@/data/portfolio";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Tharun" },
      { name: "description", content: "20+ AI, ML and data-science projects from Tharun — including PriceIQ, IEEE-published research and hackathon-winning systems." },
      { property: "og:title", content: "Projects — Tharun" },
      { property: "og:description", content: "Selected work across four years, organized by year and impact." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const grouped = projects.reduce<Record<string, typeof projects>>((acc, p) => {
    (acc[p.year] ||= []).push(p);
    return acc;
  }, {});
  const yearsSorted = Object.keys(grouped).sort().reverse();

  return (
    <PageShell
      eyebrow={`${projects.length} selected works`}
      title={<>A curated collection of <span className="italic text-muted-foreground">my most impactful</span> <span className="bg-highlight px-2">projects</span>.</>}
      intro="Each one selected to showcase not only the final result, but also the strategic and engineering decisions behind it."
    >
      <div className="space-y-20">
        {yearsSorted.map((year) => (
          <div key={year}>
            <div className="flex items-end justify-between border-b border-border pb-4">
              <h2 className="display text-3xl md:text-5xl">{year}</h2>
              <p className="font-mono text-xs text-muted-foreground">{grouped[year].length} projects</p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {grouped[year].map((p) => (
                <article key={p.title} className="editorial-card group flex flex-col overflow-hidden transition-all hover:-translate-y-1">
                  <div className="relative aspect-[16/9] grid-dots bg-highlight/40">
                    {p.image ? (
                      <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <ImageIcon className="h-10 w-10 text-ink/40" />
                        <p className="mt-3 font-mono text-xs text-muted-foreground">Upload project image</p>
                      </div>
                    )}
                    {p.award && (
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-medium text-paper">
                        <Trophy className="h-3 w-3" /> {p.award}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <h3 className="display text-2xl md:text-3xl">
                      {p.title.split(" ").slice(0, 2).join(" ")}{" "}
                      <span className="italic text-muted-foreground">{p.title.split(" ").slice(2).join(" ")}</span>
                    </h3>
                    <p className="mt-4 text-muted-foreground">{p.description}</p>
                    {p.impact && (
                      <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300">
                        <span className="font-semibold">Impact · </span>{p.impact}
                      </p>
                    )}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto border-t border-border pt-5">
                      <span className="font-mono text-xs text-muted-foreground">{p.year}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
