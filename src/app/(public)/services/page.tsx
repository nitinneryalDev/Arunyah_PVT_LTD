"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SECTORS = [
  { name: "Agriculture", slug: "agriculture", color: "#22C55E", emoji: "🌾", desc: "Precision farming & sustainable agriculture practices.", points: ["Crop Innovation", "Soil Health", "Drone Tech"] },
  { name: "Construction", slug: "construction", color: "#F59E0B", emoji: "🏗️", desc: "Residential, commercial & infrastructure development.", points: ["Luxury Housing", "Infrastructure", "Green Building"] },
  { name: "Dairy Farm", slug: "dairy", color: "#3B82F6", emoji: "🐄", desc: "Farm-fresh dairy products with unbroken cold chain.", points: ["Fresh Milk", "Artisanal Cheese", "Zero Additives"] },
  { name: "Tour & Travel", slug: "tourism", color: "#EC4899", emoji: "✈️", desc: "Curated Himalayan travel & tourism experiences.", points: ["Himalayan Treks", "Custom Stays", "Corporate Retreats"] },
  { name: "Education", slug: "education", color: "#8B5CF6", emoji: "🎓", desc: "Quality educational & professional training programs.", points: ["Vocational Training", "Digital Literacy", "Certifications"] },
  { name: "IT Services", slug: "itservices", color: "#06B6D4", emoji: "💻", desc: "End-to-end digital transformation and IT solutions.", points: ["Custom Software", "Cloud DevOps", "Cybersecurity"] },
  { name: "Logistics", slug: "logistics", color: "#EAB308", emoji: "🚛", desc: "Pan-India freight, warehousing & supply chain.", points: ["Cold Chain", "Warehousing", "Last-Mile"] },
  { name: "Real Estate", slug: "realestate", color: "#10B981", emoji: "🏢", desc: "Property management, sales & investment advisory.", points: ["Property Sales", "Investments", "Facility Mgmt"] },
  { name: "Import/Export", slug: "importexport", color: "#F97316", emoji: "🚢", desc: "Global trade facilitation and customs compliance.", points: ["Customs Clearance", "Freight", "Trade Finance"] },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-gradient pt-32 pb-24">
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 float-anim pointer-events-none" style={{ background: "radial-gradient(circle, #e18132 0%, transparent 65%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 text-center animate-fade-up">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-ui font-medium text-white backdrop-blur-sm">
            <Globe size={14} /> Multiple Business Divisions
          </div>
          <h1 className="text-display-xl text-white mb-6">
            Our <span className="brand-gradient-text">Services</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/80 font-body leading-relaxed">
            A synergistic ecosystem of 9 specialized divisions, delivering excellence across industries under the {COMPANY.name} banner.
          </p>
        </div>
      </section>

      {/* ── SERVICES GRID ─────────────────────────────────────────────── */}
      <section className="section-padding container-content -mt-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SECTORS.map((sector, i) => (
            <Link key={sector.slug} href={`/services/${sector.slug}`} className={`block animate-fade-up delay-${(i % 5) + 1}`}>
              <Card className="h-full border-0 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden bg-white group cursor-pointer">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="h-2 w-full transition-all duration-300 group-hover:h-3" style={{ background: `linear-gradient(90deg, ${sector.color}, ${sector.color}88)` }} />
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="h-16 w-16 rounded-2xl flex items-center justify-center text-4xl shadow-sm" style={{ background: `${sector.color}15`, border: `1px solid ${sector.color}30` }}>
                        {sector.emoji}
                      </div>
                      <Badge variant="outline" className="font-ui text-xs tracking-widest uppercase border-gray-200 text-gray-500 bg-gray-50">
                        Div 0{i + 1}
                      </Badge>
                    </div>
                    
                    <h3 className="font-display font-bold text-2xl text-[#05065b] mb-3 group-hover:text-[#e18132] transition-colors">
                      {sector.name}
                    </h3>
                    
                    <p className="text-gray-600 font-body text-sm leading-relaxed mb-6 flex-1">
                      {sector.desc}
                    </p>

                    <div className="space-y-2 mb-8">
                      {sector.points.map((pt, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm font-ui text-gray-700">
                          <CheckCircle2 size={14} style={{ color: sector.color }} /> {pt}
                        </div>
                      ))}
                    </div>

                    <div className="inline-flex items-center gap-2 font-ui font-semibold text-sm transition-all group-hover:gap-3" style={{ color: sector.color }}>
                      Explore Division <ArrowRight size={16} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="section-padding bg-white text-center">
        <div className="container-content animate-fade-up delay-4">
          <h2 className="text-display-md text-[#05065b] mb-6">Need a Custom Solution?</h2>
          <p className="text-gray-500 font-body text-lg max-w-2xl mx-auto mb-10">
            Our cross-sector expertise allows us to build integrated solutions that span multiple industries. Contact us to discuss your unique requirements.
          </p>
          <Link href="/contact" className="btn-brand">
            Contact Our Experts <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
