import { Card, CardContent } from "@/components/ui/card"

export function AboutStory() {
  return (
    <section className="border-y border-border bg-muted/30 py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">How We Started</h2>
            <p className="text-pretty text-lg text-muted-foreground">The journey that led to SkillBarter</p>
          </div>

          <Card className="border-2">
            <CardContent className="p-8 md:p-12">
              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  SkillBarter was born from a simple observation: traditional education is expensive, time-consuming,
                  and often inaccessible to those who need it most. Meanwhile, millions of skilled professionals around
                  the world have knowledge they're eager to share but lack the platform to do so effectively.
                </p>
                <p className="text-lg leading-relaxed">
                  In 2023, our founders—a diverse team of educators, technologists, and entrepreneurs—came together with
                  a vision: what if we could create a platform where skills themselves become currency? Where teaching
                  what you know earns you the ability to learn what you need?
                </p>
                <p className="text-lg leading-relaxed">
                  Today, SkillBarter serves over 10,000 active learners and teachers across 50+ countries. We've
                  facilitated 50,000+ skill exchanges, awarded 15,000+ certifications, and helped thousands of people
                  launch successful freelance careers. But we're just getting started.
                </p>
                <p className="text-lg font-medium text-foreground">
                  Our goal is to make quality education accessible to everyone, everywhere—because we believe that when
                  knowledge flows freely, everyone wins.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
