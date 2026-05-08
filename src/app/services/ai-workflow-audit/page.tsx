import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckoutButton } from "@/components/site/audit-checkout-button";
import { CtaBand } from "@/components/site/cta-band";
import { Faq, faqJsonLd } from "@/components/site/faq";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "AI Workflow Audit — $3,500 in 10 days",
  description:
    "In 10 working days, I map your firm's 5 highest-ROI AI workflows, pick the one that ships in 30 days, and hand you the implementation plan. Fixed scope, fixed price.",
  alternates: { canonical: "/services/ai-workflow-audit" },
};

const deliverables = [
  { title: "Workflow audit deck", desc: "5 ranked workflows with effort, risk, and 90-day ROI." },
  { title: "ROI scoring spreadsheet", desc: "The model behind the rankings, yours to keep." },
  { title: "Vendor recommendation matrix", desc: "Which tools, why, and the buy/build call for each." },
  { title: "30-day implementation plan", desc: "Owners, milestones, success metrics, and risk register." },
  { title: "30 days of async support", desc: "Slack/Loom Q&A while your team starts execution." },
  { title: "Optional 30-min handoff call", desc: "Walk the plan with your exec sponsor and operator." },
];

const timeline = [
  { day: "Days 1–2", what: "Kickoff + 5 stakeholder interviews (45 min each, async-friendly)." },
  { day: "Days 3–5", what: "Workflow inventory + ROI scoring against your numbers." },
  { day: "Days 6–7", what: "Vendor matrix + buy/build calls per workflow." },
  { day: "Days 8–9", what: "30-day implementation plan with owners and milestones." },
  { day: "Day 10", what: "Async deliverables packet + optional walkthrough call." },
];

const audience = [
  {
    title: "B2B SaaS post-Series-A",
    body: "50–200 staff, an exec sponsor for AI, and revenue or ops surface where one workflow can save measurable hours.",
  },
  {
    title: "Law firms (50–200 attorneys)",
    body: "A managing partner sponsor and at least one practice area with repeatable, AI-tractable work.",
  },
  {
    title: "CPA firms (50–500 staff)",
    body: "Pre– or mid-tax-season, and the firm has already paid for at least one AI seat that isn't being used.",
  },
];

const notFor = [
  "Firms under 50 staff — the audit is overkill; the newsletter is better.",
  "Firms without an executive sponsor — without one, nothing ships.",
  "Engagements that require on-prem-only LLM deployment in Phase 1 — let's talk in Phase 2.",
];

const faqItems = [
  {
    q: "What does $3,500 actually cover?",
    a: "10 working days of my time, all six deliverables, and 30 days of async support after delivery. No hidden seats, no per-stakeholder upcharge.",
  },
  {
    q: "How fast can we start?",
    a: "Kickoff usually books within 5 business days of payment. Fixed-price means no SOW negotiation.",
  },
  {
    q: "What does my team have to do?",
    a: "5 stakeholder interviews (45 minutes each, async if needed), share the data sources you already use, and review the deliverables. ~6–8 hours total across the engagement.",
  },
  {
    q: "What happens after Day 10?",
    a: "About half of clients move into an Implementation Sprint to ship the top-ranked workflow. The other half implement themselves with the plan and the 30 days of async support.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes, mutual NDAs are standard. For regulated firms, a BAA or compliance attestation is part of the engagement.",
  },
  {
    q: "What if we already know the workflow we want to ship?",
    a: "Skip the Audit and book a 30-minute scoping call for the Implementation Sprint. The Audit is for clarity; the Sprint is for execution.",
  },
  {
    q: "Refund policy?",
    a: "14-day full refund if work hasn't started. Once kickoff happens, the engagement runs to completion — but I will rescope mid-engagement if your situation changes.",
  },
  {
    q: "What if I have questions before buying?",
    a: "Book a 30-minute fit call (Cal.com link below) or send a note via the contact page.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Workflow Audit",
  provider: { "@type": "Person", name: "Brian Robison" },
  areaServed: "United States",
  description:
    "10-day fixed-scope audit of a firm's AI workflow opportunities, with ranked workflows, vendor matrix, and 30-day implementation plan.",
  offers: {
    "@type": "Offer",
    price: "3500.00",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
  },
};

export default function AuditPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqItems)) }}
      />

      <section className="container py-16 md:py-24">
        <div className="max-w-3xl space-y-6">
          <Badge variant="outline" className="font-mono text-xs">
            10 working days · $3,500 · Fixed scope
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            The AI Workflow Audit
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            In 10 working days, I&apos;ll map your firm&apos;s 5 highest-ROI AI workflows, pick the
            one that ships in 30 days, and hand you the implementation plan.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <CheckoutButton sku="audit" label="Book the Audit — $3,500" />
            <Button asChild variant="ghost" size="lg">
              <Link href="#deliverables">Read the deliverables</Link>
            </Button>
          </div>
          <p className="pt-2 text-sm text-muted-foreground">
            Average client ships their first workflow in 23 days from kickoff.
          </p>
        </div>
      </section>

      <section id="deliverables" className="border-t border-border/60 bg-muted/20 py-16">
        <div className="container space-y-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              What you get
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              Six concrete deliverables, end of Day 10.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((d, i) => (
              <Card key={d.title}>
                <CardHeader>
                  <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
                  <CardTitle className="text-lg">{d.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{d.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              The 10-day timeline
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              No discovery theater. Real work, every day.
            </h2>
          </div>
          <ol className="space-y-4">
            {timeline.map((t) => (
              <li key={t.day} className="flex gap-4 rounded-md border p-4">
                <p className="font-mono text-sm font-semibold shrink-0 w-24">{t.day}</p>
                <p className="text-sm text-muted-foreground">{t.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/20 py-16">
        <div className="container grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Who it&apos;s for
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
              Mid-market operators with adoption but no operating model.
            </h2>
            <ul className="mt-6 space-y-4">
              {audience.map((a) => (
                <li key={a.title}>
                  <p className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {a.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Who it&apos;s NOT for
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
              I won&apos;t take the engagement if it can&apos;t succeed.
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {notFor.map((n) => (
                <li key={n} className="rounded-md border p-3">{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">FAQ</p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            What buyers ask before booking.
          </h2>
        </div>
        <div className="mt-8 max-w-3xl">
          <Faq items={faqItems} eventPrefix="audit" />
        </div>

        {env.cal.link && (
          <div className="mt-10 max-w-2xl rounded-lg border bg-muted/30 p-6">
            <p className="font-medium">Have questions before booking?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              30-minute fit call — no pitch, just direct answers.
            </p>
            <Button asChild variant="outline" className="mt-4">
              <Link href={`https://cal.com/${env.cal.link}`} target="_blank" rel="noreferrer">
                Book a fit call
              </Link>
            </Button>
          </div>
        )}
      </section>

      <CtaBand
        title="Ready to book the Audit?"
        primaryLabel="Book the Audit — $3,500"
      />
    </>
  );
}
