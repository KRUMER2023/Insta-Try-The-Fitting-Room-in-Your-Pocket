"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Show, UserButton } from "@clerk/nextjs";
import Button from "@/components/ui/Button";
import TopLeftLogo from "./TopLeftLogo";
import TopRightUserName from "./TopRightUserName";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home", active: true },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#08080A]/85 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <TopLeftLogo />

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`transition-colors py-1 relative ${
                link.active
                  ? "text-brand-red after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-brand-red"
                  : "hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Action Buttons */}
        <div className="flex items-center gap-3">
          <Show when="signed-out">
            <Link
              href="/sign-in"
              className="hidden sm:inline-flex px-5 py-2 text-sm font-semibold text-gray-300 hover:text-white rounded-full border border-white/10 hover:border-white/25 transition cursor-pointer"
              aria-label="Sign In"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="hidden sm:inline-flex px-5 py-2 text-sm font-semibold text-gray-300 hover:text-white rounded-full border border-white/10 hover:border-white/25 transition cursor-pointer"
              aria-label="Sign Up"
            >
              Sign Up
            </Link>

            <Button href="/sign-up" size="md" variant="primary">
              Get Started
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </Button>
          </Show>

          <Show when="signed-in">
            <div className="flex items-center gap-3">
              <TopRightUserName />
              <UserButton
                appearance={{
                  elements: {
                    avatarBox:
                      "w-9 h-9 ring-2 ring-brand-red/40 hover:ring-brand-red transition",
                  },
                }}
              />
            </div>
          </Show>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-gray-400 hover:text-white focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0c10] border-b border-white/10 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 text-sm font-medium ${
                link.active
                  ? "text-brand-red font-semibold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-white/10">
            <Show when="signed-out">
              <div className="flex flex-col gap-2">
                <Link
                  href="/sign-in"
                  className="w-full py-2.5 text-sm font-semibold text-gray-300 hover:text-white rounded-full border border-white/10 text-center block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="w-full py-2.5 text-sm font-semibold text-gray-300 hover:text-white rounded-full border border-white/10 text-center block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            </Show>

            <Show when="signed-in">
              <div className="flex items-center justify-between py-1 px-1">
                <TopRightUserName className="!block" />
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox:
                        "w-9 h-9 ring-2 ring-brand-red/40 hover:ring-brand-red transition",
                    },
                  }}
                />
              </div>
            </Show>
          </div>
        </div>
      )}
    </header>
  );
}
