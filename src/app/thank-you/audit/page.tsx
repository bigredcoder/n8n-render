import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "Welcome — Audit confirmed",
  robots: { index: false, follow: false },
};

export default function AuditThankYouPage() {
  const calLink = env.cal.kickoffLink ? `https://cal.com/${env.cal.kickoffLink}` : null;

  return (
    <section className="container py-16 md:py-24">
      <div className="mx-auto max-w-2xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Confirmed
        </p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Welcome aboard. Your AI Workflow Audit is locked in.
        </h1>
        <p className="text-lg text-muted-foreground">
          A confirmation receipt is on the way to your inbox. Here&apos;s what happens next.
        </p>

        <ol className="space-y-3 text-sm">
          <li className="rounded-md border p-4">
            <span className="font-mono text-xs text-muted-foreground">01</span>
            <p className="mt-1 font-medium">Schedule kickoff</p>
            <p className="mt-1 text-muted-foreground">
              30 minutes, this week if your calendar allows.
            </p>
            {calLink && (
              <Button asChild className="mt-3" size="sm">
                <Link href={calLink} target="_blank" rel="noreferrer">
                  Schedule kickoff
                </Link>
              </Button>
            )}
          </li>
          <li className="rounded-md border p-4">
            <span className="font-mono text-xs text-muted-foreground">02</span>
            <p className="mt-1 font-medium">Pre-kickoff brief</p>
            <p className="mt-1 text-muted-foreground">
              You&apos;ll receive a 5-question pre-kickoff brief by email tonight.
            </p>
          </li>
          <li className="rounded-md border p-4">
            <span className="font-mono text-xs text-muted-foreground">03</span>
            <p className="mt-1 font-medium">10 working days, six deliverables</p>
            <p className="mt-1 text-muted-foreground">
              Workflow audit deck, ROI scoring, vendor matrix, 30-day implementation plan, plus 30
              days of async support.
            </p>
          </li>
        </ol>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild variant="outline">
            <Link href="/account">Go to your account</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
