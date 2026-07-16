import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { COMPANY } from "@/config/company";

export default function PublicNotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#05065b] px-6 text-white">
      <div className="max-w-xl text-center">
        <div className="mb-4 text-7xl font-display font-black text-[#e18132]">404</div>
        <h1 className="mb-4 text-4xl font-display font-bold">Page Not Found</h1>
        <p className="mb-8 text-white/70">
          This page is not available on {COMPANY.fullName}. Let&apos;s get you back to the main site.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#e18132] px-6 py-3 font-ui text-sm font-bold text-white transition hover:bg-[#c9712a]"
          >
            <Home size={16} /> Go Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-ui text-sm font-bold text-white transition hover:bg-white/10"
          >
            <ArrowLeft size={16} /> View Services
          </Link>
        </div>
      </div>
    </div>
  );
}
