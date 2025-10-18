import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Small Business",
    price: "$400",
    period: "/month",
    description: "Perfect for growing teams",
    users: "Up to 50 users",
    popular: false,
    features: [
      "Internal skill exchange",
      "Access to all courses",
      "Basic analytics",
      "Email support",
      "Monthly training reports",
      "Standard integrations",
    ],
  },
  {
    name: "Medium Business",
    price: "$1,500",
    period: "/month",
    description: "For established organizations",
    users: "Up to 200 users",
    popular: true,
    features: [
      "Everything in Small Business",
      "AI-driven learning paths",
      "Advanced analytics dashboard",
      "Priority support",
      "Custom certifications",
      "SSO integration",
      "Dedicated account manager",
      "Quarterly business reviews",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations",
    users: "Unlimited users",
    popular: false,
    features: [
      "Everything in Medium Business",
      "Custom integrations",
      "White-label solution",
      "24/7 premium support",
      "On-premise deployment option",
      "Custom contract terms",
      "Dedicated success team",
      "Advanced security features",
    ],
  },
]

export function B2BPricing() {
  return (
    <section className="border-y border-border bg-muted/30 py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">
            Flexible Pricing for Every Business
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Choose the plan that fits your organization's size and needs
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${plan.popular ? "border-2 border-primary shadow-lg shadow-primary/10" : ""}`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">Most Popular</Badge>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{plan.users}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                  {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </Button>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="h-5 w-5 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  )
}
