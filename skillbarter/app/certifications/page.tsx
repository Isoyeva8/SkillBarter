import { Header } from "@/components/header"
import { CertificationsHero } from "@/components/certifications-hero"
import { CertificationProcess } from "@/components/certification-process"
import { CertificationBadges } from "@/components/certification-badges"
import { CertificationShowcase } from "@/components/certification-showcase"
import { CertificationBenefits } from "@/components/certification-benefits"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function CertificationsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <CertificationsHero />
        <CertificationProcess />
        <CertificationBadges />
        <CertificationShowcase />
        <CertificationBenefits />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
