import { Header } from "@/components/header"
import { FreelanceHero } from "@/components/freelance-hero"
import { FreelanceStats } from "@/components/freelance-stats"
import { GigsGrid } from "@/components/gigs-grid"
import { HowFreelanceWorks } from "@/components/how-freelance-works"
import { FreelanceCTA } from "@/components/freelance-cta"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { CourseFilters } from "@/components/course-filters"

export default function FreelancePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <FreelanceHero />
        <FreelanceStats />
        <section className="py-12 md:py-20">
          <div className="container">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Featured Gigs</h2>
                <p className="text-muted-foreground">Browse top-rated freelance services</p>
              </div>
            </div>
            <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
              <aside>
                <CourseFilters />
              </aside>
              <div>
                <GigsGrid />
              </div>
            </div>
          </div>
        </section>
        <HowFreelanceWorks />
        <FreelanceCTA />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
