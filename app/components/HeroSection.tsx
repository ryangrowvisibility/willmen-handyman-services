import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[100dvh] flex flex-col justify-center pt-16"
      style={{ background: "var(--pearl)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold border"
                style={{
                  color: "var(--steel)",
                  borderColor: "var(--steel-light)",
                  background: "oklch(0.72 0.07 235 / 0.12)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "var(--steel)" }}
                  aria-hidden="true"
                />
                5.0★ · 21 Google Reviews · GTA
              </span>
            </div>

            <h1
              className="font-[family-name:var(--font-manrope)] font-extrabold leading-[0.95] tracking-tight mb-6"
              style={{
                fontSize: "clamp(3rem, 7vw, 6rem)",
                color: "var(--charcoal)",
                fontWeight: 800,
              }}
            >
              Done Right,
              <br />
              <span style={{ color: "var(--steel)" }}>Done Once.</span>
            </h1>

            <p
              className="text-lg leading-relaxed max-w-md mb-10"
              style={{ color: "var(--charcoal-muted)" }}
            >
              GTA homeowners trust Will and Caleb for drywall repair, interior
              painting, kitchen and bathroom work, and everything in between.
              No shortcuts. Perfect results — every time.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="tel:2899261080"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-2xl font-semibold text-base transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
                style={{ background: "var(--steel)", color: "var(--white)" }}
              >
                <span>Call 289-926-1080</span>
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{ background: "rgba(255,255,255,0.2)" }}
                  aria-hidden="true"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.45-1.45a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
                  </svg>
                </span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-4 rounded-2xl font-semibold text-base border transition-all duration-200 hover:opacity-70"
                style={{ borderColor: "var(--border)", color: "var(--charcoal)" }}
              >
                See Services
              </a>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-8 flex-wrap">
              {[
                { value: "5.0★", label: "Average Rating" },
                { value: "21+", label: "Google Reviews" },
                { value: "24/7", label: "Available" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="font-[family-name:var(--font-manrope)] text-2xl font-800"
                    style={{ color: "var(--charcoal)", fontWeight: 800 }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest" style={{ color: "var(--charcoal-muted)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Photo */}
          <div className="relative">
            {/* Outer shell / double-bezel */}
            <div
              className="p-2 rounded-[2rem]"
              style={{
                background: "oklch(0.88 0.008 230)",
                boxShadow: "0 32px 80px oklch(0.52 0.09 235 / 0.15), 0 8px 24px oklch(0.15 0.012 240 / 0.06)",
              }}
            >
              {/* Inner core */}
              <div
                className="relative overflow-hidden rounded-[calc(2rem-0.5rem)]"
                style={{ aspectRatio: "4/5", minHeight: "400px" }}
              >
                <Image
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGdz-pLKGFdA5Dkpq_zJmHbqBG9-1U0_HRZs-mbCh5a4g58mfKIIhQ3rFHHJ7VN5Qg22OuLYPqq-bKDkJjf7bR5JidQHGWTJG-QLO6O0Y6rGHLNlqCNJgKoJWkqDMnv1E1IsBzEd7eJaE=w800-h600-k-no"
                  alt="Willmen Handyman Services — professional home repair GTA"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />

                {/* Badge overlay */}
                <div
                  className="absolute bottom-4 left-4 right-4 p-4 rounded-xl backdrop-blur-md"
                  style={{ background: "oklch(0.99 0.003 240 / 0.90)" }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        className="font-[family-name:var(--font-manrope)] font-700 text-base"
                        style={{ color: "var(--charcoal)", fontWeight: 700 }}
                      >
                        Will &amp; Caleb
                      </p>
                      <p className="text-xs" style={{ color: "var(--charcoal-muted)" }}>
                        Your GTA Handyman Team
                      </p>
                    </div>
                    <div
                      className="px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider"
                      style={{ background: "oklch(0.52 0.09 235 / 0.12)", color: "var(--steel)" }}
                    >
                      Open 24/7
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
