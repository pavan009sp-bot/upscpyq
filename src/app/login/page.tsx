"use client";

import React, { useState } from "react";
import { Brain, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle } from "lucide-react";

const navy   = "#0a1628";
const orange = "#e8720c";
const white  = "#ffffff";
const gray50 = "#f8fafc";
const gray100 = "#f1f5f9";
const gray200 = "#e2e8f0";
const gray400 = "#94a3b8";
const gray500 = "#64748b";
const gray700 = "#334155";

const head = "'Outfit', sans-serif";
const sans = "'Inter', sans-serif";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const perks = [
    "50,000+ real UPSC PYQs analysed",
    "Topic-wise & year-wise breakdown",
    "Full-length test series with analytics",
    "Decision-making & elimination training",
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: sans }}>

      {/* ── LEFT PANEL — Navy brand side ── */}
      <div style={{
        width: "42%", background: navy, display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "48px 52px", position: "relative", overflow: "hidden",
      }}>
        {/* Subtle radial glow */}
        <div style={{ position: "absolute", top: "-60px", right: "-60px", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(232,114,12,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-80px", left: "-60px", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(30,80,140,0.4) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* Logo */}
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none", marginBottom: 52 }}>
            <div style={{ width: 38, height: 38, borderRadius: 9, background: `linear-gradient(135deg, #f97316, ${orange})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Brain size={18} color="#fff" strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontFamily: head, fontWeight: 700, fontSize: "1rem", color: white, letterSpacing: "-0.01em" }}>
                PYQ<span style={{ color: orange }}>Only</span>
              </div>
              <div style={{ fontFamily: sans, fontSize: "0.55rem", color: gray400, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Master PYQs. Clear Prelims.
              </div>
            </div>
          </a>

          <h1 style={{ fontFamily: head, fontWeight: 800, fontSize: "2.2rem", color: white, lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 6px" }}>
            Welcome back,
          </h1>
          <h1 style={{ fontFamily: head, fontWeight: 800, fontSize: "2.2rem", color: orange, lineHeight: 1.2, letterSpacing: "-0.01em", margin: "0 0 16px" }}>
            Aspirant.
          </h1>
          <p style={{ fontFamily: sans, fontSize: "0.85rem", color: gray400, lineHeight: 1.7, margin: "0 0 32px", maxWidth: 340 }}>
            Continue your preparation journey. Your progress, analytics, and practice sessions are waiting.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {perks.map(p => (
              <div key={p} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(232,114,12,0.15)", border: "1px solid rgba(232,114,12,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <CheckCircle size={10} color={orange} />
                </div>
                <span style={{ fontFamily: sans, fontSize: "0.8rem", color: gray400, lineHeight: 1.5 }}>{p}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 28, marginTop: 40 }}>
            {[["50K+", "PYQs"], ["12+", "Exams"], ["24/7", "Access"]].map(([v, l]) => (
              <div key={l}>
                <div style={{ fontFamily: head, fontWeight: 700, fontSize: "1.2rem", color: orange }}>{v}</div>
                <div style={{ fontFamily: sans, fontSize: "0.65rem", color: gray500, textTransform: "uppercase", letterSpacing: "0.06em" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL — White form side ── */}
      <div style={{ flex: 1, background: white, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 32px" }}>
        <div style={{ width: "100%", maxWidth: 420 }}>

          {/* Mobile logo */}
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", marginBottom: 32 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, #f97316, ${orange})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Brain size={15} color="#fff" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: head, fontWeight: 700, fontSize: "0.95rem", color: navy }}>
              PYQ<span style={{ color: orange }}>Only</span>
            </span>
          </a>

          <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "1.6rem", color: navy, letterSpacing: "-0.02em", margin: "0 0 4px" }}>
            Log in to your account
          </h2>
          <p style={{ fontFamily: sans, fontSize: "0.82rem", color: gray500, margin: "0 0 24px" }}>
            Don&apos;t have an account?{" "}
            <a href="/signup" style={{ color: orange, fontWeight: 600, textDecoration: "none" }}>Sign up free</a>
          </p>

          {/* Google button */}
          <button
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "11px 16px", background: white, border: `1.5px solid ${gray200}`, borderRadius: 10, fontFamily: sans, fontWeight: 600, fontSize: "0.85rem", color: gray700, cursor: "pointer", transition: "all 0.2s", marginBottom: 20 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = gray400; e.currentTarget.style.background = gray50; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = gray200; e.currentTarget.style.background = white; }}
          >
            <GoogleIcon /> Continue with Google
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, background: gray200 }} />
            <span style={{ fontFamily: sans, fontSize: "0.72rem", color: gray400, textTransform: "uppercase", letterSpacing: "0.08em" }}>or</span>
            <div style={{ flex: 1, height: 1, background: gray200 }} />
          </div>

          {/* Form */}
          <form onSubmit={e => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Email */}
            <div>
              <label style={{ fontFamily: sans, fontSize: "0.8rem", fontWeight: 600, color: gray700, display: "block", marginBottom: 6 }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: gray400, pointerEvents: "none" }} />
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{ width: "100%", padding: "10px 12px 10px 38px", border: `1.5px solid ${gray200}`, borderRadius: 9, fontFamily: sans, fontSize: "0.85rem", color: navy, background: gray50, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" }}
                  onFocus={e => e.currentTarget.style.borderColor = orange}
                  onBlur={e => e.currentTarget.style.borderColor = gray200}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ fontFamily: sans, fontSize: "0.8rem", fontWeight: 600, color: gray700, display: "block", marginBottom: 6 }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: gray400, pointerEvents: "none" }} />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ width: "100%", padding: "10px 40px 10px 38px", border: `1.5px solid ${gray200}`, borderRadius: 9, fontFamily: sans, fontSize: "0.85rem", color: navy, background: gray50, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" }}
                  onFocus={e => e.currentTarget.style.borderColor = orange}
                  onBlur={e => e.currentTarget.style.borderColor = gray200}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: gray400, padding: 2 }}>
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 5, cursor: "pointer" }}>
                  <input type="checkbox" checked={showPassword} onChange={() => setShowPassword(!showPassword)} style={{ display: "none" }} />
                  <span style={{ fontFamily: sans, fontSize: "0.72rem", color: gray400 }}>
                    {showPassword ? <EyeOff size={11} style={{ display: "inline", marginRight: 2 }} /> : <Eye size={11} style={{ display: "inline", marginRight: 2 }} />}
                    {showPassword ? "Hide" : "Show"} password
                  </span>
                </label>
                <a href="/forgot-password" style={{ fontFamily: sans, fontSize: "0.72rem", fontWeight: 600, color: orange, textDecoration: "none" }}>Forgot password?</a>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px 24px", background: orange, color: white, fontFamily: sans, fontWeight: 700, fontSize: "0.9rem", borderRadius: 10, border: "none", cursor: "pointer", boxShadow: "0 4px 16px rgba(232,114,12,0.38)", transition: "all 0.22s", marginTop: 4 }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f97316"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = orange; e.currentTarget.style.transform = "none"; }}
            >
              Log In <ArrowRight size={16} />
            </button>
          </form>

          <p style={{ fontFamily: sans, fontSize: "0.72rem", color: gray400, textAlign: "center", marginTop: 24, lineHeight: 1.6 }}>
            By logging in, you agree to our{" "}
            <a href="/terms" style={{ color: orange, textDecoration: "none" }}>Terms of Service</a>
            {" "}and{" "}
            <a href="/privacy" style={{ color: orange, textDecoration: "none" }}>Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
