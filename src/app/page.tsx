import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { Faq, faqJsonLd } from "@/components/site/faq";
import { CtaBand } from "@/components/site/cta-band";
import { offers } from "@/lib/site";

const faqItems = [
  {
    q: "Who is the AI Workflow Audit for?",
    a: "Operators at 50–200-person firms — B2B SaaS, law firms, CPA firms, and RIAs — where there's an executive sponsor for AI but the firm hasn't yet picked the right first workflow to ship.",
  },
  {
    q: "Why $3,500 and 10 days?",
    a: "Fixed scope and fixed price let us start without a procurement cycle. 10 working days is enough to interview five stakeholders, score five workflows, and hand back a 30-day implementation plan — without dragging into a quarter-long discovery.",
  },
  {
    q: "What's the difference between the Audit and the Implementation Sprint?",
    a: "The Audit ends with a plan. The Sprint ships the workflow into production. About half of Audit clients move into a Sprint within 30 days; the other half implement themselves with the plan we hand off.",
  },
  {
    q: "Do you sign NDAs and BAAs?",
    a: "Yes. NDAs are standard. BAAs for healthcare contexts and compliance attestations for regulated firms (law/CPA/RIA) are part of the engagement.",
  },
  {
    q: "What if I'm not ready?",
    a: "Take the AI Readiness Scorecard or join the newsletter. You'll get the same frameworks I use with paying clients — for free.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqItems)) }}
      />

      <section className="container relative py-20 md:py-28">
        <div className="max-w-3xl space-y-6 animate-fade-in-up">
          <Badge variant="outline" className="font-mono text-xs">
            Fractional AI consulting · Operator-grade
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            AI that actually ships.
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            I&apos;m a former SaaS CTO. I help 50–200-person firms turn AI subscriptions into AI
            workflows — in 10 days, not 10 months.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link href="/services/ai-workflow-audit">
                Book the $3,500 AI Workflow Audit <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/contact">Have questions first?</Link>
            </Button>
          </div>
          <p className="pt-6 text-xs uppercase tracking-wider text-muted-foreground">
            Trusted by operators at B2B SaaS · Law firms · CPA firms · RIAs
          </p>
        </div>
      </section>

      <section className="border-t border-border/60 bg-muted/20 py-20">
        <div className="container space-y-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              The offer ladder
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              Four ways I help — pick where you are.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <OfferCard
              eyebrow={offers.audit.duration}
              title={offers.audit.name}
              price="$3,500"
              summary={offers.audit.summary}
              bullets={[
                "5 highest-ROI workflows mapped",
                "30-day implementation plan",
                "Fixed scope, fixed price",
              ]}
              href="/services/ai-workflow-audit"
              cta="Start here"
              featured
            />
            <OfferCard
              eyebrow={offers.governance.duration}
              title={offers.governance.name}
              price="$4,500"
              summary={offers.governance.summary}
              bullets={[
                "AI Acceptable Use Policy",
                "Vendor risk scorecard",
                "Board-ready slide",
              ]}
              href="/services/governance-starter-kit"
              cta="Get the kit"
            />
            <OfferCard
              eyebrow={offers.sprint.duration}
              title={offers.sprint.name}
              price="From $15K"
              summary={offers.sprint.summary}
              bullets={[
                "Workflow shipped to production",
                "Async + weekly checkpoints",
                "30-day stabilization",
              ]}
              href="/services/implementation-sprint"
              cta="Scope a sprint"
            />
            <OfferCard
              eyebrow={offers.fractional.duration}
              title={offers.fractional.name}
              price="From $7.5K/mo"
              summary={offers.fractional.summary}
              bullets={[
                "Embedded leadership",
                "Roadmap + governance",
                "Vendor selection",
              ]}
              href="/services/fractional-head-of-ai"
              cta="Book a fit call"
            />
          </div>
        </div>
      </section>

      <section className="container py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Who I help
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Mid-market firms with adoption — but no operational lift.
            </h2>
            <p className="text-muted-foreground">
              Most of my clients have already paid for ChatGPT Enterprise, Copilot, or Gemini for
              Workspace. The seats are there. The workflows aren&apos;t. That&apos;s the gap I
              close.
            </p>
            <ul className="grid gap-2">
              {[
                "B2B SaaS post-Series-A: 50–200 staff, no Head of AI",
                "Law firms: 50–200 attorneys, regulated work, partner sponsor",
                "CPA firms: 50–500 staff, tax-season throughput pressure",
                "RIAs and wealth firms: SEC compliance + advisor productivity",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>What you get from the Audit</CardTitle>
              <CardDescription>10 working days. Six concrete deliverables.</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-sm">
                {[
                  "Workflow audit deck (5 ranked workflows)",
                  "ROI scoring spreadsheet",
                  "Vendor recommendation matrix",
                  "30-day implementation plan",
                  "Async Slack/Loom Q&A for 30 days",
                  "Optional 30-min handoff call",
                ].map((item, i) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-muted-foreground">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/20 py-16">
        <div className="container grid gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Newsletter
            </p>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              The exact AI workflows shipping in mid-market firms.
            </h2>
            <p className="text-sm text-muted-foreground">
              5-minute reads. Weekly. No fluff.
            </p>
          </div>
          <NewsletterForm source="home_inline" />
        </div>
      </section>

      <section className="container py-20">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            FAQ
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            What operators ask before buying.
          </h2>
        </div>
        <div className="mt-8">
          <Faq items={faqItems} eventPrefix="home" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function OfferCard({
  eyebrow,
  title,
  price,
  summary,
  bullets,
  href,
  cta,
  featured,
}: {
  eyebrow: string;
  title: string;
  price: string;
  summary: string;
  bullets: string[];
  href: string;
  cta: string;
  featured?: boolean;
}) {
  return (
    <Card className={featured ? "relative border-primary/40 ring-1 ring-primary/30" : ""}>
      {featured && (
        <Badge className="absolute right-4 top-4 font-mono text-[10px]">Start here</Badge>
      )}
      <CardHeader>
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {eyebrow}
        </p>
        <CardTitle>{title}</CardTitle>
        <p className="font-mono text-2xl font-semibold">{price}</p>
        <CardDescription>{summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2 text-sm text-muted-foreground">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {b}
            </li>
          ))}
        </ul>
        <Button asChild variant={featured ? "default" : "outline"} className="w-full">
          <Link href={href}>
            {cta} <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
