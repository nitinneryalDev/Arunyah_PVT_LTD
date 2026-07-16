"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Phone, Mail, MapPin, TrendingUp, Users, Award, Globe } from "lucide-react";
import { COMPANY, SECTOR_COLORS } from "@/config/company";

const sectors = [
  { name: "Agriculture", slug: "agriculture", color: "#22C55E", emoji: "🌾", desc: "Sustainable farming & crop innovation" },
  { name: "Construction", slug: "construction", color: "#F59E0B", emoji: "🏗️", desc: "Residential & commercial development" },
  { name: "Dairy Farm", slug: "dairy", color: "#3B82F6", emoji: "🐄", desc: "Farm-fresh dairy products" },
  { name: "Tour & Travel", slug: "tourism", color: "#EC4899", emoji: "✈️", desc: "Curated Himalayan experiences" },
  { name: "Education", slug: "education", color: "#8B5CF6", emoji: "🎓", desc: "Quality learning programs" },
  { name: "IT Services", slug: "itservices", color: "#06B6D4", emoji: "💻", desc: "Digital transformation solutions" },
  { name: "Logistics", slug: "logistics", color: "#EAB308", emoji: "🚛", desc: "End-to-end supply chain" },
  { name: "Real Estate", slug: "realestate", color: "#10B981", emoji: "🏢", desc: "Property & investment advisory" },
  { name: "Import/Export", slug: "importexport", color: "#F97316", emoji: "🚢", desc: "Global trade facilitation" },
];

const stats = [
  { title: "Proven Track Record", label: "Consistent, high-quality delivery", icon: Award },
  { title: "Truly Diversified", label: "Thriving divisions under one name", icon: TrendingUp },
  { title: "Delivered With Excellence", label: "A growing portfolio of success stories", icon: CheckCircle },
  { title: "Clients Who Return", label: "Long-term partnerships built on trust", icon: Users },
];

const highlights = [
  "Proven Cross-Sector Expertise",
  "Cost-Effective Integrated Solutions",
  "Innovation-Driven Approach",
  "Client-Centric Philosophy",
  "Global Reach & Local Expertise",
  "Sustainable Business Practices",
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0"
          style={{ background: "linear-gradient(135deg, #05065b 0%, #0a0c8a 40%, #1a0a3d 70%, #05065b 100%)" }}
        />
        {/* Animated orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 float-anim"
          style={{ background: "radial-gradient(circle, #e18132 0%, transparent 70%)" }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10 float-anim"
          style={{ background: "radial-gradient(circle, #e18132 0%, transparent 70%)", animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, #ffffff 0%, transparent 70%)" }} />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-medium border border-white/20 bg-white/10 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-orange-400 pulse-dot" />
            Diversified Conglomerate · Multi-Sector Excellence
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="hero-headline text-5xl md:text-7xl font-extrabold leading-tight mb-6"
          >
            Building Tomorrow,{" "}
            <span style={{ color: "#e18132" }}>Today</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {COMPANY.description}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ background: "linear-gradient(135deg, #e18132, #f59e5c)" }}
            >
              Explore Services <ArrowRight size={18} />
            </Link>
            <Link href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 border-white/40 text-white backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              Get In Touch <Phone size={18} />
            </Link>
          </motion.div>

          {/* Sector pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-2 mt-14"
          >
            {sectors.map((s, i) => (
              <Link key={i} href={`/services/${s.slug}`}
                className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 hover:scale-105"
                style={{ borderColor: `${s.color}50`, color: s.color, backgroundColor: `${s.color}15` }}
              >
                {s.emoji} {s.name}
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs">Scroll to explore</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
          </motion.div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon size={26} className="mx-auto mb-2" style={{ color: "#e18132" }} />
                <div className="text-base font-bold" style={{ color: "#05065b" }}>{stat.title}</div>
                <div className="text-sm text-gray-500 font-medium mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT STRIP ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-badge">MORE ABOUT US</span>
              <h2 className="text-4xl font-extrabold mb-6 accent-underline" style={{ color: "#05065b" }}>
                What {COMPANY.name} Offers You
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We are a hub of innovation, constantly pushing boundaries and exploring new horizons to stay at the forefront of every industry we serve. From the fields of agriculture to the towers of real estate — we deliver excellence.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={16} className="flex-shrink-0" style={{ color: "#e18132" }} />
                    {h}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  GK
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{COMPANY.leadership.coo.name}</div>
                  <div className="text-sm text-gray-500">{COMPANY.leadership.coo.role}</div>
                </div>
                <div className="ml-auto flex items-center gap-2 text-sm" style={{ color: "#e18132" }}>
                  <Phone size={14} />
                  <span>{COMPANY.leadership.coo.phone}</span>
                </div>
              </div>
            </motion.div>

            {/* Right — stacked images / experience badge */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden h-96 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80"
                  alt="PRACTICE business meeting"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              {/* Small overlay image */}
              <div className="absolute -bottom-6 -left-6 w-40 h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Excellence badge */}
              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-2xl flex flex-col items-center justify-center text-white shadow-xl gap-1.5"
                style={{ background: "linear-gradient(135deg, #e18132, #f59e5c)" }}>
                <Award size={28} />
                <div className="text-xs text-center leading-tight font-semibold px-2">Proven Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-badge">OUR SERVICES</span>
            <h2 className="text-4xl font-extrabold mt-2 mb-4" style={{ color: "#05065b" }}>
              Diverse Sectors, One Vision
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              From farm to technology, construction to travel — {COMPANY.name} delivers integrated solutions across diverse, thriving industries.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Link href={`/services/${sector.slug}`}
                  className="group block p-6 rounded-3xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
                >
                  {/* Color accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: sector.color }} />

                  <div className="text-4xl mb-4">{sector.emoji}</div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-opacity-80 transition-colors" style={{ color: "#05065b" }}>
                    {sector.name}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{sector.desc}</p>
                  <div className="flex items-center gap-1 text-sm font-medium" style={{ color: sector.color }}>
                    Learn more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #e18132, #f59e5c)" }}
            >
              View All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-24 navy-section relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-rule='evenodd'/%3E%3C/svg%3E\")" }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="section-badge" style={{ color: "#e18132" }}>WHY CHOOSE US</span>
            <h2 className="text-4xl font-extrabold mt-2 mb-4 text-white">
              Our Commitment to Excellence
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🎯", title: "Commitment to Excellence", desc: "Our mission is to deliver top-notch solutions combining innovation, efficiency, and reliability across every sector we serve." },
              { icon: "🔧", title: "Tailored Solutions", desc: "We understand every client is unique. Our approach creates personalized solutions ensuring seamless integration and maximum impact." },
              { icon: "🌐", title: "Industry Expertise", desc: "With deep, cross-industry experience, our team brings unparalleled expertise to every project we undertake." },
            ].map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass-card-dark p-8 rounded-3xl hover-lift"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALL TO ACTION ── */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 rounded-3xl text-white relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #05065b 0%, #0a0c8a 50%, #05065b 100%)" }}
          >
            <div className="absolute inset-0 opacity-20"
              style={{ background: "radial-gradient(circle at 30% 50%, #e18132 0%, transparent 60%)" }} />
            <div className="relative z-10">
              <h2 className="text-4xl font-extrabold mb-4">Ready to Work Together?</h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                Whether you need IT solutions, a dream property, fresh dairy, or a Himalayan adventure — {COMPANY.name} has you covered.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #e18132, #f59e5c)" }}
                >
                  Contact Us <Mail size={18} />
                </Link>
                <Link href="/services"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 border-white/40 text-white hover:bg-white/10 transition-all duration-300"
                >
                  Our Services <Globe size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
