import { Facebook, Instagram } from "lucide-react";
import logo from "@/assets/qhash-logo.jpg.asset.json";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="size-9 rounded-xl overflow-hidden bg-black ring-1 ring-white/10">
                <img src={logo.url} alt="QHashTechSolutions" className="size-full object-contain" />
              </div>
              <span className="font-semibold tracking-tight">QHashTechSolutions</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
              Helping businesses build a stronger online presence with professional
              websites and digital systems.
            </p>
          </div>

          <Column title="Navigation">
            <FooterLink href="#home">Home</FooterLink>
            <FooterLink href="#work">Recent Work</FooterLink>
            <FooterLink href="#testimonials">Testimonials</FooterLink>
            <FooterLink href="#services">Services</FooterLink>
            <FooterLink href="#growth">Growth Systems</FooterLink>
            <FooterLink href="#contact">Contact</FooterLink>
          </Column>

          <Column title="Contact">
            <FooterLink href="tel:+447848198414">+44 7848 198414</FooterLink>
            <FooterLink href="mailto:info@qhashtechsolutions.com">info@qhashtechsolutions.com</FooterLink>
          </Column>

          <Column title="Socials">
            <li>
              <a
                href="https://www.facebook.com/profile.php?id=61574125355447"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="group inline-flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition"
              >
                <span className="grid place-items-center size-9 rounded-full glass ring-1 ring-white/10 transition group-hover:bg-white/10 group-hover:shadow-[var(--shadow-glow)]">
                  <Facebook className="size-4" />
                </span>
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/qhashtechsolutions/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="group inline-flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition"
              >
                <span className="grid place-items-center size-9 rounded-full glass ring-1 ring-white/10 transition group-hover:bg-white/10 group-hover:shadow-[var(--shadow-glow)]">
                  <Instagram className="size-4" />
                </span>
                Instagram
              </a>
            </li>
          </Column>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">© 2026 QHashTechSolutions. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Crafted with care.</p>
        </div>
      </div>
    </footer>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <li>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="text-sm text-muted-foreground hover:text-foreground transition"
      >
        {children}
      </a>
    </li>
  );
}
