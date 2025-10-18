import { Card, CardContent } from "@/components/ui/card"
import { Search, MessageSquare, CheckCircle, Star } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Browse & Find",
    description: "Search through thousands of gigs or post your own service offering.",
  },
  {
    icon: MessageSquare,
    title: "Connect & Discuss",
    description: "Message freelancers to discuss requirements, timeline, and pricing.",
  },
  {
    icon: CheckCircle,
    title: "Work & Deliver",
    description: "Freelancer completes the work and delivers according to agreed terms.",
  },
  {
    icon: Star,
    title: "Review & Pay",
    description: "Review the work, leave feedback, and pay with Skill Points or money.",
  },
]

export function HowFreelanceWorks() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">How the Marketplace Works</h2>
          <p className="text-pretty text-lg text-muted-foreground">Simple process to find work or hire talent</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Card key={step.title}>
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-5xl font-bold text-muted/20">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
