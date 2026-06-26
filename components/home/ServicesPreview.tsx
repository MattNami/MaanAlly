import { prisma } from "@/lib/prisma";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { Crown, Heart, Sparkles } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  crown: <Crown className="h-6 w-6" />,
  heart: <Heart className="h-6 w-6" />,
  sparkles: <Sparkles className="h-6 w-6" />,
};

export async function ServicesPreview() {
  const services = await prisma.service.findMany({
    where: { featured: true },
    orderBy: { order: "asc" },
    take: 3,
  });

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Bespoke Excellence"
          title="Our Services"
          subtitle="From concept to creation, every service is tailored to exceed the expectations of the most discerning clientele."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.12}>
              <div className="group border border-ink/10 bg-champagne p-8 transition-all duration-500 hover:border-gold/40 hover:shadow-lg">
                <div className="text-gold transition-transform duration-300 group-hover:scale-110">
                  {service.icon ? iconMap[service.icon] : <Sparkles className="h-6 w-6" />}
                </div>
                <h3 className="mt-6 font-display text-2xl font-light">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-ink-muted">
                  {service.description}
                </p>
                {service.priceFrom && (
                  <p className="mt-4 text-xs tracking-wider text-gold-dark">
                    From ${service.priceFrom.toLocaleString()}
                  </p>
                )}
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-16 text-center">
          <Button href="/services" variant="outline">
            View All Services
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
