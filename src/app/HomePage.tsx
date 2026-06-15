"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Brain, ArrowRight, Menu, X, Play,
  CheckCircle, AlertTriangle, BookOpen, ClipboardList,
  BarChart3, Zap, Target, Users, Clock, TrendingUp,
  Shield, Crosshair, ChevronRight, Search,
} from "lucide-react";

/* ─── Palette ─────────────────────────────────────────────────── */
const navy    = "#0a1628";
const navy2   = "#1a3a5c";
const orange  = "#e8720c";
const white   = "#ffffff";
const gray50  = "#f8fafc";
const gray100 = "#f1f5f9";
const gray200 = "#e2e8f0";
const gray500 = "#64748b";
const gray700 = "#334155";

/* ─── Typography ──────────────────────────────────────────────── */
const sans = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
const head = "'Outfit', 'Inter', sans-serif";

/* ─── Reusable section label pill ────────────────────────────── */
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center",
      fontFamily: sans, fontSize: "0.68rem", fontWeight: 700,
      letterSpacing: "0.08em", textTransform: "uppercase",
      color: orange, background: "#fff7ed",
      border: "1px solid #fed7aa", borderRadius: 100,
      padding: "5px 14px", marginBottom: 14,
    }}>{children}</div>
  );
}

/* ─── Orange divider line ─────────────────────────────────────── */
function Divider() {
  return <div style={{ width: 48, height: 3, background: orange, borderRadius: 2, marginBottom: 20 }} />;
}

/* ═══════════════════════════════════════
   NAVBAR
═══════════════════════════════════════ */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    { label: "Home",          href: "/" },
    { label: "About Us",      href: "#why" },
    { label: "Test Series",   href: "/dashboard/tests" },
    { label: "PYQs",          href: "/dashboard/pyq" },
    { label: "Topic Tests",   href: "/dashboard/tests" },
    { label: "CSAT",          href: "/dashboard" },
    { label: "Resources",     href: "#features" },
    { label: "For Aspirants", href: "#read" },
  ];

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: white,
      borderBottom: `1px solid ${scrolled ? gray200 : gray200}`,
      boxShadow: scrolled ? "0 1px 12px rgba(0,0,0,0.06)" : "none",
      transition: "box-shadow 0.3s",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>

        {/* Logo */}
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none", flexShrink: 0 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: `linear-gradient(135deg, #f97316, ${orange})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Brain size={16} color="#fff" strokeWidth={2.5} />
          </div>
          <div style={{ lineHeight: 1.15 }}>
            <div style={{ fontFamily: head, fontWeight: 700, fontSize: "1rem", color: navy, letterSpacing: "-0.01em" }}>
              UPSC <span style={{ color: orange }}>MINDSET</span>
            </div>
            <div style={{ fontFamily: sans, fontSize: "0.56rem", color: gray500, letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Train Your Mind. Handle Uncertainty.
            </div>
          </div>
        </a>

        {/* Nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {links.map(l => (
            <a key={l.label} href={l.href} style={{ fontFamily: sans, fontSize: "0.78rem", fontWeight: 500, color: gray700, textDecoration: "none", whiteSpace: "nowrap", transition: "color 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.color = orange)}
              onMouseLeave={e => (e.currentTarget.style.color = gray700)}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTAs */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <a href="/login" style={{ fontFamily: sans, fontSize: "0.78rem", fontWeight: 600, color: gray700, padding: "7px 16px", border: `1.5px solid ${gray200}`, borderRadius: 7, textDecoration: "none", transition: "all 0.18s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = orange; e.currentTarget.style.color = orange; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = gray200; e.currentTarget.style.color = gray700; }}>
            Login
          </a>
          <a href="/signup" style={{ fontFamily: sans, fontSize: "0.78rem", fontWeight: 700, color: white, padding: "8px 18px", background: orange, borderRadius: 7, textDecoration: "none", transition: "background 0.18s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = navy; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = orange; }}>
            Start Your Journey
          </a>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: white, borderTop: `1px solid ${gray200}`, padding: "12px 24px 20px" }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}
              style={{ display: "block", fontFamily: sans, fontSize: "0.88rem", color: gray700, padding: "10px 0", borderBottom: `1px solid ${gray100}`, textDecoration: "none" }}>
              {l.label}
            </a>
          ))}
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            <a href="/login" style={{ flex: 1, textAlign: "center", padding: "10px", border: `1.5px solid ${gray200}`, borderRadius: 7, fontFamily: sans, fontSize: "0.85rem", fontWeight: 600, color: gray700, textDecoration: "none" }}>Login</a>
            <a href="/signup" style={{ flex: 1, textAlign: "center", padding: "10px", background: orange, borderRadius: 7, fontFamily: sans, fontSize: "0.85rem", fontWeight: 700, color: white, textDecoration: "none" }}>Start Free</a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ═══════════════════════════════════════
   HERO
═══════════════════════════════════════ */
function Hero() {
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 80); }, []);

  const anim: React.CSSProperties = {
    opacity: vis ? 1 : 0,
    transform: vis ? "translateY(0)" : "translateY(20px)",
    transition: "opacity 0.65s ease, transform 0.65s ease",
  };

  const bullets = [
    "Unpredictable Papers",
    "Elimination Strategy",
    "2 Hours of Pressure",
    "Decision Making",
    "Tough Choices",
    "Emotional Stability",
  ];

  const subjects = ["INDIAN POLITY", "INDIAN ECONOMY", "INDIAN HISTORY", "GEOGRAPHY", "ENVIRONMENT", "ART & CULTURE", "CURRENT AFFAIRS"];

  return (
    <section style={{ background: white, paddingTop: 60, minHeight: "100svh", display: "flex", alignItems: "center" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "center", padding: "44px 0 36px" }}>

          {/* LEFT */}
          <div style={anim}>
            <Pill>Intelligence-Driven UPSC Preparation</Pill>

            <h1 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(2rem, 3.8vw, 3.2rem)", color: navy, lineHeight: 1.13, letterSpacing: "-0.02em", margin: "0 0 2px" }}>
              UPSC Doesn&apos;t Test<br />
              Only Knowledge.<br />
              It Tests You Under
            </h1>
            <h1 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(2rem, 3.8vw, 3.2rem)", color: orange, lineHeight: 1.1, letterSpacing: "-0.01em", margin: "0 0 18px" }}>
              Uncertainty.
            </h1>

            <Divider />

            {/* Bullets */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 28px", marginBottom: 28 }}>
              {bullets.map(b => (
                <div key={b} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff7ed", border: "1.5px solid #fed7aa", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <CheckCircle size={9} color={orange} />
                  </div>
                  <span style={{ fontFamily: sans, fontSize: "0.81rem", fontWeight: 500, color: gray700 }}>{b}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <a href="/signup" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "11px 24px", background: orange, color: white, fontFamily: sans, fontWeight: 700, fontSize: "0.85rem", borderRadius: 8, textDecoration: "none", boxShadow: "0 4px 16px rgba(232,114,12,0.38)", transition: "all 0.22s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = navy; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(10,22,40,0.3)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = orange; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(232,114,12,0.38)"; }}>
                Explore the Platform <ArrowRight size={14} />
              </a>
              <a href="#how" style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "10px 20px", border: `1.5px solid ${gray200}`, background: white, color: gray700, fontFamily: sans, fontWeight: 600, fontSize: "0.85rem", borderRadius: 8, textDecoration: "none", transition: "all 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = orange; (e.currentTarget as HTMLElement).style.color = orange; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = gray200; (e.currentTarget as HTMLElement).style.color = gray700; }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#fff7ed", border: "1px solid #fed7aa", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Play size={8} color={orange} fill={orange} style={{ marginLeft: 1 }} />
                </div>
                See How It Works
              </a>
            </div>
          </div>

          {/* RIGHT — image */}
          <div style={{ ...anim, transitionDelay: "0.1s", position: "relative" }}>
            {/* Main image */}
            <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 56px rgba(10,22,40,0.18)" }}>
              <Image src="/hero-desk.png" alt="UPSC aspirant studying at desk" width={620} height={430}
                style={{ width: "100%", height: 420, objectFit: "cover", display: "block" }} priority />

              {/* Subject stack overlay */}
              <div style={{ position: "absolute", top: 16, left: 16, background: "rgba(10,22,40,0.9)", borderRadius: 10, padding: "10px 14px", backdropFilter: "blur(6px)" }}>
                {subjects.map((s, i) => (
                  <div key={s} style={{ display: "flex", alignItems: "center", gap: 7, padding: "2.5px 0" }}>
                    <div style={{ width: 4, height: 4, borderRadius: "50%", background: i === 0 ? orange : "rgba(255,255,255,0.3)", flexShrink: 0 }} />
                    <span style={{ fontFamily: sans, fontSize: "0.67rem", color: i === 0 ? orange : "rgba(255,255,255,0.65)", fontWeight: i === 0 ? 700 : 400, letterSpacing: "0.04em" }}>{s}</span>
                  </div>
                ))}
              </div>

              {/* Top sticky notes */}
              <div style={{ position: "absolute", top: 16, right: 80, background: "#fffde7", borderRadius: 6, padding: "7px 10px", transform: "rotate(-2deg)", boxShadow: "2px 3px 10px rgba(0,0,0,0.12)", fontSize: "0.64rem", fontFamily: sans, fontWeight: 600, color: "#5c4012" }}>
                2023 CSAT<br />Unpredictable
              </div>
              <div style={{ position: "absolute", top: 16, right: 6, background: "#fff3e0", borderRadius: 6, padding: "7px 10px", transform: "rotate(1.5deg)", boxShadow: "2px 3px 10px rgba(0,0,0,0.12)", fontSize: "0.64rem", fontFamily: sans, fontWeight: 600, color: "#5c4012" }}>
                2026 GS<br />Unpredictable
              </div>
            </div>

            {/* Sticky note */}
            <div style={{ position: "absolute", top: -14, right: -14, background: "#FFFAE8", border: "1.5px solid #F6D966", borderRadius: 8, padding: "14px 16px", transform: "rotate(2.5deg)", boxShadow: "3px 5px 18px rgba(0,0,0,0.12)", maxWidth: 148, zIndex: 10 }}>
              <div style={{ width: 28, height: 5, background: "#F6D966", borderRadius: 3, margin: "-20px auto 10px", opacity: 0.8 }} />
              <p style={{ fontFamily: sans, fontSize: "0.76rem", fontWeight: 600, color: "#5C430E", lineHeight: 1.65, margin: 0 }}>
                The Paper is Uncertain.<br />Your Mindset Decides <span style={{ borderBottom: "2px solid #e8720c" }}>Everything.</span>
              </p>
            </div>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0, background: white, borderRadius: 12, border: `1px solid ${gray200}`, boxShadow: "0 4px 18px rgba(0,0,0,0.07)", marginTop: 14, overflow: "hidden" }}>
              {[["50,000+", "PYQs"], ["25,000+", "Aspirants"], ["15+", "Subjects"]].map(([v, l], i) => (
                <div key={l} style={{ textAlign: "center", padding: "13px 10px", borderRight: i < 2 ? `1px solid ${gray100}` : "none" }}>
                  <p style={{ fontFamily: head, fontWeight: 800, fontSize: "1.1rem", color: navy, margin: 0 }}>{v}</p>
                  <p style={{ fontFamily: sans, fontSize: "0.67rem", color: gray500, textTransform: "uppercase", letterSpacing: "0.06em", margin: 0 }}>{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   REALITY  — Reframed as SELF-ANALYSIS
═══════════════════════════════════════ */
function Reality() {
  const items = [
    { icon: <BarChart3 size={22} />,     title: "Analyze Your Mock Scores",   desc: "High mock scores don't guarantee Prelims success. Understand why the gap exists." },
    { icon: <TrendingUp size={22} />,    title: "Spot Hidden Strengths",       desc: "Some aspirants clear Prelims with moderate scores through smart decision-making." },
    { icon: <ClipboardList size={22} />, title: "Understand Your Pattern",     desc: "Track which subjects and question types you repeatedly get wrong or skip." },
    { icon: <Users size={22} />,         title: "Learn from All Journeys",     desc: "Even experienced officers face Prelims uncertainty. Strategy matters more than memory." },
    { icon: <Brain size={22} />,         title: "Go Beyond Memory",            desc: "UPSC tests judgment and decision-making — not just facts stored in memory." },
    { icon: <Target size={22} />,        title: "Train for the Real Test",     desc: "Build pressure tolerance, elimination ability and 2-hour focus capacity." },
  ];

  return (
    <section style={{ background: gray50, padding: "52px 0", borderTop: `1px solid ${gray200}` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <Pill>Self-Analysis First</Pill>
          <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)", color: navy, letterSpacing: "-0.02em", margin: 0 }}>
            The <span style={{ color: orange }}>Reality</span> Every Aspirant Experiences
          </h2>
          <p style={{ fontFamily: sans, fontSize: "0.84rem", color: gray500, marginTop: 10, maxWidth: 520, margin: "10px auto 0" }}>
            Before choosing any platform, understand where you truly stand in your preparation.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
          {items.map((item, i) => (
            <div key={i} style={{ background: white, border: `1px solid ${gray200}`, borderRadius: 12, padding: "20px 16px", textAlign: "center", transition: "all 0.22s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = orange; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(232,114,12,0.1)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = gray200; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, margin: "0 auto 12px", background: "#fff7ed", border: "1px solid #fed7aa", display: "flex", alignItems: "center", justifyContent: "center", color: orange }}>
                {item.icon}
              </div>
              <p style={{ fontFamily: head, fontWeight: 700, fontSize: "0.8rem", color: navy, margin: "0 0 5px", lineHeight: 1.35 }}>{item.title}</p>
              <p style={{ fontFamily: sans, fontSize: "0.7rem", color: gray500, lineHeight: 1.55, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   QUOTE BANNER  (dark — with mountain image)
═══════════════════════════════════════ */
function Quote() {
  return (
    <section style={{ background: navy, padding: "0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 260px", gap: 40, alignItems: "stretch" }}>

          {/* Left image */}
          <div style={{ overflow: "hidden" }}>
            <Image src="/aspirant-mountain.png" alt="UPSC aspirant on mountain path" width={220} height={300}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", minHeight: 240 }} />
          </div>

          {/* Center text */}
          <div style={{ padding: "48px 0", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontFamily: head, fontSize: "3.5rem", color: orange, lineHeight: 1, marginBottom: 10, opacity: 0.6 }}>&ldquo;</div>
            <p style={{ fontFamily: head, fontWeight: 700, fontSize: "clamp(1.2rem, 2.2vw, 1.65rem)", color: "#EDE4D6", lineHeight: 1.5, margin: "0 0 14px", letterSpacing: "-0.01em" }}>
              Age increases. Attempts increase.<br />
              Pressure increases.{" "}
              <span style={{ color: orange }}>Uncertainty remains the same.</span>
            </p>
            <p style={{ fontFamily: sans, fontSize: "0.84rem", color: "#8d9aaa", marginBottom: 8 }}>
              Every year you invest one precious year for Prelims.
            </p>
            <p style={{ fontFamily: head, fontWeight: 700, fontSize: "0.95rem", color: orange }}>
              Take the decision wisely.
            </p>
          </div>

          {/* Right card */}
          <div style={{ background: "rgba(255,255,255,0.05)", borderLeft: "1px solid rgba(232,114,12,0.2)", padding: "40px 28px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(232,114,12,0.15)", border: "1px solid rgba(232,114,12,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
              <Clock size={22} color={orange} />
            </div>
            <p style={{ fontFamily: sans, fontSize: "0.82rem", color: "#c8d0dc", lineHeight: 1.65, marginBottom: 6 }}>
              One Prelims costs you
            </p>
            <p style={{ fontFamily: head, fontWeight: 800, fontSize: "1.4rem", color: orange, margin: "0 0 14px" }}>
              One Year.
            </p>
            <div style={{ background: "rgba(232,114,12,0.08)", borderRadius: 8, padding: "8px 14px", fontFamily: sans, fontSize: "0.72rem", color: "#8d9aaa", lineHeight: 1.5 }}>
              Every attempt is a year<br />of your life
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   PLEASE READ  (with crossroads image)
═══════════════════════════════════════ */
function PleaseRead() {
  const list = [
    "Understand the Platform fully",
    "Explore the Tests and approach",
    "Read our philosophy carefully",
    "Check if it suits your preparation",
    "Then Take Your Decision",
  ];

  return (
    <section id="read" style={{ background: "#fff7ed", padding: "56px 0", borderTop: "1px solid #fed7aa", borderBottom: "1px solid #fed7aa" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 260px 300px", gap: 40, alignItems: "start" }}>

          {/* Left text */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <div style={{ width: 38, height: 38, borderRadius: 9, background: "#FEF3C7", border: "1px solid #FDE68A", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <AlertTriangle size={17} color="#92400E" />
              </div>
              <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(1.2rem, 2.2vw, 1.55rem)", color: navy, letterSpacing: "-0.02em", margin: 0 }}>
                PLEASE READ THIS CAREFULLY.
              </h2>
            </div>

            <p style={{ fontFamily: sans, fontSize: "0.85rem", color: gray700, lineHeight: 1.8, marginBottom: 18 }}>
              Go through the entire platform. Understand our approach, our tests, our philosophy and how this platform works.
            </p>

            <div style={{ borderLeft: `3px solid ${orange}`, background: "#FFFBF2", borderRadius: "0 10px 10px 0", padding: "16px 20px 16px 22px", marginBottom: 18 }}>
              <p style={{ fontFamily: sans, fontSize: "0.88rem", color: "#7C3D0F", lineHeight: 1.75, margin: 0 }}>
                &ldquo;If you feel this platform truly aligns with your preparation and helps you train your mind for uncertainty, then only practice here sincerely.&rdquo;
              </p>
            </div>

            <p style={{ fontFamily: sans, fontSize: "0.83rem", color: gray500, lineHeight: 1.8, margin: 0 }}>
              Otherwise, it is absolutely best to stick to your own strategies and way of preparation.{" "}
              <strong style={{ color: "#B91C1C", fontWeight: 700 }}>Because one Prelims attempt costs you one year of your life.</strong>{" "}
              Take your decision only after understanding everything clearly.
            </p>
          </div>

          {/* Center image */}
          <div style={{ borderRadius: 14, overflow: "hidden", boxShadow: "0 8px 28px rgba(0,0,0,0.14)" }}>
            <Image src="/crossroads.png" alt="UPSC aspirant at crossroads" width={260} height={320}
              style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }} />
          </div>

          {/* Right checklist */}
          <div style={{ background: white, border: `1px solid ${gray200}`, borderRadius: 16, padding: "24px 22px", boxShadow: "0 4px 18px rgba(0,0,0,0.07)" }}>
            <p style={{ fontFamily: sans, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: gray500, marginBottom: 20 }}>
              Before You Decide
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 13, marginBottom: 24 }}>
              {list.map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <div style={{ width: 22, height: 22, borderRadius: 6, flexShrink: 0, background: "#fff7ed", border: "1.5px solid #fed7aa", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CheckCircle size={11} color={orange} />
                  </div>
                  <span style={{ fontFamily: sans, fontSize: "0.82rem", color: gray700, fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
            <a href="/signup" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "11px 18px", background: orange, color: white, fontFamily: sans, fontWeight: 700, fontSize: "0.82rem", borderRadius: 8, textDecoration: "none", boxShadow: "0 4px 14px rgba(232,114,12,0.35)", transition: "background 0.18s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = navy; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = orange; }}>
              I Understand — Start Exploring <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   FEATURES  — PYQ Engine FIRST
═══════════════════════════════════════ */
function Features() {
  const features = [
    { icon: <Search size={20} />,        title: "PYQ Analysis",        desc: "Deep-dive into questions asked in actual UPSC exams. Understand patterns, elimination logic and yearly trends." },
    { icon: <Target size={20} />,        title: "Topic Tests",          desc: "Master concepts through focused topic-wise tests modeled on real UPSC question patterns." },
    { icon: <ClipboardList size={20} />, title: "Subject Wise Tests",   desc: "Build conceptual clarity across subjects with structured, progressive tests." },
    { icon: <Zap size={20} />,           title: "Full Length Tests",    desc: "Simulate real 2-hour Prelims conditions and train your decision-making under pressure." },
    { icon: <Shield size={20} />,        title: "CSAT Practice",        desc: "Dedicated CSAT section to sharpen your speed, accuracy and logical reasoning." },
    { icon: <BarChart3 size={20} />,     title: "Performance Insights", desc: "Detailed analysis to understand weak areas, accuracy patterns and improvement areas." },
  ];

  return (
    <section id="features" style={{ background: white, padding: "56px 0", borderTop: `1px solid ${gray200}` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 34 }}>
          <Pill>What You Will Find Here</Pill>
          <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)", color: navy, letterSpacing: "-0.02em", margin: 0 }}>
            What You Will <span style={{ color: orange }}>Find Here</span>
          </h2>
          <p style={{ fontFamily: sans, fontSize: "0.84rem", color: gray500, marginTop: 10, maxWidth: 480, margin: "10px auto 0" }}>
            PYQ Analysis is the main game. Everything else is built around it.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14 }}>
          {features.map((f, i) => (
            <div key={f.title} style={{
              background: i === 0 ? navy : (i % 2 === 1 ? gray50 : white),
              border: `1px solid ${i === 0 ? navy : gray200}`,
              borderRadius: 12, padding: "22px 16px", textAlign: "center",
              transition: "all 0.22s",
              position: "relative",
            }}
            onMouseEnter={e => { if (i !== 0) { (e.currentTarget as HTMLElement).style.borderColor = orange; (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(232,114,12,0.1)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; } }}
            onMouseLeave={e => { if (i !== 0) { (e.currentTarget as HTMLElement).style.borderColor = gray200; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "none"; } }}>
              {/* "Must" badge on PYQ card */}
              {i === 0 && (
                <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", background: orange, color: white, fontFamily: sans, fontSize: "0.58rem", fontWeight: 800, padding: "2px 10px", borderRadius: 100, letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                  Must Explore
                </div>
              )}
              <div style={{ width: 44, height: 44, borderRadius: 10, margin: "0 auto 12px", background: i === 0 ? "rgba(232,114,12,0.15)" : "#fff7ed", border: `1px solid ${i === 0 ? "rgba(232,114,12,0.3)" : "#fed7aa"}`, display: "flex", alignItems: "center", justifyContent: "center", color: orange }}>
                {f.icon}
              </div>
              <h3 style={{ fontFamily: head, fontWeight: 700, fontSize: "0.82rem", color: i === 0 ? white : navy, margin: "0 0 6px", lineHeight: 1.3 }}>{f.title}</h3>
              <p style={{ fontFamily: sans, fontSize: "0.7rem", color: i === 0 ? "#c8d4e8" : gray500, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   WHY DIFFERENT  (left list | center image | right dark card)
═══════════════════════════════════════ */
function WhyDifferent() {
  const points = [
    "Built to train your mind for uncertainty, not just knowledge.",
    "Real PYQs-based practice — not random questions.",
    "Focus on decision making, elimination and exam temperament.",
    "Honest guidance — no shortcuts, no false promises.",
    "Prepared by someone who understands the journey deeply.",
  ];

  return (
    <section id="why" style={{ background: gray50, padding: "56px 0", borderTop: `1px solid ${gray200}` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px 300px", gap: 40, alignItems: "center" }}>

          {/* Left */}
          <div>
            <Pill>Why This Platform is Different?</Pill>
            <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: navy, letterSpacing: "-0.02em", margin: "0 0 4px", lineHeight: 1.2 }}>
              Prelims is a 2-Hour
            </h2>
            <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: orange, letterSpacing: "-0.01em", margin: "0 0 6px", lineHeight: 1.2 }}>
              Decision Making Game.
            </h2>
            <p style={{ fontFamily: sans, fontSize: "0.82rem", color: gray500, marginBottom: 20 }}>
              One elimination. One panic. One balanced decision.{" "}
              <strong style={{ color: navy }}>Everything changes.</strong>
            </p>
            <Divider />
            {points.map(p => (
              <div key={p} style={{ display: "flex", alignItems: "flex-start", gap: 11, marginBottom: 11 }}>
                <div style={{ width: 18, height: 18, borderRadius: "50%", flexShrink: 0, marginTop: 2, background: "#fff7ed", border: "1px solid #fed7aa", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CheckCircle size={9} color={orange} />
                </div>
                <span style={{ fontFamily: sans, fontSize: "0.83rem", color: gray700, lineHeight: 1.6 }}>{p}</span>
              </div>
            ))}
          </div>

          {/* Center image */}
          <div style={{ borderRadius: 14, overflow: "hidden", boxShadow: "0 8px 30px rgba(10,22,40,0.13)" }}>
            <Image src="/hourglass.png" alt="Hourglass representing UPSC time pressure" width={280} height={340}
              style={{ width: "100%", height: 340, objectFit: "cover", display: "block" }} />
          </div>

          {/* Right dark card */}
          <div style={{ background: navy, borderRadius: 14, padding: "30px 26px" }}>
            <div style={{ fontFamily: head, fontSize: "2.5rem", color: orange, opacity: 0.5, lineHeight: 1, marginBottom: 10 }}>&ldquo;</div>
            <p style={{ fontFamily: sans, fontSize: "0.9rem", color: "#DDD4C4", lineHeight: 1.75, marginBottom: 16 }}>
              The paper will be unpredictable.<br />
              But your mindset can be <strong style={{ color: orange }}>unshakeable.</strong>
            </p>
            <p style={{ fontFamily: sans, fontSize: "0.82rem", color: "#c8d4e8", lineHeight: 1.65, marginBottom: 20 }}>
              Not about knowing everything. It&apos;s about deciding right in 2 hours.
            </p>
            <div style={{ height: 1, background: "rgba(255,255,255,0.08)", marginBottom: 16 }} />
            <div style={{ fontFamily: sans, fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: gray500 }}>
              UPSC DNA Philosophy
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   FINAL CTA
═══════════════════════════════════════ */
function FinalCTA() {
  const steps = [
    { icon: <Brain size={16} />,      label: "Train Your Mind" },
    { icon: <Shield size={16} />,     label: "Handle Uncertainty" },
    { icon: <Target size={16} />,     label: "Make Better Decisions" },
    { icon: <Clock size={16} />,      label: "Stay Calm Under Pressure" },
    { icon: <TrendingUp size={16} />, label: "Achieve Your Goal" },
  ];

  return (
    <section style={{ background: navy, padding: "0" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>

        {/* Left — image + tagline */}
        <div style={{ position: "relative", minHeight: 320 }}>
          <Image src="/aspirant-mountain.png" alt="UPSC aspirant" width={600} height={320}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "brightness(0.55)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "32px 36px" }}>
            <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)", color: white, lineHeight: 1.3, letterSpacing: "-0.02em", margin: "0 0 6px" }}>
              If this resonates with your journey,
            </h2>
            <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)", color: orange, lineHeight: 1.3, letterSpacing: "-0.01em", margin: 0 }}>
              You are in the right place. ❤️
            </h2>
          </div>
        </div>

        {/* Right — CTA card */}
        <div style={{ padding: "40px 44px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <p style={{ fontFamily: sans, fontSize: "0.84rem", color: "#8d9aaa", lineHeight: 1.75, marginBottom: 24 }}>
            Ready to build your UPSC Prelims Mindset?<br />
            Explore. Understand. Decide. Then Practice Sincerely.
          </p>

          <a href="/signup" style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "12px 28px", background: orange, color: white, fontFamily: sans, fontWeight: 700, fontSize: "0.88rem", borderRadius: 9, textDecoration: "none", boxShadow: "0 6px 22px rgba(232,114,12,0.42)", transition: "all 0.22s", alignSelf: "flex-start", marginBottom: 32 }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#f97316"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = orange; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
            Start Exploring Now <ArrowRight size={14} />
          </a>

          {/* Step icons */}
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {steps.map(s => (
              <div key={s.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, flex: "1 1 auto" }}>
                <div style={{ width: 38, height: 38, borderRadius: 9, background: "rgba(232,114,12,0.12)", border: "1px solid rgba(232,114,12,0.22)", display: "flex", alignItems: "center", justifyContent: "center", color: orange }}>
                  {s.icon}
                </div>
                <span style={{ fontFamily: sans, fontSize: "0.62rem", fontWeight: 500, color: "#8d9aaa", textAlign: "center", letterSpacing: "0.03em", lineHeight: 1.4 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "14px 24px", textAlign: "center" }}>
        <p style={{ fontFamily: sans, fontSize: "0.78rem", color: "#3E3328", margin: 0 }}>
          UPSC DNA is not about luck. It is about{" "}
          <span style={{ color: orange }}>mindset + strategy + decision.</span> ✦
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   FOOTER
═══════════════════════════════════════ */
function Footer() {
  const platform = ["PYQ Engine", "Test Series", "Daily Quiz", "Analytics", "Revision Posters"];
  const account  = ["Sign Up Free", "Login", "Upgrade to Pro", "Settings"];

  return (
    <footer style={{ background: "#050e1f", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "44px 0 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 40, marginBottom: 32 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
              <div style={{ width: 30, height: 30, borderRadius: 7, background: `linear-gradient(135deg, #f97316, ${orange})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Brain size={14} color="#fff" strokeWidth={2.5} />
              </div>
              <span style={{ fontFamily: head, fontWeight: 700, fontSize: "0.95rem", color: white }}>
                UPSC <span style={{ color: orange }}>MINDSET</span>
              </span>
            </div>
            <p style={{ fontFamily: sans, fontSize: "0.78rem", color: gray500, lineHeight: 1.75, maxWidth: 260, margin: 0 }}>
              Training aspirants for uncertainty, not just knowledge. Built for those who want to think, not merely memorize.
            </p>
          </div>

          {[["Platform", platform], ["Account", account]].map(([title, links]) => (
            <div key={title as string}>
              <p style={{ fontFamily: sans, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: gray500, marginBottom: 16 }}>{title as string}</p>
              {(links as string[]).map(l => (
                <a key={l} href="#" style={{ display: "block", fontFamily: sans, fontSize: "0.81rem", color: "#5a6882", marginBottom: 10, textDecoration: "none", transition: "color 0.18s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = orange)}
                  onMouseLeave={e => (e.currentTarget.style.color = "#5a6882")}>{l}</a>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <p style={{ fontFamily: sans, fontSize: "0.74rem", color: "#3a4555", margin: 0 }}>
            © 2026 UPSC Mindset. All rights reserved.
          </p>
          <p style={{ fontFamily: sans, fontSize: "0.74rem", color: "#2a3344", margin: 0 }}>
            UPSC cannot always be predicted. But uncertainty can be trained for.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════
   PAGE ROOT
═══════════════════════════════════════ */
export default function HomePage() {
  return (
    <div style={{ fontFamily: sans, background: white, color: gray700 }}>
      <Navbar />
      <main>
        <Hero />
        <Reality />
        <Quote />
        <PleaseRead />
        <Features />
        <WhyDifferent />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
