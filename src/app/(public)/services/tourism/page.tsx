"use client";

import Link from "next/link";
import { ArrowRight, Clock, Star, MapPin, Users } from "lucide-react";
import { COMPANY } from "@/config/company";

const destinations = [
  {
    id: 1,
    title: "Shimla",
    subtitle: "The Queen of Hills",
    description: "Colonial architecture, pleasant climate, scenic Himalayan beauty and the famous Mall Road.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80",
    stays: "2,456",
    duration: "3-5 Days",
    price: "₹8,999",
    rating: 4.8,
    tag: "Most Popular",
    tagColor: "#e18132",
  },
  {
    id: 2,
    title: "Kullu Manali",
    subtitle: "Valley of the Gods",
    description: "Snow-capped peaks, Rohtang Pass, river rafting and world-class adventure sports.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
    stays: "95,678",
    duration: "4-6 Days",
    price: "₹12,499",
    rating: 4.9,
    tag: "Best Seller",
    tagColor: "#22C55E",
  },
  {
    id: 3,
    title: "Dharamshala",
    subtitle: "Little Lhasa",
    description: "Tibetan monasteries, Dhauladhar views, home to the Dalai Lama and serene mountain life.",
    image: "https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=800&q=80",
    stays: "945",
    duration: "3-4 Days",
    price: "₹7,499",
    rating: 4.7,
    tag: "Peaceful",
    tagColor: "#8B5CF6",
  },
  {
    id: 4,
    title: "Leh Ladakh",
    subtitle: "Land of High Passes",
    description: "Pangong Lake, Nubra Valley, ancient monasteries and the world's highest motorable roads.",
    image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=800&q=80",
    stays: "7,892",
    duration: "6-8 Days",
    price: "₹22,999",
    rating: 4.9,
    tag: "Adventure",
    tagColor: "#EF4444",
  },
  {
    id: 5,
    title: "Kasol",
    subtitle: "Mini Israel of India",
    description: "Parvati Valley camping, Kheerganga trek, riverside bliss and Israeli cafes.",
    image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80",
    stays: "43,675",
    duration: "2-4 Days",
    price: "₹5,999",
    rating: 4.6,
    tag: "Budget Pick",
    tagColor: "#06B6D4",
  },
  {
    id: 6,
    title: "Chamba",
    subtitle: "Land of Temples",
    description: "Ancient temples, traditional art, Ravi River and authentic Himachali culture off the beaten path.",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80",
    stays: "2,345",
    duration: "2-3 Days",
    price: "₹6,499",
    rating: 4.5,
    tag: "Hidden Gem",
    tagColor: "#10B981",
  },
];

export default function TourismPage() {
  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #05065b 0%, #0a0c8a 50%, #ec489920 100%)" }}
      >
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80"
          alt="Himalayan travel"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium border border-white/20 bg-white/10 backdrop-blur-sm">
            ✈️ &nbsp;{COMPANY.name} Tour & Travel Division
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Explore the{" "}
            <span style={{ color: "#EC4899" }}>Himalayas</span>{" "}
            with Us
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Curated travel experiences across Himachal Pradesh & Ladakh. From snow-capped peaks to serene valleys — we make every journey unforgettable.
          </p>
          <div className="flex flex-wrap gap-6 justify-center text-white/70 text-sm">
            <div className="flex items-center gap-2"><Users size={16} /> 10,000+ Happy Travellers</div>
            <div className="flex items-center gap-2"><Star size={16} className="text-yellow-400" /> 4.8/5 Rating</div>
            <div className="flex items-center gap-2"><MapPin size={16} /> 6 Destinations</div>
          </div>
        </div>
      </section>

      {/* ── DESTINATIONS GRID ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-badge">OUR DESTINATIONS</span>
            <h2 className="text-4xl font-extrabold mt-2 mb-4" style={{ color: "#05065b" }}>
              Choose Your Adventure
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Six handpicked Himalayan destinations, each with personalised packages to match your budget, travel style and timeline.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <Link key={dest.id} href={`/services/tourism/${dest.id}`}
                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {/* Tag badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: dest.tagColor }}>
                    {dest.tag}
                  </div>
                  {/* Rating */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-white text-xs font-semibold">{dest.rating}</span>
                  </div>
                  {/* Price overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div>
                      <div className="text-white font-extrabold text-lg">{dest.title}</div>
                      <div className="text-white/80 text-xs">{dest.subtitle}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white text-xs opacity-70">From</div>
                      <div className="font-bold text-sm" style={{ color: "#EC4899" }}>{dest.price}</div>
                    </div>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5">
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{dest.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Clock size={12} /> {dest.duration}</span>
                      <span className="flex items-center gap-1"><Users size={12} /> {dest.stays}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-semibold" style={{ color: "#EC4899" }}>
                      View <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY BOOK WITH US ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold" style={{ color: "#05065b" }}>Why Book with {COMPANY.name}?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🗺️", title: "Expert Local Guides", desc: "Our guides know every trail, monastery and hidden gem across Himachal & Ladakh." },
              { icon: "💰", title: "Best Price Guarantee", desc: "We match any lower price. Budget to luxury — we have packages for every wallet." },
              { icon: "🏨", title: "Curated Stays", desc: "From cozy homestays to premium resorts — every accommodation is handpicked." },
              { icon: "📞", title: "24/7 Support", desc: "Our travel experts are available round the clock throughout your journey." },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-base mb-2" style={{ color: "#05065b" }}>{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 navy-section">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="text-5xl mb-4">✈️</div>
          <h2 className="text-4xl font-extrabold text-white mb-4">Ready to Explore?</h2>
          <p className="text-white/70 text-lg mb-8">
            Contact our travel experts to customise your perfect Himalayan itinerary.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg, #EC4899, #be185d)" }}
          >
            Plan My Trip <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}
