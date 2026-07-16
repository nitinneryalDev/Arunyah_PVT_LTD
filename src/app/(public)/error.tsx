"use client";

import Link from "next/link";
import { RefreshCcw, Home } from "lucide-react";

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error(error);

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#05065b] px-6 text-white">
      <div className="max-w-lg text-center">
        <p className="mb-3 font-ui text-sm font-bold uppercase tracking-[0.2em] text-[#e18132]">
          Something went wrong
        </p>
        <h1 className="mb-4 text-4xl font-display font-bold">We could not load this page.</h1>
        <p className="mb-8 text-white/70">
          Please try again, or return home and continue exploring our services.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-[#e18132] px-6 py-3 font-ui text-sm font-bold text-white transition hover:bg-[#c9712a]"
          >
            <RefreshCcw size={16} /> Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-ui text-sm font-bold text-white transition hover:bg-white/10"
          >
            <Home size={16} /> Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
