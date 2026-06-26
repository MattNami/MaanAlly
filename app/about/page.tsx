import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { PortraitImage } from "@/components/ui/PortraitImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the story of Maan — a luxury fashion designer crafting haute couture, bridal masterpieces, and ready-to-wear collections.",
};

const timeline = [
  {
    year: "2014",
    title: "The Beginning",
    description:
      "Maan graduates from Parsons School of Design with honors, launching her first capsule collection in a SoHo atelier.",
  },
  {
    year: "2017",
    title: "Paris Debut",
    description:
      "First presentation at Paris Fashion Week. Critics hail her as 'the new voice of American couture.'",
  },
  {
    year: "2020",
    title: "Bridal Legacy",
    description:
      "Launch of Lumière Dorée bridal collection. Over 100 brides worldwide choose Maan for their special day.",
  },
  {
    year: "2024",
    title: "Global Ateliers",
    description:
      "Expansion to Milan and Dubai. Named among the Top 50 Fashion Designers by Business of Fashion.",
  },
  {
    year: "2026",
    title: "Éther Collection",
    description:
      "Spring couture collection Éther debuts to standing ovations, cementing Maan's place among fashion's elite.",
  },
];

const values = [
  {
    title: "Artistry",
    description:
      "Every stitch is intentional. Every silhouette, a sculpture. Fashion as fine art.",
  },
  {
    title: "Sustainability",
    description:
      "Ethically sourced fabrics, zero-waste pattern cutting, and timeless designs that outlive seasons.",
  },
  {
    title: "Intimacy",
    description:
      "A deeply personal process. Your story becomes woven into every creation.",
  },
  {
    title: "Excellence",
    description:
      "No compromise. From sketch to final fitting, only the extraordinary will do.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative flex h-[60vh] min-h-[400px] items-end overflow-hidden bg-ink">
        <div className="absolute inset-0 flex items-end justify-center opacity-40">
          <PortraitImage
            width={600}
            height={800}
            priority
            className="h-full w-auto max-w-none object-contain object-bottom"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 lg:px-8">
          <FadeIn>
            <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
              Our Story
            </span>
            <h1 className="mt-4 font-display text-5xl font-light text-cream md:text-7xl">
              About Maan
            </h1>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-center">
            <FadeIn className="w-full lg:w-1/2">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-4 border border-gold/20" />
                <div className="absolute -bottom-6 -right-6 hidden h-40 w-40 border border-gold/15 lg:block" />
                <div className="relative flex aspect-[3/4] items-end justify-center overflow-hidden bg-gradient-to-b from-cream-dark/50 via-champagne to-cream">
                  <PortraitImage
                    width={480}
                    height={640}
                    className="relative z-10 h-[94%] w-auto object-contain object-bottom drop-shadow-[0_24px_48px_rgba(10,10,10,0.12)]"
                    sizes="(max-width: 1024px) 90vw, 480px"
                    priority
                  />
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="w-full lg:w-1/2">
              <h2 className="font-display text-3xl font-light md:text-4xl">
                A Vision Born from
                <span className="italic text-gold-dark"> Passion</span>
              </h2>
              <div className="gold-line my-6 w-16" />
              <div className="space-y-4 text-base font-light leading-relaxed text-ink-muted md:text-lg">
                <p>
                  Maan&apos;s journey into fashion began in childhood, sketching
                  dresses on the margins of her notebooks while dreaming of
                  runways in Paris and Milan. Today, that dream has blossomed
                  into a globally recognized luxury fashion house.
                </p>
                <p>
                  Trained with passion and mentored by masters of haute couture,
                  Maan developed a signature aesthetic from her Mandek studio in
                  Mogadishu — marrying architectural precision with romantic
                  fluidity.
                </p>
                <p>
                  Her designs have graced red carpets at Cannes, the Met Gala,
                  and royal weddings across three continents. Yet for Maan, the
                  greatest honor remains the trust of each client who invites
                  her into their most cherished moments.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 md:py-32 grain">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Philosophy"
            title="Our Values"
            subtitle="The principles that guide every creation from Mandek."
            light
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.1}>
                <div className="border border-cream/10 p-6">
                  <h3 className="font-display text-xl text-gold-light">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-cream/60">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Milestones"
            title="Our Journey"
            align="center"
          />
          <div className="relative mt-12">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gold/30 md:left-1/2" />
            {timeline.map((item, i) => (
              <FadeIn key={item.year} delay={i * 0.1}>
                <div
                  className={`relative mb-12 flex flex-col md:flex-row ${
                    i % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-4 h-3 w-3 -translate-x-1/2 rounded-full bg-gold md:left-1/2" />
                  <div className="ml-10 md:ml-0 md:w-1/2 md:px-12">
                    <span className="font-accent text-sm tracking-[0.2em] text-gold">
                      {item.year}
                    </span>
                    <h3 className="mt-1 font-display text-xl">{item.title}</h3>
                    <p className="mt-2 text-sm font-light text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <FadeIn>
            <h2 className="font-display text-3xl font-light md:text-4xl">
              Ready to begin your fashion journey?
            </h2>
            <p className="mt-4 text-ink-muted">
              Schedule a private consultation at Mandek, Mogadishu.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Get in Touch
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
