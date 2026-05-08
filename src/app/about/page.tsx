import type { Metadata } from "next";
import { CtaBand } from "@/components/site/cta-band";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.founder.name} — fractional Head of AI for 50–200-person firms. Former SaaS CTO.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="container py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            About
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
            I&apos;ve shipped software for 15 years. Now I help firms ship AI.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            I&apos;m {site.founder.name}. I spent the last decade building and leading engineering at
            B2B SaaS companies. Now I work with operators at 50–200-person firms to put AI into
            production where it actually moves the business — not into a slide deck.
          </p>

          <div className="prose-spai mt-12">
            <h2>Why I do this</h2>
            <p>
              Most firms bought AI seats in the last 18 months. Almost none of them have shipped a
              workflow that survives leadership turnover. The gap isn&apos;t the model — it&apos;s
              the discipline of picking one thing, scoping it tightly, and shipping it before
              attention moves on.
            </p>

            <h2>How I work</h2>
            <ul>
              <li>Fixed scope. Fixed price. No procurement gauntlet.</li>
              <li>Async by default. Slack, Loom, async-first writeups.</li>
              <li>Operator language, not consulting deck language.</li>
              <li>Ship one workflow before talking about the second.</li>
            </ul>

            <h2>Background</h2>
            <p>
              SaaS CTO and engineering leader. Hired and led teams that shipped against revenue and
              compliance constraints in regulated industries. The work I do now is the same shape:
              identify the highest-leverage workflow, get it into production, harden it, then move
              to the next one.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/20 py-16">
        <div className="container grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Newsletter
            </p>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Get the same frameworks I use with paying clients.
            </h2>
            <p className="text-sm text-muted-foreground">Weekly. Free. 5 minutes a week.</p>
          </div>
          <NewsletterForm source="about_page" />
        </div>
      </section>

      <CtaBand secondaryHref="/contact" secondaryLabel="Talk first" />
    </>
  );
}
