"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

export function CTASection() {
  const { t } = useLanguage()

  return (
    <section className="w-full py-16 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-accent p-8 shadow-xl md:rounded-3xl md:p-16 lg:p-20">
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <h2 className="mb-4 text-balance text-2xl font-bold text-primary-foreground md:mb-6 md:text-4xl lg:text-5xl">
              {t("readyToStart")}
            </h2>
            <p className="mb-6 text-pretty text-base text-primary-foreground/95 md:mb-8 md:text-lg lg:text-xl">
              {t("joinThousands")}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button size="lg" variant="secondary" className="w-full gap-2 text-base shadow-lg sm:w-auto" asChild>
                <Link href="/signup">
                  {t("signUpFree")}
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full gap-2 border-2 border-primary-foreground/30 bg-transparent text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:w-auto"
                asChild
              >
                <Link href="/courses">{t("browseCourses")}</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/90 md:mt-6">
              No credit card required • Free forever plan available
            </p>
          </div>

          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl md:h-64 md:w-64" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-primary-foreground/10 blur-3xl md:h-64 md:w-64" />
        </div>
      </div>
    </section>
  )
}
