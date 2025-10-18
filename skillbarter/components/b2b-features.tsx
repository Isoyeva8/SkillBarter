import { Card, CardContent } from "@/components/ui/card"
import { Users, TrendingUp, Shield, BarChart, Zap, Globe } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Internal Skill Exchange",
    description: "Enable employees to teach and learn from each other, fostering a culture of knowledge sharing.",
  },
  {
    icon: TrendingUp,
    title: "AI-Driven Learning Paths",
    description: "Personalized training programs that adapt to each employee's role, goals, and skill gaps.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption, SSO integration, and compliance with SOC 2, GDPR, and HIPAA standards.",
  },
  {
    icon: BarChart,
    title: "Advanced Analytics",
    description: "Track team progress, skill development, and ROI with comprehensive dashboards and reports.",
  },
  {
    icon: Zap,
    title: "HR System Integration",
    description: "Seamlessly integrate with your existing HR tools, HRIS, and performance management systems.",
  },
  {
    icon: Globe,
    title: "Multi-Language Support",
    description: "Support for 20+ languages to train your global workforce effectively.",
  },
]

export function B2BFeatures() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">
            Enterprise-Grade Learning Platform
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Everything your organization needs to build a skilled, engaged workforce
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-2">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
