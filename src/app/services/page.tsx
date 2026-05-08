import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { offers } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Four ways I help — from a $3,500 fixed-price audit to embedded fractional AI leadership.",
};

const services = [
  {
    href: "/services/ai-workflow-audit",
    name: offers.audit.name,
    price: "$3,500",
    duration: offers.audit.duration,
    summary: offers.audit.summary,
    startHere: "You haven't picked the workflow yet, or you have but no one's bought in.",
  },
  {
    href: "/services/governance-starter-kit",
    name: offers.governance.name,
    price: "$4,500",
    duration: offers.governance.duration,
    summary: offers.governance.summary,
    startHere: "You're regulated (law / CPA / RIA) and need policy + vendor process before rollout.",
  },
  {
    href: "/services/implementation-sprint",
    name: offers.sprint.name,
    price: "From $15K",
    duration: offers.sprint.duration,
    summary: offers.sprint.summary,
    startHere: "You know the workflow. You need it in production this quarter.",
  },
  {
    href: "/services/fractional-head-of-ai",
    name: offers.fractional.name,
    price: "From $7,500/mo",
    duration: offers.fractional.duration,
    summary: offers.fractional.summary,
    startHere: "You need senior AI leadership but a full-time hire is six months out — or wrong.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="container py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Services
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
            Four ways I help — pick where you are.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Most clients start with the Audit. About half move into a Sprint within 30 days. A
            smaller group — typically post-Sprint — moves into a fractional retainer.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <Card key={s.href} className="flex flex-col">
              <CardHeader>
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {s.duration}
                </p>
                <CardTitle>{s.name}</CardTitle>
                <p className="font-mono text-2xl font-semibold">{s.price}</p>
                <CardDescription>{s.summary}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto space-y-4">
                <div className="rounded-md border bg-muted/40 p-4 text-sm">
                  <p className="font-medium">Start here if…</p>
                  <p className="mt-1 text-muted-foreground">{s.startHere}</p>
                </div>
                <Button asChild variant="outline" className="w-full">
                  <Link href={s.href}>
                    Read details <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
