import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Akshaya Business IT Solutions",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-lg space-y-6">
        <div className="text-8xl font-extrabold text-abis-pale select-none">404</div>
        <h1 className="text-3xl font-bold text-fg">Page not found</h1>
        <p className="text-base text-fg-muted leading-relaxed">
          The page you are looking for may have been moved, renamed, or removed.
          Please check the URL or return to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-abis-blue text-white px-6 py-3 text-sm font-semibold hover:bg-abis-deep transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-abis-light text-abis-blue px-6 py-3 text-sm font-semibold hover:bg-abis-pale transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
