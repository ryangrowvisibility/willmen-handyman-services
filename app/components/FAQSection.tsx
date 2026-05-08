"use client";
import { useState } from "react";

const FAQS = [
  {
    q: "What areas do you serve?",
    a: "Willmen Handyman Services works throughout the GTA, including Mississauga, Brampton, Toronto, Oakville, and surrounding communities. Call 289-926-1080 to confirm your location.",
  },
  {
    q: "Are you really available 24/7?",
    a: "Yes. Will and Caleb are available around the clock, including evenings, weekends, and holidays. We know home repairs don't always happen during business hours — so we don't limit our availability to business hours.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. Will will come to your home in person, assess the job, and provide a written estimate at no cost. We never quote jobs blind — seeing the actual space is the only way to give you an accurate price.",
  },
  {
    q: "How long does a typical drywall repair take?",
    a: "Most standard drywall repairs — patching holes, cracks, or water damage — are completed in a single visit. Larger drywall projects involving full rooms may require a second day for finishing coats. Your estimate will include a clear timeline.",
  },
  {
    q: "Do you handle painting after drywall repair?",
    a: "Yes. Will and Caleb are fully equipped to patch, prime, and paint in one continuous job. Having one team handle both stages produces a seamless result — no handoff, no inconsistency.",
  },
  {
    q: "Can I supply my own materials?",
    a: "Absolutely. If you already have paint, drywall compound, or any other materials, we can work with them. We can also source everything needed for the job — whatever works best for you.",
  },
  {
    q: "Are you insured?",
    a: "Yes. Willmen Handyman Services carries liability insurance for all residential work across the GTA. Documentation is available on request.",
  },
  {
    q: "What if I'm not satisfied with the result?",
    a: "We come back and fix it. No debate, no negotiation. Every project ends with a walkthrough — if anything isn't right, we make it right before closing out the job. That's the Willmen standard.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 px-6" style={{ background: "var(--silver)" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: "var(--steel)" }} aria-hidden="true" />
            <span
              className="text-[11px] uppercase tracking-[0.25em] font-semibold"
              style={{ color: "var(--steel)" }}
            >
              FAQ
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
            Common Questions,
            <br />
            <span style={{ color: "var(--steel)" }}>Honest Answers.</span>
          </h2>
        </div>

        <div>
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-start justify-between py-5 text-left gap-4 group"
                aria-expanded={open === i}
              >
                <span
                  className="font-[family-name:var(--font-manrope)] font-600 text-lg leading-snug group-hover:opacity-70 transition-opacity duration-200"
                  style={{ color: "var(--charcoal)", fontWeight: 600 }}
                >
                  {faq.q}
                </span>
                <span
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 mt-0.5"
                  style={
                    open === i
                      ? { background: "var(--steel)", border: "1px solid var(--steel)" }
                      : { border: "1px solid var(--border)" }
                  }
                  aria-hidden="true"
                >
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    className={`transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
                    stroke={open === i ? "white" : "var(--charcoal)"}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M5 1v8M1 5h8" />
                  </svg>
                </span>
              </button>
              {open === i && (
                <p
                  className="pb-6 text-sm leading-relaxed"
                  style={{ color: "var(--charcoal-muted)" }}
                >
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
