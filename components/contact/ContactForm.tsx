"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  type?: "general" | "booking";
  services?: { title: string; slug: string }[];
}

export function ContactForm({
  type = "general",
  services = [],
}: ContactFormProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const endpoint =
        type === "booking" ? "/api/booking" : "/api/contact";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Something went wrong");
      }

      setStatus("success");
      setMessage(
        type === "booking"
          ? "Your booking request has been received. We'll be in touch within 24 hours."
          : "Thank you for your message. We'll respond shortly."
      );
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Failed to send. Please try again."
      );
    }
  }

  const inputClass =
    "w-full border border-ink/10 bg-champagne px-4 py-3.5 text-sm font-light text-ink placeholder:text-ink-muted/40 transition-all duration-300 focus:border-gold focus:bg-cream focus:outline-none focus:ring-1 focus:ring-gold/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs tracking-[0.15em] uppercase text-ink-muted">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-xs tracking-[0.15em] uppercase text-ink-muted">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputClass}
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-xs tracking-[0.15em] uppercase text-ink-muted">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className={inputClass}
          placeholder="+252 61 963 1600"
        />
      </div>

      {type === "booking" && services.length > 0 && (
        <div>
          <label htmlFor="service" className="mb-2 block text-xs tracking-[0.15em] uppercase text-ink-muted">
            Service *
          </label>
          <select
            id="service"
            name="service"
            required
            className={cn(inputClass, "appearance-none")}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {type === "general" && (
        <div>
          <label htmlFor="subject" className="mb-2 block text-xs tracking-[0.15em] uppercase text-ink-muted">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            className={inputClass}
            placeholder="How can we help?"
          />
        </div>
      )}

      {type === "booking" && (
        <div>
          <label htmlFor="date" className="mb-2 block text-xs tracking-[0.15em] uppercase text-ink-muted">
            Preferred Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label htmlFor="message" className="mb-2 block text-xs tracking-[0.15em] uppercase text-ink-muted">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={cn(inputClass, "resize-none")}
          placeholder="Tell us about your vision..."
        />
      </div>

      <input type="hidden" name="type" value={type} />

      {status === "success" && (
        <div className="flex items-center gap-3 border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle size={18} />
          {message}
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={status === "loading"}
        className="w-full gap-2 sm:w-auto"
      >
        {status !== "loading" && <Send size={16} />}
        {status === "loading"
          ? "Sending..."
          : type === "booking"
            ? "Request Booking"
            : "Send Message"}
      </Button>
    </form>
  );
}
