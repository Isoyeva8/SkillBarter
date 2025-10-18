import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Search, Users, Sparkles, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Share Your Skills",
    description:
      "Tell us what you can teach and what you want to learn. Our AI analyzes your profile to find perfect matches.",
    step: "01",
  },
  {
    icon: Users,
    title: "Get Matched",
    description:
      "Our intelligent algorithm connects you with learners who want your skills and can teach what you need.",
    step: "02",
  },
  {
    icon: Sparkles,
    title: "Exchange & Earn",
    description:
      "Teach sessions to earn Skill Points, then spend them to learn from others. It's a fair exchange ecosystem.",
    step: "03",
  },
  {
    icon: TrendingUp,
    title: "Grow Together",
    description:
      "Build your reputation, expand your network, and continuously grow your skill set through community learning.",
    step: "04",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">How Skill Exchange Works</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Four simple steps to start exchanging skills and building your knowledge
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-5xl font-bold text-muted/20">{step.step}</span>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block">
                  <ArrowRight className="h-6 w-6 text-muted-foreground/30" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
