export default function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Call or Text",
      description:
        "Reach Will directly at 289-926-1080. Describe the job — he'll ask the right questions and tell you honestly what's involved.",
    },
    {
      number: "02",
      title: "Free Estimate",
      description:
        "Will visits in person to assess the scope. No guessing, no inflated quotes. You get a clear, written price before any work begins.",
    },
    {
      number: "03",
      title: "Schedule on Your Timeline",
      description:
        "Available 24/7 — weekdays, weekends, evenings. The job gets scheduled when it works for you, not just when it's convenient.",
    },
    {
      number: "04",
      title: "Prep & Protect",
      description:
        "Surfaces masked, floors covered, furniture moved if needed. The space is protected before a single tool comes out.",
    },
    {
      number: "05",
      title: "Quality Execution",
      description:
        "Will and Caleb work methodically — correct order, correct materials, attention to every detail. No corners cut at any stage.",
    },
    {
      number: "06",
      title: "Final Walkthrough",
      description:
        "Every job ends with a walkthrough. If anything isn't exactly right, it gets fixed before the team packs up. Guaranteed.",
    },
  ];

  return (
    <section id="process" className="py-28 px-6" style={{ background: "var(--pearl)" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
            <span
              className="text-[11px] uppercase tracking-[0.25em] font-semibold"
              style={{ color: "var(--steel)" }}
            >
              How It Works
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-[family-name:var(--font-manrope)] font-extrabold leading-tight"
              style={{
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                color: "var(--charcoal)",
                fontWeight: 800,
              }}
            >
              Simple Process,
              <br />
              Reliable Results.
            </h2>
            <p
              className="md:max-w-sm leading-relaxed"
              style={{ color: "var(--charcoal-muted)" }}
            >
              Six steps from first call to final walkthrough. No surprises, no delays, no excuses.
            </p>
          </div>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative p-7 rounded-2xl border transition-all duration-200 hover:shadow-md"
              style={{
                borderColor: "var(--border)",
                background: "var(--card)",
              }}
            >
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute right-0 top-1/2 w-6 h-px -mr-6 z-10"
                  style={{ background: "var(--border)" }}
                  aria-hidden="true"
                />
              )}

              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{
                    background: "oklch(0.52 0.09 235 / 0.12)",
                    color: "var(--steel)",
                  }}
                >
                  {step.number}
                </div>
                <div>
                  <h3
                    className="font-[family-name:var(--font-manrope)] font-700 text-base mb-2"
                    style={{ color: "var(--charcoal)", fontWeight: 700 }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--charcoal-muted)" }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
