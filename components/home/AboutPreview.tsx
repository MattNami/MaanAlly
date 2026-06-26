import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-32 grain">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn direction="left">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
                alt="Maan - Fashion Designer at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute -bottom-6 -right-6 hidden h-48 w-48 border border-gold/30 lg:block" />
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
              The Designer
            </span>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight text-cream md:text-5xl lg:text-6xl">
              Crafting Dreams
              <br />
              <span className="italic text-gold-light">Into Reality</span>
            </h2>
            <div className="gold-line my-8 w-16" />
            <p className="text-base font-light leading-relaxed text-cream/70 md:text-lg">
              Maan is a visionary fashion designer whose work transcends trends
              to create timeless pieces of wearable art. With ateliers in New
              Based in Mogadishu, Somalia, Maan has dressed brides, celebrities, and
              brides who seek nothing less than perfection.
            </p>
            <p className="mt-4 text-base font-light leading-relaxed text-cream/70 md:text-lg">
              Every creation begins with an intimate conversation — understanding
              the soul behind the silhouette, the story waiting to be told
              through fabric and form.
            </p>
            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <span className="font-display text-4xl font-light text-gold">
                  12+
                </span>
                <p className="mt-1 text-xs tracking-wider uppercase text-cream/50">
                  Years of Excellence
                </p>
              </div>
              <div>
                <span className="font-display text-4xl font-light text-gold">
                  500+
                </span>
                <p className="mt-1 text-xs tracking-wider uppercase text-cream/50">
                  Bespoke Creations
                </p>
              </div>
              <div>
                <span className="font-display text-4xl font-light text-gold">
                  30+
                </span>
                <p className="mt-1 text-xs tracking-wider uppercase text-cream/50">
                  Countries Served
                </p>
              </div>
            </div>
            <div className="mt-10">
              <Button href="/about" variant="gold">
                Read My Story
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
