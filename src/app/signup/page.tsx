"use client";

import React, { useState } from "react";
import { Brain, Mail, Lock, Eye, EyeOff, ArrowRight, User, BookOpen, Hash, CheckCircle } from "lucide-react";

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

const examOptions = ["UPSC CSE","CAPF","CDS","NDA","ESE","EPFO","IFoS","CMS","Geo Scientist","State PSC"];
const optionalSubjects = ["Anthropology","Geography","History","Political Science","Public Administration","Sociology","Philosophy","Psychology","Economics","Law","Literature","Mathematics","Medical Science","Other"];

const inputStyle = (focused: boolean): React.CSSProperties => ({
  width: "100%", padding: "9px 12px 9px 36px",
  border: `1.5px solid ${focused ? orange : gray200}`,
  borderRadius: 9, fontFamily: sans, fontSize: "0.83rem", color: navy,
  background: gray50, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s",
});

function Field({ label, id, children }: { label: string; id?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} style={{ fontFamily: sans, fontSize: "0.78rem", fontWeight: 600, color: gray700, display: "block", marginBottom: 5 }}>{label}</label>
      {children}
    </div>
  );
}

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<Record<string, boolean>>({});
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirmPassword: "",
    exam: "", attempt: "", optionalSubject: "", terms: false,
  });

  const update = (key: string, value: string | boolean) => setForm(prev => ({ ...prev, [key]: value }));
  const fo = (k: string) => () => setFocused(p => ({ ...p, [k]: true }));
  const bl = (k: string) => () => setFocused(p => ({ ...p, [k]: false }));

  const perks = [
    "50,000+ real UPSC PYQs with deep analysis",
    "Year-wise & topic-wise question patterns",
    "Full-length Prelims test series",
    "Decision-making & elimination training",
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: sans }}>

      {/* ── LEFT PANEL — Navy brand side ── */}
      <div style={{
        width: "40%", background: navy, display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "48px 48px", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: "-60px", right: "-60px", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(232,114,12,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-80px", left: "-60px", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(30,80,140,0.4) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none", marginBottom: 48 }}>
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

          <h1 style={{ fontFamily: head, fontWeight: 800, fontSize: "2rem", color: white, lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 4px" }}>
            Your preparation
          </h1>
          <h1 style={{ fontFamily: head, fontWeight: 800, fontSize: "2rem", color: orange, lineHeight: 1.2, letterSpacing: "-0.01em", margin: "0 0 14px" }}>
            starts now.
          </h1>
          <p style={{ fontFamily: sans, fontSize: "0.84rem", color: gray400, lineHeight: 1.7, margin: "0 0 28px", maxWidth: 320 }}>
            Join an ecosystem built for the real nature of UPSC. No predictions — just smart, structured preparation.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            {perks.map(p => (
              <div key={p} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(232,114,12,0.15)", border: "1px solid rgba(232,114,12,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                  <CheckCircle size={10} color={orange} />
                </div>
                <span style={{ fontFamily: sans, fontSize: "0.78rem", color: gray400, lineHeight: 1.55 }}>{p}</span>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div style={{ marginTop: 36, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <p style={{ fontFamily: head, fontWeight: 600, fontSize: "0.88rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.6, margin: 0 }}>
              &ldquo;PYQ Analysis is not just study — it&apos;s the main game.&rdquo;
            </p>
            <p style={{ fontFamily: sans, fontSize: "0.7rem", color: gray500, margin: "6px 0 0" }}>— PYQOnly Philosophy</p>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL — White form side ── */}
      <div style={{ flex: 1, background: white, display: "flex", alignItems: "center", justifyContent: "center", padding: "36px 32px", overflowY: "auto" }}>
        <div style={{ width: "100%", maxWidth: 440 }}>

          {/* Mobile logo */}
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", marginBottom: 28 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, #f97316, ${orange})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Brain size={15} color="#fff" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: head, fontWeight: 700, fontSize: "0.95rem", color: navy }}>
              PYQ<span style={{ color: orange }}>Only</span>
            </span>
          </a>

          <h2 style={{ fontFamily: head, fontWeight: 800, fontSize: "1.5rem", color: navy, letterSpacing: "-0.02em", margin: "0 0 4px" }}>
            Create your account
          </h2>
          <p style={{ fontFamily: sans, fontSize: "0.82rem", color: gray500, margin: "0 0 20px" }}>
            Already have an account?{" "}
            <a href="/login" style={{ color: orange, fontWeight: 600, textDecoration: "none" }}>Log in</a>
          </p>

          {/* Google button */}
          <button
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "10px 16px", background: white, border: `1.5px solid ${gray200}`, borderRadius: 10, fontFamily: sans, fontWeight: 600, fontSize: "0.84rem", color: gray700, cursor: "pointer", transition: "all 0.2s", marginBottom: 18 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = gray400; e.currentTarget.style.background = gray50; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = gray200; e.currentTarget.style.background = white; }}
          >
            <GoogleIcon /> Sign up with Google
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
            <div style={{ flex: 1, height: 1, background: gray200 }} />
            <span style={{ fontFamily: sans, fontSize: "0.7rem", color: gray400, textTransform: "uppercase", letterSpacing: "0.08em" }}>or</span>
            <div style={{ flex: 1, height: 1, background: gray200 }} />
          </div>

          <form onSubmit={e => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: 14 }}>

            {/* Full Name */}
            <Field label="Full Name" id="signup-name">
              <div style={{ position: "relative" }}>
                <User size={14} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: gray400, pointerEvents: "none" }} />
                <input id="signup-name" type="text" placeholder="Your full name" value={form.name} onChange={e => update("name", e.target.value)}
                  style={inputStyle(focused["name"])} onFocus={fo("name")} onBlur={bl("name")} />
              </div>
            </Field>

            {/* Email */}
            <Field label="Email Address" id="signup-email">
              <div style={{ position: "relative" }}>
                <Mail size={14} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: gray400, pointerEvents: "none" }} />
                <input id="signup-email" type="email" placeholder="you@example.com" value={form.email} onChange={e => update("email", e.target.value)}
                  style={inputStyle(focused["email"])} onFocus={fo("email")} onBlur={bl("email")} />
              </div>
            </Field>

            {/* Password row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Field label="Password" id="signup-password">
                <div style={{ position: "relative" }}>
                  <Lock size={14} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: gray400, pointerEvents: "none" }} />
                  <input id="signup-password" type={showPassword ? "text" : "password"} placeholder="Min 8 chars" value={form.password} onChange={e => update("password", e.target.value)}
                    style={inputStyle(focused["password"])} onFocus={fo("password")} onBlur={bl("password")} />
                </div>
              </Field>
              <Field label="Confirm Password" id="signup-confirm">
                <div style={{ position: "relative" }}>
                  <Lock size={14} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: gray400, pointerEvents: "none" }} />
                  <input id="signup-confirm" type={showPassword ? "text" : "password"} placeholder="Re-enter" value={form.confirmPassword} onChange={e => update("confirmPassword", e.target.value)}
                    style={inputStyle(focused["confirm"])} onFocus={fo("confirm")} onBlur={bl("confirm")} />
                </div>
              </Field>
            </div>
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", color: gray400, fontFamily: sans, fontSize: "0.72rem", padding: 0, marginTop: -6 }}>
              {showPassword ? <EyeOff size={11} /> : <Eye size={11} />}
              {showPassword ? "Hide" : "Show"} passwords
            </button>

            {/* Exam & Attempt */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Field label="Target Exam" id="signup-exam">
                <div style={{ position: "relative" }}>
                  <BookOpen size={14} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: gray400, pointerEvents: "none" }} />
                  <select id="signup-exam" value={form.exam} onChange={e => update("exam", e.target.value)}
                    style={{ ...inputStyle(false), paddingLeft: 36, appearance: "none", cursor: "pointer" }}>
                    <option value="">Select exam</option>
                    {examOptions.map(ex => <option key={ex} value={ex}>{ex}</option>)}
                  </select>
                </div>
              </Field>
              <Field label="Attempt Number" id="signup-attempt">
                <div style={{ position: "relative" }}>
                  <Hash size={14} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: gray400, pointerEvents: "none" }} />
                  <select id="signup-attempt" value={form.attempt} onChange={e => update("attempt", e.target.value)}
                    style={{ ...inputStyle(false), paddingLeft: 36, appearance: "none", cursor: "pointer" }}>
                    <option value="">Select</option>
                    {["1st Attempt","2nd Attempt","3rd Attempt","4th Attempt","5th Attempt","6+ Attempts"].map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </Field>
            </div>

            {/* Optional Subject */}
            <Field label="Optional Subject (if applicable)" id="signup-optional">
              <select id="signup-optional" value={form.optionalSubject} onChange={e => update("optionalSubject", e.target.value)}
                style={{ ...inputStyle(false), paddingLeft: 12, appearance: "none", cursor: "pointer" }}>
                <option value="">Select optional subject</option>
                {optionalSubjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>

            {/* Terms */}
            <label style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer" }}>
              <input type="checkbox" id="signup-terms" checked={form.terms} onChange={e => update("terms", e.target.checked)}
                style={{ marginTop: 2, accentColor: orange, flexShrink: 0 }} />
              <span style={{ fontFamily: sans, fontSize: "0.75rem", color: gray500, lineHeight: 1.6 }}>
                I agree to the{" "}
                <a href="/terms" style={{ color: orange, textDecoration: "none", fontWeight: 600 }}>Terms of Service</a>
                {" "}and{" "}
                <a href="/privacy" style={{ color: orange, textDecoration: "none", fontWeight: 600 }}>Privacy Policy</a>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px 24px", background: orange, color: white, fontFamily: sans, fontWeight: 700, fontSize: "0.9rem", borderRadius: 10, border: "none", cursor: "pointer", boxShadow: "0 4px 16px rgba(232,114,12,0.38)", transition: "all 0.22s", marginTop: 2 }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f97316"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = orange; e.currentTarget.style.transform = "none"; }}
            >
              Create Account <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
