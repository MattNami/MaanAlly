"use client";

const items = [
  "Haute Couture",
  "Bridal Masterpieces",
  "Ready-to-Wear",
  "Bespoke Design",
  "Fashion Illustration",
  "Personal Styling",
];

export function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-ink/10 bg-ink py-5">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-8 flex items-center gap-8 font-accent text-sm tracking-[0.3em] uppercase text-cream/80"
          >
            {item}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
