"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Send, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { COMPANY } from "@/config/company";

// ── SVG Social Icons ────────────────────────────────────────────────────────
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2c2.717 0 3.056.01 4.122.06 1.065.049 1.79.217 2.428.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.248.637.416 1.363.465 2.428.048 1.067.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.049 1.065-.217 1.79-.465 2.428a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.637.248-1.363.416-2.428.465-1.067.048-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.049-1.79-.217-2.428-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.248-.637-.416-1.363-.465-2.428C2.01 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.049-1.065.217-1.79.465-2.428a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.637-.248 1.363-.416 2.428-.465C8.944 2.013 9.283 2 12 2zm0 2.16c-2.673 0-3.003.01-4.057.058-.975.045-1.504.207-1.857.344a3.342 3.342 0 00-1.168.762 3.342 3.342 0 00-.762 1.168c-.137.353-.299.882-.344 1.857-.048 1.054-.058 1.384-.058 4.057v.004c0 2.673.01 3.003.058 4.057.045.975.207 1.504.344 1.857a3.342 3.342 0 00.762 1.168 3.342 3.342 0 001.168.762c.353.137.882.299 1.857.344 1.054.048 1.384.058 4.057.058 2.673 0 3.003-.01 4.057-.058.975-.045 1.504-.207 1.857-.344a3.342 3.342 0 001.168-.762 3.342 3.342 0 00.762-1.168c.137-.353.299-.882.344-1.857.048-1.054.058-1.384.058-4.057 0-2.673-.01-3.003-.058-4.057-.045-.975-.207-1.504-.344-1.857a3.342 3.342 0 00-.762-1.168 3.342 3.342 0 00-1.168-.762c-.353-.137-.882-.299-1.857-.344-1.054-.048-1.384-.058-4.057-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 8.11a2.975 2.975 0 100-5.95 2.975 2.975 0 000 5.95zm3.173-8.835a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.054 10.054 0 01-3.127 1.184 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const SECTORS = [
  "Agriculture", "Construction", "Dairy Farm", "Tour & Travel",
  "Education", "IT Services", "Logistics", "Real Estate", "Import / Export",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    service: "",
    companyWebsite: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "We could not send your message right now.");
      }

      toast.success("Message sent! We'll get back to you within 24 hours.", { duration: 5000 });
      setForm({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        service: "",
        companyWebsite: "",
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "We could not send your message right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-gradient pt-32 pb-24">
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="relative mx-auto max-w-6xl px-6 text-center animate-fade-up">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-ui font-medium text-white backdrop-blur-sm">
            <Globe size={14} /> Get in Touch
          </div>
          <h1 className="text-display-xl text-white mb-6">
            Contact <span className="brand-gradient-text">Us</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/80 font-body">
            Have a question, partnership inquiry, or just want to say hello? Our team is ready to assist you across every time zone.
          </p>
        </div>
      </section>

      {/* ── CONTACT INFO CARDS ────────────────────────────────────────── */}
      <section className="relative z-10 container-content -mt-12">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Address */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white animate-fade-up delay-1">
            <CardContent className="p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e18132]/10">
                <MapPin size={24} className="text-[#e18132]" />
              </div>
              <h3 className="text-xl font-display font-bold text-[#05065b] mb-4">Our Offices</h3>
              <p className="font-ui font-semibold text-sm text-gray-900 mb-1">India HQ</p>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">{COMPANY.contact.addressIndia}</p>
              <div className="h-px bg-gray-100 my-4" />
              <p className="font-ui font-semibold text-sm text-gray-900 mb-1">Canada Office</p>
              <p className="text-sm text-gray-600 leading-relaxed">{COMPANY.contact.address}</p>
            </CardContent>
          </Card>

          {/* Phone */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white animate-fade-up delay-2">
            <CardContent className="p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e18132]/10">
                <Phone size={24} className="text-[#e18132]" />
              </div>
              <h3 className="text-xl font-display font-bold text-[#05065b] mb-4">Phone</h3>
              <p className="text-sm text-gray-500 mb-2 font-ui">Mon–Sat, 9 AM – 7 PM IST</p>
              <a href={`tel:${COMPANY.contact.phone}`} className="block text-lg font-bold text-gray-900 hover:text-[#e18132] transition-colors">
                {COMPANY.contact.phone}
              </a>
              <a href={`tel:${COMPANY.contact.phone2}`} className="block text-lg font-bold text-gray-900 hover:text-[#e18132] transition-colors mt-1">
                {COMPANY.contact.phone2}
              </a>
              <div className="h-px bg-gray-100 my-4" />
              <p className="text-sm text-gray-500 font-ui">WhatsApp available on primary number</p>
            </CardContent>
          </Card>

          {/* Email */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white animate-fade-up delay-3">
            <CardContent className="p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e18132]/10">
                <Mail size={24} className="text-[#e18132]" />
              </div>
              <h3 className="text-xl font-display font-bold text-[#05065b] mb-4">Email</h3>
              <p className="text-sm text-gray-500 mb-2 font-ui">We reply within 24 hours</p>
              <a href={`mailto:${COMPANY.contact.email}`} className="block text-base font-bold text-gray-900 hover:text-[#e18132] transition-colors">
                {COMPANY.contact.email}
              </a>
              <a href={`mailto:${COMPANY.contact.email2}`} className="block text-base font-bold text-gray-900 hover:text-[#e18132] transition-colors mt-1">
                {COMPANY.contact.email2}
              </a>
              <div className="h-px bg-gray-100 my-4" />
              <p className="text-sm text-gray-500 font-ui">For partnerships & investment inquiries</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ── FORM + SOCIALS ────────────────────────────────────────────── */}
      <section className="container-content py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Form */}
          <div className="lg:col-span-8 animate-fade-up delay-4">
            <span className="eyebrow">Send a Message</span>
            <h2 className="text-display-md mb-8 text-[#05065b]">Let&apos;s Start a Conversation</h2>
            
            <Card className="border-gray-100 shadow-sm">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="hidden" aria-hidden="true">
                    <Label htmlFor="companyWebsite">Company Website</Label>
                    <Input
                      id="companyWebsite"
                      name="companyWebsite"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.companyWebsite}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="font-ui font-semibold">Full Name *</Label>
                      <Input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} required className="bg-gray-50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-ui font-semibold">Email Address *</Label>
                      <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} required className="bg-gray-50" />
                    </div>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-ui font-semibold">Phone Number</Label>
                      <Input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className="bg-gray-50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service" className="font-ui font-semibold">Interested Service</Label>
                      <select
                        id="service" name="service" value={form.service} onChange={handleChange}
                        className="flex h-10 w-full rounded-md border border-input bg-gray-50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="">Select a service...</option>
                        {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="font-ui font-semibold">Subject</Label>
                    <Input id="subject" name="subject" value={form.subject} onChange={handleChange} className="bg-gray-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-ui font-semibold">Message *</Label>
                    <Textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} required className="bg-gray-50 resize-none" />
                  </div>
                  <Button type="submit" disabled={submitting} className="w-full sm:w-auto px-8 font-ui font-bold bg-[#e18132] hover:bg-[#c9712a]">
                    {submitting ? "Sending..." : "Send Message"} <Send size={16} className="ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Socials & Connect */}
          <div className="lg:col-span-4 space-y-6 animate-fade-up delay-5">
            <Card className="relative border-0 shadow-lg bg-[#05065b] text-white overflow-hidden">
              <div className="absolute inset-0 bg-dots opacity-20" />
              <CardContent className="p-8 relative z-10">
                <h3 className="text-2xl font-display font-bold mb-6">Connect With Us</h3>
                <p className="text-white/70 font-body text-sm mb-8">
                  Follow us on social media for the latest updates across all our business divisions.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <a href={COMPANY.social.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-[#e18132] transition-colors">
                    <FacebookIcon />
                    <span className="font-ui text-sm font-semibold">Facebook</span>
                  </a>
                  <a href={COMPANY.social.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-[#e18132] transition-colors">
                    <InstagramIcon />
                    <span className="font-ui text-sm font-semibold">Instagram</span>
                  </a>
                  <a href={COMPANY.social.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-[#e18132] transition-colors">
                    <LinkedInIcon />
                    <span className="font-ui text-sm font-semibold">LinkedIn</span>
                  </a>
                  <a href={COMPANY.social.twitter} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-[#e18132] transition-colors">
                    <TwitterIcon />
                    <span className="font-ui text-sm font-semibold">X (Twitter)</span>
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-100 shadow-sm bg-white">
              <CardContent className="p-8 text-center">
                <h4 className="font-display font-bold text-lg text-[#05065b] mb-2">Join Our Team</h4>
                <p className="text-sm text-gray-500 font-body mb-6">We are always looking for talented individuals to join our diverse sectors.</p>
                <a href={`mailto:careers@${COMPANY.name.toLowerCase()}enterprises.com`} className="text-[#e18132] font-ui font-semibold text-sm hover:underline">
                  careers@{COMPANY.name.toLowerCase()}enterprises.com
                </a>
              </CardContent>
            </Card>
          </div>

        </div>
      </section>
    </main>
  );
}
