import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://test-abis1.vercel.app"),
  title: {
    default: "Akshaya Business IT Solutions (ABIS) | Talent, Technology & Workforce Solutions",
    template: "%s | Akshaya Business IT Solutions (ABIS)",
  },
  description:
    "Akshaya Business IT Solutions (ABIS) is a global workforce and technology solutions partner across Hyderabad, Bengaluru, and USA.",
  keywords: [
    "Akshaya Business IT Solutions",
    "ABIS",
    "Akshaya SemiCon Tech",
    "Permanent Recruitment",
    "Contract Staffing",
    "Recruitment Process Outsourcing",
    "Executive Search",
    "IT & Digital Technology",
    "IMS & Networking",
    "Semiconductor Engineering Services",
    "Automotive Engineering Solutions",
    "AI Data & Intelligent Technology",
    "Model N Consulting & Managed Services",
    "Corporate Training",
    "Application Development & Managed Services",
  ],
  authors: [{ name: "Akshaya Business IT Solutions" }],
  creator: "Akshaya Business IT Solutions",
  publisher: "Akshaya Business IT Solutions",
  formatDetection: { email: true, address: false, telephone: false },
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
    title: "Akshaya Business IT Solutions | Talent, Technology & Workforce Solutions",
    description:
      "IT Staffing, Recruitment, Semiconductor Engineering, Automotive Mobility, Corporate Training, and Application Development across Hyderabad, Bengaluru, and USA.",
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
    description: "Transforming Businesses Through Talent, Technology & Innovation.",
    images: ["/brand/Life_AT_ABIS.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-bg text-fg antialiased">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
