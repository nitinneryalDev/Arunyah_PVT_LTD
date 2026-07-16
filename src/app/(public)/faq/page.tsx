"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, HelpCircle, ChevronRight, MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { COMPANY } from '@/config/company';

const FAQS = [
  {
    id: "q1",
    question: `What sectors does ${COMPANY.name} operate in?`,
    answer: `${COMPANY.name} is a diversified conglomerate with operations spanning core sectors including Agriculture, Construction, Dairy Farm, Tour & Travel, Education, IT Services, Logistics, Real Estate, and Import/Export. Each division is independently managed by domain experts while being supported by our central leadership team, enabling us to deliver specialised excellence at every level. Our multi-sector presence allows us to offer integrated solutions that no single-focus company can match.`,
    category: "General",
  },
  {
    id: "q2",
    question: `How can I get in touch with ${COMPANY.name}?`,
    answer: `You can reach us through multiple channels. Call us at ${COMPANY.contact.phone} or ${COMPANY.contact.phone2} (Mon–Sat, 9 AM – 7 PM IST). Email us at ${COMPANY.contact.email} for general inquiries or ${COMPANY.contact.email2} for direct correspondence with our leadership. You can also visit our India office in Shimla, HP, or use the contact form on our Contact page. We aim to respond to all inquiries within 24 business hours.`,
    category: "Contact",
  },
  {
    id: "q3",
    question: `Does ${COMPANY.name} offer international services?`,
    answer: `Yes. ${COMPANY.name} has a strong international presence anchored by our Canada office in Brampton, Ontario. Our Import/Export division actively facilitates cross-border trade across a growing network of countries. Our IT Services division serves clients globally with remote software development, consulting, and support. Additionally, our Travel division offers international tour packages with coordination across multiple continents. We are continuously expanding our global footprint.`,
    category: "International",
  },
  {
    id: "q4",
    question: `What makes ${COMPANY.name} different from other companies?`,
    answer: `${COMPANY.name} stands apart through three pillars: integration, integrity, and innovation. As a conglomerate, we leverage synergies across our divisions — for example, our logistics network supports our agriculture and dairy divisions, while our IT services power our real estate and education platforms. Our leadership team brings extensive combined experience, and we are deeply committed to sustainable and ethical business practices. We don't just deliver services; we build lasting relationships.`,
    category: "General",
  },
  {
    id: "q5",
    question: `How can I partner with or invest in ${COMPANY.name}?`,
    answer: `We welcome strategic partnerships and investment discussions. If you are interested in a business partnership, joint venture, or investment opportunity within any of our divisions, please reach out directly to our COO, ${COMPANY.leadership.coo.name}, at ${COMPANY.leadership.coo.phone}. Alternatively, email us at ${COMPANY.contact.email} with the subject line "Partnership / Investment Inquiry." We evaluate all proposals carefully and respond promptly to qualified inquiries.`,
    category: "Business",
  },
  {
    id: "q6",
    question: "Are dairy products from your farm available for retail purchase?",
    answer: `Yes. Our Dairy Farm division produces fresh milk, artisanal cheese, butter, probiotic yogurt, and curd daily. Products are available through our direct delivery network covering Shimla and surrounding areas. We maintain a strict cold chain and ISO-compliant quality control processes, ensuring every product is fresh, pure, and additive-free. For retail inquiries, bulk orders, or to become a distribution partner, please contact us via phone or the contact form on our website.`,
    category: "Dairy",
  },
  {
    id: "q7",
    question: "What types of real estate properties does PRACTICE handle?",
    answer: `Our Real Estate division covers the full spectrum of property types: residential apartments and villas, commercial office spaces and retail units, industrial and warehouse properties, and land parcels for development. We serve buyers, sellers, developers, and investors. Our services include property search and matching, legal and documentation support, property management, and investment advisory. We maintain an active, growing portfolio of listings and a strong track record of successful property transactions across North India.`,
    category: "Real Estate",
  },
  {
    id: "q8",
    question: `Does ${COMPANY.name} provide IT support for small businesses?`,
    answer: `Absolutely. Our IT Services division specifically designs scalable solutions for businesses of all sizes — from startups to large enterprises. For small and medium businesses, we offer affordable custom software development, mobile app creation, cloud migration, cybersecurity audits, and round-the-clock technical support packages. We understand that small businesses need robust technology without enterprise-level complexity or cost. Our dedicated team of tech experts will work closely with you to design a solution tailored to your budget and goals.`,
    category: "IT Services",
  },
];

export default function FAQPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(FAQS.map((f) => f.category)))];

  const filtered = useMemo(() => {
    return FAQS.filter((faq) => {
      const matchesSearch =
        query.trim() === "" ||
        faq.question.toLowerCase().includes(query.toLowerCase()) ||
        faq.answer.toLowerCase().includes(query.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || faq.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [query, activeCategory]);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#05065b] py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#e18132]/15 blur-3xl" />
          <div className="absolute -bottom-40 right-0 h-[400px] w-[400px] rounded-full bg-[#e18132]/10 blur-3xl" />
          {/* grid pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e18132]/30 bg-[#e18132]/10 px-4 py-2 text-sm text-[#e18132]"
          >
            <HelpCircle size={14} />
            Help Center
          </motion.div>

          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-[#e18132] to-[#f59e5c] bg-clip-text text-transparent">
              Questions
            </span>
          </motion.h1>

          <motion.p
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-lg text-blue-200/80"
          >
            Find answers to the most common questions about {COMPANY.name},
            our services, and how we can help you.
          </motion.p>

          {/* Search bar */}
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative mx-auto mt-10 max-w-lg"
          >
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="h-12 rounded-xl border-white/10 bg-white/10 pl-11 pr-4 text-white placeholder:text-blue-200/50 focus:border-[#e18132] focus:bg-white/15 focus:ring-[#e18132]/20"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-200/60 hover:text-white"
              >
                ✕
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* CATEGORY PILLS */}
      <section className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 py-4 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2 px-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#e18132] text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-[#e18132]/10 hover:text-[#e18132]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        {/* Result count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-[#05065b]">{filtered.length}</span>{" "}
            of{" "}
            <span className="font-semibold text-[#05065b]">{FAQS.length}</span>{" "}
            questions
            {query && (
              <span>
                {" "}
                for &ldquo;
                <span className="text-[#e18132]">{query}</span>&rdquo;
              </span>
            )}
          </p>
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-xs text-[#e18132] hover:underline"
            >
              Clear search
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key="faq-list"
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <Accordion className="space-y-4">
                {filtered.map((faq, i) => (
                  <motion.div
                    key={faq.id}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.4 }}
                  >
                    <AccordionItem
                      value={faq.id}
                      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                    >
                      <AccordionTrigger className="group px-6 py-5 text-left text-base font-semibold text-[#05065b] hover:no-underline [&[data-state=open]]:text-[#e18132]">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#e18132]/10 text-xs font-bold text-[#e18132] group-data-[state=open]:bg-[#e18132] group-data-[state=open]:text-white transition-colors">
                            Q
                          </span>
                          <span>{faq.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 pt-0">
                        <div className="ml-9 rounded-xl bg-gray-50 p-4">
                          <p className="text-sm leading-relaxed text-gray-600">{faq.answer}</p>
                        </div>
                        <div className="ml-9 mt-3">
                          <span className="rounded-full bg-[#05065b]/5 px-2.5 py-1 text-xs font-medium text-[#05065b]">
                            {faq.category}
                          </span>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </motion.div>
          ) : (
            <motion.div
              key="no-results"
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                <Search size={28} className="text-gray-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#05065b]">No results found</h3>
              <p className="text-sm text-gray-500">
                No questions match &ldquo;{query}&rdquo;. Try a different search term or{" "}
                <button
                  onClick={() => setQuery("")}
                  className="text-[#e18132] hover:underline"
                >
                  clear the search
                </button>
                .
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* STILL HAVE QUESTIONS CTA */}
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#05065b] to-[#0a0c8a] p-10 text-center shadow-2xl"
        >
          {/* decorative */}
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#e18132]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#e18132]/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#e18132]/20">
              <MessageCircle size={26} className="text-[#e18132]" />
            </div>
            <h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">
              Still Have Questions?
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-sm text-blue-200/80">
              Our team is happy to help. Reach out directly and we&apos;ll get
              back to you within 24 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#e18132] to-[#f59e5c] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#e18132]/30 hover:from-[#c9712a] hover:to-[#e18132] transition-all hover:scale-105"
              >
                Contact Us
                <ChevronRight size={16} />
              </a>
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="flex items-center gap-2 rounded-xl border border-white/20 px-8 py-5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                Email Directly
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
