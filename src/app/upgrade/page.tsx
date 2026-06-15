"use client";

import React, { useState } from "react";
import {
  Zap, Check, X, Shield, Star, ArrowRight,
  BookOpen, Trophy, ChevronDown, ChevronUp,
} from "lucide-react";

/* ── Design tokens (matching rest of site) ── */
const navy   = "#0a1628";
const orange = "#e8720c";
const white  = "#ffffff";
const gray50 = "#f8fafc";
const gray100 = "#f1f5f9";
const gray200 = "#e2e8f0";
const gray400 = "#94a3b8";
const gray500 = "#64748b";
const gray600 = "#475569";
const gray700 = "#334155";
const head   = "'Outfit', sans-serif";
const sans   = "'Inter', sans-serif";

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Get started with core features",
    bg: white,
    border: gray200,
    accentColor: gray500,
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
    bg: navy,
    border: orange,
    accentColor: orange,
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
    bg: white,
    border: gray200,
    accentColor: "#7c3aed",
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
  { q: "Can I cancel anytime?", a: "Yes. You can cancel your subscription anytime from the Settings page. Your access continues until the end of the billing period." },
  { q: "Will my progress be saved if I downgrade?", a: "Yes. All your question history, bookmarks, and analytics data are saved permanently regardless of your plan." },
  { q: "What payment methods are accepted?", a: "UPI, credit/debit cards, net banking, and Razorpay wallet are all supported." },
  { q: "Is there a student discount?", a: "We offer a 20% discount for verified college students. Contact us with your student ID at support@pyqonly.in." },
  { q: "How is Pro different from other platforms?", a: "PYQOnly focuses on uncertainty training — not just question banks. Our elimination logic, trap detection, and behavioral analytics are unique to this platform." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: `1px solid ${gray200}`, borderRadius: 12, overflow: "hidden", background: white }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "16px 20px", textAlign: "left", background: open ? gray50 : white, border: "none", cursor: "pointer" }}
      >
        <span style={{ fontFamily: sans, fontSize: "0.88rem", fontWeight: 600, color: navy }}>{q}</span>
        {open
          ? <ChevronUp size={16} style={{ color: gray500, flexShrink: 0 }} />
          : <ChevronDown size={16} style={{ color: gray500, flexShrink: 0 }} />}
      </button>
      {open && (
        <div style={{ padding: "0 20px 16px" }}>
          <p style={{ fontFamily: sans, fontSize: "0.84rem", color: gray600, lineHeight: 1.7, margin: 0 }}>{a}</p>
        </div>
      )}
    </div>
  );
}

export default function UpgradePage() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 48px", fontFamily: sans }}>

      {/* ── Header ── */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 14px", borderRadius: 999, background: "#fff7ed", border: "1px solid #fed7aa", marginBottom: 14 }}>
          <Zap size={12} color={orange} />
          <span style={{ fontFamily: sans, fontSize: "0.72rem", fontWeight: 600, color: orange }}>Upgrade Your Preparation</span>
        </div>
        <h1 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: navy, letterSpacing: "-0.02em", margin: "0 0 8px", lineHeight: 1.2 }}>
          Train for Uncertainty.<br />
          <span style={{ color: orange }}>Without Limits.</span>
        </h1>
        <p style={{ fontFamily: sans, fontSize: "0.9rem", color: gray500, maxWidth: 520, margin: "0 auto 20px", lineHeight: 1.7 }}>
          Unlock 50,000+ PYQs, unlimited tests, deep behavioral analytics, and AI-powered recommendations designed for serious aspirants.
        </p>

        {/* Billing toggle */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: gray100, borderRadius: 999, padding: "5px 6px" }}>
          <button
            onClick={() => setBilling("monthly")}
            style={{ padding: "6px 18px", borderRadius: 999, border: "none", cursor: "pointer", fontFamily: sans, fontWeight: 600, fontSize: "0.82rem", background: billing === "monthly" ? white : "transparent", color: billing === "monthly" ? navy : gray500, boxShadow: billing === "monthly" ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition: "all 0.2s" }}
          >Monthly</button>
          <button
            onClick={() => setBilling("annual")}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 18px", borderRadius: 999, border: "none", cursor: "pointer", fontFamily: sans, fontWeight: 600, fontSize: "0.82rem", background: billing === "annual" ? white : "transparent", color: billing === "annual" ? navy : gray500, boxShadow: billing === "annual" ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition: "all 0.2s" }}
          >
            Annual
            <span style={{ background: "#dcfce7", color: "#16a34a", fontSize: "0.65rem", fontWeight: 700, padding: "1px 7px", borderRadius: 999 }}>Save 37%</span>
          </button>
        </div>
      </div>

      {/* ── Plans Grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr 1fr", gap: 16, marginBottom: 48, alignItems: "start" }}>
        {PLANS.map((plan) => {
          const isDark = plan.id === "pro";
          const textMain = isDark ? white : navy;
          const textSub  = isDark ? "rgba(255,255,255,0.65)" : gray500;
          const textFeat = isDark ? "rgba(255,255,255,0.85)" : gray700;
          const checkColor = isDark ? "#6ee7b7" : "#16a34a";
          const xColor    = isDark ? "rgba(255,255,255,0.2)" : gray200;

          return (
            <div
              key={plan.id}
              style={{
                background: plan.bg,
                border: `1.5px solid ${plan.border}`,
                borderRadius: 16,
                padding: "24px 22px",
                position: "relative",
                boxShadow: isDark ? "0 12px 40px rgba(10,22,40,0.22)" : "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              {plan.popular && (
                <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: orange, color: white, fontFamily: sans, fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 999, whiteSpace: "nowrap" }}>
                  Most Popular
                </div>
              )}

              {/* Plan name & price */}
              <div style={{ marginBottom: 18 }}>
                <h3 style={{ fontFamily: head, fontWeight: 800, fontSize: "1.05rem", color: textMain, margin: "0 0 2px" }}>{plan.name}</h3>
                <p style={{ fontFamily: sans, fontSize: "0.78rem", color: textSub, margin: "0 0 14px" }}>{plan.description}</p>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontFamily: head, fontWeight: 900, fontSize: "2rem", color: plan.accentColor, lineHeight: 1 }}>
                    {billing === "annual" && plan.id === "pro" ? plan.annualPrice : plan.price}
                  </span>
                  <span style={{ fontFamily: sans, fontSize: "0.75rem", color: textSub }}>
                    {billing === "annual" && plan.id === "pro" ? "/mo (billed annually)" : plan.period}
                  </span>
                </div>
                {plan.monthlyEquiv && billing === "monthly" && (
                  <p style={{ fontFamily: sans, fontSize: "0.72rem", color: "#16a34a", margin: "4px 0 0" }}>Switch to annual: save ₹1,789/year</p>
                )}
              </div>

              {/* CTA button */}
              {plan.ctaDisabled ? (
                <button disabled style={{ width: "100%", padding: "10px 0", background: gray100, border: `1px solid ${gray200}`, borderRadius: 9, fontFamily: sans, fontWeight: 600, fontSize: "0.84rem", color: gray400, cursor: "not-allowed", marginBottom: 18 }}>
                  {plan.cta}
                </button>
              ) : (
                <button
                  style={{ width: "100%", padding: "11px 0", background: isDark ? orange : navy, border: "none", borderRadius: 9, fontFamily: sans, fontWeight: 700, fontSize: "0.84rem", color: white, cursor: "pointer", marginBottom: 18, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, boxShadow: isDark ? "0 4px 16px rgba(232,114,12,0.4)" : "0 4px 16px rgba(10,22,40,0.25)", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                >
                  {plan.cta} <ArrowRight size={14} />
                </button>
              )}

              {/* Features list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {plan.features.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                    {f.included
                      ? <Check size={13} style={{ color: checkColor, flexShrink: 0, marginTop: 2 }} />
                      : <X size={13} style={{ color: xColor, flexShrink: 0, marginTop: 2 }} />}
                    <span style={{ fontFamily: sans, fontSize: "0.78rem", color: f.included ? textFeat : textSub, lineHeight: 1.5 }}>
                      {f.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Social proof stats ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 48, background: white, border: `1px solid ${gray200}`, borderRadius: 16, padding: "20px 16px" }}>
        {[
          { val: "25,000+", label: "Active Aspirants", icon: <Trophy size={18} color={orange} /> },
          { val: "50,000+", label: "PYQs in Database", icon: <BookOpen size={18} color={orange} /> },
          { val: "4.8★",    label: "Average Rating",   icon: <Star size={18} color={orange} /> },
          { val: "98%",     label: "User Satisfaction", icon: <Shield size={18} color={orange} /> },
        ].map((s) => (
          <div key={s.label} style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            {s.icon}
            <p style={{ fontFamily: head, fontWeight: 800, fontSize: "1.4rem", color: navy, margin: 0, lineHeight: 1 }}>{s.val}</p>
            <p style={{ fontFamily: sans, fontSize: "0.74rem", color: gray500, margin: 0 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── FAQ ── */}
      <div style={{ marginBottom: 48 }}>
        <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "1.4rem", color: navy, textAlign: "center", letterSpacing: "-0.01em", margin: "0 0 24px" }}>
          Frequently Asked Questions
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 680, margin: "0 auto" }}>
          {FAQS.map((faq) => <FAQItem key={faq.q} {...faq} />)}
        </div>
      </div>

      {/* ── Bottom CTA ── */}
      <div style={{ textAlign: "center", padding: "36px 32px", background: navy, borderRadius: 16, boxShadow: "0 8px 32px rgba(10,22,40,0.18)" }}>
        <h3 style={{ fontFamily: head, fontWeight: 800, fontSize: "1.4rem", color: white, margin: "0 0 8px", letterSpacing: "-0.01em" }}>
          Ready to train for uncertainty?
        </h3>
        <p style={{ fontFamily: sans, fontSize: "0.88rem", color: "rgba(255,255,255,0.65)", margin: "0 0 22px", lineHeight: 1.7 }}>
          Join 25,000+ aspirants who chose analytical preparation over blind memorization.
        </p>
        <button
          style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 28px", background: orange, color: white, fontFamily: sans, fontWeight: 700, fontSize: "0.9rem", borderRadius: 10, border: "none", cursor: "pointer", boxShadow: "0 6px 22px rgba(232,114,12,0.42)", transition: "all 0.2s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#f97316"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = orange; }}
        >
          <Zap size={16} /> Start Pro — ₹399/month
        </button>
        <p style={{ fontFamily: sans, fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", margin: "12px 0 0" }}>
          Cancel anytime. No questions asked.
        </p>
      </div>
    </div>
  );
}
