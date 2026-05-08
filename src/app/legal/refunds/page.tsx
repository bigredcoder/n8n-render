import type { Metadata } from "next";

export const metadata: Metadata = { title: "Refund Policy" };

export default function RefundsPage() {
  return (
    <article className="container max-w-3xl py-16">
      <h1 className="text-4xl font-bold tracking-tight">Refund Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>

      <div className="prose-spai mt-8">
        <h2>AI Workflow Audit ($3,500) and AI Governance Starter Kit ($4,500)</h2>
        <p>
          Full refund within 14 days of payment if work has not started. Once kickoff has occurred
          (Audit) or the first interview has been conducted (Governance Kit), the engagement runs
          to completion. Mid-engagement re-scoping is available at no charge.
        </p>

        <h2>Implementation Sprints</h2>
        <p>
          Sprints are billed via Stripe Invoicing on a 50% deposit / 50% on delivery basis. The
          deposit is fully refundable up to 5 business days before scheduled kickoff. After
          kickoff, deposits are non-refundable but credit toward a rescoped engagement is
          available.
        </p>

        <h2>Fractional Head of AI</h2>
        <p>
          3-month minimum commitment. After the initial term, monthly billing continues until you
          cancel with 30 days&apos; notice in writing.
        </p>

        <h2>Membership ($9.99/mo)</h2>
        <p>
          Cancel anytime via the Customer Portal at <em>/account/billing</em>. Cancellation stops
          future renewals; we do not refund past months. You retain access through the end of the
          paid period.
        </p>

        <h2>Digital products</h2>
        <p>
          Full refund within 14 days of purchase if the product has not been downloaded. Once any
          file in the product has been downloaded, the sale is final.
        </p>

        <h2>How to request a refund</h2>
        <p>Email brian@systempromptai.com with your order details. We process eligible refunds within 5 business days.</p>
      </div>
    </article>
  );
}
