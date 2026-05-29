import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/tharun-logo.png";

const links = [
  { to: "/", label: "Home", hash: undefined },
  { to: "/projects", label: "Projects", hash: undefined },
  { to: "/internships", label: "Internships", hash: undefined },
  { to: "/certifications", label: "Certifications", hash: undefined },
  { to: "/", label: "Contact", hash: "contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink p-1.5">
            <img src={logo} alt="Tharun logo" className="h-full w-full object-contain invert" />
          </span>
          <span className="font-display text-lg">Tharun</span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-border bg-card/60 p-1 md:flex">
          {links.map((l) => (
            <Link
              key={`${l.to}-${l.label}`}
              to={l.to}
              hash={l.hash}
              activeOptions={{ exact: true }}
              activeProps={{ className: l.hash ? "" : "bg-ink text-paper" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
              className="rounded-full px-4 py-1.5 text-sm font-medium transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper transition-transform hover:scale-105 md:inline-flex"
        >
          Hire Me
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/60 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <Link
                key={`m-${l.to}-${l.label}`}
                to={l.to}
                hash={l.hash}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true }}
                activeProps={{ className: l.hash ? "text-foreground" : "bg-ink text-paper" }}
                inactiveProps={{ className: "text-muted-foreground hover:text-foreground hover:bg-accent" }}
                className="rounded-2xl px-4 py-3 text-base font-medium transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ==========================================================================
   FINAL COMPONENT: SiteFooter with Yellow Headings & Stable Hover Animations
   ========================================================================== */
export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          
          {/* Left Block: Branding & Vision */}
          <div className="space-y-3 md:col-span-4">
            {/* Heading turned yellow */}
            <p className="font-display text-2xl font-bold text-highlight">Tharun.</p>
            <p className="max-w-xs text-sm font-medium text-muted-foreground leading-relaxed">
              Transforming ideas into intelligent solutions through data engineering, explainable ML models, and production systems.
            </p>
          </div>

          {/* Center Block: Internal Pages Navigation Bar */}
          <div className="md:col-span-4 md:justify-self-center">
            {/* Header turned yellow */}
            <p className="font-mono text-xs font-bold text-highlight tracking-wider uppercase mb-4">Navigation</p>
            <div className="flex flex-col gap-3">
              {links.map((l) => (
                <Link
                  key={`f-${l.to}-${l.label}`}
                  to={l.to}
                  hash={l.hash}
                  /* Uses flex items to ensure absolute positioning stability during transforms */
                  className="group flex items-center gap-2 text-base font-bold text-foreground/100 transition-colors duration-200"
                >
                  {/* Yellow indicator point symbol */}
                  <span className="text-highlight font-mono text-sm transform transition-transform duration-200 group-hover:translate-x-1">
                    &gt;
                  </span>
                  {/* Text link layer - stable tracking to eliminate jumping artifacts */}
                  <span className="transform transition-transform duration-200 group-hover:translate-x-1 block">
                    {l.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Block: External Handshakes / Social Links */}
          <div className="md:col-span-4 md:justify-self-end">
            {/* Header turned yellow */}
            <p className="font-mono text-xs font-bold text-highlight tracking-wider uppercase mb-4">Connect</p>
            <div className="flex flex-col gap-3 text-base">
              <a 
                href="mailto:tharunkumarstk764@gmail.com" 
                className="group flex items-center gap-2 font-bold text-foreground/100 transition-colors duration-200"
              >
                <span className="text-highlight font-mono text-sm transform transition-transform duration-200 group-hover:translate-x-1">&gt;</span>
                <span className="transform transition-transform duration-200 group-hover:translate-x-1 block">Email</span>
              </a>
              <a 
                href="https://www.linkedin.com/in/tharunkumarsrini/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group flex items-center gap-2 font-bold text-foreground/100 transition-colors duration-200"
              >
                <span className="text-highlight font-mono text-sm transform transition-transform duration-200 group-hover:translate-x-1">&gt;</span>
                <span className="transform transition-transform duration-200 group-hover:translate-x-1 block">LinkedIn</span>
              </a>
              <a 
                href="https://github.com/Tharun-Design" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group flex items-center gap-2 font-bold text-foreground/100 transition-colors duration-200"
              >
                <span className="text-highlight font-mono text-sm transform transition-transform duration-200 group-hover:translate-x-1">&gt;</span>
                <span className="transform transition-transform duration-200 group-hover:translate-x-1 block">GitHub</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Horizontal Border & Copyright */}
        <div className="mt-12 border-t border-border/60 pt-6 text-left">
          <p className="text-xs font-semibold text-muted-foreground">
            &copy; {new Date().getFullYear()} Tharun Kumar Srinivasan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}