import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="luxury-gradient relative grain text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-accent text-2xl tracking-[0.3em]">
                MAAN
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-cream/60">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 transition-colors hover:text-gold"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 transition-colors hover:text-gold"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-accent text-xs tracking-[0.3em] uppercase text-gold">
              Explore
            </h3>
            <ul className="mt-6 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-light text-cream/60 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-accent text-xs tracking-[0.3em] uppercase text-gold">
              Mandek
            </h3>
            <ul className="mt-6 space-y-3 text-sm font-light text-cream/60">
              <li>{siteConfig.location}</li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-cream"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="transition-colors hover:text-cream"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cream"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-line mt-16 mb-8" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs tracking-wider text-cream/40 md:flex-row">
          <p>© {currentYear} {siteConfig.fullName}. All rights reserved.</p>
          <p className="font-accent tracking-[0.2em] uppercase">
            Crafted with passion & precision
          </p>
        </div>
      </div>
    </footer>
  );
}
