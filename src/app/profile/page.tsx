"use client";

import { UserRound, Crown, LogOut } from "lucide-react";
import { AuthGuard } from "@/components/auth/auth-guard";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <AuthGuard>
      <section className="container-page py-10 md:py-16">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">Profile</p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-5xl">Account settings</h1>
        </div>

        <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr]">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/20">
                <UserRound className="h-12 w-12 text-primary" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-white">{user?.name}</h2>
              <p className="mt-1 text-muted-foreground">{user?.email}</p>
              <Badge className="mt-4">{user?.plan || "Free"} plan</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Profile details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 p-6 pt-0">
              <div className="grid gap-4 sm:grid-cols-2">
                <Info label="Name" value={user?.name || "Demo user"} />
                <Info label="Email" value={user?.email || "demo@example.com"} />
                <Info label="Plan" value={user?.plan || "Free"} />
                <Info label="Provider" value="Mock auth" />
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-start gap-3">
                  <Crown className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h3 className="font-semibold text-white">Premium ready</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">The MVP includes the upgrade UI flow. A real billing provider can be connected later.</p>
                  </div>
                </div>
              </div>
              <Button variant="secondary" onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </AuthGuard>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-2 font-medium text-white">{value}</p>
    </div>
  );
}
