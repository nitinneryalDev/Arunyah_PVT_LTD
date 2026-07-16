"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, LogIn } from "lucide-react";
import { COMPANY } from "@/config/company";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    hasDropdown: true,
    dropdownItems: [
      { label: "Agriculture", href: "/services/agriculture" },
      { label: "Construction", href: "/services/construction" },
      { label: "Dairy Farm", href: "/services/dairy" },
      { label: "Tour & Travel", href: "/services/tourism" },
      { label: "Education", href: "/services/education" },
      { label: "IT Services", href: "/services/itservices" },
      { label: "Logistics", href: "/services/logistics" },
      { label: "Real Estate", href: "/services/realestate" },
      { label: "Import/Export", href: "/services/importexport" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-white border-b border-gray-100/50"
      }`}
    >
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#05065b] via-[#e18132] to-[#05065b]" />

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="text-2xl font-black tracking-wider text-[#e18132] group-hover:opacity-90 transition-opacity">
              {COMPANY.name}
            </span>
            <span className="hidden sm:block text-[10px] font-bold text-[#05065b]/60 uppercase tracking-[0.2em] leading-none mt-1 border-l border-gray-300 pl-3">
              Enterprises
            </span>
          </Link>

          {/* ── Desktop Nav ── */}
          <ul className="hidden lg:flex items-center gap-1 text-sm font-semibold text-[#05065b]">
            {NAV_LINKS.map((link) =>
              link.hasDropdown ? (
                <li
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 px-4 py-2 rounded-full transition-colors ${
                      isActive(link.href)
                        ? "bg-[#e18132]/10 text-[#e18132]"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {link.label} <ChevronDown size={14} className="opacity-70 group-hover:rotate-180 transition-transform" />
                  </Link>

                  {/* Dropdown Menu */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-200 origin-top ${
                      servicesOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
                    }`}
                  >
                    <div className="py-2">
                      {link.dropdownItems?.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`block px-5 py-2.5 text-[13px] transition-colors ${
                            pathname === item.href
                              ? "bg-[#e18132]/10 text-[#e18132] font-bold"
                              : "text-gray-600 hover:bg-gray-50 hover:text-[#e18132] font-medium"
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`block px-4 py-2 rounded-full transition-colors ${
                      isActive(link.href)
                        ? "bg-[#e18132]/10 text-[#e18132]"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          {/* ── Login + Mobile Toggle ── */}
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-[#05065b] hover:bg-[#0a0c8a] transition-colors"
            >
              <LogIn size={15} /> Login
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-[#05065b] hover:bg-gray-50 rounded-md"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* ── Mobile Nav ── */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden bg-white ${
            isOpen ? "max-h-[80vh] border-t border-gray-100 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="py-4 space-y-1 font-semibold text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`block px-4 py-3 rounded-lg ${
                    isActive(link.href) ? "bg-[#e18132]/10 text-[#e18132]" : "text-[#05065b]"
                  }`}
                >
                  {link.label}
                </Link>
                {link.hasDropdown && (
                  <ul className="pl-6 pb-2 space-y-1">
                    {link.dropdownItems?.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`block px-4 py-2.5 rounded-lg text-sm ${
                            pathname === item.href
                              ? "text-[#e18132] bg-gray-50"
                              : "text-gray-500"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="px-4 pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white bg-[#05065b]"
              >
                <LogIn size={15} /> Login
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
