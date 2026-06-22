"use client";

import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container-page flex min-h-[60vh] items-center justify-center py-16">
      <div className="max-w-lg rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-medium text-destructive">Something went wrong</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">No white screen here.</h1>
        <p className="mt-4 text-muted-foreground">{error.message || "Unexpected application error. Please try again."}</p>
        <Button className="mt-6" onClick={reset}>Try again</Button>
      </div>
    </section>
  );
}
