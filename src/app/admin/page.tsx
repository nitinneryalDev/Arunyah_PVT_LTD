"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck, LayoutDashboard } from "lucide-react";
import { COMPANY } from "@/config/company";

const AUTH_KEY = "practice-admin-auth";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(AUTH_KEY) !== "true") {
      router.replace("/login");
    } else {
      setChecked(true);
    }
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    router.push("/login");
  };

  if (!checked) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-xl font-black tracking-wider text-[#e18132]">{COMPANY.name}</span>
            <span className="text-[10px] font-bold text-[#05065b]/60 uppercase tracking-[0.2em] border-l border-gray-300 pl-3">
              Admin
            </span>
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e18132]/10 text-[#e18132]">
          <ShieldCheck size={32} />
        </div>
        <h1 className="text-display-md mb-4 text-[#05065b]">Welcome back, Admin</h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-10">
          You&apos;re signed in to the {COMPANY.name} admin portal. The full dashboard — content, leads, and
          sector management — is coming soon.
        </p>
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-gray-200 bg-white text-gray-500 text-sm font-medium">
          <LayoutDashboard size={16} /> Dashboard modules in development
        </div>
      </main>
    </div>
  );
}
