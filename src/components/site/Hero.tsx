import { useEffect, useState } from "react";
import { Facebook, Instagram } from "lucide-react";
import smartDesktop from "@/assets/smart-desktop.png.asset.json";
import cawDesktop from "@/assets/caw-roofing-desktop.png.asset.json";
import nsdDesktop from "@/assets/nsd-desktop.png.asset.json";

type Showcase = {
  name: string;
  category: string;
  desktop: string;
};

const showcases: Showcase[] = [
  { name: "Smart Servicing & Repair", category: "Automotive Service Business", desktop: smartDesktop.url },
  { name: "CAW Roofing & Guttering LTD", category: "Roofing & Guttering Company", desktop: cawDesktop.url },
  { name: "NSD Mobile Mechanic", category: "Mobile Mechanic Business", desktop: nsdDesktop.url },
];

export function Hero() {
  return (
    <section id="home" className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 [background:var(--gradient-hero)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(60%_60%_at_50%_30%,#000,transparent)] opacity-60 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left */}
        <div className="lg:col-span-7 animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-[image:var(--gradient-primary)]" />
            Helping businesses grow online
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
            We help businesses build a{" "}
            <span className="text-gradient">stronger online presence.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Professional websites and digital systems designed to help businesses
            attract more customers and grow online.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium glass-strong hover:bg-white/5 transition">
              View Our Work
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-primary-foreground bg-[image:var(--gradient-primary)] shadow-[var(--shadow-glow)] hover:opacity-95 transition">
              Get a Quote <span aria-hidden>→</span>
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {["Professional Websites", "Lead Generation Systems", "Automation Solutions"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check />{t}</li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
            <a href="tel:+447848198414" className="text-muted-foreground hover:text-foreground transition">+44 7848 198414</a>
            <a href="mailto:info@qhashtechsolutions.com" className="text-muted-foreground hover:text-foreground transition">info@qhashtechsolutions.com</a>
            <div className="flex items-center gap-2">
              <a href="https://www.facebook.com/profile.php?id=61574125355447" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid place-items-center size-8 rounded-full glass hover:bg-white/10 transition">
                <Facebook className="size-4" />
              </a>
              <a href="https://www.instagram.com/qhashtechsolutions/" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid place-items-center size-8 rounded-full glass hover:bg-white/10 transition">
                <Instagram className="size-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right — compact showcase card */}
        <div className="lg:col-span-5">
          <ShowcaseCard />
        </div>
      </div>
    </section>
  );
}

function ShowcaseCard() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((i) => (i + 1) % showcases.length), 2000);
    return () => clearInterval(id);
  }, [paused]);

  const current = showcases[active];

  return (
    <div
      className="relative animate-float"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute -z-10 inset-6 rounded-full blur-3xl opacity-30 [background:var(--gradient-primary)]" />

      <div className="glass-strong rounded-2xl p-5 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{current.category}</p>
            <p className="mt-1 text-sm font-medium truncate">{current.name}</p>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full glass px-2 py-1 text-[10px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-emerald-400" /> Live
          </span>
        </div>

        {/* Preview — full screenshot, no crop */}
        <div className="relative rounded-xl overflow-hidden ring-1 ring-white/10 bg-black/40">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-black/40">
            <span className="size-2 rounded-full bg-white/20" />
            <span className="size-2 rounded-full bg-white/20" />
            <span className="size-2 rounded-full bg-white/20" />
          </div>
          <div className="relative aspect-[16/10] bg-black/60">
            {showcases.map((s, i) => (
              <img
                key={s.name}
                src={s.desktop}
                alt={`${s.name} website preview`}
                className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ease-out ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
                loading={i === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
        </div>

        {/* Indicators */}
        <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Project showcase">
          {showcases.map((s, i) => (
            <button
              key={s.name}
              role="tab"
              aria-selected={i === active}
              aria-label={`Show ${s.name}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? "w-5 bg-foreground" : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Bottom list */}
        <div className="mt-5 pt-5 border-t border-white/10">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Recent Client Projects</p>
          <ul className="space-y-2">
            {showcases.map((s, i) => (
              <li
                key={s.name}
                className={`flex items-center gap-2 text-xs transition-colors ${
                  i === active ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                <Check small />
                <span className="truncate">{s.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Check({ small }: { small?: boolean }) {
  const size = small ? "size-4" : "size-5";
  const icon = small ? 9 : 11;
  return (
    <span className={`grid place-items-center ${size} rounded-full bg-[image:var(--gradient-primary)]/20 ring-1 ring-white/10 shrink-0`}>
      <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-foreground">
        <path d="M5 12l5 5L20 7" />
      </svg>
    </span>
  );
}
