import Image from "next/image";

const PHOTOS = [
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGdz-pLKGFdA5Dkpq_zJmHbqBG9-1U0_HRZs-mbCh5a4g58mfKIIhQ3rFHHJ7VN5Qg22OuLYPqq-bKDkJjf7bR5JidQHGWTJG-QLO6O0Y6rGHLNlqCNJgKoJWkqDMnv1E1IsBzEd7eJaE=w800-h600-k-no",
    alt: "Willmen Handyman Services — drywall and painting GTA",
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHpH1UKT7E7_sUiP27A1Oc2-gJq9K8F8s2oQbgGxTxS65RdRb5UVJrJ1MrAh8qdKmHxFdz6XO8bFrGcJmQxVpVW-8Bv_5UUkMh-V0n7dVhSGYvkX_y2y_Bp3sI2gy3hj_YrBMmJaBKlXxP=w800-h600-k-no",
    alt: "Willmen Handyman Services — interior repairs Mississauga",
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAH6t-zF5zSJsUa0LpqNbG3vFh2K0ynOSwGcLb8j-0bfGMJFSw3x6XaVz4ZmA4YpNkxcLXEKKlqJt7HLqj9rWkp7N8B2_OT8YbFiTKxRr0VCbJ7M6C7NUqBGE03xpePpH0jEYSiHuqJ5P4A=w800-h600-k-no",
    alt: "Willmen Handyman Services — professional home repairs GTA",
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEOCPIi-GkPpZNPd0Vb_7bIzKs0W9qOvPZjMy2y9FtpA6HW9mFLiRMg5V-CaJT8VR4bF0kLbS5m4t0Mu2lJ6q2N73ELBZk2cbM73BXVZ7MRi3kN5u2L-h0Vhv1Mk8d7n5NZMO3YfBQaZE=w800-h600-k-no",
    alt: "Willmen Handyman Services — kitchen and bathroom repairs",
  },
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHR_1BYjQ7s1cCg8j4Jp6gxgimMj7DpwDOl3e0tKlMT_ppvRG7aaDBRJy3bTDrHZpUj4CQCQCF-_BriRx6Hy4jN1p0RpRQVgNPz1XDe9FxUMmxDr_sXU_MvJpIjfKHqrXD7MwrVqWpjnp8=w800-h600-k-no",
    alt: "Willmen Handyman Services — quality workmanship GTA",
  },
];

export default function PhotoGallery() {
  return (
    <section id="work" className="py-28 px-6" style={{ background: "var(--silver)" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
              <span
                className="text-[11px] uppercase tracking-[0.25em] font-semibold"
                style={{ color: "var(--steel)" }}
              >
                Portfolio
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
              The Work
              <br />
              <span style={{ color: "var(--steel)" }}>Proves It.</span>
            </h2>
          </div>
          <p
            className="md:max-w-xs leading-relaxed"
            style={{ color: "var(--charcoal-muted)" }}
          >
            Homes across Mississauga and the GTA. Every project finished to the same exacting standard.
          </p>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Main hero photo — spans 7 cols, 2 rows */}
          <div
            className="md:col-span-7 relative rounded-2xl overflow-hidden"
            style={{ aspectRatio: "4/3" }}
          >
            <Image
              src={PHOTOS[0].url}
              alt={PHOTOS[0].alt}
              fill
              className="object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
              priority
              sizes="(max-width: 768px) 100vw, 58vw"
            />
          </div>

          {/* Right column — 2 stacked photos */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="relative rounded-2xl overflow-hidden flex-1" style={{ minHeight: "200px" }}>
              <Image
                src={PHOTOS[1].url}
                alt={PHOTOS[1].alt}
                fill
                className="object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 42vw"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden flex-1" style={{ minHeight: "200px" }}>
              <Image
                src={PHOTOS[2].url}
                alt={PHOTOS[2].alt}
                fill
                className="object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 42vw"
              />
            </div>
          </div>

          {/* Bottom row — 2 photos + stat card */}
          <div className="md:col-span-5 relative rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
            <Image
              src={PHOTOS[3].url}
              alt={PHOTOS[3].alt}
              fill
              className="object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 42vw"
            />
          </div>

          {/* Stat card */}
          <div
            className="md:col-span-3 p-6 rounded-2xl flex flex-col justify-between"
            style={{ background: "var(--steel)" }}
          >
            <div
              className="font-[family-name:var(--font-manrope)] text-5xl font-extrabold text-white leading-none"
              style={{ fontWeight: 800 }}
            >
              5.0
            </div>
            <div>
              <div className="text-white text-sm font-medium">★★★★★</div>
              <div className="text-white/70 text-xs mt-1 uppercase tracking-widest">
                21 Google Reviews
              </div>
            </div>
          </div>

          <div className="md:col-span-4 relative rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
            <Image
              src={PHOTOS[4].url}
              alt={PHOTOS[4].alt}
              fill
              className="object-cover hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
