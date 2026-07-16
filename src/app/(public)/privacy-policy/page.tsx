"use client";

import Link from "next/link";
import { UserRound, Database, Cookie, ShieldCheck, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY } from "@/config/company";

const SECTIONS = [
  {
    icon: <UserRound size={28} />,
    title: "Information We Collect",
    items: [
      "Personal information (name, email, contact details)",
      "Account credentials and preferences",
      "Usage data and analytics",
      "Device and browser information",
    ],
  },
  {
    icon: <Database size={28} />,
    title: "How We Use Your Data",
    items: [
      "To provide and improve our services",
      "To communicate with you about our services",
      "To personalize your experience",
      "To ensure security and prevent fraud",
    ],
  },
  {
    icon: <Cookie size={28} />,
    title: "Cookies and Tracking",
    items: [
      "We use cookies to enhance your browsing experience",
      "Essential cookies for website functionality",
      "Analytics cookies to improve our services",
      "You can control cookie preferences in your browser",
    ],
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Data Protection",
    items: [
      "We implement robust security measures",
      "Your data is encrypted during transmission",
      "Regular security audits and updates",
      "Limited access to personal information",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-gradient pt-20 pb-24">
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-20 float-anim pointer-events-none" style={{ background: "radial-gradient(circle, #e18132 0%, transparent 65%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 animate-fade-up">
          <nav className="mb-6 flex items-center gap-2 text-sm text-white/60">
            <Link href="/" className="underline hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-white/90">Privacy Policy</span>
          </nav>
          <h1 className="text-display-xl text-white mb-4">Privacy Policy</h1>
          <p className="max-w-2xl text-lg text-white/80 font-body leading-relaxed">
            How we protect and manage your data
          </p>
        </div>
      </section>

      {/* ── POLICY CARDS ──────────────────────────────────────────────── */}
      <section className="section-padding container-content">
        <div className="grid sm:grid-cols-2 gap-6">
          {SECTIONS.map((section, i) => (
            <Card
              key={section.title}
              className={`border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white animate-fade-up delay-${i + 1}`}
            >
              <CardContent className="p-8">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#e18132] to-[#f59e5c] text-white">
                  {section.icon}
                </div>
                <h2 className="text-center font-display font-bold text-xl text-[#e18132] mb-4">
                  {section.title}
                </h2>
                <ul className="space-y-2.5">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-700 text-[15px] leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#e18132]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#e18132] to-[#f59e5c] py-20 text-center">
        <div className="relative mx-auto max-w-3xl px-6">
          <h2 className="text-display-md text-white mb-5">Your Privacy Matters</h2>
          <p className="text-white/90 text-lg leading-relaxed mb-10">
            We are committed to protecting your privacy and ensuring the security of your
            personal information. If you have any questions or concerns, please contact our
            privacy team.
          </p>
          <a
            href={`mailto:${COMPANY.contact.email}`}
            className="inline-flex items-center justify-center rounded-full bg-[#05065b] px-8 py-4 text-sm font-semibold text-white shadow-lg hover:bg-[#0a0c8a] transition-colors"
          >
            Contact Privacy Team
          </a>
        </div>
      </section>
    </main>
  );
}
