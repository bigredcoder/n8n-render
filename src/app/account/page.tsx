import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "./sign-out-button";

export const metadata: Metadata = {
  title: "Account",
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/account");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name, email")
    .eq("id", user.id)
    .maybeSingle();

  const role = profile?.role ?? "free";

  return (
    <section className="container py-16">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Account
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Welcome back{profile?.full_name ? `, ${profile.full_name}` : ""}.
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Signed in as <span className="font-mono">{user.email}</span> · role{" "}
            <span className="font-mono">{role}</span>
          </p>
        </div>

        {role === "free" && (
          <Card>
            <CardHeader>
              <CardTitle>You&apos;re on the free tier.</CardTitle>
              <CardDescription>
                Member content (prompt library, weekly workflows, archive) is in Phase 3. For now,
                the highest-leverage move is the Audit.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/services/ai-workflow-audit">Book the AI Workflow Audit</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {role === "product_owner" && (
          <Card>
            <CardHeader>
              <CardTitle>Your purchase is confirmed.</CardTitle>
              <CardDescription>
                Kickoff scheduling and async support details were emailed to {user.email}.
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        {role === "admin" && (
          <Card>
            <CardHeader>
              <CardTitle>Admin</CardTitle>
              <CardDescription>Phase 4 admin UI lands here.</CardDescription>
            </CardHeader>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Session</CardTitle>
          </CardHeader>
          <CardContent>
            <SignOutButton />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
