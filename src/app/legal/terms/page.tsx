import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <article className="container max-w-3xl py-16">
      <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>

      <div className="prose-spai mt-8">
        <h2>Services</h2>
        <p>
          SystemPromptAI provides consulting services (AI Workflow Audit, Implementation Sprints,
          Fractional Head of AI, AI Governance Starter Kit), digital products, and a paid
          membership. Each engagement is governed by these Terms plus any executed Statement of
          Work.
        </p>

        <h2>Payments</h2>
        <p>
          One-time and subscription payments are processed by Stripe. By submitting payment, you
          authorize Stripe to charge the payment method provided. Subscription fees recur until
          canceled via the Customer Portal at <em>/account/billing</em>.
        </p>

        <h2>Intellectual property</h2>
        <p>
          For consulting deliverables, IP transfers to the client on final payment. Templates,
          frameworks, and pre-existing materials remain the property of SystemPromptAI and are
          licensed for the client&apos;s internal use.
        </p>

        <h2>Confidentiality</h2>
        <p>
          We treat client information as confidential. Mutual NDAs are standard for consulting
          engagements; BAAs and compliance attestations are available on request.
        </p>

        <h2>Refunds</h2>
        <p>
          See our{" "}
          <a href="/legal/refunds">Refund Policy</a>.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, SystemPromptAI&apos;s aggregate liability for any
          claim arising out of or relating to these Terms or the Services is limited to the fees
          paid by the client in the 12 months preceding the claim.
        </p>

        <h2>Governing law</h2>
        <p>
          These Terms are governed by the laws of the State of California, USA, without regard to
          conflict of laws principles. Disputes will be resolved in the state or federal courts
          located in San Francisco County, California.
        </p>

        <h2>Contact</h2>
        <p>Questions: brian@systempromptai.com.</p>
      </div>
    </article>
  );
}
