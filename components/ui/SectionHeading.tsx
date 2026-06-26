import { cn } from "@/lib/utils";
import { FadeIn } from "./FadeIn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <FadeIn className={cn("mb-12 md:mb-16", className)}>
      <div
        className={cn(
          "flex flex-col gap-4",
          align === "center" && "items-center text-center"
        )}
      >
        {eyebrow && (
          <span
            className={cn(
              "font-accent text-xs tracking-[0.35em] uppercase",
              light ? "text-gold-light" : "text-gold"
            )}
          >
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            "font-display text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight",
            light ? "text-cream" : "text-ink"
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <>
            <div
              className={cn(
                "gold-line w-16",
                align === "center" && "mx-auto"
              )}
            />
            <p
              className={cn(
                "max-w-2xl text-base md:text-lg font-light leading-relaxed",
                light ? "text-cream/70" : "text-ink-muted"
              )}
            >
              {subtitle}
            </p>
          </>
        )}
      </div>
    </FadeIn>
  );
}
