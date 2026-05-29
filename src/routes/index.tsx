import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Mail, Phone, Github, Linkedin, Sparkles, MapPin, X, GraduationCap, Briefcase, Award, FolderGit2 } from "lucide-react";
import { useState, useEffect } from "react";
import portrait from "@/assets/tharun-portrait.jpeg";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { journeyYears, skills } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tharun — AI & Data Science Engineer" },
      { name: "description", content: "Portfolio of Tharun, AI & Data Science engineer building intelligent, explainable systems — from IEEE-published research to production ML." },
      { property: "og:title", content: "Tharun — AI & Data Science Engineer" },
      { property: "og:description", content: "From classroom curiosity to IEEE-published research and pan-India ML systems." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-screen bg-background">
      <WelcomeModal />
      <SiteNav />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Journey />
      <Contact />
      <SiteFooter />
    </div>
  );
}

/* ==========================================================================
   NEW COMPONENT: Welcome Modal (Only shows on first entry)
   ========================================================================== */
function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has already seen this guide
    const hasVisited = localStorage.getItem("tharun_portfolio_visited");
    if (!hasVisited) {
      // Small timeout so it pops up smoothly right after the site layout finishes loading
      const timer = setTimeout(() => setIsOpen(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem("tharun_portfolio_visited", "true");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/40 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-xl rounded-3xl border border-border bg-background p-6 shadow-2xl md:p-8 animate-in zoom-in-95 duration-300">
        
        {/* Close Button Cross top right */}
        <button 
          onClick={handleClose} 
          className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-ink transition-colors"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-6">
          <p className="chip w-fit"><Sparkles className="h-3.5 w-3.5 text-ink" /> Hello &amp; Welcome</p>
          <h2 className="display mt-4 text-3xl md:text-4xl">
            Explore my <span className="italic">AI &amp; Data Science</span> universe.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Welcome to my space! Here is a quick breakdown of what you can discover across my platform sections:
          </p>
        </div>

        {/* Pages Roadmap Cards */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          
          <Link to="/projects" onClick={handleClose} className="group rounded-2xl border border-border bg-card p-4 transition-all hover:bg-accent">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-highlight p-2 text-ink">
                <FolderGit2 className="h-4 w-4" />
              </div>
              <p className="font-display font-medium text-lg flex items-center gap-1">
                Projects <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              Dive into 20+ shipped ML projects including PriceIQ and production systems.
            </p>
          </Link>

          <Link to="/internships" onClick={handleClose} className="group rounded-2xl border border-border bg-card p-4 transition-all hover:bg-accent">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-highlight p-2 text-ink">
                <Briefcase className="h-4 w-4" />
              </div>
              <p className="font-display font-medium text-lg flex items-center gap-1">
                Internships <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              Explore my technical research engineering path at IIT Tirupati &amp; SRM.
            </p>
          </Link>

          <Link to="/certifications" onClick={handleClose} className="group rounded-2xl border border-border bg-card p-4 transition-all hover:bg-accent">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-highlight p-2 text-ink">
                <Award className="h-4 w-4" />
              </div>
              <p className="font-display font-medium text-lg flex items-center gap-1">
                Credentials <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              Validated expertise certifications across Advanced Data Science, AI, and Cloud frameworks.
            </p>
          </Link>

          <a href="#about" onClick={handleClose} className="group rounded-2xl border border-border bg-card p-4 transition-all hover:bg-accent">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-highlight p-2 text-ink">
                <GraduationCap className="h-4 w-4" />
              </div>
              <p className="font-display font-medium text-lg flex items-center gap-1">
                My Story <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              From teaching physics on YouTube to presenting peer-reviewed research papers at IEEE.
            </p>
          </a>

        </div>

        {/* Action Button */}
        <div className="mt-6 flex items-center justify-end">
          <button 
            onClick={handleClose} 
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform hover:scale-102 active:scale-98"
          >
            Enter Portfolio <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
}

/* ==========================================================================
   REST OF YOUR RENDER FUNCTIONS (UNTOUCHED HERO, ABOUT, SKILLS, ETC.)
   ========================================================================== */
function Hero() {
  return (
    <section className="relative border-b border-border grid-dots">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7">
          <p className="chip"><Sparkles className="h-3.5 w-3.5" /> Hi, Tharun here</p>
          <h1 className="display mt-6 text-4xl sm:text-5xl md:text-7xl lg:text-8xl">
            AI <span className="italic text-muted-foreground">won't replace you;</span>{" "}
            but if you don't know AI,{" "}
            <span className="bg-highlight px-2 block sm:inline mt-2 sm:mt-0">
              you will be replaced.
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            An AI & Data Scientist driving complex data analytics and engineering intelligent ML systems into production-ready, shippable solutions.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform hover:scale-105">
              Hire me <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-accent">
              See my work <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="editorial-card overflow-hidden">
            <div className="flex items-center justify-between p-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Available for work
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-highlight px-3 py-1 text-xs">
                <MapPin className="h-3 w-3" /> Tamil Nadu, India
              </span>
            </div>
            <img
              src={portrait}
              alt="Tharun portrait"
              width={896}
              height={1024}
              className="aspect-[7/8] w-full object-cover [filter:brightness(1.08)_contrast(1.02)_saturate(0.95)]"
            />
          </div>

          <div className="absolute -left-6 -bottom-4 hidden max-w-[220px] rounded-2xl border border-border bg-card p-4 shadow-xl md:block">
            <p className="text-xs text-muted-foreground">Published Researcher</p>
            <p className="mt-1 text-sm font-medium leading-snug">
              Side-Collision framework with EKF + Bi-LSTM — peer-reviewed
            </p>
          </div>
          <div className="absolute -right-4 -bottom-20 hidden max-w-[200px] rounded-2xl border border-border bg-ink p-4 text-paper shadow-xl md:block">
            <p className="text-xs opacity-60">Hackathon</p>
            <p className="mt-1 text-sm font-medium leading-snug">
              IIT Tirupati winner — earned a research internship.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px border-t border-border bg-border px-0 md:grid-cols-4">
        <Stat to="/projects" big="20+" label="Shipped projects" />
        <Stat big="10+" label="Awards & honors" />
        <Stat to="/internships" big="5" label="Internships" />
        <Stat to="/certifications" big="8+" label="Certifications" />
      </div>
    </section>
  );
}

function Stat({ big, label, to }: { big: string; label: string; to?: "/projects" | "/internships" | "/certifications" }) {
  const inner = (
    <div className="group bg-background p-8 transition-colors hover:bg-accent">
      <p className="font-display text-5xl">{big}</p>
      <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
        {label}
        {to && <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />}
      </p>
    </div>
  );
  return to ? <Link to={to}>{inner}</Link> : inner;
}

function Marquee() {
  const items = ["Machine Learning", "Deep Learning", "Computer Vision", "Data Engineering", "Research", "Python", "AWS", "Power BI", "SHAP", "EKF Fusion", "Bi-LSTM", "Streamlit"];
  return (
    <div className="overflow-hidden border-b border-border bg-card/40 py-6">
      <div className="flex w-max animate-marquee gap-12 px-6">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="font-display text-3xl text-muted-foreground">
            {t} <span className="text-highlight">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 py-20 md:grid-cols-12 md:py-32">
        <div className="md:col-span-5">
          <p className="chip">About</p>
          <h2 className="display mt-5 text-4xl md:text-6xl">
            From classroom curiosity to <span className="italic">production</span> intelligence.
          </h2>
        </div>
        <div className="space-y-6 md:col-span-7">
          <p className="text-lg leading-relaxed">
            I started with a simple idea — that a friend is the best teacher. So I taught my classmates
            physics on YouTube. Four years later, that same instinct of explaining complex things clearly
            powers everything I build, from{" "}
            <span className="bg-highlight px-1">explainable freight pricing models</span> to peer-reviewed
            research at IEEE.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Today I work across the full AI stack: data engineering, ML modeling, explainability and
            deployment. I prefer systems that ship — DVARPAL has been running in my college library for
            two years; PriceIQ serves quotes in under 200ms.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">Education</p>
              <p className="mt-1 font-medium">B.Tech — AI &amp; Data Science</p>
              <p className="text-sm text-muted-foreground">Christ the King Engineering College</p>
            </div>
            <div className="rounded-2xl border border-border bg-ink p-5 text-paper">
              <p className="text-xs opacity-60">Currently</p>
              <p className="mt-1 font-medium">Research Intern</p>
              <p className="text-sm opacity-70">IIT Tirupati · Geospatial Intelligence Lab</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="border-b border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 md:py-32">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="chip">Toolkit</p>
            <h2 className="display mt-5 text-4xl md:text-6xl">What I work with.</h2>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {skills.map((cat, i) => (
            <div key={cat.name} className="editorial-card p-8 md:p-10">
              <p className="font-mono text-sm text-muted-foreground">0{i + 1} / 03</p>
              <h3 className="display mt-4 text-3xl md:text-4xl">{cat.name}</h3>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {cat.items.map((s) => (
                  <span key={s} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="chip">The Journey</p>
            <h2 className="display mt-5 text-4xl md:text-6xl">Four years, one trajectory.</h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            <strong>Bachelor's of Technology in AI & Data Science — 2022 to 2026.</strong> Each year has been a chapter of growth, challenges and milestones that have shaped my path as an AI & Data Science engineer. Here's a look at the highlights from each year, showcasing the projects, achievements and experiences that have defined my journey so far.
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {journeyYears.map((y, i) => (
            <YearBlock key={y.year} year={y.year} theme={y.theme} items={y.items} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function YearBlock({ year, theme, items, index }: { year: string; theme: string; items: { title: string; blurb: string; image?: string }[]; index: number }) {
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-muted-foreground">CHAPTER 0{index + 1}</p>
          <h3 className="display mt-3 text-4xl md:text-6xl">{year}</h3>
          <p className="mt-3 text-lg italic text-muted-foreground md:text-xl">{theme}</p>
        </div>
        <p className="hidden text-xs text-muted-foreground md:block">Scroll horizontally →</p>
      </div>

      <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 [scrollbar-width:thin]">
        <div className="flex snap-x snap-mandatory gap-6">
          {items.map((item, idx) => (
            <article
              key={idx}
              className="editorial-card flex w-[85vw] max-w-sm flex-none snap-start flex-col overflow-hidden md:w-[380px]"
            >
              <div className="flex items-center justify-between px-5 pt-4">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                <span className="rounded-full bg-highlight px-3 py-1 font-mono text-xs">{year}</span>
              </div>
              <div className="mt-4 aspect-[3/4] w-full overflow-hidden bg-highlight/40">
                {item.image ? (
                  <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover object-top" />
                ) : (
                  <div className="grid-dots flex h-full w-full items-center justify-center">
                    <p className="display text-8xl text-ink/60">0{idx + 1}</p>
                  </div>
                )}
              </div>
              <div className="flex-1 p-6">
                <h4 className="display text-2xl">{item.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 md:py-32">
        <p className="chip">Contact</p>
        <h2 className="display mt-5 text-4xl md:text-7xl">
          Ready to build something <span className="italic text-highlight">intelligent</span>?
        </h2>
        <p className="mt-6 max-w-2xl text-xl opacity-80 md:text-2xl">
          Open to full-time AI/ML roles, research collaborations and consulting on explainable ML systems.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <a href="mailto:tharunkumarstk764@gmail.com" className="group flex items-center gap-5 rounded-3xl border border-paper/15 p-7 transition-colors hover:bg-paper/10">
            <Mail className="h-8 w-8 flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm uppercase tracking-wider opacity-60">Email</p>
              <p className="mt-1 break-all text-lg font-semibold md:text-xl">tharunkumarstk764@gmail.com</p>
            </div>
            <ArrowUpRight className="h-6 w-6 flex-shrink-0 opacity-60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
          </a>
          <a href="tel:+916380095753" className="group flex items-center gap-5 rounded-3xl border border-paper/15 p-7 transition-colors hover:bg-paper/10">
            <Phone className="h-8 w-8 flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm uppercase tracking-wider opacity-60">Phone</p>
              <p className="mt-1 text-lg font-semibold md:text-xl">+91 63800 95753</p>
            </div>
            <ArrowUpRight className="h-6 w-6 flex-shrink-0 opacity-60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
          </a>
          <a href="https://www.linkedin.com/in/tharunkumarsrini/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-3xl border border-paper/15 p-7 transition-colors hover:bg-paper/10">
            <Linkedin className="h-8 w-8 flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm uppercase tracking-wider opacity-60">LinkedIn</p>
              <p className="mt-1 break-all text-lg font-semibold md:text-xl">linkedin.com/in/tharunkumarsrini</p>
            </div>
            <ArrowUpRight className="h-6 w-6 flex-shrink-0 opacity-60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
          </a>
          <a href="https://github.com/Tharun-Design" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-3xl border border-paper/15 p-7 transition-colors hover:bg-paper/10">
            <Github className="h-8 w-8 flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm uppercase tracking-wider opacity-60">GitHub</p>
              <p className="mt-1 break-all text-lg font-semibold md:text-xl">github.com/Tharun-Design</p>
            </div>
            <ArrowUpRight className="h-6 w-6 flex-shrink-0 opacity-60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
          </a>
        </div>
      </div>
    </section>
  );
}