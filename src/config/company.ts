/**
 * ============================================================
 * COMPANY CONFIGURATION — SINGLE SOURCE OF TRUTH
 * Change company details here once; it updates everywhere.
 * ============================================================
 */

export const COMPANY = {
  name: "ARUNYAH",
  fullName: "ARUNYAH PVT LTD",
  tagline: "Building Tomorrow, Today",
  description:
    "A diversified conglomerate delivering excellence across Agriculture, Construction, Dairy, Tourism, Education, IT Services, Logistics, Real Estate, and Import/Export.",
  founded: "2024",
  experience: 15,

  contact: {
    phone: "+91 920-676-0006",
    phone2: "+91 647-354-2670",
    email: "arunyahenterprises@gmail.com",
    email2: "arunyahenterprises.in@gmail.com",
    address:
      "20 Trevino Crescent, Brampton, L6P1L9, Ontario, Canada",
    addressIndia:
      "Neryal's Place Tara Devi (Malog), Shimla, Himachal Pradesh, India — 171010",
  },

  social: {
    instagram: "https://www.instagram.com/ARUNYAHenterprises/",
    linkedin: "https://www.linkedin.com/company/ARUNYAH-enterprises-pvt",
    twitter: "https://www.instagram.com/ARUNYAHenterprises/",
    facebook: "https://www.instagram.com/ARUNYAHenterprises/",
  },

  leadership: {
    coo: {
      name: "Gaurav Kalia",
      role: "Chief Operating Officer (COO)",
      phone: "+91 647-354-2670",
    },
    cmo: {
      name: "Manmohan Singh",
      role: "Chief Marketing Officer (CMO)",
    },
  },

  highlights: [
    { title: "Proven Track Record", label: "Consistent, high-quality delivery" },
    { title: "Truly Diversified", label: "Thriving divisions under one name" },
    { title: "Delivered With Excellence", label: "A growing portfolio of success stories" },
    { title: "Clients Who Return", label: "Long-term partnerships built on trust" },
  ],
} as const;

/** Brand colors matching the existing app palette */
export const BRAND = {
  primary: "#e18132",   // Orange
  secondary: "#05065b", // Deep Navy
  primaryLight: "#f59e5c",
  secondaryLight: "#0a0c8a",
} as const;

/** Sector accent colors */
export const SECTOR_COLORS = {
  agriculture:  "#22C55E",
  construction: "#F59E0B",
  dairy:        "#3B82F6",
  tourism:      "#EC4899",
  education:    "#8B5CF6",
  itServices:   "#06B6D4",
  importExport: "#F97316",
  logistics:    "#EAB308",
  realEstate:   "#10B981",
} as const;
