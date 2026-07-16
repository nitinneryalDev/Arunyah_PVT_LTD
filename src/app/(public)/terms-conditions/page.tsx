"use client";

import Link from "next/link";
import { ShieldCheck, UserCog, Lock, Handshake, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const SECTIONS = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Terms of Service",
    items: [
      "By accessing and using our services, you agree to be bound by these terms.",
      "You must be at least 18 years old to use our services.",
      "You are responsible for maintaining the confidentiality of your account.",
      "We reserve the right to modify these terms at any time.",
    ],
  },
  {
    icon: <UserCog size={28} />,
    title: "User Responsibilities",
    items: [
      "Provide accurate and complete information when using our services.",
      "Maintain the security of your account credentials.",
      "Comply with all applicable laws and regulations.",
      "Use our services only for lawful purposes.",
    ],
  },
  {
    icon: <Lock size={28} />,
    title: "Intellectual Property",
    items: [
      "All content and materials available on our platform are protected by intellectual property rights.",
      "You may not use our content without explicit permission.",
      "Any unauthorized use may result in legal action.",
      "We respect intellectual property rights of others.",
    ],
  },
  {
    icon: <Handshake size={28} />,
    title: "Limitation of Liability",
    items: [
      "We are not liable for any indirect, incidental, or consequential damages.",
      "Our liability is limited to the amount paid for our services.",
      "We do not guarantee uninterrupted or error-free service.",
      "You agree to indemnify us against any claims arising from your use of our services.",
    ],
  },
];

export default function TermsConditionsPage() {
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
            <span className="text-white/90">Terms &amp; Conditions</span>
          </nav>
          <h1 className="text-display-xl text-white mb-4">Terms &amp; Conditions</h1>
          <p className="max-w-2xl text-lg text-white/80 font-body leading-relaxed">
            Please read our terms and conditions carefully
          </p>
        </div>
      </section>

      {/* ── TERMS CARDS ───────────────────────────────────────────────── */}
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
          <h2 className="text-display-md text-white mb-5">Need More Information?</h2>
          <p className="text-white/90 text-lg leading-relaxed mb-10">
            If you have any questions about our terms and conditions, please don&apos;t
            hesitate to contact us.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#05065b] px-8 py-4 text-sm font-semibold text-white shadow-lg hover:bg-[#0a0c8a] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
