import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    quote:
      "SkillBarter transformed our training program. Employee engagement is up 60% and we've seen measurable improvements in productivity.",
    author: "Jennifer Martinez",
    role: "Chief Learning Officer",
    company: "TechCorp Global",
    logo: "/logo-techcorp.png",
  },
  {
    quote:
      "The internal skill exchange feature is brilliant. Our employees are learning from each other and building stronger connections across departments.",
    author: "Robert Chen",
    role: "VP of Human Resources",
    company: "Innovation Labs",
    logo: "/logo-innovation.png",
  },
  {
    quote:
      "We've reduced external training costs by 40% while improving skill development speed. The ROI is undeniable.",
    author: "Sarah Williams",
    role: "Director of Talent Development",
    company: "Global Finance Inc",
    logo: "/logo-finance.png",
  },
]

export function B2BTestimonials() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Trusted by Leading Companies</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            See how organizations are transforming their workforce with SkillBarter
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.author} className="border-2">
              <CardContent className="p-6">
                <div className="mb-6 h-12 w-12 rounded-lg bg-muted" />
                <p className="mb-6 text-muted-foreground">{testimonial.quote}</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-sm font-medium text-primary">{testimonial.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
