import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">404</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
        That page didn&apos;t ship.
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The URL you tried doesn&apos;t exist. Try one of these instead.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/">Take me home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/services/ai-workflow-audit">Book the Audit</Link>
        </Button>
      </div>
    </section>
  );
}
