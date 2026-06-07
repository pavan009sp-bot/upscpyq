"use client";

import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Brain,
  ChevronRight,
} from "lucide-react";
import Button from "./Button";

const navLinks = [
  { label: "PYQs", href: "/dashboard/pyq" },
  { label: "Tests", href: "/dashboard/tests" },
  { label: "Current Affairs", href: "/dashboard/current-affairs" },
  { label: "Daily Quiz", href: "/dashboard/quiz" },
  { label: "Analytics", href: "/dashboard/analytics" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(10, 15, 30, 0.85)"
            : "rgba(10, 15, 30, 0.4)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: scrolled
            ? "1px solid rgba(99, 102, 241, 0.15)"
            : "1px solid transparent",
        }}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2.5 group">
              <div
                className="flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-300 group-hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #FF9933 0%, #ff6b00 100%)",
                  boxShadow: "0 0 20px rgba(255, 153, 51, 0.3)",
                }}
              >
                <Brain size={20} color="#fff" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-lg font-bold tracking-tight leading-none"
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    color: "var(--white)",
                  }}
                >
                  UPSC{" "}
                  <span style={{ color: "var(--saffron-500)" }}>DNA</span>
                </span>
                <span
                  className="text-[0.6rem] font-medium tracking-widest uppercase leading-none mt-0.5"
                  style={{ color: "var(--gray-500)" }}
                >
                  Train for Uncertainty
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="nav-link"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <Button variant="ghost" size="sm" href="/login">
                Log In
              </Button>
              <Button variant="primary" size="sm" href="/signup">
                Start Free
                <ChevronRight size={14} />
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-colors"
              style={{ color: "var(--white)" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Drawer */}
          <div
            className="absolute top-0 right-0 w-80 max-w-[85vw] h-full flex flex-col animate-slide-in-right"
            style={{
              background: "var(--navy-900)",
              borderLeft: "1px solid rgba(99, 102, 241, 0.15)",
            }}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-5 border-b"
              style={{ borderColor: "rgba(99, 102, 241, 0.1)" }}
            >
              <span
                className="text-lg font-bold"
                style={{
                  fontFamily: "Outfit, sans-serif",
                  color: "var(--white)",
                }}
              >
                UPSC <span style={{ color: "var(--saffron-500)" }}>DNA</span>
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-9 h-9 rounded-lg"
                style={{ color: "var(--gray-300)" }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="flex flex-col p-5 gap-1 flex-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between py-3 px-4 rounded-lg text-sm font-medium transition-colors"
                  style={{ color: "var(--gray-300)" }}
                  onClick={() => setMobileOpen(false)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(99, 102, 241, 0.08)";
                    e.currentTarget.style.color = "var(--white)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--gray-300)";
                  }}
                >
                  {link.label}
                  <ChevronRight size={16} />
                </a>
              ))}
            </div>

            {/* Drawer CTAs */}
            <div className="p-5 flex flex-col gap-3 border-t"
              style={{ borderColor: "rgba(99, 102, 241, 0.1)" }}
            >
              <Button variant="primary" href="/signup" className="w-full justify-center">
                Start Free
              </Button>
              <Button variant="secondary" href="/login" className="w-full justify-center">
                Log In
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Spacer to prevent content from going under fixed nav */}
      <div className="h-16 md:h-18" />
    </>
  );
}
