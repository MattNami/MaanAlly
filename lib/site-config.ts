export const siteConfig = {
  name: "Maan",
  fullName: "Maan Fashion Designer",
  tagline: "Where Elegance Meets Artistry",
  description:
    "Luxury fashion designer crafting bespoke haute couture, ready-to-wear collections, and timeless bridal masterpieces for discerning clients worldwide.",
  email: "hello@maanfashion.com",
  phone: "+252 61 963 1600",
  phoneHref: "+252619631600",
  location: "Mogadishu, Somalia",
  address: {
    city: "Mogadishu",
    country: "Somalia",
    line1: "Hodan District, Mandek Studio",
    line2: "Mogadishu, Somalia",
  },
  hours: {
    weekdays: "Sat – Thu: 9:00 AM – 6:00 PM",
    weekend: "Friday: By appointment only",
  },
  social: {
    instagram: "https://instagram.com/maanfashion",
    pinterest: "https://pinterest.com/maanfashion",
    linkedin: "https://linkedin.com/company/maanfashion",
    whatsapp: "https://wa.me/252619631600",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Collections", href: "/collections" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
