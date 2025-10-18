"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Menu } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSelector } from "@/components/language-selector"
import { UserMenu } from "@/components/user-menu"
import { useAuth } from "@/contexts/auth-context"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/translations"

export function Header() {
  const { isAuthenticated } = useAuth()
  const { language } = useLanguage()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-bold text-primary-foreground">SB</span>
            </div>
            <span className="text-xl font-bold">SkillBarter</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/exchange"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {getTranslation(language, "skillExchange")}
            </Link>
            <Link
              href="/courses"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {getTranslation(language, "courses")}
            </Link>
            <Link
              href="/certifications"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {getTranslation(language, "certifications")}
            </Link>
            <Link
              href="/freelance"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {getTranslation(language, "freelance")}
            </Link>
            <Link
              href="/b2b"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {getTranslation(language, "forBusiness")}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSelector />

          {isAuthenticated ? (
            <UserMenu />
          ) : (
            <>
              <Button variant="ghost" size="sm" className="hidden md:inline-flex" asChild>
                <Link href="/login">{getTranslation(language, "login")}</Link>
              </Button>
              <Button size="sm" className="gap-1" asChild>
                <Link href="/signup">
                  {getTranslation(language, "getStarted")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </>
          )}

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
