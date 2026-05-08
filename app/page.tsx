import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import TrustBandSection from "./components/TrustBandSection";
import ServicesSection from "./components/ServicesSection";
import PhotoGallery from "./components/PhotoGallery";
import ProcessSection from "./components/ProcessSection";
import TestimonialsSection from "./components/TestimonialsSection";
import AboutSection from "./components/AboutSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Willmen Handyman Services",
  description:
    "GTA handyman serving Mississauga and surrounding areas. Drywall repair, interior painting, kitchen and bathroom work, furniture assembly, and general repairs. 5.0 stars across 21 Google reviews. Open 24/7.",
  telephone: "+1-289-926-1080",
  url: "https://willmen-handyman-services.vercel.app",
  areaServed: ["Mississauga, ON", "GTA, ON", "Toronto, ON", "Brampton, ON", "Oakville, ON"],
  openingHours: "Mo-Su 00:00-24:00",
  image:
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGdz-pLKGFdA5Dkpq_zJmHbqBG9-1U0_HRZs-mbCh5a4g58mfKIIhQ3rFHHJ7VN5Qg22OuLYPqq-bKDkJjf7bR5JidQHGWTJG-QLO6O0Y6rGHLNlqCNJgKoJWkqDMnv1E1IsBzEd7eJaE=w800-h600-k-no",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "21",
    bestRating: "5",
  },
  employee: [
    { "@type": "Person", name: "William" },
    { "@type": "Person", name: "Caleb" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Handyman Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Drywall Repair" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kitchen Repairs" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bathroom Repairs" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Furniture Assembly" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "General Home Repairs" } },
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavBar />
      <main>
        <HeroSection />
        <TrustBandSection />
        <ServicesSection />
        <PhotoGallery />
        <ProcessSection />
        <TestimonialsSection />
        <AboutSection />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
