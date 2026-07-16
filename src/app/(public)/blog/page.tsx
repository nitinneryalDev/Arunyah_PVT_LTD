'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Clock, User, Mail, ArrowRight, Rss } from 'lucide-react';
import { COMPANY } from '@/config/company';

// ─── Animation Variants ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// ─── Blog Data ─────────────────────────────────────────────────────────────────
const BLOGS = [
  {
    id: 1,
    date: '2023-11-28',
    title: 'The Future of Warehouse Automation',
    desc: 'Discover the latest trends in warehouse automation and how they are revolutionizing supply chain management. Learn about robotics and AI benefits.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    author: 'Gaurav Choudary',
    category: 'Logistics',
    readTime: '5 min',
  },
  {
    id: 2,
    date: '2024-01-15',
    title: 'Global Logistics: Challenges & Opportunities',
    desc: 'Explore the challenges and opportunities in global logistics. We delve into the impact of e-commerce on supply chain management.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80',
    author: 'Satyam Ansari',
    category: 'Logistics',
    readTime: '7 min',
  },
  {
    id: 3,
    date: '2024-12-23',
    title: 'Dairy Products in Our Diet',
    desc: 'Dairy products are an essential part of a balanced diet, providing vital nutrients such as calcium, protein, and vitamins.',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&q=80',
    author: 'Rajat Mahajan',
    category: 'Dairy',
    readTime: '4 min',
  },
  {
    id: 4,
    date: '2024-01-15',
    title: 'IT Trends Shaping the Future',
    desc: 'IT is rapidly evolving with AI/ML, cloud computing, and 5G driving innovation. Cybersecurity threats are increasing.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    author: 'Sabhya Thapa',
    category: 'Technology',
    readTime: '6 min',
  },
  {
    id: 5,
    date: '2024-12-23',
    title: 'Sustainable Packaging Solutions',
    desc: 'Packaging is more than just a container. Sustainable packaging options are gaining importance as consumers prioritize eco-friendly choices.',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80',
    author: 'Rahul Kapalta',
    category: 'Sustainability',
    readTime: '5 min',
  },
  {
    id: 6,
    date: '2024-12-23',
    title: 'Cultivating the Future of Food',
    desc: 'Agro farming, a sustainable approach to agriculture, focuses on integrating agricultural practices with ecological principles.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
    author: 'Dinesh',
    category: 'Agriculture',
    readTime: '5 min',
  },
];

const CATEGORIES = ['All', 'Logistics', 'Technology', 'Agriculture', 'Dairy', 'Sustainability'];

const CATEGORY_COLORS: Record<string, string> = {
  Logistics: '#EAB308',
  Technology: '#06B6D4',
  Agriculture: '#22C55E',
  Dairy: '#3B82F6',
  Sustainability: '#10B981',
  All: '#e18132',
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [email, setEmail] = useState('');
  const gridRef = useRef(null);
  const newsletterRef = useRef(null);

  const gridInView = useInView(gridRef, { once: true, margin: '-80px' });
  const newsletterInView = useInView(newsletterRef, { once: true, margin: '-80px' });

  const filteredBlogs =
    activeCategory === 'All'
      ? BLOGS
      : BLOGS.filter((b) => b.category === activeCategory);

  return (
    <main className="overflow-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[380px] flex items-center bg-[#05065b] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-[#e18132]/8 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#e18132]/5 rounded-full translate-y-1/2 -translate-x-1/3" />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'radial-gradient(circle, #e18132 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <nav className="flex items-center gap-2 text-sm text-white/60 mb-6">
              <Link href="/" className="hover:text-[#e18132] transition-colors">Home</Link>
              <ChevronRight size={14} />
              <span className="text-[#e18132] font-medium">Blog</span>
            </nav>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#e18132]/20 flex items-center justify-center">
                <Rss size={20} className="text-[#e18132]" />
              </div>
              <span className="text-[#e18132] text-sm font-semibold uppercase tracking-wider">
                Latest Articles
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white leading-none mb-6">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e18132] to-[#f59e5c]">
                Blog
              </span>
            </h1>
            <p className="text-xl text-white/70 max-w-xl leading-relaxed">
              Insights, stories, and expertise from across our sectors — curated for curious minds.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── CATEGORY FILTERS ─────────────────────────────────────────────── */}
      <section className="py-10 bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-none pb-1">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              const color = CATEGORY_COLORS[cat] || '#e18132';
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
                  style={
                    isActive
                      ? { backgroundColor: color, color: '#fff', boxShadow: `0 4px 14px ${color}40` }
                      : { backgroundColor: color + '15', color: color }
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BLOG GRID ────────────────────────────────────────────────────── */}
      <section ref={gridRef} className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={stagger}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
            >
              {filteredBlogs.map((blog) => {
                const catColor = CATEGORY_COLORS[blog.category] || '#e18132';
                return (
                  <motion.article
                    key={blog.id}
                    variants={fadeUp}
                    className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 relative"
                  >
                    {/* Orange bottom border on hover */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e18132] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />

                    {/* Cover Image */}
                    <Link href={`/blog/${blog.id}`} className="block relative h-48 overflow-hidden">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      {/* Category badge on image */}
                      <span
                        className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: catColor }}
                      >
                        {blog.category}
                      </span>
                    </Link>

                    {/* Content */}
                    <div className="p-6">
                      <Link href={`/blog/${blog.id}`}>
                        <h3 className="text-lg font-bold text-[#05065b] mb-3 leading-tight group-hover:text-[#e18132] transition-colors line-clamp-2">
                          {blog.title}
                        </h3>
                      </Link>
                      <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3">
                        {blog.desc}
                      </p>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                            style={{ backgroundColor: catColor }}
                          >
                            {blog.author.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#05065b] leading-none">{blog.author}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{formatDate(blog.date)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Clock size={12} />
                          {blog.readTime} read
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filteredBlogs.length === 0 && (
            <motion.div
              animate={{ opacity: 1 }}
              className="text-center py-24 text-gray-400"
            >
              <p className="text-6xl mb-4">📭</p>
              <p className="text-xl font-semibold">No posts in this category yet.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────────────────────────── */}
      <section ref={newsletterRef} className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#e18132] via-[#d4722a] to-[#c96f1e]" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={newsletterInView ? 'visible' : 'hidden'}
          >
            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/20 flex items-center justify-center mb-6">
              <Mail size={28} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Stay Updated</h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Get the latest insights from {COMPANY.name} delivered to your inbox. No spam, just
              knowledge.
            </p>

            <form
              onSubmit={(e) => { e.preventDefault(); setEmail(''); }}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <div className="relative flex-1">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white text-gray-800 placeholder-gray-400 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-7 py-4 bg-[#05065b] text-white font-bold rounded-2xl hover:bg-[#0a0c8a] transition-all shadow-lg whitespace-nowrap"
              >
                Subscribe <ArrowRight size={16} />
              </button>
            </form>

            <p className="mt-4 text-white/60 text-xs">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
