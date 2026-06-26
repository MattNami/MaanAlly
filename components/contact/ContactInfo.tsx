import {
  MapPin,
  Mail,
  Phone,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/ui/FadeIn";
import { NewsletterForm } from "@/components/contact/NewsletterForm";

const contactItems = [
  {
    icon: MapPin,
    label: "Mandek",
    title: siteConfig.address.city,
    detail: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
    href: undefined,
  },
  {
    icon: Phone,
    label: "Phone",
    title: siteConfig.phone,
    detail: "Call or WhatsApp anytime",
    href: `tel:${siteConfig.phoneHref}`,
  },
  {
    icon: Mail,
    label: "Email",
    title: siteConfig.email,
    detail: "We reply within 24 hours",
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    label: "Hours",
    title: "Studio Hours",
    detail: `${siteConfig.hours.weekdays} · ${siteConfig.hours.weekend}`,
    href: undefined,
  },
] as const;

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-8">
      <FadeIn>
        <div className="relative overflow-hidden bg-ink px-8 py-10 text-cream grain md:px-10 md:py-12">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/15 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

          <p className="font-accent text-[10px] tracking-[0.4em] uppercase text-gold">
            Somalia · East Africa
          </p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight">
            Visit <span className="italic text-gold-light">Mandek</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-cream/60">
            Luxury fashion design from the heart of Mogadishu — serving clients
            across Somalia and worldwide.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-[10px] font-medium tracking-[0.2em] uppercase text-ink transition-opacity hover:opacity-90"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="inline-flex items-center gap-2 border border-cream/25 px-5 py-3 text-[10px] font-medium tracking-[0.2em] uppercase text-cream transition-colors hover:border-gold hover:text-gold"
            >
              <Phone size={15} />
              Call Now
            </a>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="overflow-hidden border border-ink/8 bg-cream">
          {contactItems.map((item, index) => (
            <div
              key={item.label}
              className="group flex items-stretch border-b border-ink/8 last:border-b-0"
            >
              <div className="flex w-14 shrink-0 items-center justify-center border-r border-ink/8 bg-champagne text-gold transition-colors group-hover:bg-gold group-hover:text-ink md:w-16">
                <item.icon size={20} strokeWidth={1.25} />
              </div>

              <div className="flex flex-1 flex-col justify-center gap-1 px-5 py-5 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8 md:py-6">
                <div className="flex flex-col gap-0.5">
                  <span className="font-accent text-[10px] tracking-[0.3em] uppercase text-gold-dark">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-display text-xl font-light text-ink transition-colors hover:text-gold md:text-2xl"
                    >
                      {item.title}
                    </a>
                  ) : (
                    <p className="font-display text-xl font-light text-ink md:text-2xl">
                      {item.title}
                    </p>
                  )}
                </div>

                <p className="max-w-xs text-sm font-light leading-relaxed text-ink-muted md:text-right">
                  {item.detail}
                </p>
              </div>

              {index < contactItems.length - 1 && (
                <span className="sr-only">Divider</span>
              )}
            </div>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <a
          href={siteConfig.social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between border border-gold/30 bg-gradient-to-r from-champagne to-cream px-6 py-5 transition-all hover:border-gold hover:shadow-sm"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
              <MessageCircle size={22} strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-gold-dark">
                Fastest Response
              </p>
              <p className="font-display text-lg text-ink">Message on WhatsApp</p>
            </div>
          </div>
          <ArrowUpRight
            size={20}
            className="text-gold transition-transform group-hover:translate-x-0.5"
          />
        </a>
      </FadeIn>

      <FadeIn delay={0.3}>
        <NewsletterForm />
      </FadeIn>
    </div>
  );
}
