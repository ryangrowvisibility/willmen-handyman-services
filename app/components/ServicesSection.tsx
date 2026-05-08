export default function ServicesSection() {
  const services = [
    {
      number: "01",
      title: "Drywall Repair",
      description:
        "Holes, cracks, water damage, texture matching — Will and Caleb patch and finish drywall to a flawless, paint-ready surface. No rough edges, no visible seams.",
      tags: ["Patching", "Skim Coat", "Texture Match", "Tape & Mud"],
    },
    {
      number: "02",
      title: "Interior Painting",
      description:
        "Clean lines, proper prep, and professional-grade finishes. Every room painted the same way — walls, trim, ceilings done right with zero mess left behind.",
      tags: ["Walls", "Trim", "Ceilings", "Colour Consultation"],
    },
    {
      number: "03",
      title: "Kitchen Repairs",
      description:
        "Cabinet adjustments, backsplash installation, fixture replacement, and general kitchen upgrades. Practical improvements that add real value to your home.",
      tags: ["Cabinets", "Backsplash", "Fixtures", "Caulking"],
    },
    {
      number: "04",
      title: "Bathroom Repairs",
      description:
        "Grout, caulking, tile work, fixture installs and repairs. Bathrooms done properly — waterproofed, aligned, and finished to last.",
      tags: ["Grout & Caulk", "Tile Work", "Fixtures", "Silicone Sealing"],
    },
    {
      number: "05",
      title: "Furniture Assembly",
      description:
        "IKEA, Wayfair, or any flatpack — assembled correctly and placed exactly where you need it. No stripped screws, no missing steps.",
      tags: ["IKEA", "Flatpack", "TV Mounting", "Shelving"],
    },
    {
      number: "06",
      title: "General Repairs",
      description:
        "Leaky faucets, squeaky doors, broken fixtures, odd jobs — the repairs that pile up around the house get handled in one visit.",
      tags: ["Plumbing Minor", "Doors & Windows", "Fixtures", "Odd Jobs"],
    },
  ];

  return (
    <section id="services" className="py-28 px-6" style={{ background: "var(--pearl)" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
              <span
                className="text-[11px] uppercase tracking-[0.25em] font-semibold"
                style={{ color: "var(--steel)" }}
              >
                Services
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-manrope)] font-extrabold leading-tight"
              style={{
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                color: "var(--charcoal)",
                fontWeight: 800,
              }}
            >
              Everything Your Home Needs,
              <br />
              Done in One Call.
            </h2>
          </div>
          <p
            className="md:max-w-xs leading-relaxed text-base"
            style={{ color: "var(--charcoal-muted)" }}
          >
            From drywall to painting to odd jobs — Will and Caleb handle it all across the GTA.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="group p-1.5 rounded-[2rem] transition-all duration-300 hover:shadow-lg"
              style={{
                background: "var(--border)",
                boxShadow: "none",
              }}
            >
              <div
                className="h-full p-7 rounded-[calc(2rem-0.375rem)]"
                style={{
                  background: "var(--card)",
                  boxShadow: "inset 0 1px 1px oklch(1 0 0 / 0.8)",
                }}
              >
                <div
                  className="font-[family-name:var(--font-manrope)] text-4xl font-extrabold mb-4 leading-none"
                  style={{ color: "oklch(0.72 0.07 235 / 0.5)", fontWeight: 800 }}
                >
                  {service.number}
                </div>
                <h3
                  className="font-[family-name:var(--font-manrope)] font-700 text-xl mb-3"
                  style={{ color: "var(--charcoal)", fontWeight: 700 }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "var(--charcoal-muted)" }}
                >
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium uppercase tracking-wider"
                      style={{
                        background: "oklch(0.52 0.09 235 / 0.10)",
                        color: "var(--steel-dark)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
