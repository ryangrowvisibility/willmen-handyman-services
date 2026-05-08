"use client";
import { useState, useEffect } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "oklch(0.99 0.003 240 / 0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid oklch(0.88 0.008 230)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            className="font-[family-name:var(--font-manrope)] text-lg font-800 tracking-tight"
            style={{ color: "var(--charcoal)", fontWeight: 800 }}
          >
            Willmen<span style={{ color: "var(--steel)" }}>.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {links.slice(0, 5).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200 hover:opacity-60"
                style={{ color: "var(--charcoal-muted)" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="tel:2899261080"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
            style={{ background: "var(--steel)", color: "var(--white)" }}
          >
            289-926-1080
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className="block h-0.5 w-5 transition-all duration-300 origin-center"
              style={{
                background: "var(--charcoal)",
                transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "none",
              }}
            />
            <span
              className="block h-0.5 w-5 transition-all duration-300"
              style={{
                background: "var(--charcoal)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block h-0.5 w-5 transition-all duration-300 origin-center"
              style={{
                background: "var(--charcoal)",
                transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "none",
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col pt-20 px-6 pb-10 md:hidden"
          style={{ background: "oklch(0.99 0.003 240 / 0.97)", backdropFilter: "blur(24px)" }}
        >
          <nav className="flex flex-col gap-2 mt-8">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-[family-name:var(--font-manrope)] text-2xl font-700 py-3 border-b transition-opacity duration-200 hover:opacity-60"
                style={{
                  color: "var(--charcoal)",
                  fontWeight: 700,
                  borderColor: "var(--border)",
                  transitionDelay: `${i * 50}ms`,
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="tel:2899261080"
            className="mt-8 w-full py-4 rounded-2xl text-center font-semibold text-lg"
            style={{ background: "var(--steel)", color: "var(--white)" }}
          >
            Call 289-926-1080
          </a>
        </div>
      )}
    </>
  );
}
