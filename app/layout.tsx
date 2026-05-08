import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Willmen Handyman Services | GTA Handyman — Drywall, Painting & Repairs",
  description:
    "GTA handyman serving Mississauga and surrounding areas. Drywall repair, interior painting, kitchen & bathroom work, furniture assembly. 5.0 stars. Open 24/7 — call 289-926-1080.",
  openGraph: {
    title: "Willmen Handyman Services | GTA Handyman",
    description:
      "GTA handyman serving Mississauga and surrounding areas. Drywall repair, interior painting, kitchen & bathroom work. 5.0★, 21 reviews. Call 289-926-1080.",
    type: "website",
    images: [
      {
        url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGdz-pLKGFdA5Dkpq_zJmHbqBG9-1U0_HRZs-mbCh5a4g58mfKIIhQ3rFHHJ7VN5Qg22OuLYPqq-bKDkJjf7bR5JidQHGWTJG-QLO6O0Y6rGHLNlqCNJgKoJWkqDMnv1E1IsBzEd7eJaE=w800-h600-k-no",
        width: 800,
        height: 600,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
