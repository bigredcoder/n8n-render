import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/site/contact-form";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch. I reply within 24 hours.",
};

export default function ContactPage() {
  return (
    <section className="container py-16 md:py-24">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Contact
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Tell me what you&apos;re trying to do.
        </h1>
        <p className="mt-4 text-muted-foreground">
          The fastest path is the Audit (
          <Link className="underline underline-offset-4" href="/services/ai-workflow-audit">
            $3,500, 10 days
          </Link>
          ). If you have questions first, this form goes straight to me. I reply within 24 hours.
        </p>

        <div className="mt-10">
          <ContactForm />
        </div>

        {env.cal.link && (
          <div className="mt-12 rounded-lg border bg-muted/30 p-6">
            <p className="font-medium">Prefer to talk?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Book a 30-minute fit call — no pitch, just direct answers.
            </p>
            <Link
              className="mt-4 inline-block text-sm underline underline-offset-4"
              href={`https://cal.com/${env.cal.link}`}
              target="_blank"
              rel="noreferrer"
            >
              cal.com/{env.cal.link} →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
