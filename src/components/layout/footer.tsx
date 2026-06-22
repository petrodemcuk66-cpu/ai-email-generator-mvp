import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="container-page flex flex-col gap-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} MailForge AI. MVP test project.</p>
        <div className="flex gap-4">
          <Link href="/pricing" className="hover:text-white">Pricing</Link>
          <Link href="/dashboard" className="hover:text-white">Dashboard</Link>
          <Link href="/profile" className="hover:text-white">Profile</Link>
        </div>
      </div>
    </footer>
  );
}
