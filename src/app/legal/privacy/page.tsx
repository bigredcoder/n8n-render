import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <article className="container max-w-3xl py-16">
      <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>

      <div className="prose-spai mt-8">
        <h2>What we collect</h2>
        <p>
          We collect information you provide directly: name, email, company, role, and message
          contents on contact forms; payment and billing information processed via Stripe; and
          newsletter subscription information processed via Beehiiv. We collect cookieless
          analytics via Plausible and product analytics via PostHog (with input masking enabled).
        </p>

        <h2>How we use it</h2>
        <p>
          We use it to deliver the services you request, send transactional and marketing emails
          you&apos;ve opted into, and improve the website. We do not sell personal information.
        </p>

        <h2>Subprocessors</h2>
        <ul>
          <li>Vercel (hosting)</li>
          <li>Supabase (auth, database, storage)</li>
          <li>Stripe (payments)</li>
          <li>Resend (transactional email)</li>
          <li>Beehiiv (newsletter)</li>
          <li>Plausible (analytics)</li>
          <li>PostHog (product analytics)</li>
          <li>Notion (CRM)</li>
        </ul>

        <h2>Your rights</h2>
        <p>
          You can request access, correction, or deletion of your personal information by emailing
          brian@systempromptai.com. Newsletter subscribers can unsubscribe via any email or via
          your account settings.
        </p>

        <h2>Cookies</h2>
        <p>
          We use first-party cookies for authentication and a single first-party cookie to persist
          UTM parameters for attribution (90-day TTL). We do not use third-party advertising
          cookies.
        </p>

        <h2>Contact</h2>
        <p>Questions: brian@systempromptai.com.</p>
      </div>
    </article>
  );
}
