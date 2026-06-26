"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent("Newsletter subscription — Maan Fashion");
    const body = encodeURIComponent(
      `Hello Maan,\n\nPlease add me to your newsletter list.\n\nEmail: ${email}`
    );
    window.open(
      `mailto:${siteConfig.email}?subject=${subject}&body=${body}`,
      "_self"
    );
    setStatus("success");
    setEmail("");
  }

  return (
    <div className="border border-ink/10 bg-ink p-8 text-cream">
      <div className="flex items-center gap-3 text-gold">
        <Mail size={20} />
        <h3 className="font-display text-xl">Stay Inspired</h3>
      </div>
      <p className="mt-2 text-sm font-light text-cream/60">
        Subscribe for collection launches and news from Mandek, Somalia.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="flex-1 border border-cream/15 bg-cream/5 px-4 py-3 text-sm text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none"
        />
        <Button type="submit" variant="gold">
          Subscribe
        </Button>
      </form>
      {status === "success" && (
        <p className="mt-3 text-sm text-gold-light">
          Your email app is opening to complete your subscription.
        </p>
      )}
    </div>
  );
}
