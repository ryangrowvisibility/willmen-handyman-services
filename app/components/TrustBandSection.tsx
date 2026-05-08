export default function TrustBandSection() {
  const badges = [
    { icon: "★", text: "5.0 Google Rating" },
    { icon: "✓", text: "21 Verified Reviews" },
    { icon: "⏱", text: "On-Time Guarantee" },
    { icon: "🛡", text: "Fully Insured" },
    { icon: "24h", text: "Available 24/7" },
    { icon: "✦", text: "GTA-Wide Service" },
  ];

  return (
    <section
      className="py-8 border-y overflow-x-auto"
      style={{ borderColor: "var(--border)", background: "var(--silver)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-10 min-w-max md:min-w-0 md:justify-between flex-wrap">
          {badges.map((badge) => (
            <div key={badge.text} className="flex items-center gap-2.5 flex-shrink-0">
              <span
                className="text-sm font-bold"
                style={{ color: "var(--steel)" }}
                aria-hidden="true"
              >
                {badge.icon}
              </span>
              <span
                className="text-sm font-medium whitespace-nowrap"
                style={{ color: "var(--charcoal-muted)" }}
              >
                {badge.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
