"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle, ArrowLeft, Sparkles,
  Code2, Boxes, GitBranch, Database, Cloud, BrainCircuit, Workflow, Layers, Cpu,
} from "lucide-react";

// ── IT Services tech stack (only rendered on the itservices sector page) ──────
const TECH_STACK = [
  {
    category: "Languages & Frameworks",
    icon: Code2,
    items: ["JavaScript", "Node.js", "Python", "React", "Vue"],
  },
  {
    category: "DevOps & Delivery",
    icon: Boxes,
    items: ["DevOps", "CI/CD"],
  },
  {
    category: "Data & Cloud",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "Cloud", "SaaS", "IaaS", "PaaS"],
  },
  {
    category: "AI & Emerging Tech",
    icon: BrainCircuit,
    items: ["AI/ML", "RAG", "IoT"],
  },
];

const TECH_ITEM_ICONS: Record<string, typeof Code2> = {
  "JavaScript": Code2,
  "Node.js": Code2,
  "Python": Code2,
  "React": Code2,
  "Vue": Code2,
  "DevOps": Boxes,
  "CI/CD": GitBranch,
  "PostgreSQL": Database,
  "MongoDB": Database,
  "Cloud": Cloud,
  "SaaS": Layers,
  "IaaS": Layers,
  "PaaS": Layers,
  "AI/ML": BrainCircuit,
  "RAG": Workflow,
  "IoT": Cpu,
};
import { COMPANY } from "@/config/company";
import { notFound } from "next/navigation";

// ── Sector data ───────────────────────────────────────────────────────────────
const SECTORS = [
  {
    name: "Agriculture",
    slug: "agriculture",
    color: "#22C55E",
    emoji: "🌾",
    tagline: "Sowing Seeds of Progress",
    description: "Revolutionizing agriculture with innovative farming practices, we focus on enhancing crop production while promoting environmental sustainability.",
    longDesc: "Our agriculture division operates across multiple states in India, leveraging modern technology and traditional wisdom to maximise yield while preserving the environment. We employ precision agriculture, drone surveying, soil health management, and market-linked farming to ensure farmers get the best returns on their effort and investment.",
    points: ["Precision farming & drone technology", "Soil health & water management", "Market-linked crop planning", "Sustainable pesticide practices", "Farmer training programmes", "Cold storage & post-harvest management"],
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1400&q=80",
    highlights: ["Precision & Sustainable Farming", "Trusted Farmer Partnerships", "Proven Crop Expertise", "Environmental Stewardship"],
  },
  {
    name: "Construction",
    slug: "construction",
    color: "#F59E0B",
    emoji: "🏗️",
    tagline: "Building Dreams Into Reality",
    description: "State-of-the-art construction for residential, commercial, and infrastructure projects — delivered on time, on budget.",
    longDesc: "Our construction division has delivered hundreds of landmark projects across North India. From luxury residences and commercial complexes to public infrastructure, we combine engineering excellence with aesthetic vision to create structures that stand the test of time. Every project is backed by rigorous quality management and client-centric communication.",
    points: ["Residential & luxury housing", "Commercial complexes & offices", "Infrastructure & civil works", "MEP & specialised services", "Project management excellence", "Green building standards"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80",
    highlights: ["Landmark Project Delivery", "Engineering Excellence", "On-Time, On-Budget Execution", "Green Building Standards"],
  },
  {
    name: "Dairy Farm",
    slug: "dairy",
    color: "#3B82F6",
    emoji: "🐄",
    tagline: "Fresh From the Farm to Your Table",
    description: "High-quality, fresh dairy products delivered directly from our farms with strict quality control and zero artificial additives.",
    longDesc: "Our dairy division operates with an unwavering commitment to quality, nutrition, and sustainability. We maintain a scientifically managed herd of cows and buffaloes, follow best-in-class dairy management protocols, and ensure every product that reaches you is farm-fresh, pure, and packed with natural goodness. Our cold chain infrastructure guarantees freshness from milking to your doorstep.",
    points: ["Fresh milk — daily delivery", "Artisanal cheese & premium butter", "Probiotic yogurt & curd", "Zero artificial additives", "Unbroken cold chain", "ISO quality certified"],
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=1400&q=80",
    highlights: ["Farm-Fresh Quality", "Unbroken Cold Chain", "Rigorous Quality Control", "Wide Distribution Network"],
  },
  {
    name: "Tour & Travel",
    slug: "tourism",
    color: "#EC4899",
    emoji: "✈️",
    tagline: "Explore the Himalayas with Us",
    description: "Curated travel experiences across Himachal Pradesh and beyond — from snow-capped Leh to the valleys of Kasol.",
    longDesc: "Our travel division specialises in Himalayan tourism, offering meticulously crafted packages for Shimla, Manali, Dharamshala, Kasol, Leh Ladakh, and Chamba. We handle every detail — accommodation, transportation, guided tours, adventure activities, and documentation — so you can focus entirely on making memories. Whether you're planning a romantic honeymoon, family holiday, or corporate retreat, we have the perfect package.",
    points: ["Shimla, Manali & Leh packages", "Adventure & trekking tours", "Corporate group bookings", "Honeymoon specials", "Budget to luxury options", "Expert local guides"],
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1400&q=80",
    highlights: ["Unforgettable Traveller Experiences", "Curated Himalayan Destinations", "Trusted Local Expertise", "Top-Rated Service"],
  },
  {
    name: "Education",
    slug: "education",
    color: "#8B5CF6",
    emoji: "🎓",
    tagline: "Empowering Minds, Shaping Futures",
    description: "Quality educational programmes from vocational training to professional development — accessible, practical, and career-focused.",
    longDesc: "Our education division is built on the belief that quality education should be accessible to everyone. We offer comprehensive programmes covering professional skills, vocational trades, and academic support. With industry-expert faculty, modern curriculum design, and both campus and online formats, we create learning environments that genuinely prepare students for the real world.",
    points: ["Professional certification courses", "Vocational skills training", "Digital literacy programmes", "Campus & online formats", "Industry-expert faculty", "Placement assistance"],
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1400&q=80",
    highlights: ["Career-Focused Curriculum", "Expert Faculty", "Strong Placement Support", "Flexible Learning Formats"],
  },
  {
    name: "IT Services",
    slug: "itservices",
    color: "#06B6D4",
    emoji: "💻",
    tagline: "Driving Digital Transformation",
    description: "End-to-end IT solutions — from custom software development and consulting to cybersecurity and cloud infrastructure.",
    longDesc: "Our IT division is the digital backbone for clients across all industries. We design, build, and deploy custom software solutions, provide strategic IT consulting, implement cloud and DevOps pipelines, and offer round-the-clock support. Whether you're a startup building your first product or an enterprise modernising legacy systems, our team brings the expertise to deliver.",
    points: ["Custom software development", "Mobile app development", "Cloud solutions & DevOps", "Cybersecurity services", "IT strategy consulting", "24/7 technical support"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80",
    highlights: ["Reliable Project Delivery", "Trusted by Growing Businesses", "Skilled Technology Experts", "Enterprise-Grade Reliability"],
  },
  {
    name: "Logistics",
    slug: "logistics",
    color: "#EAB308",
    emoji: "🚛",
    tagline: "Moving Business Forward",
    description: "Comprehensive logistics solutions — pan-India transportation, advanced warehousing, and reliable last-mile delivery.",
    longDesc: "Our logistics division powers supply chains across India. We operate a modern fleet of vehicles, advanced warehouse facilities, and real-time tracking technology to ensure your goods reach their destination on time, every time. From cold-chain solutions for dairy and pharmaceuticals to bulk freight for construction, we tailor our logistics to your exact needs.",
    points: ["Pan-India transportation", "Advanced warehouse management", "Cold chain logistics", "Last-mile delivery", "Real-time shipment tracking", "Customs & documentation support"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1400&q=80",
    highlights: ["Extensive Fleet Network", "Modern Warehousing", "Reliable Daily Deliveries", "Consistently On-Time"],
  },
  {
    name: "Real Estate",
    slug: "realestate",
    color: "#10B981",
    emoji: "🏢",
    tagline: "Your Dream Property Awaits",
    description: "Premium residential and commercial real estate services for buyers, sellers, and investors across India.",
    longDesc: "Our real estate division is your trusted partner for every property journey. Whether you are buying your first home, expanding your commercial portfolio, or looking for smart investment opportunities, our experts guide you every step of the way — from property search and due diligence to legal documentation and post-purchase support.",
    points: ["Residential apartments & villas", "Commercial offices & retail", "Industrial & warehouse properties", "Professional property management", "Investment advisory", "Legal & documentation support"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1400&q=80",
    highlights: ["Strong Sales Track Record", "Growing Property Portfolio", "Significant Portfolio Value", "High Client Satisfaction"],
  },
  {
    name: "Import/Export",
    slug: "importexport",
    color: "#F97316",
    emoji: "🚢",
    tagline: "Connecting Markets Globally",
    description: "Seamless international trade services — freight, customs clearance, trade compliance, and documentation, end-to-end.",
    longDesc: "Our import-export division makes global trade simple and reliable. We manage the entire trade lifecycle — from sourcing and freight forwarding to customs brokerage, compliance management, and final delivery. With a growing international network and deep expertise in trade regulations, we help businesses expand their global footprint with confidence.",
    points: ["Multi-country import & export", "Customs clearance & brokerage", "Trade compliance & documentation", "Air & sea freight forwarding", "Market entry consulting", "Letters of credit management"],
    image: "https://images.unsplash.com/photo-1577416412292-747c6607f055?w=1400&q=80",
    highlights: ["Global Trade Network", "Frequent, Reliable Shipments", "Trusted Trade Partnerships", "Full Compliance Assurance"],
  },
];

// ── Animation variants ─────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: "easeOut" as const },
  }),
};

// ── Page ───────────────────────────────────────────────────────────────────────
export default function SectorPageClient({ slug }: { slug: string }) {
  const sector = SECTORS.find((s) => s.slug === slug);
  if (!sector) notFound();

  const others = SECTORS.filter((s) => s.slug !== slug).slice(0, 4);

  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[85vh] flex items-end overflow-hidden">
        {/* Background image */}
        <img
          src={sector.image}
          alt={sector.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay — navy + sector colour tint */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(
              160deg,
              rgba(5,6,91,0.88) 0%,
              rgba(5,6,91,0.60) 40%,
              ${sector.color}44 100%
            )`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32">
          {/* Back link */}
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            All Services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Emoji + badge */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl">{sector.emoji}</span>
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                style={{ background: `${sector.color}cc` }}
              >
                {COMPANY.name} Division
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight">
              {sector.name}
            </h1>
            <p
              className="text-xl md:text-2xl font-medium mb-4"
              style={{ color: sector.color }}
            >
              {sector.tagline}
            </p>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              {sector.description}
            </p>
          </motion.div>

          {/* Highlights row pinned to bottom of hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14"
          >
            {sector.highlights.map((highlight, i) => (
              <div
                key={i}
                className="rounded-2xl p-4 text-center backdrop-blur-md flex flex-col items-center gap-2"
                style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                <Sparkles size={18} style={{ color: sector.color }} />
                <div className="text-white text-sm font-semibold leading-snug">{highlight}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT DIVISION ───────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left — copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <span
                className="text-sm font-bold uppercase tracking-widest mb-3 block"
                style={{ color: sector.color }}
              >
                About this Division
              </span>
              <h2
                className="text-4xl font-extrabold mb-2 accent-underline"
                style={{ color: "#05065b" }}
              >
                {sector.name} at {COMPANY.name}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mt-6">
                {sector.longDesc}
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ background: `linear-gradient(135deg, ${sector.color}, ${sector.color}cc)` }}
              >
                Get in Touch <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Right — feature checklist */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="grid sm:grid-cols-2 gap-4 pt-4"
            >
              {sector.points.map((point, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow"
                  style={{ borderColor: `${sector.color}30` }}
                >
                  <CheckCircle
                    size={20}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: sector.color }}
                  />
                  <span className="text-gray-700 text-sm font-medium leading-snug">{point}</span>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── SECTOR HIGHLIGHTS ─────────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#f8f9fc" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-bold uppercase tracking-widest mb-2 block" style={{ color: sector.color }}>
              What Sets Us Apart
            </span>
            <h2 className="text-4xl font-extrabold" style={{ color: "#05065b" }}>
              Our {sector.name} Advantage
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {sector.highlights.map((highlight, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-xl transition-shadow duration-300 border"
                style={{ borderColor: `${sector.color}20` }}
              >
                <div
                  className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ background: `${sector.color}15`, color: sector.color }}
                >
                  <Sparkles size={22} />
                </div>
                <div className="text-gray-800 text-sm font-semibold leading-snug">{highlight}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sm font-bold uppercase tracking-widest mb-2 block" style={{ color: sector.color }}>
              What We Offer
            </span>
            <h2 className="text-4xl font-extrabold" style={{ color: "#05065b" }}>
              Our {sector.name} Services
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sector.points.map((point, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group p-6 rounded-3xl border bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                style={{ borderColor: `${sector.color}25` }}
              >
                {/* Top colour bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                  style={{ background: sector.color }}
                />
                {/* Icon circle */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-white font-bold text-lg"
                  style={{ background: `linear-gradient(135deg, ${sector.color}, ${sector.color}99)` }}
                >
                  {i + 1}
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: "#05065b" }}>
                  {point}
                </h3>
                <div
                  className="flex items-center gap-1 text-sm font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: sector.color }}
                >
                  Learn more <ArrowRight size={13} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK (IT Services only) ────────────────────────────────────── */}
      {sector.slug === "itservices" && (
        <section className="py-24 navy-section relative overflow-hidden">
          <div className="absolute inset-0 bg-dots opacity-10" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-bold uppercase tracking-widest mb-2 block" style={{ color: sector.color }}>
                Our Technology Stack
              </span>
              <h2 className="text-4xl font-extrabold text-white">
                Built on Modern, Proven Technology
              </h2>
              <p className="text-white/70 max-w-2xl mx-auto mt-4">
                From frontend to infrastructure to AI — we work with the tools that let us ship reliable, scalable software.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TECH_STACK.map((group, gi) => (
                <motion.div
                  key={group.category}
                  custom={gi}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="glass-card-dark rounded-3xl p-6"
                >
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ background: `${sector.color}25`, color: sector.color }}
                  >
                    <group.icon size={22} />
                  </div>
                  <h3 className="text-white font-bold text-sm uppercase tracking-wide mb-4">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const ItemIcon = TECH_ITEM_ICONS[item] ?? Code2;
                      return (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-medium text-white/90"
                        >
                          <ItemIcon size={12} style={{ color: sector.color }} />
                          {item}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── OTHER SECTORS ────────────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#f8f9fc" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-extrabold" style={{ color: "#05065b" }}>
              Explore Our Other Sectors
            </h2>
            <Link
              href="/services"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium"
              style={{ color: sector.color }}
            >
              All Services <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {others.map((s, i) => (
              <motion.div
                key={s.slug}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Link
                  href={`/services/${s.slug}`}
                  className="group block rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="text-xl">{s.emoji}</span>
                      <span className="text-white font-semibold text-sm">{s.name}</span>
                    </div>
                    {/* Sector colour bar */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ background: s.color }}
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────────── */}
      <section className="py-24 navy-section relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 20% 50%, ${sector.color} 0%, transparent 60%)`,
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <span className="text-4xl mb-4 block">{sector.emoji}</span>
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Ready to Get Started with {sector.name}?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Let our {sector.name.toLowerCase()} experts build a solution tailored to your needs.
            Reach out to {COMPANY.name} today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{ background: `linear-gradient(135deg, ${sector.color}, ${sector.color}bb)` }}
            >
              Contact Us <ArrowRight size={18} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 border-white/30 text-white hover:bg-white/10 transition-all"
            >
              <ArrowLeft size={18} /> All Services
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
