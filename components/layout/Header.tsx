"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    document.body.style.overflow = "";
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const headerBg =
    scrolled || !isHome
      ? "bg-cream/95 backdrop-blur-md shadow-sm"
      : "bg-gradient-to-b from-ink/70 via-ink/30 to-transparent backdrop-blur-[2px] max-lg:from-ink/80";

  const textColor =
    scrolled || !isHome ? "text-ink" : "text-cream max-lg:text-cream";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          headerBg
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link href="/" className="group flex flex-col">
            <span
              className={cn(
                "font-accent text-xl tracking-[0.3em] transition-colors duration-300",
                textColor,
                "group-hover:text-gold"
              )}
            >
              MAAN
            </span>
            <span
              className={cn(
                "text-[9px] tracking-[0.25em] uppercase opacity-70",
                textColor
              )}
            >
              Fashion Designer
            </span>
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300 hover:text-gold",
                  textColor,
                  pathname === item.href && "text-gold"
                )}
              >
                {item.label}
                {pathname === item.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-gold"
                  />
                )}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className={cn(
              "hidden border px-6 py-2.5 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 lg:inline-flex",
              scrolled || !isHome
                ? "border-ink text-ink hover:bg-ink hover:text-cream"
                : "border-cream/60 text-cream hover:bg-cream hover:text-ink"
            )}
          >
            Book Consultation
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={cn("lg:hidden", textColor)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink lg:hidden"
          >
            <div className="flex flex-1 flex-col items-center justify-center gap-8 pt-20">
              {siteConfig.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "font-display text-3xl font-light tracking-wide text-cream transition-colors hover:text-gold",
                      pathname === item.href && "text-gold"
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: siteConfig.nav.length * 0.08 }}
              >
                <Link
                  href="/contact"
                  className="mt-4 inline-block border border-gold px-8 py-3 text-xs tracking-[0.2em] uppercase text-gold"
                >
                  Book Consultation
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
