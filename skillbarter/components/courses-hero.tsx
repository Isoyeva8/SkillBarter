import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function CoursesHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Learn from{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Real Mentors</span>
          </h1>

          <p className="mb-10 text-pretty text-lg text-muted-foreground md:text-xl">
            Access thousands of courses taught by industry experts. From beginner to advanced, find the perfect course
            to level up your skills.
          </p>

          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search for courses, skills, or mentors..." className="h-14 pl-12 pr-4 text-base" />
              <Button size="lg" className="absolute right-2 top-1/2 -translate-y-1/2">
                Search
              </Button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <span>Popular:</span>
            <Button variant="outline" size="sm">
              Web Development
            </Button>
            <Button variant="outline" size="sm">
              Design
            </Button>
            <Button variant="outline" size="sm">
              Marketing
            </Button>
            <Button variant="outline" size="sm">
              Data Science
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute left-0 top-0 h-full w-full overflow-hidden opacity-30">
        <div className="absolute left-1/4 top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-1/4 bottom-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
      </div>
    </section>
  )
}
