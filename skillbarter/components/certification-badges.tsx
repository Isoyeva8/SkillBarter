import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Users, Clock, Coins } from "lucide-react"

const certifications = [
  {
    title: "Web Development Professional",
    category: "Development",
    badge: "/badge-web-dev.png",
    holders: 3200,
    duration: "40 hours",
    price: 200,
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js"],
  },
  {
    title: "UI/UX Design Specialist",
    category: "Design",
    badge: "/badge-design.png",
    holders: 2800,
    duration: "30 hours",
    price: 150,
    skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
  },
  {
    title: "Digital Marketing Expert",
    category: "Marketing",
    badge: "/badge-marketing.png",
    holders: 2400,
    duration: "25 hours",
    price: 180,
    skills: ["SEO", "Social Media", "Analytics", "Content Strategy"],
  },
  {
    title: "Data Science Fundamentals",
    category: "Data Science",
    badge: "/badge-data-science.png",
    holders: 1900,
    duration: "45 hours",
    price: 250,
    skills: ["Python", "Statistics", "Machine Learning", "Data Viz"],
  },
  {
    title: "Project Management Professional",
    category: "Business",
    badge: "/badge-pm.png",
    holders: 2100,
    duration: "35 hours",
    price: 200,
    skills: ["Agile", "Scrum", "Leadership", "Risk Management"],
  },
  {
    title: "Graphic Design Master",
    category: "Design",
    badge: "/badge-graphic.png",
    holders: 2600,
    duration: "28 hours",
    price: 160,
    skills: ["Adobe Suite", "Typography", "Branding", "Print Design"],
  },
]

export function CertificationBadges() {
  return (
    <section className="border-y border-border bg-muted/30 py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Available Certifications</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Choose from our wide range of industry-recognized certifications
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <Card
              key={cert.title}
              className="group overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <Badge variant="outline">{cert.category}</Badge>
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 p-2">
                    <Award className="h-12 w-12 text-primary" />
                  </div>
                </div>

                <h3 className="mb-3 text-xl font-semibold group-hover:text-primary">{cert.title}</h3>

                <div className="mb-4 flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="mb-4 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>{cert.holders.toLocaleString()} certified professionals</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{cert.duration} of learning</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Coins className="h-4 w-4" />
                    <span>
                      {cert.price} Skill Points or ${cert.price / 10}
                    </span>
                  </div>
                </div>

                <Button className="w-full">Start Certification Path</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
