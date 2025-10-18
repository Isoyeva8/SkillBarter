import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Briefcase, Users } from "lucide-react"

export function FreelanceCTA() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-2xl font-bold">Start Freelancing</h3>
              <p className="mb-6 text-muted-foreground">
                Offer your services and earn money or Skill Points. Set your own rates and work on your terms.
              </p>
              <ul className="mb-6 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Create unlimited gig listings
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Set your own pricing
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Build your reputation
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Get paid securely
                </li>
              </ul>
              <Button size="lg" className="w-full">
                Create Your First Gig
              </Button>
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-2 border-accent/20 bg-gradient-to-br from-accent/5 to-accent/10">
            <CardContent className="p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-3 text-2xl font-bold">Hire Talent</h3>
              <p className="mb-6 text-muted-foreground">
                Find skilled professionals for your projects. Pay with Skill Points or traditional payment methods.
              </p>
              <ul className="mb-6 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Access 50,000+ freelancers
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Verified reviews and ratings
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Secure payment protection
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  24/7 customer support
                </li>
              </ul>
              <Button size="lg" variant="outline" className="w-full border-accent/20 hover:bg-accent/10 bg-transparent">
                Post a Job
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
