export default function FooterSection() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="py-10 px-6 border-t"
      style={{ borderColor: "var(--border)", background: "var(--pearl)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p
            className="font-[family-name:var(--font-manrope)] text-lg font-extrabold"
            style={{ color: "var(--charcoal)", fontWeight: 800 }}
          >
            Willmen<span style={{ color: "var(--steel)" }}>.</span>
          </p>
          <p className="text-sm mt-0.5" style={{ color: "var(--charcoal-muted)" }}>
            GTA Handyman — Drywall, Painting &amp; Repairs
          </p>
        </div>

        <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
          {[
            { label: "Services", href: "#services" },
            { label: "Work", href: "#work" },
            { label: "Process", href: "#process" },
            { label: "About", href: "#about" },
            { label: "FAQ", href: "#faq" },
            { label: "Contact", href: "#contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm transition-opacity duration-200 hover:opacity-60"
              style={{ color: "var(--charcoal-muted)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="text-right">
          <a
            href="tel:2899261080"
            className="font-semibold hover:opacity-70 transition-opacity duration-200 block mb-1"
            style={{ color: "var(--charcoal)" }}
          >
            289-926-1080
          </a>
          <p className="text-xs" style={{ color: "var(--charcoal-muted)" }}>
            &copy; {year} Willmen Handyman Services
          </p>
        </div>
      </div>
    </footer>
  );
}
