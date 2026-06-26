import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export async function Testimonials() {
  const testimonials = await prisma.testimonial.findMany({
    where: { featured: true },
    orderBy: { order: "asc" },
  });

  return (
    <section className="bg-cream-dark py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Words of Distinction"
          title="Client Testimonials"
          subtitle="The voices of those who have experienced the Maan difference."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.id} delay={index * 0.12}>
              <blockquote className="flex h-full flex-col border border-ink/5 bg-cream p-8">
                <span className="font-display text-5xl leading-none text-gold/30">
                  &ldquo;
                </span>
                <p className="mt-2 flex-1 font-light italic leading-relaxed text-ink-muted">
                  {testimonial.quote}
                </p>
                <footer className="mt-8 flex items-center gap-4 border-t border-ink/5 pt-6">
                  {testimonial.image && (
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <cite className="not-italic font-medium text-ink">
                      {testimonial.name}
                    </cite>
                    <p className="text-xs text-ink-muted">{testimonial.role}</p>
                  </div>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
