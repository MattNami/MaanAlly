import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { formatSeason } from "@/lib/utils";

export async function FeaturedCollections() {
  const collections = await prisma.collection.findMany({
    where: { featured: true },
    orderBy: { order: "asc" },
    take: 3,
  });

  return (
    <section id="featured" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Excellence"
          title="Featured Collections"
          subtitle="Each collection tells a story — a narrative woven through fabric, form, and fearless creativity."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection, index) => (
            <FadeIn key={collection.id} delay={index * 0.15}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group relative block overflow-hidden"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={collection.coverImage}
                    alt={collection.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold-light">
                    {formatSeason(collection.season, collection.year)}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-light md:text-3xl">
                    {collection.title}
                  </h3>
                  {collection.subtitle && (
                    <p className="mt-1 text-sm font-light text-cream/70">
                      {collection.subtitle}
                    </p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-1 text-xs tracking-[0.2em] uppercase opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Explore
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-16 text-center">
          <Button href="/collections" variant="outline">
            All Collections
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
