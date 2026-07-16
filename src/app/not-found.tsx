"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { COMPANY } from "@/config/company";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #05065b 0%, #0a0c8a 50%, #05065b 100%)" }}
    >
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
      />
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #e18132 0%, transparent 70%)" }} />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center text-white px-4"
      >
        <div className="text-[10rem] font-extrabold leading-none mb-4" style={{ color: "#e18132" }}>404</div>
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-white/70 text-lg max-w-md mx-auto mb-10">
          The page you are looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg, #e18132, #f59e5c)" }}
          >
            <Home size={18} /> Go Home
          </Link>
          <Link href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 border-white/30 text-white hover:bg-white/10 transition-all"
          >
            <ArrowLeft size={18} /> Our Services
          </Link>
        </div>
        <div className="mt-12 text-white/40 text-sm">{COMPANY.fullName}</div>
      </motion.div>
    </div>
  );
}
