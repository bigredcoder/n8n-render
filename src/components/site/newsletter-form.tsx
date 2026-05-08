"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trackEvent } from "@/components/providers/posthog-provider";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
});

type FormValues = z.infer<typeof schema>;

export function NewsletterForm({ source = "inline" }: { source?: string }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setStatus("idle");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });
      if (!res.ok) throw new Error("subscribe_failed");
      setStatus("success");
      trackEvent("newsletter_submit", { source });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="rounded-md border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
        You're in. Check your inbox for the welcome email.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
      <Input
        type="email"
        placeholder="you@yourfirm.com"
        autoComplete="email"
        aria-label="Email address"
        {...register("email")}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Subscribing…" : "Subscribe"}
      </Button>
      {errors.email && (
        <p className="text-xs text-destructive sm:absolute sm:-bottom-5">{errors.email.message}</p>
      )}
      {status === "error" && (
        <p className="text-xs text-destructive sm:absolute sm:-bottom-5">
          Something went wrong. Try again.
        </p>
      )}
    </form>
  );
}
