import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CtaBand } from "@/components/site/cta-band";
import { Faq, faqJsonLd } from "@/components/site/faq";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "Fractional Head of AI — from $7,500/mo",
  description:
    "Embedded AI leadership for firms that don't need a full-time hire — yet. 3-month minimum.",
};

const responsibilities = [
  { title: "Roadmap", body: "Quarterly AI roadmap, prioritized against revenue and risk." },
  { title: "Vendor selection", body: "Buy-vs-build calls, vendor matrix, contracts review." },
  { title: "Governance", body: "Acceptable use policy, vendor risk process, board reporting." },
  { title: "Team enablement", body: "Train internal champions; transfer knowledge before exit." },
];

const tiers = [
  { name: "Foundation", price: "$7,500/mo", commitment: "1 day/week, 3-month min", body: "For firms with one shipped workflow looking to ladder to 3–5." },
  { name: "Embedded", price: "$12,500/mo", commitment: "2 days/week, 3-month min", body: "For firms in active build mode across multiple workflows." },
  { name: "Executive", price: "$15,000/mo", commitment: "3 days/week, 6-month min", body: "Fractional CTO/Head of AI seat, attends ELT." },
];

const faqItems = [
  { q: "Why fractional vs. full-time?", a: "Most mid-market firms don't have 18 months of AI roadmap to justify a $300K+ Head of AI seat yet. Fractional gets you senior leadership today, while you de-risk the full-time hire." },
  { q: "What does a typical week look like?", a: "Weekly leadership standup, async roadmap updates, vendor reviews, governance touchpoints, and direct work with the operator/champion shipping the next workflow." },
  { q: "How do you exit?", a: "By design. The retainer includes hiring the full-time replacement when ready, knowledge transfer, and a 30-day overlap." },
  { q: "Equity?", a: "Cash-only retainers. I do not take equity in client engagements." },
];

export default function FractionalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqItems)) }}
      />

      <section className="container py-16 md:py-24">
        <div className="max-w-3xl space-y-6">
          <Badge variant="outline" className="font-mono text-xs">
            From $7,500/mo · 3-month minimum
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Fractional Head of AI
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            Embedded AI leadership for firms that don&apos;t need a full-time hire — yet.
          </p>
          {env.cal.link ? (
            <Button asChild size="lg">
              <Link href={`https://cal.com/${env.cal.link}`} target="_blank" rel="noreferrer">
                Book a 30-min fit call
              </Link>
            </Button>
          ) : (
            <Button asChild size="lg"><Link href="/contact">Book a fit call</Link></Button>
          )}
        </div>
      </section>

      <section className="border-t border-border/60 bg-muted/20 py-16">
        <div className="container">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Responsibilities</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">What I own.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {responsibilities.map((r) => (
              <Card key={r.title}>
                <CardHeader><CardTitle className="text-lg">{r.title}</CardTitle></CardHeader>
                <CardContent><p className="text-sm text-muted-foreground">{r.body}</p></CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Tiers</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Pick the depth that fits.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {tiers.map((t) => (
            <Card key={t.name}>
              <CardHeader>
                <CardTitle>{t.name}</CardTitle>
                <p className="font-mono text-2xl font-semibold">{t.price}</p>
                <p className="text-xs text-muted-foreground">{t.commitment}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{t.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container py-16">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">FAQ</p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Common questions.</h2>
        </div>
        <div className="mt-8 max-w-3xl">
          <Faq items={faqItems} eventPrefix="fractional" />
        </div>
      </section>

      <CtaBand
        title="Need senior AI leadership before you hire?"
        primaryHref={env.cal.link ? `https://cal.com/${env.cal.link}` : "/contact"}
        primaryLabel="Book a fit call"
      />
    </>
  );
}
