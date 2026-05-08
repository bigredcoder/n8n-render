import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckoutButton } from "@/components/site/audit-checkout-button";
import { CtaBand } from "@/components/site/cta-band";
import { Faq, faqJsonLd } from "@/components/site/faq";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "AI Governance Starter Kit — $4,500",
  description:
    "AI Acceptable Use Policy, vendor risk scorecard, rollout RACI, and a board-ready slide your firm needs before something breaks. Delivered in 14 days.",
};

const deliverables = [
  { title: "Acceptable Use Policy", body: "Tailored to your firm size and regulatory posture; ready for partner/board review." },
  { title: "Vendor Risk Scorecard", body: "Standard scoring rubric for any new AI vendor, with sample completed scorecards for the major players." },
  { title: "Rollout RACI", body: "Who owns what across IT, Ops, Legal, and the practice/business unit." },
  { title: "Board-ready slide", body: "One slide that summarizes posture, risks, and the next 90 days for your audit committee or partners' meeting." },
];

const faqItems = [
  { q: "Who is this for?", a: "Regulated firms — law, CPA, RIA — and B2B SaaS firms with enterprise customers asking for AI use disclosures." },
  { q: "Is the policy customized?", a: "Yes. The base templates are mine; the language is tailored to your firm in two interview cycles." },
  { q: "Can I get this without an audit first?", a: "Yes. The Governance Kit stands alone or pairs with an Audit." },
  { q: "Refunds?", a: "14-day full refund if work hasn't started. Once the first interview happens, the engagement runs to delivery." },
];

export default function GovernancePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqItems)) }} />

      <section className="container py-16 md:py-24">
        <div className="max-w-3xl space-y-6">
          <Badge variant="outline" className="font-mono text-xs">14 days · $4,500 · Fixed scope</Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            AI Governance Starter Kit
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            The AI policy, vendor review process, and rollout playbook your firm needs before
            something breaks.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <CheckoutButton sku="governance" label="Buy now — $4,500" />
            {env.cal.link && (
              <Button asChild variant="ghost" size="lg">
                <Link href={`https://cal.com/${env.cal.link}`} target="_blank" rel="noreferrer">
                  Or book a 15-min fit call
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-muted/20 py-16">
        <div className="container">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Deliverables</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Four artifacts. Two interviews.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {deliverables.map((d) => (
              <Card key={d.title}>
                <CardHeader><CardTitle className="text-lg">{d.title}</CardTitle></CardHeader>
                <CardContent><p className="text-sm text-muted-foreground">{d.body}</p></CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">FAQ</p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Common questions.</h2>
        </div>
        <div className="mt-8 max-w-3xl">
          <Faq items={faqItems} eventPrefix="gov" />
        </div>
      </section>

      <CtaBand title="Get the kit before something breaks." primaryLabel="Buy now — $4,500" primaryHref="/services/governance-starter-kit" />
    </>
  );
}
