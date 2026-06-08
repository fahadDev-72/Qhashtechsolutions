import { SectionHeader } from "./RecentWork";

const services = [
  {
    title: "Online Presence",
    desc: "Professional websites built to help businesses earn trust online.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
        <rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18M8 21h8M12 18v3" />
      </svg>
    ),
  },
  {
    title: "Lead Generation",
    desc: "Campaigns designed to help businesses attract more customer inquiries.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
        <path d="M3 12l9-9 9 9-9 9-9-9z" /><circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: "Automation Systems",
    desc: "Automated systems that help businesses respond faster and reduce missed opportunities.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          label="Services"
          title="Digital solutions designed to help businesses grow online."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group relative glass-strong rounded-3xl p-8 lg:p-10 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:ring-white/20"
            >
              <div className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition [background:radial-gradient(60%_50%_at_50%_0%,oklch(0.72_0.18_280/0.15),transparent_70%)] pointer-events-none" />
              <div className="size-12 rounded-2xl bg-[image:var(--gradient-primary)]/15 ring-1 ring-white/10 grid place-items-center text-foreground">
                {s.icon}
              </div>
              <span className="absolute top-8 right-8 text-xs font-mono text-muted-foreground">
                0{i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
