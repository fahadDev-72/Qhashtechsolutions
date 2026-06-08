import { useState } from "react";
import { SectionHeader } from "./RecentWork";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const newErrors: Record<string, string> = {};
    const required = ["name", "email", "message"];
    required.forEach((k) => {
      if (!String(data.get(k) || "").trim()) newErrors[k] = "Required";
    });
    const email = String(data.get("email") || "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email";
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 [background:radial-gradient(50%_40%_at_50%_50%,oklch(0.72_0.18_280/0.10),transparent_70%)] pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          label="Let's Work Together"
          title="Ready to grow your business online?"
          subtitle="Let's discuss how we can help your business attract more customers and build a stronger online presence."
        />

        <div className="mt-14 grid lg:grid-cols-12 gap-8">
          {/* Info side */}
          <aside className="lg:col-span-5 glass-strong rounded-3xl p-8 lg:p-10 flex flex-col gap-6 justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Get in touch</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Tell us about your business and what you'd like to achieve.
                We typically reply within one business day.
              </p>
            </div>
            <div className="space-y-4">
              <InfoRow label="Phone" value="+44 7848 198414" href="tel:+447848198414" />
              <InfoRow label="Email" value="info@qhashtechsolutions.com" href="mailto:info@qhashtechsolutions.com" />
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
              {["Websites", "Lead Gen", "Automation"].map((t) => (
                <span key={t} className="text-center text-xs text-muted-foreground rounded-lg glass px-2 py-2">
                  {t}
                </span>
              ))}
            </div>
          </aside>

          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 glass-strong rounded-3xl p-8 lg:p-10 space-y-5">
            <input type="hidden" name="access_key" value="1f1843be-a148-4f3f-9f1e-6e6dd004f5b4" />
            <input type="hidden" name="subject" value="New enquiry from QHashTechSolutions website" />
            <input type="hidden" name="from_name" value="QHashTechSolutions Website" />
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="grid sm:grid-cols-2 gap-5">
              <Field name="name" label="Name" error={errors.name} required />
              <Field name="business" label="Business Name" />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field name="email" type="email" label="Email" error={errors.email} required />
              <Field name="phone" type="tel" label="Phone Number" />
            </div>
            <Field name="message" label="Message" textarea error={errors.message} required />

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className={`text-xs ${status === "success" ? "text-foreground" : status === "error" ? "text-destructive" : "text-muted-foreground"}`}>
                {status === "success"
                  ? "Thank you! Your message has been sent successfully. We will get back to you shortly."
                  : status === "error"
                  ? "Something went wrong. Please try again or contact us directly."
                  : "We respect your inbox. No spam."}
              </p>
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-primary-foreground bg-[image:var(--gradient-primary)] shadow-[var(--shadow-glow)] hover:opacity-95 transition disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                      <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" />
                    </svg>
                    Sending…
                  </>
                ) : status === "success" ? (
                  <>Sent ✓</>
                ) : (
                  <>Get a Quote <span aria-hidden>→</span></>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a href={href} className="block rounded-2xl glass px-4 py-3 hover:bg-white/5 transition">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 font-medium">{value}</p>
    </a>
  );
}

function Field({
  name,
  label,
  type = "text",
  textarea,
  error,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  error?: string;
  required?: boolean;
}) {
  const base =
    "w-full rounded-xl bg-black/30 ring-1 ring-white/10 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-[oklch(0.72_0.18_280)]/60 transition";
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground mb-1.5 inline-block">
        {label}{required && <span className="text-foreground/80"> *</span>}
      </span>
      {textarea ? (
        <textarea name={name} rows={5} className={base} placeholder="Tell us about your project…" />
      ) : (
        <input name={name} type={type} className={base} placeholder={label} />
      )}
      {error && <span className="text-xs text-destructive mt-1 inline-block">{error}</span>}
    </label>
  );
}
