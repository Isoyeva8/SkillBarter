import { Header } from "@/components/header"
import { AboutHero } from "@/components/about-hero"
import { AboutMission } from "@/components/about-mission"
import { AboutStory } from "@/components/about-story"
import { AboutImpact } from "@/components/about-impact"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <AboutHero />
        <AboutMission />
        <AboutStory />
        <AboutImpact />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
