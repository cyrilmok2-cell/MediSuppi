"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function WelcomeScreen() {
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    // Re-trigger clean CSS animation if user navigates back via browser history
    const handleNav = () => setAnimKey((k) => k + 1);
    window.addEventListener("popstate", handleNav);
    window.addEventListener("pageshow", handleNav);

    return () => {
      window.removeEventListener("popstate", handleNav);
      window.removeEventListener("pageshow", handleNav);
    };
  }, []);

  return (
    <main
      key={animKey}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 p-6 text-white"
    >
      {/* Stage 1: Teal Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-br from-teal-900 via-teal-800 to-slate-900" />

      {/* Stage 2: Stethoscope Line Art (Guaranteed to hide at 80% of animation) */}
      <div className="animate-stethoscope-wrapper pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <svg
          className="h-32 w-32 text-teal-200 drop-shadow-md"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="animate-draw-stethoscope"
            d="M32 16 H28 C25 16 24 19 24 23 V34 C24 44 31 50 40 50 C49 50 56 44 56 34 V23 C56 19 55 16 52 16 H48"
          />
          <path
            className="animate-draw-stethoscope"
            style={{ animationDelay: "0.3s" }}
            d="M40 50 V68 C40 78 48 84 58 84 C68 84 74 77 74 67 V54"
          />
          <circle
            className="animate-draw-stethoscope"
            style={{ animationDelay: "0.7s" }}
            cx="74"
            cy="47"
            r="7"
          />
        </svg>
      </div>

      {/* Stage 3: App Name & Button */}
      <div className="animate-content-reveal relative z-10 max-w-md text-center">
        <h1 className="mb-3 text-4xl font-bold tracking-tight">MediSuppi</h1>
        <p className="mb-8 text-sm text-teal-100/80">
          Direct Wholesale Pharmaceutical Ordering & Live Stock Portal for Verified Practitioners.
        </p>

        <Link
          href="/order"
          className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-teal-400"
        >
          Enter Ordering Portal →
        </Link>

        <p className="mt-6 text-xs text-teal-200/50">
          Authorized Medical & Pharmacy Accounts Only
        </p>
      </div>
    </main>
  );
}
