import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaBand({
  title = "Ready to ship your first AI workflow in 10 days?",
  primaryHref = "/services/ai-workflow-audit",
  primaryLabel = "Book the AI Workflow Audit — $3,500",
  secondaryHref,
  secondaryLabel,
}: {
  title?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="border-t border-border/60 bg-muted/40">
      <div className="container flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center">
        <h2 className="max-w-2xl text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
          {secondaryHref && secondaryLabel && (
            <Button asChild variant="ghost" size="lg">
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
