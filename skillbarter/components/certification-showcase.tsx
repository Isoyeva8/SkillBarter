import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Award } from "lucide-react"

export function CertificationShowcase() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-5xl">
          <Card className="overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
            <CardContent className="p-8 md:p-12">
              <div className="grid gap-8 md:grid-cols-2 md:items-center">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                    <Award className="h-4 w-4" />
                    Sample Certificate
                  </div>
                  <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl">
                    Professional Digital Certificates
                  </h2>
                  <p className="mb-6 text-pretty text-muted-foreground">
                    Each certificate includes your name, completion date, unique verification code, and digital
                    signature. Share on LinkedIn, add to your resume, or display in your portfolio.
                  </p>
                  <ul className="mb-6 space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Unique verification code
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Blockchain-secured authenticity
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Shareable on social media
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Downloadable PDF format
                    </li>
                  </ul>
                  <Button className="gap-2">
                    View Sample Certificate
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>

                <div className="relative">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg border-2 border-border bg-background p-8 shadow-2xl">
                    <div className="flex h-full flex-col items-center justify-center text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="mb-2 text-2xl font-bold">Certificate of Completion</h3>
                      <p className="mb-4 text-sm text-muted-foreground">This certifies that</p>
                      <p className="mb-4 text-xl font-semibold">Your Name Here</p>
                      <p className="mb-2 text-sm text-muted-foreground">has successfully completed</p>
                      <p className="mb-6 text-lg font-semibold">Web Development Professional</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div>
                          <p>Date</p>
                          <p className="font-medium text-foreground">Jan 15, 2024</p>
                        </div>
                        <div className="h-8 w-px bg-border" />
                        <div>
                          <p>Verification</p>
                          <p className="font-medium text-foreground">SB-2024-001</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/20 blur-2xl" />
                  <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-accent/20 blur-2xl" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
