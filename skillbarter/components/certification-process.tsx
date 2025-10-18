import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, FileCheck, Award, Share2 } from "lucide-react"

const steps = [
  {
    icon: BookOpen,
    title: "Complete Course",
    description: "Finish all lessons and assignments in your chosen course with a passing grade.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: FileCheck,
    title: "Pass Assessment",
    description: "Take a comprehensive test to demonstrate your mastery of the subject matter.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Award,
    title: "Earn Certificate",
    description: "Receive your official digital certificate with a unique verification code.",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: Share2,
    title: "Share & Showcase",
    description: "Add to LinkedIn, your resume, or portfolio to boost your professional credibility.",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
]

export function CertificationProcess() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">How to Get Certified</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Four simple steps to earn your professional certification
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Card key={step.title} className="relative">
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${step.bgColor}`}>
                    <step.icon className={`h-6 w-6 ${step.color}`} />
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
