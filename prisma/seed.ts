import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const collections = [
  {
    title: "Éther",
    slug: "ether",
    subtitle: "Ethereal Spring Couture",
    description:
      "A dreamlike exploration of lightness and movement. Éther captures the delicate balance between structure and fluidity through hand-draped silks, organza clouds, and crystalline embellishments that shimmer like morning dew.",
    season: "Spring",
    year: 2026,
    coverImage:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1200&q=80",
    featured: true,
    order: 1,
    looks: [
      {
        title: "Dawn Silhouette",
        image:
          "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
        description: "Hand-beaded silk organza gown with architectural bodice",
        order: 1,
      },
      {
        title: "Morning Mist",
        image:
          "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
        description: "Layered chiffon ensemble in pearl and blush",
        order: 2,
      },
      {
        title: "Celestial Veil",
        image:
          "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80",
        description: "Cathedral-length veil with hand-embroidered constellations",
        order: 3,
      },
    ],
  },
  {
    title: "Noir Absolu",
    slug: "noir-absolu",
    subtitle: "Autumn-Winter Ready-to-Wear",
    description:
      "An ode to the power of black. Noir Absolu presents sharply tailored silhouettes, luxurious wool crepe, and dramatic evening wear that commands attention with understated authority.",
    season: "Fall",
    year: 2025,
    coverImage:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80",
    featured: true,
    order: 2,
    looks: [
      {
        title: "Midnight Structure",
        image:
          "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80",
        description: "Sculptural wool coat with exaggerated shoulders",
        order: 1,
      },
      {
        title: "Obsidian Gown",
        image:
          "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
        description: "Floor-length velvet evening dress with slit detail",
        order: 2,
      },
      {
        title: "Shadow Suit",
        image:
          "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80",
        description: "Bespoke three-piece suit in Italian wool",
        order: 3,
      },
    ],
  },
  {
    title: "Lumière Dorée",
    slug: "lumiere-doree",
    subtitle: "Bridal Couture",
    description:
      "Golden light woven into fabric. Lumière Dorée is Maan's signature bridal collection — romantic, luminous, and utterly unforgettable. Each gown is a love letter to craftsmanship.",
    season: "Bridal",
    year: 2026,
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
    featured: true,
    order: 3,
    looks: [
      {
        title: "Golden Hour",
        image:
          "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
        description: "Ivory mikado gown with gold thread embroidery",
        order: 1,
      },
      {
        title: "Radiance",
        image:
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80",
        description: "Lace mermaid silhouette with crystal appliqué",
        order: 2,
      },
      {
        title: "Eternal Promise",
        image:
          "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80",
        description: "Ball gown with hand-painted floral motifs",
        order: 3,
      },
    ],
  },
  {
    title: "Riviera",
    slug: "riviera",
    subtitle: "Resort Collection",
    description:
      "Sun-drenched elegance inspired by the Côte d'Azur. Riviera blends relaxed sophistication with Mediterranean glamour — flowing linens, vibrant prints, and effortless luxury.",
    season: "Resort",
    year: 2025,
    coverImage:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80",
    featured: false,
    order: 4,
    looks: [
      {
        title: "Azure Breeze",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
        description: "Linen maxi dress with hand-painted Mediterranean motifs",
        order: 1,
      },
      {
        title: "Coastal Chic",
        image:
          "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
        description: "Silk caftan with gold-threaded border",
        order: 2,
      },
    ],
  },
];

const services = [
  {
    title: "Haute Couture",
    slug: "haute-couture",
    description: "One-of-a-kind creations crafted entirely by hand",
    longDescription:
      "Experience the pinnacle of fashion artistry. Each haute couture piece is meticulously handcrafted in our atelier over hundreds of hours, using the finest fabrics sourced from the world's most prestigious mills.",
    icon: "crown",
    priceFrom: 15000,
    featured: true,
    order: 1,
  },
  {
    title: "Bespoke Bridal",
    slug: "bespoke-bridal",
    description: "Your dream wedding gown, designed exclusively for you",
    longDescription:
      "Your wedding day deserves a gown as unique as your love story. From the first sketch to the final fitting, Maan works intimately with each bride to create a masterpiece that captures her vision.",
    icon: "heart",
    priceFrom: 8000,
    featured: true,
    order: 2,
  },
  {
    title: "Ready-to-Wear",
    slug: "ready-to-wear",
    description: "Seasonal collections for the modern connoisseur",
    longDescription:
      "Discover Maan's ready-to-wear lines — sophisticated pieces that transition seamlessly from runway to wardrobe, embodying luxury without compromise.",
    icon: "sparkles",
    priceFrom: 2500,
    featured: true,
    order: 3,
  },
  {
    title: "Personal Styling",
    slug: "personal-styling",
    description: "Curated wardrobe consultations and styling sessions",
    longDescription:
      "Elevate your personal style with expert guidance. Maan offers private styling sessions, wardrobe audits, and seasonal lookbooks tailored to your lifestyle.",
    icon: "palette",
    priceFrom: 500,
    featured: false,
    order: 4,
  },
  {
    title: "Fashion Illustration",
    slug: "fashion-illustration",
    description: "Commissioned artwork and design concepts",
    longDescription:
      "Commission exquisite fashion illustrations for editorial, personal collections, or as standalone art pieces. Each illustration is a work of art in its own right.",
    icon: "pen",
    priceFrom: 300,
    featured: false,
    order: 5,
  },
];

const testimonials = [
  {
    name: "Isabella Laurent",
    role: "Editor-in-Chief, Vogue Paris",
    quote:
      "Maan possesses that rare gift — the ability to make fabric speak poetry. Her collections are not merely clothes; they are wearable art that defines an era.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    featured: true,
    order: 1,
  },
  {
    name: "Sophia Chen",
    role: "Bride, Lumière Dorée Collection",
    quote:
      "Walking down the aisle in my Maan gown was surreal. Every stitch told our story. I felt like royalty — timeless, elegant, and utterly myself.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    featured: true,
    order: 2,
  },
  {
    name: "Alexander Moreau",
    role: "Creative Director, Maison Moreau",
    quote:
      "Collaborating with Maan elevated our brand to new heights. Her attention to detail and visionary approach are unmatched in contemporary fashion.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    featured: true,
    order: 3,
  },
];

async function main() {
  console.log("Seeding database...");

  await prisma.look.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.service.deleteMany();
  await prisma.testimonial.deleteMany();

  for (const collection of collections) {
    const { looks, ...data } = collection;
    await prisma.collection.create({
      data: {
        ...data,
        looks: { create: looks },
      },
    });
  }

  await prisma.service.createMany({ data: services });
  await prisma.testimonial.createMany({ data: testimonials });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
