import { createFileRoute } from "@tanstack/react-router";
import { Award, ImageIcon, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { certs } from "@/data/portfolio";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: "Certifications — Tharun" },
      { name: "description", content: "Microsoft Azure AI, NPTEL Elite, IEEE publication and national awards — credentials backing the work." },
      { property: "og:title", content: "Certifications — Tharun" },
      { property: "og:description", content: "Formal recognitions, Elite NPTEL grades and a peer-reviewed publication." },
    ],
  }),
  component: CertificationsPage,
});

function CertificationsPage() {
  const eliteCount = certs.filter((c) => c.issuer.includes("NPTEL")).length;
  const nationalCount = certs.filter(
    (c) =>
      c.title.includes("National Symposium") ||
      c.title.includes("Hackathon Winner") ||
      c.title.includes("Speech Competition"),
  ).length;
  const peerReviewed = certs.filter((c) => c.title.includes("IEEE")).length;

  return (
    <PageShell
      eyebrow={`${certs.length} certifications & honors`}
      title={<>Receipts for the <span className="italic text-muted-foreground">work</span> that <span className="bg-highlight px-2">shipped</span>.</>}
      intro="Industry certifications, IIT-graded NPTEL Elite courses and national symposium wins — formal recognition behind the projects."
    >
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3">
        {[
          { big: `${certs.length}`, label: "Total" },
          { big: `${eliteCount}`, label: "NPTEL Elite" },
          { big: `${nationalCount}`, label: "National awards" },
        ].map((s) => (
          <div key={s.label} className="bg-background p-8 md:p-10">
            <p className="font-display text-6xl font-bold md:text-8xl">{s.big}</p>
            <p className="mt-4 text-lg font-semibold text-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {certs.map((c, i) => (
          <article key={c.title} className="editorial-card overflow-hidden">
            <div className="relative aspect-[16/10] bg-muted">
              {c.image ? (
                <img
                  src={c.image}
                  alt={`${c.title} certificate`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="grid-dots absolute inset-0 flex flex-col items-center justify-center bg-highlight/30 text-center">
                  <ImageIcon className="h-8 w-8 text-ink/40" />
                  <p className="mt-3 font-mono text-xs text-muted-foreground">No image yet</p>
                </div>
              )}
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs text-paper">
                <Award className="h-3 w-3" /> {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="p-8">
              <p className="font-mono text-xs text-muted-foreground">{c.issuer}</p>
              <h3 className="display mt-2 text-2xl">{c.title}</h3>
              <p className="mt-4 text-sm text-muted-foreground">{c.description}</p>

              <div className="mt-6">
                <p className="font-mono text-xs text-muted-foreground">KEY SKILLS</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {c.skills.map((s) => (
                    <span key={s} className="rounded-full border border-border bg-background px-2.5 py-1 text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-xs text-muted-foreground">LEARNING OUTCOMES</p>
                <ul className="mt-3 space-y-2">
                  {c.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#" className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium hover:underline">
                View credential <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
