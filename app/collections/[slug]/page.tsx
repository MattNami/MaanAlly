import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { formatSeason } from "@/lib/utils";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = await prisma.collection.findUnique({ where: { slug } });
  if (!collection) return { title: "Collection Not Found" };
  return {
    title: collection.title,
    description: collection.description,
  };
}

export async function generateStaticParams() {
  const collections = await prisma.collection.findMany({
    select: { slug: true },
  });
  return collections.map((c) => ({ slug: c.slug }));
}

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const collection = await prisma.collection.findUnique({
    where: { slug },
    include: { looks: { orderBy: { order: "asc" } } },
  });

  if (!collection) notFound();

  return (
    <>
      <section className="relative flex h-[70vh] min-h-[500px] items-end overflow-hidden">
        <Image
          src={collection.coverImage}
          alt={collection.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 lg:px-8">
          <FadeIn>
            <Link
              href="/collections"
              className="mb-6 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-cream/60 transition-colors hover:text-gold"
            >
              <ArrowLeft size={14} />
              All Collections
            </Link>
            <span className="block font-accent text-xs tracking-[0.35em] uppercase text-gold">
              {formatSeason(collection.season, collection.year)}
            </span>
            <h1 className="mt-4 font-display text-5xl font-light text-cream md:text-7xl">
              {collection.title}
            </h1>
            {collection.subtitle && (
              <p className="mt-2 font-display text-xl italic text-cream/70">
                {collection.subtitle}
              </p>
            )}
          </FadeIn>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <FadeIn>
            <p className="text-lg font-light leading-relaxed text-ink-muted md:text-xl">
              {collection.description}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
            {collection.looks.map((look, index) => (
              <FadeIn
                key={look.id}
                delay={index * 0.08}
                className={index === 0 ? "md:col-span-2" : ""}
              >
                <div className="group relative overflow-hidden">
                  <div
                    className={`relative ${
                      index === 0 ? "aspect-[21/9]" : "aspect-[3/4]"
                    }`}
                  >
                    <Image
                      src={look.image}
                      alt={look.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      sizes={
                        index === 0
                          ? "100vw"
                          : "(max-width: 768px) 100vw, 50vw"
                      }
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/80 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <h3 className="font-display text-xl text-cream">
                      {look.title}
                    </h3>
                    {look.description && (
                      <p className="mt-1 text-sm text-cream/70">
                        {look.description}
                      </p>
                    )}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-16 text-center">
        <FadeIn>
          <p className="text-ink-muted">
            Interested in commissioning a piece from this collection?
          </p>
          <div className="mt-6">
            <Button href="/contact" variant="primary">
              Request Consultation
            </Button>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
