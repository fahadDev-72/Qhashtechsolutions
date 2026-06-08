import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { RecentWork } from "@/components/site/RecentWork";
import { Testimonials } from "@/components/site/Testimonials";
import { Services } from "@/components/site/Services";
import { GrowthSystems } from "@/components/site/GrowthSystems";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QHashTechSolutions — Websites & Growth Systems for Growing Businesses" },
      {
        name: "description",
        content:
          "QHashTechSolutions builds professional websites, lead generation campaigns and automation systems that help businesses attract more customers and grow online.",
      },
      { property: "og:title", content: "QHashTechSolutions — Websites & Growth Systems" },
      {
        property: "og:description",
        content:
          "Professional websites and digital systems designed to help businesses attract more customers and grow online.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
      <Navbar />
      <Hero />
      <RecentWork />
      <Testimonials />
      <Services />
      <GrowthSystems />
      <Contact />
      <Footer />
    </main>
  );
}
