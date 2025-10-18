export function AboutImpact() {
  const stats = [
    { value: "10,000+", label: "Active Users" },
    { value: "50+", label: "Countries" },
    { value: "50,000+", label: "Skills Exchanged" },
    { value: "15,000+", label: "Certifications" },
    { value: "500+", label: "Companies" },
    { value: "$2M+", label: "Earned by Users" },
  ]

  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Our Impact</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            The difference we're making in the world of education
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mb-2 text-3xl font-bold text-primary md:text-4xl">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
