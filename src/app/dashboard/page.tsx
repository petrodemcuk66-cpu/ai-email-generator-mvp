"use client";

import { AuthGuard } from "@/components/auth/auth-guard";
import { GeneratorForm } from "@/components/forms/generator-form";

export default function DashboardPage() {
  return (
    <AuthGuard>
      <section className="container-page py-10 md:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-medium text-primary">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-5xl">Generate a better email draft</h1>
          <p className="mt-4 text-muted-foreground">Describe the topic, pick a tone and length, then generate a ready-to-edit email.</p>
        </div>
        <GeneratorForm />
      </section>
    </AuthGuard>
  );
}
