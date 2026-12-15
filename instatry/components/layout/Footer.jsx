"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
  };

  const productLinks = [
    { label: "Virtual Try-On", href: "/instatry/try-on" },
    { label: "AI Fashion Assistant", href: "/instatry/assistant" },
    { label: "Collections", href: "/instatry/collections" },
  ];

  const companyLinks = [
    { label: "About Us", href: "#about" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Contact", href: "#contact" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Refund Policy", href: "#" },
  ];

  return (
    <footer className="bg-[#070709] border-t border-white/5 pt-16 pb-10 text-gray-400" id="contact">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Contact Cards Header */}
        <div className="space-y-6">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-white">
              Let&apos;s talk fashion<br />&amp; technology.
            </h2>
            <p className="text-xs text-gray-400 mt-2">
              Have a question, suggestion or collaboration idea? We&apos;d love to hear from you.
            </p>
          </div>

          {/* 3 Contact Pill Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Card 1: Email */}
            <div className="bg-[#101015] border border-white/10 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">Email Us</p>
                <p className="text-xs font-semibold text-white truncate">parmarkrunal1805@gmail.com</p>
              </div>
            </div>

            {/* Card 2: Social */}
            <div className="bg-[#101015] border border-white/10 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-brand-red font-medium">Follow Us</p>
                <div className="flex items-center gap-2 text-xs font-semibold text-white truncate">
                  <a
                    href="https://github.com/KRUMER2023"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-red transition-colors"
                  >
                    GitHub
                  </a>
                  <span className="text-gray-500">•</span>
                  <a
                    href="https://www.linkedin.com/in/krunal-point/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-red transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3: Location */}
            <div className="bg-[#101015] border border-white/10 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                  <path
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">Location</p>
                <p className="text-xs font-semibold text-white truncate">India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Columns & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8 border-t border-white/5">
          {/* Logo & Mission */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-crimson to-brand-red flex items-center justify-center text-white">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
              </span>
              <span className="text-lg font-bold text-white tracking-wider">INSTATRY</span>
            </div>
            <p className="text-xs text-gray-400 max-w-xs">
              AI-powered fashion, made personal.
            </p>
          </div>

          {/* Links: Product */}
          <div className="md:col-span-2 space-y-2.5">
            <p className="text-xs font-bold text-white uppercase tracking-wider">Product</p>
            <ul className="space-y-1.5 text-xs text-gray-400">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Company */}
          <div className="md:col-span-2 space-y-2.5">
            <p className="text-xs font-bold text-white uppercase tracking-wider">Company</p>
            <ul className="space-y-1.5 text-xs text-gray-400">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Legal */}
          <div className="md:col-span-2 space-y-2.5">
            <p className="text-xs font-bold text-white uppercase tracking-wider">Legal</p>
            <ul className="space-y-1.5 text-xs text-gray-400">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscribe (UI-only placeholder per requirements) */}
          <div className="md:col-span-2 space-y-2.5">
            <p className="text-xs font-bold text-white uppercase tracking-wider">Stay Updated</p>
            <p className="text-[11px] text-gray-400">
              Subscribe to get fashion &amp; AI updates straight to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex items-center rounded-xl bg-[#121217] border border-white/10 p-1">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent border-0 text-xs px-2.5 py-1 text-white placeholder-gray-500 focus:ring-0 focus:outline-none"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-lg bg-brand-red text-white flex items-center justify-center hover:bg-brand-crimson transition flex-shrink-0 cursor-pointer"
                aria-label="Subscribe to newsletter"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Copyright Notice */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <p>© 2026 InstaTry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
