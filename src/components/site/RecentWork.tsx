import smartDesktop from "@/assets/smart-desktop.png.asset.json";
import smartMobile from "@/assets/smart-mobile.jpg.asset.json";
import cawDesktop from "@/assets/caw-roofing-desktop.png.asset.json";
import cawMobile from "@/assets/caw-roofing-mobile.jpg.asset.json";
import nsdDesktop from "@/assets/nsd-desktop.png.asset.json";
import nsdMobile from "@/assets/nsd-mobile.jpg.asset.json";

type Project = {
  name: string;
  desktop: string;
  mobile: string;
  description: string;
  impact: string[];
  link: string;
};

const projects: Project[] = [
  {
    name: "Smart Servicing & Repair",
    desktop: smartDesktop.url,
    mobile: smartMobile.url,
    description:
      "Designed to help the business establish a stronger online presence and create a more professional customer experience.",
    impact: ["Builds trust", "Improves visibility", "Makes contact easier", "Encourages inquiries"],
    link: "https://smartservicesandrepair.co.uk/",
  },
  {
    name: "CAW Roofing & Guttering LTD",
    desktop: cawDesktop.url,
    mobile: cawMobile.url,
    description:
      "Built to help the business present services professionally and improve customer confidence.",
    impact: ["Stronger brand image", "Improved trust", "Better visibility", "More inquiries"],
    link: "https://cawroofingandguttering.co.uk/",
  },
  {
    name: "NSD Mobile Mechanic",
    desktop: nsdDesktop.url,
    mobile: nsdMobile.url,
    description:
      "Created to help the business establish a professional online presence and improve customer accessibility.",
    impact: ["Professional image", "Better accessibility", "Increased inquiries", "Improved credibility"],
    link: "https://nsdmobilemechanic.co.uk/",
  },
];

export function RecentWork() {
  return (
    <section id="work" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader label="Recent Work" title="Crafted for businesses that mean business." subtitle="Websites designed to help businesses build trust, attract customers and grow online." />

        <div className="mt-16 lg:mt-24 space-y-24 lg:space-y-32">
          {projects.map((p, i) => (
            <ProjectRow key={p.name} project={p} reverse={i % 2 === 1} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, reverse, index }: { project: Project; reverse: boolean; index: number }) {
  return (
    <article className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
      <div className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
        <div className="relative">
          {/* Desktop screenshot */}
          <div className="rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-[var(--shadow-card)] bg-surface">
            <div className="flex items-center gap-1.5 px-3 py-2 bg-black/40 border-b border-white/10">
              <span className="size-2 rounded-full bg-white/20" />
              <span className="size-2 rounded-full bg-white/20" />
              <span className="size-2 rounded-full bg-white/20" />
            </div>
            <img src={project.desktop} alt={`${project.name} desktop`} className="block w-full h-auto" loading="lazy" />
          </div>
          {/* Mobile screenshot overlay */}
          <div className={`hidden sm:block absolute -bottom-10 ${reverse ? "-left-6" : "-right-6"} w-[26%] max-w-[180px] rounded-[1.4rem] overflow-hidden ring-1 ring-white/15 shadow-[var(--shadow-card)] bg-surface`}>
            <img src={project.mobile} alt={`${project.name} mobile`} className="block w-full h-auto" loading="lazy" />
          </div>
          {/* glow */}
          <div className="absolute -z-10 inset-10 rounded-full blur-3xl opacity-30 [background:var(--gradient-primary)]" />
        </div>
      </div>

      <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
        <span className="text-xs font-mono text-muted-foreground">— Project 0{index}</span>
        <h3 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-4 text-muted-foreground leading-relaxed">{project.description}</p>

        <ul className="mt-6 grid grid-cols-2 gap-2">
          {project.impact.map((tag) => (
            <li key={tag} className="text-sm rounded-lg glass px-3 py-2 text-muted-foreground">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground bg-[image:var(--gradient-primary)] shadow-[var(--shadow-glow)] hover:opacity-95 transition"
          >
            Live Website <span aria-hidden>↗</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium glass hover:bg-white/5 transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </article>
  );
}

export function SectionHeader({
  label,
  title,
  subtitle,
  align = "left",
}: {
  label: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "max-w-3xl mx-auto text-center" : "max-w-3xl"}>
      <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-muted-foreground">
        <span className="size-1.5 rounded-full bg-[image:var(--gradient-primary)]" />
        {label}
      </span>
      <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl leading-relaxed">{subtitle}</p>}
    </div>
  );
}
