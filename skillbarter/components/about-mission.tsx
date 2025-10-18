import { Card, CardContent } from "@/components/ui/card"
import { Target, Users, Globe, Sparkles } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To democratize education by creating a global platform where skills are currency and everyone can be both a teacher and a learner.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "We prioritize building a supportive, inclusive community where diverse perspectives and experiences enrich the learning journey.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description:
      "Breaking down barriers to education worldwide, making quality learning accessible regardless of location or financial status.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description:
      "Continuously evolving our platform with cutting-edge technology to provide the best learning and teaching experience.",
  },
]

export function AboutMission() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Our Mission & Values</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            The principles that guide everything we do at SkillBarter
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {values.map((value) => (
            <Card key={value.title} className="border-2">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
