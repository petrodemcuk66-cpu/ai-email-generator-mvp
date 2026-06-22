"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/auth-provider";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/profile", label: "Profile" },
];

export function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/20 text-primary">
            <Sparkles className="h-5 w-5" />
          </span>
          MailForge AI
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-white/10 hover:text-white",
                pathname === item.href && "bg-white/10 text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <span className="max-w-40 truncate text-sm text-muted-foreground">{user.email}</span>
              <Button variant="secondary" size="sm" onClick={logout}>Logout</Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm"><Link href="/login">Login</Link></Button>
              <Button asChild size="sm"><Link href="/register">Sign up</Link></Button>
            </>
          )}
        </div>

        <button className="rounded-xl p-2 hover:bg-white/10 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {open ? (
        <div className="container-page pb-4 md:hidden">
          <div className="grid gap-2 rounded-2xl border border-white/10 bg-card p-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-white/10 hover:text-white">
                {item.label}
              </Link>
            ))}
            {user ? (
              <Button variant="secondary" onClick={logout}>Logout</Button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button asChild variant="secondary"><Link href="/login">Login</Link></Button>
                <Button asChild><Link href="/register">Sign up</Link></Button>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
