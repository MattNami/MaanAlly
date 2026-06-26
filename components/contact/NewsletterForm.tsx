"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error);
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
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
        <Button type="submit" variant="gold" disabled={status === "loading"}>
          {status === "loading" ? "..." : "Subscribe"}
        </Button>
      </form>
      {status === "success" && (
        <p className="mt-3 text-sm text-gold-light">Welcome to the Maan circle.</p>
      )}
      {status === "error" && (
        <p className="mt-3 text-sm text-red-300">Please try again.</p>
      )}
    </div>
  );
}
