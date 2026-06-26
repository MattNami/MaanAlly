import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { PortraitImage } from "@/components/ui/PortraitImage";

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-32 grain">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn direction="left">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 border border-gold/20" />
              <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden bg-ink/20">
                <PortraitImage
                  width={480}
                  height={600}
                  className="relative z-10 h-[95%] w-auto object-contain object-bottom"
                  sizes="(max-width: 1024px) 90vw, 480px"
                />
              </div>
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
              to create timeless pieces of wearable art. Based in Mogadishu,
              Somalia, Maan has dressed brides, celebrities, and clients who
              seek nothing less than perfection.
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
