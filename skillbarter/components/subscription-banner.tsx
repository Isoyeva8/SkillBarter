import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Sparkles } from "lucide-react"

export function SubscriptionBanner() {
  return (
    <Card className="relative overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <CardContent className="p-8 md:p-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center gap-3">
            <Badge className="gap-1 bg-primary/10 text-primary hover:bg-primary/20">
              <Sparkles className="h-3 w-3" />
              Premium Access
            </Badge>
            <Badge variant="outline">Save 60%</Badge>
          </div>

          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl">Unlock All Courses with Subscription</h2>
          <p className="mb-8 text-pretty text-lg text-muted-foreground">
            Get unlimited access to 5,000+ premium courses, exclusive content, and priority support for just $15/month.
          </p>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {[
              "Unlimited course access",
              "New courses every week",
              "Downloadable resources",
              "Priority support",
              "Certification included",
              "Ad-free experience",
              "Offline viewing",
              "Cancel anytime",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold">$15</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-sm text-muted-foreground">or $120/year (save $60)</p>
            </div>
            <Button size="lg" className="gap-2">
              Start Free Trial
              <Sparkles className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      </CardContent>
    </Card>
  )
}
