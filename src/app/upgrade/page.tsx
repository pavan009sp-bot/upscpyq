"use client";

import React, { useState } from "react";
import {
  Zap,
  Check,
  X,
  Shield,
  Flame,
  Brain,
  Star,
  ArrowRight,
  BookOpen,
  BarChart3,
  Trophy,
  MessageCircle,
  Newspaper,
  Image,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Get started with core features",
    color: "rgba(99,102,241,0.15)",
    borderColor: "rgba(99,102,241,0.2)",
    accentColor: "#a5b4fc",
    features: [
      { text: "500 PYQs across all exams", included: true },
      { text: "3 tests per month", included: true },
      { text: "Daily quiz access", included: true },
      { text: "Basic analytics", included: true },
      { text: "5 revision posters", included: true },
      { text: "3 current affairs articles/day", included: true },
      { text: "Elimination Drills (2/month)", included: true },
      { text: "Uncertainty Drills", included: false },
      { text: "Full-length mock tests", included: false },
      { text: "Deep behavioral analytics", included: false },
      { text: "AI-personalized recommendations", included: false },
      { text: "All revision posters + downloads", included: false },
      { text: "Telegram daily digest", included: false },
      { text: "Priority support", included: false },
    ],
    cta: "Current Plan",
    ctaDisabled: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹399",
    period: "per month",
    annualPrice: "₹299",
    description: "Everything you need to crack UPSC",
    color: "linear-gradient(135deg, rgba(255,153,51,0.12), rgba(99,102,241,0.08))",
    borderColor: "rgba(255,153,51,0.35)",
    accentColor: "var(--saffron-400)",
    popular: true,
    features: [
      { text: "50,000+ PYQs across all exams", included: true },
      { text: "Unlimited tests", included: true },
      { text: "Daily quiz access", included: true },
      { text: "Full behavioral analytics", included: true },
      { text: "All revision posters + downloads", included: true },
      { text: "Full current affairs archive", included: true },
      { text: "Unlimited Elimination Drills", included: true },
      { text: "Unlimited Uncertainty Drills", included: true },
      { text: "Full-length mock tests (4/month)", included: true },
      { text: "Deep behavioral analytics", included: true },
      { text: "AI-personalized recommendations", included: true },
      { text: "Telegram daily digest", included: true },
      { text: "Priority support (24h)", included: true },
      { text: "Early access to new features", included: true },
    ],
    cta: "Start Pro — ₹399/mo",
    ctaDisabled: false,
  },
  {
    id: "annual",
    name: "Pro Annual",
    price: "₹2,999",
    period: "per year",
    monthlyEquiv: "₹250/month",
    description: "Best value — save 37%",
    color: "rgba(139,92,246,0.12)",
    borderColor: "rgba(139,92,246,0.3)",
    accentColor: "#c4b5fd",
    features: [
      { text: "Everything in Pro", included: true },
      { text: "37% savings vs monthly", included: true },
      { text: "Priority queue for new tests", included: true },
      { text: "Yearly performance report", included: true },
      { text: "1-on-1 strategy session (1/year)", included: true },
    ],
    cta: "Start Annual — ₹2,999/yr",
    ctaDisabled: false,
  },
];

const FAQS = [
  {
    q: "Can I cancel anytime?",
    a: "Yes. You can cancel your subscription anytime from the Settings page. Your access continues until the end of the billing period.",
  },
  {
    q: "Will my progress be saved if I downgrade?",
    a: "Yes. All your question history, bookmarks, and analytics data are saved permanently regardless of your plan.",
  },
  {
    q: "What payment methods are accepted?",
    a: "UPI, credit/debit cards, net banking, and Razorpay wallet are all supported.",
  },
  {
    q: "Is there a student discount?",
    a: "We offer a 20% discount for verified college students. Contact us with your student ID at support@upscdna.in.",
  },
  {
    q: "How is Pro different from other platforms?",
    a: "UPSC DNA focuses on uncertainty training — not just question banks. Our elimination logic, trap detection, and behavioral analytics are unique to this platform.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: "1px solid rgba(99,102,241,0.12)" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4 text-left"
        style={{ background: open ? "rgba(99,102,241,0.06)" : "transparent" }}
      >
        <span className="text-sm font-medium" style={{ color: "var(--white)" }}>{q}</span>
        {open ? <ChevronUp size={16} style={{ color: "var(--gray-500)" }} /> : <ChevronDown size={16} style={{ color: "var(--gray-500)" }} />}
      </button>
      {open && (
        <div className="px-5 pb-4">
          <p className="text-sm leading-relaxed" style={{ color: "var(--gray-300)" }}>{a}</p>
        </div>
      )}
    </div>
  );
}

export default function UpgradePage() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
          style={{ background: "rgba(255,153,51,0.12)", color: "var(--saffron-400)", border: "1px solid rgba(255,153,51,0.25)" }}
        >
          <Zap size={12} />
          Upgrade Your Preparation
        </div>
        <h1
          className="text-3xl md:text-4xl font-bold mb-3"
          style={{ fontFamily: "Outfit", color: "var(--white)" }}
        >
          Train for Uncertainty.<br />
          <span style={{ color: "var(--saffron-400)" }}>Without Limits.</span>
        </h1>
        <p className="text-sm md:text-base max-w-xl mx-auto" style={{ color: "var(--gray-300)" }}>
          Unlock 50,000+ PYQs, unlimited tests, deep behavioral analytics, and AI-powered recommendations designed for serious aspirants.
        </p>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <span className="text-sm" style={{ color: billing === "monthly" ? "var(--white)" : "var(--gray-500)" }}>Monthly</span>
          <button
            onClick={() => setBilling(billing === "monthly" ? "annual" : "monthly")}
            className="relative w-12 h-6 rounded-full transition-colors"
            style={{ background: billing === "annual" ? "var(--saffron-500)" : "rgba(99,102,241,0.2)" }}
          >
            <span
              className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform"
              style={{ transform: billing === "annual" ? "translateX(24px)" : "translateX(0)" }}
            />
          </button>
          <span className="text-sm" style={{ color: billing === "annual" ? "var(--white)" : "var(--gray-500)" }}>
            Annual{" "}
            <span
              className="text-xs font-bold px-1.5 py-0.5 rounded"
              style={{ background: "rgba(16,185,129,0.15)", color: "#6ee7b7" }}
            >
              Save 37%
            </span>
          </span>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className="flex flex-col rounded-2xl p-6 relative"
            style={{
              background: plan.color,
              border: `1px solid ${plan.borderColor}`,
            }}
          >
            {plan.popular && (
              <div
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
                style={{ background: "var(--saffron-500)", color: "#fff" }}
              >
                Most Popular
              </div>
            )}

            <div className="mb-5">
              <h3 className="text-base font-bold mb-1" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
                {plan.name}
              </h3>
              <p className="text-xs mb-4" style={{ color: "var(--gray-500)" }}>{plan.description}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black" style={{ fontFamily: "Outfit", color: plan.accentColor }}>
                  {billing === "annual" && plan.id === "pro" ? plan.annualPrice : plan.price}
                </span>
                <span className="text-xs" style={{ color: "var(--gray-500)" }}>
                  {billing === "annual" && plan.id === "pro" ? "/mo (billed annually)" : plan.period}
                </span>
              </div>
              {plan.monthlyEquiv && billing === "monthly" && (
                <p className="text-xs mt-1" style={{ color: "#6ee7b7" }}>Switch to annual: save ₹1,789/year</p>
              )}
            </div>

            {/* CTA */}
            <button
              disabled={plan.ctaDisabled}
              className={plan.ctaDisabled ? "px-4 py-2.5 rounded-xl text-sm font-medium mb-5 opacity-40 cursor-default" : "btn-primary mb-5"}
              style={plan.ctaDisabled ? { background: "rgba(99,102,241,0.1)", color: "var(--gray-300)", border: "1px solid rgba(99,102,241,0.2)" } : {}}
            >
              {plan.cta}
              {!plan.ctaDisabled && <ArrowRight size={14} />}
            </button>

            {/* Features */}
            <div className="flex flex-col gap-2.5">
              {plan.features.map((f, i) => (
                <div key={i} className="flex items-start gap-2">
                  {f.included
                    ? <Check size={14} className="flex-shrink-0 mt-0.5" style={{ color: "#6ee7b7" }} />
                    : <X size={14} className="flex-shrink-0 mt-0.5" style={{ color: "rgba(99,102,241,0.25)" }} />
                  }
                  <span
                    className="text-xs leading-relaxed"
                    style={{ color: f.included ? "var(--gray-300)" : "rgba(100,116,139,0.6)" }}
                  >
                    {f.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Social proof */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14 p-5 rounded-2xl text-center"
        style={{ background: "rgba(13,27,62,0.4)", border: "1px solid rgba(99,102,241,0.08)" }}
      >
        {[
          { val: "25,000+", label: "Active Aspirants", icon: <Trophy size={18} /> },
          { val: "50,000+", label: "PYQs in Database", icon: <BookOpen size={18} /> },
          { val: "4.8★", label: "Average Rating", icon: <Star size={18} /> },
          { val: "98%", label: "User Satisfaction", icon: <Shield size={18} /> },
        ].map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-1">
            <div style={{ color: "var(--saffron-400)" }}>{s.icon}</div>
            <p className="text-xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>{s.val}</p>
            <p className="text-xs" style={{ color: "var(--gray-500)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-center mb-6" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
          Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-3 max-w-2xl mx-auto">
          {FAQS.map((faq) => (
            <FAQItem key={faq.q} {...faq} />
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div
        className="text-center p-10 rounded-2xl"
        style={{ background: "linear-gradient(135deg, rgba(255,153,51,0.08), rgba(99,102,241,0.06))", border: "1px solid rgba(255,153,51,0.15)" }}
      >
        <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
          Ready to train for uncertainty?
        </h3>
        <p className="text-sm mb-5" style={{ color: "var(--gray-300)" }}>
          Join 25,000+ aspirants who chose analytical preparation over blind memorization.
        </p>
        <button className="btn-primary">
          <Zap size={16} />
          Start Pro — ₹399/month
        </button>
        <p className="text-xs mt-3" style={{ color: "var(--gray-500)" }}>
          Cancel anytime. No questions asked.
        </p>
      </div>
    </div>
  );
}
