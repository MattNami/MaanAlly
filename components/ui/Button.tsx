import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-body font-medium tracking-[0.15em] uppercase transition-all duration-500 ease-out";

  const variants = {
    primary:
      "bg-ink text-cream hover:bg-ink-light border border-ink",
    outline:
      "bg-transparent text-ink border border-ink hover:bg-ink hover:text-cream",
    ghost:
      "bg-transparent text-ink hover:text-gold border border-transparent",
    gold:
      "bg-gold text-ink border border-gold hover:bg-gold-light hover:border-gold-light",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-xs",
    md: "px-8 py-3.5 text-xs",
    lg: "px-10 py-4 text-sm",
  };

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    disabled && "opacity-50 cursor-not-allowed",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
