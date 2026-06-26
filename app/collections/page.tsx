import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { FadeIn } from "@/components/ui/FadeIn";
import { formatSeason } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Maan's luxury fashion collections — haute couture, bridal, and ready-to-wear masterpieces.",
};

export default async function CollectionsPage() {
  const collections = await prisma.collection.findMany({
    orderBy: { order: "asc" },
    include: { _count: { select: { looks: true } } },
  });

  return (
    <>
      <section className="pt-32 pb-16 md:pt-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
              Portfolio
            </span>
            <h1 className="mt-4 font-display text-5xl font-light md:text-7xl">
              Collections
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-light text-ink-muted">
              Each season brings a new narrative — explore the collections that
              define contemporary luxury fashion.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {collections.map((collection, index) => (
              <FadeIn key={collection.id} delay={index * 0.1}>
                <Link
                  href={`/collections/${collection.slug}`}
                  className={`group relative block overflow-hidden ${
                    index === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      index === 0 ? "aspect-[21/9]" : "aspect-[4/5]"
                    }`}
                  >
                    <Image
                      src={collection.coverImage}
                      alt={collection.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes={
                        index === 0
                          ? "100vw"
                          : "(max-width: 768px) 100vw, 50vw"
                      }
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-8 text-cream md:p-10">
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-[10px] tracking-[0.3em] uppercase text-gold-light">
                          {formatSeason(collection.season, collection.year)} ·{" "}
                          {collection._count.looks} Looks
                        </span>
                        <h2
                          className={`mt-2 font-display font-light ${
                            index === 0 ? "text-4xl md:text-5xl" : "text-3xl"
                          }`}
                        >
                          {collection.title}
                        </h2>
                        {collection.subtitle && (
                          <p className="mt-2 text-sm text-cream/70">
                            {collection.subtitle}
                          </p>
                        )}
                      </div>
                      <ArrowUpRight
                        size={24}
                        className="text-gold opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
