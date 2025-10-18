import { Header } from "@/components/header"
import { B2BHero } from "@/components/b2b-hero"
import { B2BStats } from "@/components/b2b-stats"
import { B2BFeatures } from "@/components/b2b-features"
import { B2BPricing } from "@/components/b2b-pricing"
import { B2BTestimonials } from "@/components/b2b-testimonials"
import { B2BCTA } from "@/components/b2b-cta"
import { Footer } from "@/components/footer"

export default function B2BPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <B2BHero />
        <B2BStats />
        <B2BFeatures />
        <B2BPricing />
        <B2BTestimonials />
        <B2BCTA />
      </main>
      <Footer />
    </div>
  )
}
