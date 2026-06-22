import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] items-center justify-center py-16">
      <div className="max-w-lg rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-medium text-primary">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Page not found</h1>
        <p className="mt-4 text-muted-foreground">The page you are looking for does not exist or was moved.</p>
        <Button asChild className="mt-6"><Link href="/">Back home</Link></Button>
      </div>
    </section>
  );
}
