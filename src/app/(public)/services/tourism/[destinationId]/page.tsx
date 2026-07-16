"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Star, MapPin, Calendar, Users, CheckCircle, Phone, Mail, ArrowRight } from "lucide-react";
import { COMPANY } from "@/config/company";

const destinations = [
  {
    id: 1,
    title: "Shimla",
    subtitle: "The Queen of Hills",
    tagline: "Colonial charm meets mountain serenity",
    description: "A popular hill station and capital of Himachal Pradesh, known for its colonial architecture, pleasant climate, and scenic beauty. Walk along the famous Mall Road, visit the historic Christ Church, and experience breathtaking views of the Himalayas.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=1400&q=80",
    stays: "2,456",
    duration: "3-5 Days",
    price: "₹8,999",
    rating: 4.8,
    altitude: "2,205m",
    bestTime: "Mar – Jun, Sep – Nov",
    includes: ["Hotel accommodation", "Daily breakfast & dinner", "Sightseeing tours", "Local guide", "Airport transfers"],
    highlights: ["Mall Road shopping", "Christ Church visit", "Jakhu Temple trek", "Kufri day trip", "Viceregal Lodge tour"],
    color: "#EC4899",
  },
  {
    id: 2,
    title: "Kullu Manali",
    subtitle: "Valley of the Gods",
    tagline: "Adventure meets alpine beauty",
    description: "Two legendary destinations in Himachal Pradesh. Kullu is celebrated for its valley of flowers and cultural festivals, while Manali offers world-class adventure sports, snow-capped peaks, and the iconic Rohtang Pass experience.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1400&q=80",
    stays: "95,678",
    duration: "4-6 Days",
    price: "₹12,499",
    rating: 4.9,
    altitude: "2,050m",
    bestTime: "Oct – Jun",
    includes: ["Premium hotel stay", "All meals included", "Adventure activities", "Rohtang Pass permit", "Private cab"],
    highlights: ["Rohtang Pass snow", "Solang Valley adventure", "River rafting in Kullu", "Hadimba Temple", "Old Manali exploration"],
    color: "#EC4899",
  },
  {
    id: 3,
    title: "Dharamshala",
    subtitle: "Little Lhasa of India",
    tagline: "Find peace in the Dhauladhars",
    description: "A serene destination home to the Dalai Lama and known for its rich Tibetan culture, ancient monasteries, and breathtaking Dhauladhar mountain views. A perfect destination for spiritual seekers and nature lovers alike.",
    image: "https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=1400&q=80",
    stays: "945",
    duration: "3-4 Days",
    price: "₹7,499",
    rating: 4.7,
    altitude: "1,457m",
    bestTime: "Mar – Jun, Sep – Nov",
    includes: ["Boutique hotel stay", "Breakfast included", "Monastery tours", "Tea session", "Local guide"],
    highlights: ["Namgyal Monastery visit", "McLeod Ganj stroll", "Triund trek", "Tibet Museum", "Dharamshala cricket stadium"],
    color: "#EC4899",
  },
  {
    id: 4,
    title: "Leh Ladakh",
    subtitle: "Land of High Passes",
    tagline: "The ultimate Himalayan adventure",
    description: "A high-altitude realm of surreal beauty — from the azure Pangong Lake to the stark Nubra Valley. Ladakh is a bucket-list destination for bikers, trekkers, and anyone seeking the extraordinary. Home to ancient monasteries and the world's highest motorable roads.",
    image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=1400&q=80",
    stays: "7,892",
    duration: "6-8 Days",
    price: "₹22,999",
    rating: 4.9,
    altitude: "3,524m",
    bestTime: "Jun – Sep",
    includes: ["Hotel & camping", "All meals", "Permits included", "Bike or SUV rental", "Oxygen kit"],
    highlights: ["Pangong Lake sunrise", "Nubra Valley dunes", "Khardung La pass", "Hemis Monastery", "Magnetic Hill experience"],
    color: "#EC4899",
  },
  {
    id: 5,
    title: "Kasol",
    subtitle: "Mini Israel of India",
    tagline: "Riverside bliss in Parvati Valley",
    description: "A magical village in the Parvati Valley, beloved by backpackers and trekkers. Known for its Israeli cafes, riverside camping, hashish culture (legally), and as a gateway to the famous Kheerganga trek. The perfect place to unplug and reconnect with nature.",
    image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1400&q=80",
    stays: "43,675",
    duration: "2-4 Days",
    price: "₹5,999",
    rating: 4.6,
    altitude: "1,640m",
    bestTime: "Mar – Nov",
    includes: ["Camping & homestay", "Meals", "Kheerganga trek guide", "Transportation", "Campfire evening"],
    highlights: ["Parvati River camping", "Kheerganga hot springs trek", "Chalal village walk", "Israeli cuisine cafes", "Pin Parvati trek base"],
    color: "#EC4899",
  },
  {
    id: 6,
    title: "Chamba",
    subtitle: "Land of Ancient Temples",
    tagline: "Where history flows like the Ravi",
    description: "A quaint historic town nestled along the Ravi River, Chamba is a treasure chest of ancient temples, traditional art forms, and rich cultural heritage. Far from touristy crowds, it offers an authentic Himachali experience with stunning mountain panoramas.",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1400&q=80",
    stays: "2,345",
    duration: "2-3 Days",
    price: "₹6,499",
    rating: 4.5,
    altitude: "996m",
    bestTime: "Apr – Jun, Sep – Oct",
    includes: ["Hotel stay", "Breakfast", "Temple tour guide", "Chaugan ground visit", "Local craft shopping"],
    highlights: ["Lakshmi Narayan Temple complex", "Chaugan ground walk", "Bhuri Singh Museum", "Traditional Chamba rumal art", "Ravi River rafting"],
    color: "#EC4899",
  },
];

const otherDestinations = [
  { id: 1, title: "Shimla", image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&q=80", price: "₹8,999" },
  { id: 2, title: "Kullu Manali", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&q=80", price: "₹12,499" },
  { id: 4, title: "Leh Ladakh", image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=400&q=80", price: "₹22,999" },
  { id: 5, title: "Kasol", image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=400&q=80", price: "₹5,999" },
];

export default function DestinationDetailPage({ params }: { params: Promise<{ destinationId: string }> }) {
  const { destinationId } = use(params);
  const id = parseInt(destinationId, 10);
  const dest = destinations.find((d) => d.id === id) || destinations[0];
  const related = destinations.filter((d) => d.id !== id).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* ── HERO ── */}
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <img src={dest.image} alt={dest.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <Link href="/services/tourism"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Tour & Travel
          </Link>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white bg-pink-500/80 mb-3">
              Himachal Pradesh
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-2">{dest.title}</h1>
            <p className="text-white/80 text-xl mb-6">{dest.tagline}</p>
            {/* Quick info row */}
            <div className="flex flex-wrap gap-6 text-white/90">
              <div className="flex items-center gap-2 text-sm">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <span className="font-semibold">{dest.rating}/5</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock size={16} />
                <span>{dest.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} />
                <span>Alt: {dest.altitude}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar size={16} />
                <span>Best: {dest.bestTime}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users size={16} />
                <span>{dest.stays} Travelers</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left column — details */}
            <div className="lg:col-span-2 space-y-10">
              {/* Description */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <h2 className="text-3xl font-bold mb-4 accent-underline" style={{ color: "#05065b" }}>
                  About {dest.title}
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg mt-6">{dest.description}</p>
              </motion.div>

              {/* Highlights */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h3 className="text-2xl font-bold mb-6" style={{ color: "#05065b" }}>Top Highlights</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {dest.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-pink-50 border border-pink-100">
                      <CheckCircle size={18} className="flex-shrink-0 text-pink-500" />
                      <span className="text-gray-700 text-sm">{h}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* What's included */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <h3 className="text-2xl font-bold mb-6" style={{ color: "#05065b" }}>What&apos;s Included</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {dest.includes.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "#e18132" }} />
                      <span className="text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right column — booking card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
                >
                  <div className="p-6 text-white" style={{ background: "linear-gradient(135deg, #05065b, #0a0c8a)" }}>
                    <div className="text-3xl font-extrabold mb-1" style={{ color: "#e18132" }}>{dest.price}</div>
                    <div className="text-white/70 text-sm">per person (starting from)</div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                      <span className="text-gray-500">Duration</span>
                      <span className="font-medium">{dest.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                      <span className="text-gray-500">Best Season</span>
                      <span className="font-medium">{dest.bestTime}</span>
                    </div>
                    <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                      <span className="text-gray-500">Altitude</span>
                      <span className="font-medium">{dest.altitude}</span>
                    </div>
                    <div className="flex justify-between text-sm py-2">
                      <span className="text-gray-500">Rating</span>
                      <span className="font-medium flex items-center gap-1">
                        <Star size={14} className="text-yellow-400 fill-yellow-400" />
                        {dest.rating}/5
                      </span>
                    </div>
                    <Link href="/contact"
                      className="block w-full py-4 rounded-2xl text-center font-semibold text-white transition-all hover:scale-105"
                      style={{ background: "linear-gradient(135deg, #e18132, #f59e5c)" }}
                    >
                      Book This Package
                    </Link>
                    <div className="flex gap-3">
                      <a href={`tel:${COMPANY.contact.phone}`}
                        className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-center text-sm font-medium hover:border-orange-400 transition-colors flex items-center justify-center gap-1"
                        style={{ color: "#05065b" }}
                      >
                        <Phone size={14} /> Call
                      </a>
                      <a href={`mailto:${COMPANY.contact.email}`}
                        className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-center text-sm font-medium hover:border-orange-400 transition-colors flex items-center justify-center gap-1"
                        style={{ color: "#05065b" }}
                      >
                        <Mail size={14} /> Email
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED DESTINATIONS ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-10" style={{ color: "#05065b" }}>
            More Destinations
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/services/tourism/${d.id}`}
                  className="group block rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={d.image} alt={d.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="text-lg font-bold">{d.title}</div>
                      <div className="text-sm text-white/80">from {d.price}</div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
