import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/ui/FadeIn";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Maan Fashion Designer in Mogadishu, Somalia. Book a consultation for haute couture, bridal, or bespoke fashion services.",
};

export default async function ContactPage() {
  const services = await prisma.service.findMany({
    orderBy: { order: "asc" },
    select: { title: true, slug: true },
  });

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 luxury-gradient opacity-[0.04]" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
              {siteConfig.location}
            </span>
            <h1 className="mt-4 font-display text-5xl font-light md:text-7xl">
              Contact Us
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-ink-muted">
              Begin your fashion journey with a private consultation at our
              Mogadishu studio. Reach us by phone, WhatsApp, or the form below.
            </p>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-10">
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="inline-flex items-center gap-3 border border-ink/15 bg-cream px-6 py-4 transition-colors hover:border-gold"
            >
              <span className="text-xs tracking-[0.2em] uppercase text-ink-muted">
                Direct Line
              </span>
              <span className="font-display text-xl text-ink">
                {siteConfig.phone}
              </span>
            </a>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-ink/10 pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ContactInfo />
            </div>

            <div className="lg:col-span-7">
              <FadeIn delay={0.15}>
                <div className="border border-ink/10 bg-cream p-8 md:p-10 lg:p-12">
                  <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
                    Book Now
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-light">
                    Request a Consultation
                  </h2>
                  <p className="mt-3 text-sm font-light text-ink-muted">
                    Share your vision and we&apos;ll arrange a session at our
                    Somalia studio or online.
                  </p>
                  <div className="gold-line my-8 w-12" />
                  <ContactForm type="booking" services={services} />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
