import { SectionHeader } from "./RecentWork";
import video from "@/assets/caw-testimonial.mp4.asset.json";
import smartReview from "@/assets/smart-review.jpg.asset.json";
import nsdReview from "@/assets/nsd-review.png.asset.json";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 [background:radial-gradient(60%_40%_at_50%_0%,oklch(0.72_0.18_280/0.12),transparent_60%)] pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          label="Testimonials"
          title="Trusted by growing businesses."
          subtitle="Real feedback from businesses we've worked with."
        />

        {/* Featured video */}
        <div className="mt-14 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-3xl overflow-hidden ring-1 ring-white/10 bg-black shadow-[var(--shadow-card)]">
            <video
              src={video.url}
              controls
              playsInline
              preload="metadata"
              className="block w-full h-full object-contain bg-black aspect-video"
            />
          </div>
          <div className="lg:col-span-5 glass-strong rounded-3xl p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-primary)]/15 ring-1 ring-white/10 px-3 py-1 text-xs text-foreground">
                <span className="size-1.5 rounded-full bg-[image:var(--gradient-primary)]" />
                Verified Client
              </span>
              <p className="mt-6 text-xl lg:text-2xl leading-relaxed">
                "The website helped our business look more professional and made it easier for customers to contact us."
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="font-semibold">Charlie Wilson</p>
              <p className="text-sm text-muted-foreground">CAW Roofing & Guttering LTD</p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <ReviewCard
            name="Samuel Varela"
            business="Smart Servicing & Repair"
            image={smartReview.url}
          />
          <ReviewCard
            name="Navraj Singh"
            business="NSD Mobile Mechanic"
            image={nsdReview.url}
          />
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ name, business, image }: { name: string; business: string; image: string }) {
  return (
    <div className="glass-strong rounded-3xl p-6 lg:p-8">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-[image:var(--gradient-primary)] grid place-items-center text-primary-foreground font-semibold">
            {name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold leading-tight">{name}</p>
            <p className="text-xs text-muted-foreground">{business}</p>
          </div>
        </div>
        <div className="flex gap-0.5 text-yellow-400 text-sm">
          {Array.from({ length: 5 }).map((_, i) => <span key={i}>★</span>)}
        </div>
      </div>
      <div className="rounded-2xl overflow-hidden ring-1 ring-white/10 bg-black/40">
        <img src={image} alt={`Review from ${name}`} className="block w-full h-auto" loading="lazy" />
      </div>
    </div>
  );
}
