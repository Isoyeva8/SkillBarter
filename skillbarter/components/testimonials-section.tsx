"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "UX Designer",
    image: "/professional-woman-diverse.png",
    content:
      "SkillBarter changed how I learn. I taught design and learned coding in return. The Skill Points system is genius!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Software Developer",
    image: "/professional-man.jpg",
    content:
      "The mentor courses are top-notch. I earned three certifications and landed my first freelance gig through the platform.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Manager",
    image: "/professional-woman-smiling.png",
    content:
      "Our company uses SkillBarter for employee training. The B2B solution has improved our team's skills dramatically.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Graphic Designer",
    image: "/young-professional.png",
    content:
      "I love the barter system! I've connected with amazing people and learned skills I couldn't afford otherwise.",
    rating: 5,
  },
  {
    name: "Lisa Thompson",
    role: "Content Writer",
    image: "/professional-woman-glasses.png",
    content:
      "The certifications gave me credibility. Clients trust my skills more, and I've doubled my freelance income.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Data Analyst",
    image: "/professional-man-beard.png",
    content:
      "Best learning platform I've used. The community is supportive, and the courses are practical and engaging.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const { t } = useLanguage()

  return (
    <section className="w-full bg-secondary/30 py-16 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            {t("testimonials")}
          </h2>
          <p className="text-pretty text-base text-muted-foreground md:text-lg">{t("whatUsersSay")}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="h-full border-border/50 bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <CardContent className="flex h-full flex-col p-6">
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {testimonial.content}
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-muted ring-2 ring-border/50">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-foreground">{testimonial.name}</div>
                    <div className="truncate text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
