"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UpgradeFlow({ plan }: { plan: string }) {
  const [upgraded, setUpgraded] = useState(false);

  if (upgraded) {
    return (
      <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/15 px-4 py-3 text-sm text-white">
        <CheckCircle2 className="h-4 w-4 text-primary" /> Demo upgrade flow completed
      </div>
    );
  }

  return (
    <Button className="w-full" variant={plan === "Free" ? "secondary" : "default"} onClick={() => setUpgraded(true)}>
      {plan === "Free" ? "Current plan" : `Upgrade to ${plan}`}
    </Button>
  );
}
