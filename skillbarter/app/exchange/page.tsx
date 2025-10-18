import { Header } from "@/components/header"
import { SkillExchangeHero } from "@/components/skill-exchange-hero"
import { HowItWorks } from "@/components/how-it-works"
import { SkillPointsDemo } from "@/components/skill-points-demo"
import { ExchangeFormDemo } from "@/components/exchange-form-demo"
import { ExchangeBenefits } from "@/components/exchange-benefits"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function SkillExchangePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <SkillExchangeHero />
        <HowItWorks />
        <SkillPointsDemo />
        <ExchangeFormDemo />
        <ExchangeBenefits />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
