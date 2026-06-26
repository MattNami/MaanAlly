import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { PortraitImage } from "@/components/ui/PortraitImage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse Maan's complete fashion portfolio — runway looks, editorial shoots, and bespoke creations.",
};

export default async function PortfolioPage() {
  const looks = await prisma.look.findMany({
    orderBy: [{ collection: { order: "asc" } }, { order: "asc" }],
    include: {
      collection: { select: { title: true, season: true, year: true } },
    },
  });

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 luxury-gradient opacity-[0.03]" />
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-20">
            <FadeIn direction="left" className="w-full max-w-sm sm:max-w-md lg:max-w-none">
              <div className="relative mx-auto w-full">
                <div className="absolute -inset-3 rounded-full border border-gold/20 sm:-inset-4" />
                <div className="relative flex aspect-[3/4] max-h-[70vh] items-end justify-center overflow-hidden rounded-sm bg-gradient-to-b from-cream-dark/40 via-champagne to-cream sm:max-h-none">
                  <PortraitImage
                    width={480}
                    height={640}
                    priority
                    className="relative z-10 h-[92%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_20px_40px_rgba(10,10,10,0.15)]"
                    sizes="(max-width: 1024px) 85vw, 480px"
                  />
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.15} className="w-full text-center lg:text-left">
              <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
                The Designer
              </span>
              <h1 className="mt-4 font-display text-4xl font-light leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Maan
              </h1>
              <p className="mt-2 font-display text-xl italic text-gold-dark md:text-2xl">
                Fashion Designer
              </p>
              <div className="gold-line my-8 w-16" />
              <p className="text-lg font-light leading-relaxed text-ink-muted">
                A visionary creator blending modest elegance with haute couture
                artistry. Every collection reflects a deep passion for
                craftsmanship, cultural heritage, and timeless beauty.
              </p>
              <p className="mt-4 text-base font-light leading-relaxed text-ink-muted">
                From bespoke bridal gowns to runway-ready masterpieces, Maan
                designs for the modern woman who carries grace in every step.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                <Button href="/contact" variant="primary">
                  Book Consultation
                </Button>
                <Button href="/collections" variant="outline">
                  View Collections
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <FadeIn>
            <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
              Gallery
            </span>
            <h2 className="mt-4 font-display text-3xl font-light md:text-4xl">
              Creative Work
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-ink-muted">
              A visual journey through collections — every piece a testament to
              the art of fashion.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
            {looks.map((look, index) => (
              <FadeIn key={look.id} delay={(index % 6) * 0.05}>
                <div className="group relative mb-4 break-inside-avoid overflow-hidden lg:mb-6">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={look.image}
                      alt={look.title}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="text-[10px] tracking-[0.2em] uppercase text-gold-light">
                        {look.collection.title} · {look.collection.season}{" "}
                        {look.collection.year}
                      </span>
                      <h3 className="mt-1 font-display text-lg text-cream">
                        {look.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
