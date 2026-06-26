import {
  Crown,
  Heart,
  Sparkles,
  Palette,
  Pen,
  Check,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Luxury fashion services by Maan — haute couture, bespoke bridal, ready-to-wear, personal styling, and more.",
};

const iconMap: Record<string, React.ReactNode> = {
  crown: <Crown className="h-8 w-8" />,
  heart: <Heart className="h-8 w-8" />,
  sparkles: <Sparkles className="h-8 w-8" />,
  palette: <Palette className="h-8 w-8" />,
  pen: <Pen className="h-8 w-8" />,
};

const process = [
  "Initial consultation & vision discovery",
  "Concept sketches & fabric selection",
  "First fitting & adjustments",
  "Handcrafting in our atelier",
  "Final fitting & delivery",
];

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <>
      <section className="pt-32 pb-16 md:pt-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
              What We Offer
            </span>
            <h1 className="mt-4 font-display text-5xl font-light md:text-7xl">
              Services
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-light text-ink-muted">
              From one-of-a-kind couture to curated styling — every service
              reflects our commitment to uncompromising quality.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((service, index) => (
              <FadeIn key={service.id} delay={index * 0.08}>
                <div className="grid items-center gap-8 border border-ink/10 p-8 md:grid-cols-12 md:p-12">
                  <div className="md:col-span-1 text-gold">
                    {service.icon ? iconMap[service.icon] : <Sparkles className="h-8 w-8" />}
                  </div>
                  <div className="md:col-span-7">
                    <h2 className="font-display text-2xl font-light md:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 font-light leading-relaxed text-ink-muted">
                      {service.longDescription || service.description}
                    </p>
                  </div>
                  <div className="md:col-span-4 md:text-right">
                    {service.priceFrom && (
                      <p className="font-display text-2xl text-gold-dark">
                        From ${service.priceFrom.toLocaleString()}
                      </p>
                    )}
                    <Button
                      href="/contact"
                      variant="outline"
                      size="sm"
                      className="mt-4"
                    >
                      Inquire
                    </Button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 md:py-32 grain">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Process"
            title="How We Work"
            subtitle="A seamless journey from inspiration to the finished masterpiece."
            light
          />
          <div className="mx-auto mt-12 max-w-2xl">
            {process.map((step, i) => (
              <FadeIn key={step} delay={i * 0.1}>
                <div className="flex items-start gap-4 border-b border-cream/10 py-6 last:border-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold text-xs text-gold">
                    {i + 1}
                  </span>
                  <p className="text-cream/80">{step}</p>
                  <Check className="ml-auto shrink-0 text-gold opacity-40" size={18} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
