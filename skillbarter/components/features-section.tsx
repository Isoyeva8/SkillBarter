import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Award, BookOpen, Briefcase, Building2, Repeat } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Repeat,
    title: "Skill Exchange (Barter)",
    description: "Swap skills with others and earn Skill Points. Teach what you know, learn what you need.",
    href: "/exchange",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: BookOpen,
    title: "Mentor Courses",
    description: "Learn from real mentors with premium courses. Access expert knowledge at your pace.",
    href: "/courses",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Award,
    title: "Certifications",
    description: "Earn micro-certifications to boost your career. Validate your skills with recognized badges.",
    href: "/certifications",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: Briefcase,
    title: "Freelance Marketplace",
    description: "Turn your skills into freelance opportunities. Find gigs or offer your services.",
    href: "/freelance",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
  {
    icon: Building2,
    title: "B2B Solutions",
    description: "Custom learning paths for companies. Empower your team with tailored training programs.",
    href: "/b2b",
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">
            Everything you need to grow your skills
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            A complete platform for learning, teaching, and earning through skills exchange
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Link key={feature.title} href={feature.href} className="group">
              <Card className="h-full transition-all hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="p-6">
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${feature.bgColor}`}
                  >
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                  <p className="mb-4 text-muted-foreground">{feature.description}</p>
                  <div className="flex items-center gap-1 text-sm font-medium text-primary transition-all group-hover:gap-2">
                    Learn more
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
