export function B2BStats() {
  const stats = [
    { value: "500+", label: "Companies Trust Us" },
    { value: "95%", label: "Employee Satisfaction" },
    { value: "40%", label: "Faster Skill Development" },
    { value: "$2M+", label: "Training Cost Savings" },
  ]

  return (
    <section className="border-y border-border bg-muted/30 py-16">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary md:text-5xl">{stat.value}</div>
              <div className="text-sm text-muted-foreground md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
