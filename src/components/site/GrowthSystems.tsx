import { SectionHeader } from "./RecentWork";
import cawAds from "@/assets/caw-google-ads-dashboard.png.asset.json";
import smartAds from "@/assets/smart-google-ads-dashboard.png.asset.json";
import workflow from "@/assets/lead-followup-workflow.png.asset.json";

type Highlight = { label: string; value: string };

const cards: {
  image: string;
  alt: string;
  badge: string;
  title: string;
  highlights: Highlight[];
  imageClass?: string;
}[] = [
  {
    image: cawAds.url,
    alt: "CAW Roofing Google Ads dashboard showing 341 clicks and 9.3K impressions",
    badge: "Google Ads · CAW Roofing",
    title: "Campaigns designed to increase visibility and customer inquiries.",
    highlights: [
      { label: "Clicks", value: "341" },
      { label: "Impressions", value: "9.3K" },
    ],
  },
  {
    image: smartAds.url,
    alt: "Smart Servicing Google Ads dashboard showing 380 clicks, 5.7K impressions and £1.62 average CPC",
    badge: "Google Ads · Smart Servicing",
    title: "Helping businesses attract more potential customers online.",
    highlights: [
      { label: "Clicks", value: "380" },
      { label: "Impressions", value: "5.7K" },
      { label: "Avg CPC", value: "£1.62" },
    ],
  },
  {
    image: workflow.url,
    alt: "Automated lead follow-up workflow with SMS, email and appointment booking steps",
    badge: "Automation · Lead Track",
    title: "Automated follow-up systems designed to reduce missed opportunities.",
    highlights: [
      { label: "Step 1", value: "Instant Lead Response" },
      { label: "Step 2", value: "SMS Follow-Up" },
      { label: "Step 3", value: "Email Follow-Up" },
      { label: "Step 4", value: "Appointment Booking" },
    ],
    imageClass: "aspect-[4/5]",
  },
];

export function GrowthSystems() {
  return (
    <section id="growth" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          label="Growth Systems"
          title="Systems designed to generate and manage more leads."
        />

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div
              key={c.title}
              className="glass-strong rounded-3xl p-6 lg:p-7 flex flex-col"
            >
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
                  {c.badge}
                </span>
              </div>

              <div
                className={`mt-5 rounded-2xl bg-white ring-1 ring-white/10 overflow-hidden ${c.imageClass ?? "aspect-[16/10]"}`}
              >
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="mt-6 text-base font-medium leading-snug">
                {c.title}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {c.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl glass px-3 py-2 text-xs"
                  >
                    <span className="text-muted-foreground">{h.label}</span>
                    <span className="ml-2 font-semibold">{h.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
