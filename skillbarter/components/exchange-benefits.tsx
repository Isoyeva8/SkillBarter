import { Card, CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"

const benefits = [
  {
    title: "No Money Required",
    description: "Exchange skills without spending a dime. Your expertise is your currency.",
  },
  {
    title: "AI-Powered Matching",
    description: "Our intelligent algorithm finds the perfect learning partners based on your skills and goals.",
  },
  {
    title: "Flexible Scheduling",
    description: "Learn at your own pace. Schedule sessions that fit your lifestyle and timezone.",
  },
  {
    title: "Quality Guaranteed",
    description: "Rating system ensures high-quality exchanges. Both parties review each session.",
  },
  {
    title: "Build Your Network",
    description: "Connect with professionals worldwide. Expand your network while learning.",
  },
  {
    title: "Track Your Progress",
    description: "Monitor your learning journey with detailed analytics and achievement badges.",
  },
]

export function ExchangeBenefits() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Why Choose Skill Exchange?</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            The smartest way to learn new skills while sharing your expertise
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="border-2">
              <CardContent className="p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Check className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
