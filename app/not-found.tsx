import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="font-accent text-xs tracking-[0.35em] uppercase text-gold">
        404
      </span>
      <h1 className="mt-4 font-display text-5xl font-light">Page Not Found</h1>
      <p className="mt-4 max-w-md text-ink-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8">
        <Button href="/" variant="primary">
          Return Home
        </Button>
      </div>
    </div>
  );
}
