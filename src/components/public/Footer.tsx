'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY } from '@/config/company';
import { SECTORS } from '@/lib/data';

// ─── Inline SVG social icons (brand icons removed from lucide-react v1+) ──────
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.632 5.905-5.632Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

// ─── Footer links ─────────────────────────────────────────────────────────────
const QUICK_LINKS = [
  { label: 'Home',         href: '/' },
  { label: 'About Us',     href: '/about' },
  { label: 'Our Services', href: '/services' },
  { label: 'Blog',         href: '/blog' },
  { label: 'Contact',      href: '/contact' },
];

const LEGAL_LINKS = [
  { label: 'Terms of Service', href: '/terms-conditions' },
  { label: 'Privacy Policy',   href: '/privacy-policy' },
  { label: 'FAQ',              href: '/faq' },
  { label: 'Sitemap',          href: '/sitemap' },
];

const SOCIAL = [
  { Icon: TwitterIcon,   href: COMPANY.social.twitter,   label: 'Twitter / X' },
  { Icon: FacebookIcon,  href: COMPANY.social.facebook,  label: 'Facebook' },
  { Icon: InstagramIcon, href: COMPANY.social.instagram, label: 'Instagram' },
  { Icon: LinkedinIcon,  href: COMPANY.social.linkedin,  label: 'LinkedIn' },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer className="bg-[#05065b] text-white relative overflow-hidden">

      {/* Background decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#e18132]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#0a0c8a]/60 blur-3xl pointer-events-none" />

      {/* ── Main content ── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ── Column 1: About ── */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-1"
          >
            <Link href="/" className="inline-flex items-baseline gap-2 mb-4 group">
              <span className="text-3xl font-black tracking-widest text-[#e18132] group-hover:opacity-90 transition-opacity">
                {COMPANY.name}
              </span>
            </Link>

            <p className="text-sm text-white/60 leading-relaxed mb-5">
              {COMPANY.description}
            </p>

            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${COMPANY.contact.phone}`}
                  className="flex items-start gap-2.5 text-white/60 hover:text-[#e18132] transition-colors group"
                >
                  <Phone className="w-4 h-4 text-[#e18132] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="block">{COMPANY.contact.phone}</span>
                    <span className="block">{COMPANY.contact.phone2}</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.contact.email}`}
                  className="flex items-start gap-2.5 text-white/60 hover:text-[#e18132] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-[#e18132] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="block break-all">{COMPANY.contact.email}</span>
                    <span className="block break-all">{COMPANY.contact.email2}</span>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/60">
                <MapPin className="w-4 h-4 text-[#e18132] mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block">{COMPANY.contact.address}</span>
                  <span className="block mt-1 text-white/40">{COMPANY.contact.addressIndia}</span>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* ── Column 2: Quick Links ── */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/90 mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#e18132] inline-block" />
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-[#e18132] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#e18132]/40 group-hover:bg-[#e18132] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Column 3: Our Sectors ── */}
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/90 mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#e18132] inline-block" />
              Our Sectors
            </h3>
            <ul className="space-y-2.5">
              {SECTORS.map((sector) => (
                <li key={sector.id}>
                  <Link
                    href={`/services/${sector.slug}`}
                    className="text-sm text-white/55 hover:text-[#e18132] transition-colors flex items-center gap-2 group"
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: sector.color }}
                    />
                    {sector.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Column 4: Legal + Social ── */}
          <motion.div
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/90 mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#e18132] inline-block" />
              Legal
            </h3>
            <ul className="space-y-2.5 mb-8">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-[#e18132] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#e18132]/40 group-hover:bg-[#e18132] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-sm font-bold uppercase tracking-widest text-white/90 mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#e18132] inline-block" />
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              {SOCIAL.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-[#e18132] hover:bg-[#e18132]/15 transition-all hover:scale-110"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Orange gradient divider ── */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#e18132] to-transparent opacity-40" />

      {/* ── Copyright bar ── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-white/40 text-center sm:text-left">
          © 2026{' '}
          <span className="font-semibold text-white/60">{COMPANY.fullName}</span>. All Rights Reserved.
        </p>
        {/* <p className="text-xs text-white/30">
          Built with ❤️ in India &amp; Canada
        </p> */}
      </div>
    </footer>
  );
}
