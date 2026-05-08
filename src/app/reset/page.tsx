import type { Metadata } from "next";
import { LoginForm } from "../login/login-form";

export const metadata: Metadata = {
  title: "Reset access",
  robots: { index: false, follow: false },
};

export default function ResetPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; sent?: string }>;
}) {
  return (
    <section className="container flex min-h-[calc(100vh-12rem)] items-center justify-center py-16">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Reset access</h1>
          <p className="text-sm text-muted-foreground">
            Enter your email and we&apos;ll send a fresh magic link.
          </p>
        </div>
        <LoginForm searchParamsPromise={searchParams} />
      </div>
    </section>
  );
}
