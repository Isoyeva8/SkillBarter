import { Header } from "@/components/header"
import { CoursesHero } from "@/components/courses-hero"
import { CourseFilters } from "@/components/course-filters"
import { CoursesGrid } from "@/components/courses-grid"
import { SubscriptionBanner } from "@/components/subscription-banner"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function CoursesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <CoursesHero />
        <section className="py-12 md:py-20">
          <div className="container">
            <div className="mb-12">
              <SubscriptionBanner />
            </div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold">All Courses</h2>
                <p className="text-muted-foreground">Showing 9 of 5,000+ courses</p>
              </div>
            </div>
            <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
              <aside>
                <CourseFilters />
              </aside>
              <div>
                <CoursesGrid />
              </div>
            </div>
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
