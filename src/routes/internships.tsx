import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, MapPin, Calendar, Trophy, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { internships } from "@/data/portfolio";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Internships — Tharun" },
      { name: "description", content: "Five internships across research, data science, teaching and web development — from IIT Tirupati to Nebeskie Labs." },
      { property: "og:title", content: "Internships — Tharun" },
      { property: "og:description", content: "Hands-on industry and research experience across four years." },
    ],
  }),
  component: InternshipsPage,
});

function InternshipsPage() {
  return (
    <PageShell
      eyebrow={`${internships.length} internships`}
      title={<>Where I've worked, <span className="italic text-muted-foreground">researched</span> and <span className="bg-highlight px-2">shipped</span>.</>}
      intro="From a national research lab at IIT Tirupati to data-science teams in Chennai — five chapters that built the engineer I am today."
    >
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
        {[
          { big: "5", label: "Total internships" },
          { big: "4", label: "Domains explored" },
          { big: "30+", label: "Skills acquired" },
        ].map((s) => (
          <div key={s.label} className="bg-background p-10">
            <p className="font-display text-7xl font-bold md:text-8xl">{s.big}</p>
            <p className="mt-4 text-lg font-semibold text-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 space-y-6">
        {internships.map((it, i) => (
          <article key={it.company} className="editorial-card grid gap-8 p-8 md:grid-cols-12 md:p-10">
            <div className="md:col-span-4">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-paper">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
                  <h3 className="display mt-1 text-2xl md:text-3xl">{it.company}</h3>
                </div>
              </div>
              <p className="mt-4 text-lg">{it.role}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1">
                  <Calendar className="h-3 w-3" /> {it.period}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1">
                  <MapPin className="h-3 w-3" /> {it.location}
                </span>
                {it.badge && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-highlight px-2.5 py-1 text-foreground">
                    <Trophy className="h-3 w-3" /> {it.badge}
                  </span>
                )}
              </div>
            </div>

            <div className="md:col-span-8">
              <p className="text-muted-foreground">{it.description}</p>
              <div className="mt-6">
                <p className="font-mono text-xs text-muted-foreground">SKILLS</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {it.skills.map((s) => (
                    <span key={s} className="rounded-full border border-border bg-background px-2.5 py-1 text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <p className="font-mono text-xs text-muted-foreground">KEY ACHIEVEMENTS</p>
                <ul className="mt-3 space-y-2">
                  {it.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
