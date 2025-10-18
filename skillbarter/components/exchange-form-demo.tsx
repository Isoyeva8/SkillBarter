import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Search, Sparkles } from "lucide-react"

export function ExchangeFormDemo() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Find Your Perfect Match</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Tell us what you can teach and what you want to learn. Our AI will find the best matches for you.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI-Powered Skill Matching
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="teach">I can teach</Label>
                <div className="relative">
                  <Input id="teach" placeholder="e.g., Web Development, Graphic Design, Spanish..." className="pr-10" />
                  <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="secondary">Web Development</Badge>
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">UI/UX Design</Badge>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="learn">I want to learn</Label>
                <div className="relative">
                  <Input id="learn" placeholder="e.g., Photography, Python, Marketing..." className="pr-10" />
                  <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="secondary">Photography</Badge>
                  <Badge variant="secondary">Video Editing</Badge>
                </div>
              </div>

              <Button size="lg" className="w-full gap-2">
                <Sparkles className="h-5 w-5" />
                Find My Matches
              </Button>

              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-center text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Pro tip:</span> The more specific you are, the better
                  your matches will be. Include your skill level and preferred learning style.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="mb-2 text-3xl font-bold text-primary">10,000+</div>
                <p className="text-sm text-muted-foreground">Active skill exchangers</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="mb-2 text-3xl font-bold text-primary">500+</div>
                <p className="text-sm text-muted-foreground">Skills available</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="mb-2 text-3xl font-bold text-primary">95%</div>
                <p className="text-sm text-muted-foreground">Match success rate</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
