import { Button } from "@/components/ui/button"
import { ArrowRight, Building2 } from "lucide-react"

export function B2BHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Building2 className="h-4 w-4" />
            Enterprise Solutions
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Empower Your Team with{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Custom Learning
            </span>
          </h1>

          <p className="mb-10 text-pretty text-lg text-muted-foreground md:text-xl">
            Transform your workforce with AI-driven learning paths, internal skill exchange, and comprehensive training
            programs. Built for businesses that invest in their people.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="gap-2 text-base">
              Request a Demo
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 text-base bg-transparent">
              View Pricing
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
            <div>Trusted by 500+ companies</div>
            <div>95% employee satisfaction</div>
            <div>40% faster skill development</div>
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
