import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://test-abis1.vercel.app"),
  title: {
    default: "Akshaya Business IT Solutions (ABIS) | IT Consulting & Staffing",
    template: "%s | Akshaya Business IT Solutions (ABIS)",
  },
  description:
    "Akshaya Business IT Solutions (ABIS) — IT consulting and staffing partner with 20+ years of experience across India and the USA. Services: Permanent Recruitment, Contract Staffing, Executive Search & RPO, Corporate Training, HR Advisory, and Application Development.",
  keywords: [
    "Akshaya Business IT Solutions",
    "ABIS",
    "IT Consulting",
    "Permanent Recruitment",
    "Contract Staffing",
    "Executive Search",
    "RPO",
    "Corporate Training",
    "HR Consulting",
    "Hyderabad IT Staffing",
    "Bengaluru Tech Recruitment",
  ],
  authors: [{ name: "Akshaya Business IT Solutions" }],
  creator: "Akshaya Business IT Solutions",
  publisher: "Akshaya Business IT Solutions",
  formatDetection: { email: true, address: true, telephone: true },
  // PREVIEW SAFETY: noindex until site owner approves go-live
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Akshaya Business IT Solutions (ABIS)",
    title: "Akshaya Business IT Solutions | IT Consulting & Staffing",
    description:
      "IT Consulting, Permanent Recruitment, Contract Staffing, RPO, and Corporate Training. 20+ years of delivery across India and the USA.",
    images: [
      {
        url: "/brand/Life_AT_ABIS.webp",
        width: 1200,
        height: 630,
        alt: "Akshaya Business IT Solutions team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshaya Business IT Solutions (ABIS)",
    description: "IT Consulting & Staffing — 20+ years across India and the USA.",
    images: ["/brand/Life_AT_ABIS.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-bg text-fg antialiased">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
