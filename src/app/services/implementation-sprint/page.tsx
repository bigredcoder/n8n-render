import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CtaBand } from "@/components/site/cta-band";
import { Faq, faqJsonLd } from "@/components/site/faq";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "Implementation Sprint — from $15K",
  description:
    "You picked the workflow. Now we ship it. 4–8 weeks. Fixed scope. Fixed price. In production at the end.",
};

const archetypes = [
  {
    name: "Workflow Sprint",
    price: "$15,000",
    duration: "4 weeks",
    summary: "One workflow, end-to-end. Examples: intake automation, draft generation, post-meeting summarization.",
    bullets: ["Discovery + scope lock (week 1)", "Build + test (weeks 2–3)", "Ship + 30-day stabilization"],
  },
  {
    name: "Integration Sprint",
    price: "$25,000",
    duration: "6 weeks",
    summary: "Workflow that integrates two or more systems of record (CRM, practice mgmt, ERP, etc.).",
    bullets: ["Integration design + auth", "Build + test in staging", "Ship + audit logging + handoff"],
  },
  {
    name: "Multi-Workflow Sprint",
    price: "$40,000",
    duration: "8 weeks",
    summary: "Three workflows on one foundation — typical post-Audit follow-on.",
    bullets: ["Shared platform layer", "Three workflows in parallel", "Ship + ops handoff"],
  },
];

const faqItems = [
  { q: "Why fixed price?", a: "Predictability for procurement and accountability for me. If scope changes, we change the SOW — but the default is to deliver what was scoped, on time." },
  { q: "Who builds the workflow?", a: "Me, plus 1–2 senior contractors I bring in for specialty work. You don't manage them — I do." },
  { q: "Do we own the IP?", a: "Yes. Everything I build for you transfers on final payment. Standard mutual NDA." },
  { q: "How is it billed?", a: "50% on kickoff, 50% on delivery, via Stripe Invoicing. ACH and card both work; ACH gets a 1% discount." },
];

export default function ImplementationSprintPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqItems)) }}
      />

      <section className="container py-16 md:py-24">
        <div className="max-w-3xl space-y-6">
          <Badge variant="outline" className="font-mono text-xs">
            4–8 weeks · Fixed price
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Implementation Sprint
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            You picked the workflow. Now we ship it. Fixed scope. Fixed price. In production at the
            end.
          </p>
          {env.cal.link ? (
            <Button asChild size="lg">
              <Link href={`https://cal.com/${env.cal.link}`} target="_blank" rel="noreferrer">
                Book a 30-min scoping call
              </Link>
            </Button>
          ) : (
            <Button asChild size="lg">
              <Link href="/contact">Scope a sprint</Link>
            </Button>
          )}
        </div>
      </section>

      <section className="border-t border-border/60 bg-muted/20 py-16">
        <div className="container space-y-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Sprint archetypes</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              Three shapes that fit ~80% of what mid-market firms ship first.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {archetypes.map((a) => (
              <Card key={a.name} className="flex flex-col">
                <CardHeader>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{a.duration}</p>
                  <CardTitle>{a.name}</CardTitle>
                  <p className="font-mono text-2xl font-semibold">{a.price}</p>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <p>{a.summary}</p>
                  <ul className="space-y-1">
                    {a.bullets.map((b) => (
                      <li key={b}>— {b}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">FAQ</p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            What clients ask before scoping a Sprint.
          </h2>
        </div>
        <div className="mt-8 max-w-3xl">
          <Faq items={faqItems} eventPrefix="sprint" />
        </div>
      </section>

      <CtaBand
        title="Know the workflow you want shipped?"
        primaryHref={env.cal.link ? `https://cal.com/${env.cal.link}` : "/contact"}
        primaryLabel="Book a scoping call"
        secondaryHref="/services/ai-workflow-audit"
        secondaryLabel="Or start with the Audit"
      />
    </>
  );
}
