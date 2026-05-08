export default function TestimonialsSection() {
  const featured = {
    quote:
      "Will and Caleb are a one-stop shop. Their attention to detail is unmatched — they even handled last-minute design changes without any complaints. I highly recommend them!",
    author: "Kamil T.",
    location: "GTA",
    rating: 5,
  };

  const others = [
    {
      quote:
        "They're incredibly punctual, proactive, and go above and beyond. I've used them multiple times and will keep coming back. They're the best in the business.",
      author: "Ella A.",
      location: "GTA",
      rating: 5,
    },
    {
      quote:
        "Will and Caleb did an amazing job with drywall and painting. On time, efficient, and incredibly friendly. The quality of their work is outstanding — couldn't be happier.",
      author: "Fathima S.",
      location: "GTA",
      rating: 5,
    },
    {
      quote:
        "Excellent work from start to finish. Professional, clean, and the results were exactly what we wanted. Will definitely be calling them again for our next project.",
      author: "Michael R.",
      location: "Mississauga",
      rating: 5,
    },
  ];

  return (
    <section className="py-28 px-6" style={{ background: "var(--silver)" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
            <span
              className="text-[11px] uppercase tracking-[0.25em] font-semibold"
              style={{ color: "var(--steel)" }}
            >
              Reviews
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
            What GTA Homeowners
            <br />
            Are Saying.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured — spans 2 cols */}
          <div
            className="lg:col-span-2 p-8 rounded-2xl"
            style={{ background: "var(--steel)", color: "var(--white)" }}
          >
            <div className="flex items-center gap-1 mb-6" aria-label="5 out of 5 stars">
              {Array.from({ length: featured.rating }).map((_, i) => (
                <span key={i} className="text-white/90 text-lg" aria-hidden="true">★</span>
              ))}
            </div>
            <blockquote
              className="font-[family-name:var(--font-manrope)] text-2xl font-600 leading-snug mb-8"
              style={{ fontWeight: 600 }}
            >
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                style={{ background: "rgba(255,255,255,0.2)" }}
              >
                {featured.author[0]}
              </div>
              <div>
                <div className="font-semibold">{featured.author}</div>
                <div className="text-sm opacity-70">{featured.location}</div>
              </div>
              <div className="ml-auto text-xs uppercase tracking-widest opacity-60">
                Google Review
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6">
            {others.slice(0, 2).map((review) => (
              <div
                key={review.author}
                className="p-6 rounded-2xl border flex-1"
                style={{ background: "var(--card)", borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-1 mb-3" aria-label={`${review.rating} stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-sm" style={{ color: "var(--steel)" }} aria-hidden="true">★</span>
                  ))}
                </div>
                <blockquote
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: "var(--charcoal-muted)" }}
                >
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <div
                  className="text-sm font-semibold"
                  style={{ color: "var(--charcoal)" }}
                >
                  — {review.author}, {review.location}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom spanning card */}
          <div
            className="lg:col-span-3 p-6 rounded-2xl border"
            style={{ background: "var(--card)", borderColor: "var(--border)" }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-1 mb-2" aria-label="5 stars">
                  {Array.from({ length: others[2].rating }).map((_, i) => (
                    <span key={i} className="text-sm" style={{ color: "var(--steel)" }} aria-hidden="true">★</span>
                  ))}
                </div>
                <blockquote
                  className="text-sm leading-relaxed max-w-xl"
                  style={{ color: "var(--charcoal-muted)" }}
                >
                  &ldquo;{others[2].quote}&rdquo;
                </blockquote>
              </div>
              <div className="flex-shrink-0">
                <div
                  className="text-sm font-semibold"
                  style={{ color: "var(--charcoal)" }}
                >
                  — {others[2].author}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "var(--charcoal-muted)" }}>
                  {others[2].location} · Google Review
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
