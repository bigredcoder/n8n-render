"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/go/")) return null;

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="container flex flex-col gap-6 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md space-y-2">
          <div className="flex items-center gap-2 font-semibold">
            <span className="inline-block h-2 w-2 rounded-sm bg-primary" />
            {site.name}
          </div>
          <p className="text-sm text-muted-foreground">
            Fractional AI consulting for 50–200-person firms. Run by {site.founder.name}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12 md:grid-cols-3">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Work with me
            </p>
            <ul className="space-y-1.5 text-sm">
              <li><Link href="/services/ai-workflow-audit" className="text-muted-foreground hover:text-foreground">AI Workflow Audit</Link></li>
              <li><Link href="/services/governance-starter-kit" className="text-muted-foreground hover:text-foreground">Governance Kit</Link></li>
              <li><Link href="/services/implementation-sprint" className="text-muted-foreground hover:text-foreground">Implementation Sprint</Link></li>
              <li><Link href="/services/fractional-head-of-ai" className="text-muted-foreground hover:text-foreground">Fractional Head of AI</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Company
            </p>
            <ul className="space-y-1.5 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
              <li><Link href="/account" className="text-muted-foreground hover:text-foreground">Account</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Legal
            </p>
            <ul className="space-y-1.5 text-sm">
              {site.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted-foreground hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-mono">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
