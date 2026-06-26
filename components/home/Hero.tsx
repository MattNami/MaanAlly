"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=85"
          alt="Maan Fashion Designer - Luxury Haute Couture"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/70" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-4 pb-24 pt-28 text-center text-cream sm:px-6"
      >
        <motion.span
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="font-accent text-[10px] tracking-[0.35em] uppercase text-gold-light sm:text-xs sm:tracking-[0.4em]"
        >
          Haute Couture · Bridal · Ready-to-Wear
        </motion.span>

        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 font-display text-5xl font-light leading-none tracking-tight sm:mt-6 sm:text-6xl md:text-8xl lg:text-9xl"
        >
          {siteConfig.name}
        </motion.h1>

        <motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 max-w-md font-display text-lg font-light italic tracking-wide text-cream/80 sm:mt-4 sm:text-xl md:text-2xl"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4"
        >
          <Button href="/collections" variant="gold" size="lg" className="w-full sm:w-auto">
            View Collections
          </Button>
          <Button
            href="/about"
            variant="outline"
            size="lg"
            className="w-full border-cream/50 text-cream hover:bg-cream hover:text-ink sm:w-auto"
          >
            Discover Maan
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:bottom-8">
        <Link
          href="#featured"
          className="flex flex-col items-center gap-2 text-cream/60 transition-colors hover:text-gold"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ChevronDown size={20} />
        </Link>
      </div>
    </section>
  );
}
