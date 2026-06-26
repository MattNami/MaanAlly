import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 luxury-gradient opacity-95 grain" />
      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <FadeIn>
          <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
            Begin Your Journey
          </span>
          <h2 className="mt-6 font-display text-4xl font-light leading-tight text-cream md:text-5xl lg:text-6xl">
            Let&apos;s Create Something
            <br />
            <span className="italic text-gold-light">Extraordinary</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-cream/60 md:text-lg">
            Whether you envision a bespoke gown, a couture masterpiece, or a
            complete wardrobe transformation — your story begins with a
            conversation.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" variant="gold" size="lg">
              Book a Consultation
            </Button>
            <Button
              href="/portfolio"
              variant="outline"
              size="lg"
              className="border-cream/40 text-cream hover:bg-cream hover:text-ink"
            >
              View Portfolio
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
