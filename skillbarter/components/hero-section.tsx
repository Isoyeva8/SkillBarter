"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/translations"

export function HeroSection() {
  const { language } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
      <div className="container relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            {language === "uz"
              ? "Jonli: Koʻnikma Almashinuv Platformasi"
              : language === "ru"
                ? "В эфире: Платформа обмена навыками"
                : "Now Live: Skill Exchange Platform"}
          </div>

          <h1 className="mb-6 text-balance text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            {language === "uz" ? (
              <>
                Sizning Koʻnikmalaringiz,{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Sizning Valyutangiz
                </span>
              </>
            ) : language === "ru" ? (
              <>
                Ваши Навыки,{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Ваша Валюта
                </span>
              </>
            ) : (
              <>
                Your Skills,{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Your Currency
                </span>
              </>
            )}
          </h1>

          <p className="mb-10 text-pretty text-lg text-muted-foreground md:text-xl">
            {getTranslation(language, "heroSubtitle")}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="gap-2 text-base" asChild>
              <Link href="/signup">
                {getTranslation(language, "getStarted")}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 text-base bg-transparent">
              <Play className="h-5 w-5" />
              {language === "uz" ? "Demo Koʻrish" : language === "ru" ? "Смотреть Демо" : "Watch Demo"}
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-muted" />
                ))}
              </div>
              <span>
                {language === "uz"
                  ? "10,000+ faol oʻquvchi"
                  : language === "ru"
                    ? "10,000+ активных учеников"
                    : "10,000+ active learners"}
              </span>
            </div>
            <div>
              ⭐ 4.9/5{" "}
              {language === "uz" ? "2,500+ sharhdan" : language === "ru" ? "из 2,500+ отзывов" : "from 2,500+ reviews"}
            </div>
            <div>
              🎓{" "}
              {language === "uz"
                ? "50,000+ koʻnikma almashildi"
                : language === "ru"
                  ? "50,000+ обменов навыками"
                  : "50,000+ skills exchanged"}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute left-0 top-0 h-full w-full overflow-hidden opacity-30">
        <div className="absolute -left-4 top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-4 bottom-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      </div>
    </section>
  )
}
