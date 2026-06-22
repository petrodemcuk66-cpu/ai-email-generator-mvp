import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, variant = "default", ...props }: React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "secondary" }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        variant === "default" && "border-primary/30 bg-primary/15 text-primary-foreground",
        variant === "secondary" && "border-white/10 bg-white/10 text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
