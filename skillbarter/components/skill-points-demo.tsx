import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Coins, Plus, Minus, TrendingUp } from "lucide-react"

export function SkillPointsDemo() {
  return (
    <section className="border-y border-border bg-muted/30 py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Understanding Skill Points</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Your currency for learning. Earn by teaching, spend by learning. It's that simple.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Plus className="h-5 w-5 text-primary" />
                </div>
                Earn Skill Points
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-background p-4">
                <div>
                  <p className="font-medium">Teach a 1-hour session</p>
                  <p className="text-sm text-muted-foreground">Share your expertise</p>
                </div>
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  <Coins className="mr-1 h-3 w-3" />
                  +100 SP
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-background p-4">
                <div>
                  <p className="font-medium">Complete your profile</p>
                  <p className="text-sm text-muted-foreground">One-time bonus</p>
                </div>
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  <Coins className="mr-1 h-3 w-3" />
                  +50 SP
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-background p-4">
                <div>
                  <p className="font-medium">Get 5-star rating</p>
                  <p className="text-sm text-muted-foreground">Quality teaching bonus</p>
                </div>
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  <Coins className="mr-1 h-3 w-3" />
                  +25 SP
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-background p-4">
                <div>
                  <p className="font-medium">Refer a friend</p>
                  <p className="text-sm text-muted-foreground">Grow the community</p>
                </div>
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  <Coins className="mr-1 h-3 w-3" />
                  +30 SP
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <Minus className="h-5 w-5 text-accent" />
                </div>
                Spend Skill Points
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-background p-4">
                <div>
                  <p className="font-medium">Learn a 1-hour session</p>
                  <p className="text-sm text-muted-foreground">Gain new skills</p>
                </div>
                <Badge className="bg-accent/10 text-accent hover:bg-accent/20">
                  <Coins className="mr-1 h-3 w-3" />
                  -100 SP
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-background p-4">
                <div>
                  <p className="font-medium">Access premium course</p>
                  <p className="text-sm text-muted-foreground">Full course access</p>
                </div>
                <Badge className="bg-accent/10 text-accent hover:bg-accent/20">
                  <Coins className="mr-1 h-3 w-3" />
                  -500 SP
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-background p-4">
                <div>
                  <p className="font-medium">Get certification</p>
                  <p className="text-sm text-muted-foreground">Validate your skills</p>
                </div>
                <Badge className="bg-accent/10 text-accent hover:bg-accent/20">
                  <Coins className="mr-1 h-3 w-3" />
                  -200 SP
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-background p-4">
                <div>
                  <p className="font-medium">Priority matching</p>
                  <p className="text-sm text-muted-foreground">Get matched faster</p>
                </div>
                <Badge className="bg-accent/10 text-accent hover:bg-accent/20">
                  <Coins className="mr-1 h-3 w-3" />
                  -50 SP
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <Card className="border-2 border-primary bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8">
              <div className="flex flex-col items-center gap-6 md:flex-row">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="mb-2 text-xl font-semibold">New User Bonus</h3>
                  <p className="text-muted-foreground">
                    Start with 100 Skill Points when you sign up! Enough to book your first learning session or complete
                    your profile for more.
                  </p>
                </div>
                <Button size="lg" className="gap-2">
                  Claim Your Bonus
                  <Coins className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
