import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Briefcase, Network, Shield, Globe, Zap } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Career Advancement",
    description: "Certified professionals earn 23% more on average and get promoted faster.",
  },
  {
    icon: Briefcase,
    title: "Job Opportunities",
    description: "Stand out to employers with verified credentials that prove your expertise.",
  },
  {
    icon: Network,
    title: "Professional Network",
    description: "Join an exclusive community of certified professionals in your field.",
  },
  {
    icon: Shield,
    title: "Verified Credentials",
    description: "Each certificate includes a unique verification code for authenticity.",
  },
  {
    icon: Globe,
    title: "Global Recognition",
    description: "Our certifications are recognized by companies worldwide.",
  },
  {
    icon: Zap,
    title: "Instant Credibility",
    description: "Add certificates to LinkedIn, resume, and portfolio immediately.",
  },
]

export function CertificationBenefits() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Why Get Certified?</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Certifications open doors and accelerate your career growth
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="border-2">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <benefit.icon className="h-6 w-6 text-primary" />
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
