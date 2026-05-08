"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqItem = { q: string; a: string };

export function Faq({ items, eventPrefix }: { items: FaqItem[]; eventPrefix?: string }) {
  return (
    <div className="divide-y divide-border rounded-lg border">
      {items.map((item, i) => (
        <FaqRow key={i} index={i} item={item} eventPrefix={eventPrefix} />
      ))}
    </div>
  );
}

function FaqRow({
  index,
  item,
  eventPrefix,
}: {
  index: number;
  item: FaqItem;
  eventPrefix?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium hover:bg-muted/50"
        onClick={() => {
          setOpen((v) => !v);
          if (!open && eventPrefix && typeof window !== "undefined") {
            const w = window as unknown as { posthog?: { capture: (n: string) => void } };
            w.posthog?.capture(`${eventPrefix}_faq_expand_${index}`);
          }
        }}
        aria-expanded={open}
      >
        <span>{item.q}</span>
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="border-t bg-muted/20 px-5 py-4 text-sm text-muted-foreground">
          {item.a}
        </div>
      )}
    </div>
  );
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
