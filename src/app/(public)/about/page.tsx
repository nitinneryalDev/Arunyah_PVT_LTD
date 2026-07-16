"use client";

import Link from "next/link";
import { ArrowRight, Target, Eye, Shield, Users, Award, Globe } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Card, CardContent } from "@/components/ui/card";

const VALUES = [
  { icon: <Shield size={24} />, title: "Integrity", desc: "Honesty and transparency guide every interaction, from boardroom to factory floor." },
  { icon: <Target size={24} />, title: "Excellence", desc: "We don't settle for 'good enough'. We pursue industry-leading standards across every sector we operate in." },
  { icon: <Users size={24} />, title: "Collaboration", desc: "Our divisions work together to create synergies that isolated companies simply cannot match." },
  { icon: <Award size={24} />, title: "Innovation", desc: "Embracing new technologies to stay ahead of the curve, from AI logistics to precision agriculture." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-gradient pt-32 pb-24">
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-20 float-anim pointer-events-none" style={{ background: "radial-gradient(circle, #e18132 0%, transparent 65%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 text-center animate-fade-up">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-ui font-medium text-white backdrop-blur-sm">
            Est. {COMPANY.founded}
          </div>
          <h1 className="text-display-xl text-white mb-6">
            The <span className="brand-gradient-text">PRACTICE</span> Story
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-white/80 font-body leading-relaxed">
            From humble beginnings in {COMPANY.founded} to a diversified conglomerate spanning multiple thriving sectors. We build, grow, and innovate to shape a better tomorrow.
          </p>
        </div>
      </section>

      {/* ── MISSION & VISION ──────────────────────────────────────────── */}
      <section className="section-padding container-content bg-white">
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-0 shadow-lg hover:-translate-y-1 transition-transform animate-fade-up delay-1">
            <CardContent className="p-10">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e18132]/10 text-[#e18132]">
                <Target size={32} />
              </div>
              <h2 className="text-display-md mb-4 text-[#05065b]">Our Mission</h2>
              <p className="text-gray-600 font-body leading-relaxed text-lg">
                To deliver integrated, high-quality solutions across our diverse business verticals that empower communities, foster sustainable growth, and consistently exceed client expectations.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:-translate-y-1 transition-transform animate-fade-up delay-2">
            <CardContent className="p-10">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#05065b]/10 text-[#05065b]">
                <Eye size={32} />
              </div>
              <h2 className="text-display-md mb-4 text-[#05065b]">Our Vision</h2>
              <p className="text-gray-600 font-body leading-relaxed text-lg">
                To be the region's most trusted and innovative conglomerate, recognised for our synergistic approach and unwavering commitment to excellence in every industry we touch.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ── CORE VALUES ───────────────────────────────────────────────── */}
      <section className="section-padding bg-cream bg-dots-light">
        <div className="container-content text-center mb-16 animate-fade-up delay-3">
          <span className="eyebrow">Our Principles</span>
          <h2 className="text-display-md heading-underline heading-underline-center text-[#05065b]">
            Core Values
          </h2>
        </div>
        <div className="container-content grid sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-up delay-4">
          {VALUES.map((v, i) => (
            <Card key={i} className="border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white text-center">
              <CardContent className="p-8">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#e18132] to-[#f59e5c] text-white">
                  {v.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-[#05065b] mb-3">{v.title}</h3>
                <p className="text-gray-500 font-body text-sm leading-relaxed">{v.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ── LEADERSHIP ────────────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-content text-center mb-16 animate-fade-up delay-5">
          <span className="eyebrow">The Minds Behind Practice</span>
          <h2 className="text-display-md text-[#05065b]">Leadership Team</h2>
        </div>
        <div className="container-content grid md:grid-cols-2 gap-8 max-w-4xl animate-fade-up delay-6">
          
          <Card className="border-0 shadow-lg overflow-hidden bg-white">
            <div className="h-2 w-full bg-[#e18132]" />
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="h-32 w-32 rounded-full bg-gray-100 mb-6 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" alt="Gaurav Kalia" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#05065b] mb-1">{COMPANY.leadership.coo.name}</h3>
              <p className="font-ui font-semibold text-[#e18132] mb-4">{COMPANY.leadership.coo.role}</p>
              <p className="text-gray-500 font-body text-sm leading-relaxed">
                Leading operations across every sector with deep cross-industry expertise. Dedicated to operational excellence and strategic growth.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg overflow-hidden bg-white">
            <div className="h-2 w-full bg-[#05065b]" />
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="h-32 w-32 rounded-full bg-gray-100 mb-6 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" alt="Manmohan Singh" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#05065b] mb-1">{COMPANY.leadership.cmo.name}</h3>
              <p className="font-ui font-semibold text-[#e18132] mb-4">{COMPANY.leadership.cmo.role}</p>
              <p className="text-gray-500 font-body text-sm leading-relaxed">
                Driving brand strategy, market expansion, and customer relations. Ensuring the PRACTICE name remains synonymous with trust globally.
              </p>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="section-padding bg-navy-gradient text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="container-content relative z-10 animate-fade-up delay-7">
          <h2 className="text-display-md text-white mb-6">Partner With {COMPANY.name}</h2>
          <p className="text-white/70 font-body text-lg max-w-2xl mx-auto mb-10">
            Join forces with a conglomerate that understands the intricacies of distinct, diverse industries. Let's achieve greatness together.
          </p>
          <Link href="/contact" className="btn-brand">
            Get in Touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
