export const site = {
  name: "SystemPromptAI",
  tagline: "AI that actually ships.",
  description:
    "Fractional AI consulting for 50–200-person firms. The AI Workflow Audit ships your first AI workflow in 10 days, not 10 months.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://systempromptai.com",
  founder: {
    name: "Brian Robison",
    role: "Fractional Head of AI",
    twitter: "@brianrobison",
    linkedin: "https://www.linkedin.com/in/brianrobison",
  },
  nav: [
    { href: "/services/ai-workflow-audit", label: "Audit" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/legal/privacy", label: "Privacy" },
    { href: "/legal/terms", label: "Terms" },
    { href: "/legal/refunds", label: "Refunds" },
  ],
} as const;

export const offers = {
  audit: {
    sku: "audit",
    name: "AI Workflow Audit",
    price: 350000,
    duration: "10 working days",
    summary:
      "I map your firm's 5 highest-ROI AI workflows, pick the one that ships in 30 days, and hand you the implementation plan.",
  },
  governance: {
    sku: "governance",
    name: "AI Governance Starter Kit",
    price: 450000,
    duration: "14 days",
    summary:
      "AI Acceptable Use Policy, vendor risk scorecard, rollout RACI, and a board-ready slide your firm needs before something breaks.",
  },
  sprint: {
    sku: "sprint",
    name: "Implementation Sprint",
    price: 1500000,
    priceLabel: "From $15K",
    duration: "4–8 weeks",
    summary:
      "You picked the workflow. Now we ship it. Fixed scope, fixed price, in production at the end.",
  },
  fractional: {
    sku: "fractional",
    name: "Fractional Head of AI",
    price: 750000,
    priceLabel: "From $7,500/mo",
    duration: "3-month minimum",
    summary:
      "Embedded AI leadership for firms that don't need a full-time hire — yet.",
  },
} as const;

export type OfferSku = keyof typeof offers;
