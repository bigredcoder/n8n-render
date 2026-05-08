"use client";

import { useState } from "react";
import { loadStripe, type Stripe } from "@stripe/stripe-js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button, type ButtonProps } from "@/components/ui/button";
import { trackEvent } from "@/components/providers/posthog-provider";

let stripePromise: Promise<Stripe | null> | null = null;
function getStripeJs() {
  if (!stripePromise) {
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!key) return Promise.resolve(null);
    stripePromise = loadStripe(key);
  }
  return stripePromise;
}

type Props = {
  sku: "audit" | "governance" | "membership";
  label: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
};

export function CheckoutButton({ sku, label, variant = "default", size = "lg", className }: Props) {
  const [open, setOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function startCheckout() {
    setLoading(true);
    setError(null);
    trackEvent(`${sku}_checkout_open`);

    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sku }),
      });
      const data = (await res.json()) as { clientSecret?: string; error?: string };
      if (!res.ok || !data.clientSecret) {
        throw new Error(data.error ?? "Could not start checkout");
      }
      setClientSecret(data.clientSecret);
      setOpen(true);

      const stripe = await getStripeJs();
      if (!stripe) throw new Error("Stripe failed to load");

      // Mount embedded checkout once dialog opens.
      requestAnimationFrame(async () => {
        const node = document.getElementById("embedded-checkout");
        if (!node) return;
        node.innerHTML = "";
        const checkout = await stripe.initEmbeddedCheckout({ clientSecret: data.clientSecret! });
        checkout.mount("#embedded-checkout");
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={startCheckout}
        disabled={loading}
      >
        {loading ? "Loading…" : label}
      </Button>

      <Dialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) setClientSecret(null);
        }}
      >
        <DialogContent className="max-w-3xl p-0 sm:p-0">
          <DialogHeader className="border-b p-6">
            <DialogTitle>Complete your purchase</DialogTitle>
            <DialogDescription>
              Secure checkout powered by Stripe. Your payment is processed on Stripe's servers.
            </DialogDescription>
          </DialogHeader>
          {error ? (
            <div className="p-6 text-sm text-destructive">{error}</div>
          ) : (
            <div id="embedded-checkout" className="min-h-[600px] p-2" />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
