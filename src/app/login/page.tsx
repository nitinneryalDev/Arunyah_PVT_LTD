"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, Eye, EyeOff, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";
import { COMPANY } from "@/config/company";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "Admin@123";
const AUTH_KEY = "practice-admin-auth";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem(AUTH_KEY) === "true") {
      router.replace("/admin");
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      if (
        username.trim().toLowerCase() === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
      ) {
        sessionStorage.setItem(AUTH_KEY, "true");
        router.push("/admin");
      } else {
        setError("Invalid username or password. Please try again.");
        setSubmitting(false);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* ── Left — branding panel ─────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-navy-gradient items-center justify-center p-16">
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="absolute -top-32 -left-20 w-[420px] h-[420px] rounded-full opacity-20 float-anim pointer-events-none" style={{ background: "radial-gradient(circle, #e18132 0%, transparent 65%)" }} />
        <div className="absolute -bottom-32 -right-20 w-[420px] h-[420px] rounded-full opacity-10 float-anim pointer-events-none" style={{ background: "radial-gradient(circle, #ffffff 0%, transparent 65%)", animationDelay: "2s" }} />

        <div className="relative z-10 max-w-md text-white">
          <Link href="/" className="inline-flex items-center gap-3 mb-12">
            <span className="text-3xl font-black tracking-wider text-[#e18132]">
              {COMPANY.name}
            </span>
            <span className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em] leading-none mt-1 border-l border-white/30 pl-3">
              Enterprises
            </span>
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm mb-6">
            <ShieldCheck size={14} className="text-[#e18132]" /> Admin Portal
          </div>

          <h1 className="text-display-md text-white mb-4">
            Welcome back to <span className="brand-gradient-text">PRACTICE</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed">
            Sign in to manage content and operations across every division of the conglomerate — securely, in one place.
          </p>
        </div>
      </div>

      {/* ── Right — login form ────────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-10 text-center">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="text-2xl font-black tracking-wider text-[#e18132]">
                {COMPANY.name}
              </span>
            </Link>
          </div>

          <span className="eyebrow">Admin Portal</span>
          <h2 className="text-display-md mb-2 text-[#05065b]">Sign In</h2>
          <p className="text-gray-500 mb-8">
            Enter your credentials to access the admin dashboard.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm font-ui font-semibold text-gray-700">
                Username
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm text-gray-900 outline-none transition-colors focus:border-[#e18132] focus:bg-white focus:ring-2 focus:ring-[#e18132]/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-ui font-semibold text-gray-700">
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs font-medium text-[#e18132] hover:underline"
                  onClick={() => setError("Please contact your administrator to reset your password.")}
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-11 text-sm text-gray-900 outline-none transition-colors focus:border-[#e18132] focus:bg-white focus:ring-2 focus:ring-[#e18132]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-brand w-full justify-center disabled:opacity-60"
            >
              {submitting ? "Signing In..." : "Sign In"} <ArrowRight size={16} />
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-400">
            <Link href="/" className="font-medium text-[#05065b] hover:text-[#e18132] transition-colors">
              ← Back to website
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
