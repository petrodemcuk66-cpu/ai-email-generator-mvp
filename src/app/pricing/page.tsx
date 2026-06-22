import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { pricingPlans } from "@/lib/constants";
import { UpgradeFlow } from "@/components/pricing/upgrade-flow";

export default function PricingPage() {
  return (
    <section className="container-page py-12 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <Badge>Pricing</Badge>
        <h1 className="mt-4 text-4xl font-semibold text-white md:text-5xl">Simple plans for every workflow</h1>
        <p className="mt-4 text-muted-foreground">Stripe is intentionally not connected in this MVP, but the upgrade flow is ready for a future billing integration.</p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card key={plan.name} className={plan.highlight ? "border-primary/60 shadow-glow" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{plan.name}</CardTitle>
                {plan.highlight ? <Badge>Popular</Badge> : null}
              </div>
              <div className="pt-4">
                <span className="text-4xl font-semibold text-white">{plan.price}</span>
                <span className="text-muted-foreground"> / month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {plan.features.map((feature) => (
                <div className="flex gap-2 text-sm text-muted-foreground" key={feature}>
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {feature}
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <UpgradeFlow plan={plan.name} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
