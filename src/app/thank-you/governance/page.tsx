import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Welcome — Governance Kit confirmed",
  robots: { index: false, follow: false },
};

export default function GovernanceThankYouPage() {
  return (
    <section className="container py-16 md:py-24">
      <div className="mx-auto max-w-2xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Confirmed</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Governance Kit confirmed.
        </h1>
        <p className="text-lg text-muted-foreground">
          A confirmation receipt is on the way. I&apos;ll reach out within 24 hours to schedule the
          two interview cycles. Delivery in 14 days.
        </p>
        <Button asChild>
          <Link href="/account">Go to your account</Link>
        </Button>
      </div>
    </section>
  );
}
