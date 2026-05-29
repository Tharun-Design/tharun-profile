import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteNav, SiteFooter } from "./SiteNav";

export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <section className="border-b border-border grid-dots">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <p className="mt-8 chip">{eyebrow}</p>
          <h1 className="display mt-5 text-5xl md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{intro}</p>
        </div>
      </section>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">{children}</main>
      <SiteFooter />
    </div>
  );
}
