export default function AboutSection() {
  const principles = [
    {
      title: "Punctuality is non-negotiable",
      body: "Will and Caleb show up when they say they will. Every time. If something changes, you hear from them first.",
    },
    {
      title: "Proactive communication",
      body: "They anticipate problems before they become problems. Design changes, material decisions, timeline updates — you're always in the loop.",
    },
    {
      title: "No shortcuts, ever",
      body: "Prep is done right. Repairs are done right. Finishing is done right. The standard doesn't change based on project size or complexity.",
    },
    {
      title: "Above and beyond, by default",
      body: "Customers describe Will and Caleb as going above and beyond — not because they're asked to, but because that's just how they work.",
    },
  ];

  return (
    <section id="about" className="py-28 px-6" style={{ background: "var(--pearl)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: story */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
              <span
                className="text-[11px] uppercase tracking-[0.25em] font-semibold"
                style={{ color: "var(--steel)" }}
              >
                About
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-manrope)] font-extrabold leading-tight mb-8"
              style={{
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                color: "var(--charcoal)",
                fontWeight: 800,
              }}
            >
              GTA&apos;s Most
              <br />
              <span style={{ color: "var(--steel)" }}>Trusted Team.</span>
            </h2>
            <div className="space-y-5 text-base leading-relaxed" style={{ color: "var(--charcoal-muted)" }}>
              <p>
                Willmen Handyman Services is built around two people: Will and Caleb. Together,
                they&apos;ve earned a perfect 5.0 rating across 21 Google reviews by doing exactly
                what they say they&apos;ll do, exactly when they say they&apos;ll do it.
              </p>
              <p>
                They serve homeowners across Mississauga and the broader GTA — drywall, painting,
                kitchens, bathrooms, furniture assembly, and general repairs. No subcontractors.
                No surprises. Just Will and Caleb on-site, doing the work.
              </p>
              <p>
                Available 24 hours a day, 7 days a week. If you have a job that needs doing,
                they&apos;re ready to handle it — on your schedule, not theirs.
              </p>
            </div>

            {/* Stat block */}
            <div
              className="mt-10 grid grid-cols-3 gap-6 p-6 rounded-2xl border"
              style={{ borderColor: "var(--border)", background: "var(--card)" }}
            >
              {[
                { value: "5.0★", label: "Perfect Rating" },
                { value: "21+", label: "Reviews" },
                { value: "24/7", label: "Available" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="font-[family-name:var(--font-manrope)] text-2xl font-extrabold"
                    style={{ color: "var(--charcoal)", fontWeight: 800 }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest mt-1" style={{ color: "var(--charcoal-muted)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: principles */}
          <div className="space-y-4">
            {principles.map((principle, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border transition-all duration-200 hover:shadow-sm"
                style={{ background: "var(--card)", borderColor: "var(--border)" }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: "oklch(0.52 0.09 235 / 0.12)", color: "var(--steel)" }}
                  >
                    ✓
                  </div>
                  <div>
                    <h3
                      className="font-[family-name:var(--font-manrope)] font-700 text-base mb-1.5"
                      style={{ color: "var(--charcoal)", fontWeight: 700 }}
                    >
                      {principle.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--charcoal-muted)" }}
                    >
                      {principle.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
