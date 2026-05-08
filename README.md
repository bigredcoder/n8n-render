# SystemPromptAI

The fractional AI consulting practice and content business of Brian Robison. Built on Next.js 15 + Supabase + Stripe + Resend + Beehiiv.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript strict)
- **Tailwind CSS** + shadcn-style component primitives
- **Supabase** — Postgres, Auth (magic-link), Storage
- **Stripe** Embedded Checkout (one-time + subscription) with Tax + Customer Portal
- **Resend** for transactional email (React-rendered HTML)
- **Beehiiv** for newsletter (subscribe + future archive pull)
- **Notion** API for lead CRM
- **Plausible + PostHog** for analytics

## Phase 1 surface (this commit)

```
/                                 Homepage
/about                            About Brian
/services                         Services overview
/services/ai-workflow-audit       The $3,500 money page (Stripe Embedded Checkout)
/services/governance-starter-kit  $4,500 (Embedded Checkout)
/services/implementation-sprint   $15K–$40K (Cal.com)
/services/fractional-head-of-ai   $7.5K–$15K/mo (Cal.com)
/contact                          Contact form
/legal/{privacy,terms,refunds}    Legal
/login | /signup | /reset         Magic-link auth
/account                          Role-aware dashboard stub
/thank-you/{audit,governance}     Post-purchase
/sitemap.xml | /robots.txt        SEO
/api/og?title=...                 Dynamic OG images
/api/stripe/webhook               Webhook (checkout, subscription, refund)
```

## Local setup

```bash
cp .env.example .env.local
# Fill in Supabase, Stripe, Resend, Beehiiv, Notion keys.

pnpm install
pnpm dev
```

## Database

Run the migration against your Supabase project:

```bash
# Using Supabase CLI:
supabase db push

# Or pasting into the Supabase SQL editor:
cat supabase/migrations/0001_init.sql
```

The migration:

- Creates `profiles`, `leads`, `purchases`, `subscriptions`
- Adds the `user_role` enum
- Creates a trigger that materializes a `profiles` row on `auth.users` insert
- Enables RLS with role-aware policies

## Stripe setup

1. Create three products in your Stripe dashboard:
   - **AI Workflow Audit** — $3,500 one-time
   - **AI Governance Starter Kit** — $4,500 one-time
   - **Weekly AI Workflows** — $9.99 / month subscription
2. Copy each price ID into `.env.local` as `STRIPE_PRICE_AUDIT`, `STRIPE_PRICE_GOVERNANCE_KIT`, `STRIPE_PRICE_MEMBERSHIP`.
3. Enable **Stripe Tax** and **Customer Portal** in dashboard settings.
4. Register a webhook endpoint targeting `${SITE_URL}/api/stripe/webhook` for events:
   - `checkout.session.completed`
   - `customer.subscription.{created,updated,deleted}`
   - `invoice.payment_{succeeded,failed}`
   - `charge.refunded`
5. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

For local testing:
```bash
stripe listen --forward-to http://localhost:3000/api/stripe/webhook
```

## Deploy

```bash
vercel --prod
```

Configure all env vars in the Vercel dashboard. Map the custom domain. Update Stripe webhook to the production URL.

## Phase 2+ (not in this commit)

Insights blog, case studies, AI Readiness Scorecard, vertical landing pages at `/go/*`, membership, store, prompt library, client portal, admin UI.
