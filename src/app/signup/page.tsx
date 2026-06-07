"use client";

import React, { useState } from "react";
import {
  Brain,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  BookOpen,
  Hash,
} from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

const examOptions = [
  "UPSC CSE",
  "CAPF",
  "CDS",
  "NDA",
  "ESE",
  "EPFO",
  "IFoS",
  "CMS",
  "Geo Scientist",
  "State PSC",
];

const optionalSubjects = [
  "Anthropology",
  "Geography",
  "History",
  "Political Science",
  "Public Administration",
  "Sociology",
  "Philosophy",
  "Psychology",
  "Economics",
  "Law",
  "Literature",
  "Mathematics",
  "Medical Science",
  "Other",
];

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    exam: "",
    attempt: "",
    optionalSubject: "",
    terms: false,
  });

  const update = (key: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="min-h-screen flex">
      {/* Left Panel — Brand */}
      <div
        className="hidden lg:flex lg:w-[45%] relative flex-col justify-center px-16 xl:px-24 overflow-hidden"
        style={{ background: "var(--navy-950)" }}
      >
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div
          className="ambient-blob"
          style={{
            width: 400,
            height: 400,
            top: "10%",
            right: "-10%",
            background: "radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)",
          }}
        />
        <div
          className="ambient-blob"
          style={{
            width: 350,
            height: 350,
            bottom: "10%",
            left: "-5%",
            background: "radial-gradient(circle, rgba(255,153,51,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10">
          <a href="/" className="flex items-center gap-2.5 mb-12">
            <div
              className="flex items-center justify-center w-10 h-10 rounded-lg"
              style={{
                background: "linear-gradient(135deg, #FF9933 0%, #ff6b00 100%)",
                boxShadow: "0 0 25px rgba(255, 153, 51, 0.3)",
              }}
            >
              <Brain size={22} color="#fff" strokeWidth={2.5} />
            </div>
            <span
              className="text-xl font-bold tracking-tight"
              style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
            >
              UPSC <span style={{ color: "var(--saffron-500)" }}>DNA</span>
            </span>
          </a>

          <h1
            className="text-4xl xl:text-5xl font-bold leading-tight mb-6"
            style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
          >
            Your preparation
            <br />
            starts{" "}
            <span className="gradient-text">now.</span>
          </h1>
          <p className="text-base leading-relaxed max-w-md mb-10" style={{ color: "var(--gray-300)" }}>
            Join an ecosystem built for the real nature of competitive examinations. No predictions — just preparation.
          </p>

          {/* Features list */}
          <div className="flex flex-col gap-4">
            {[
              "50,000+ deeply categorized PYQs",
              "Adaptive test engine with uncertainty simulation",
              "AI-powered personalized recommendations",
              "Performance analytics with panic zone detection",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: "rgba(255, 153, 51, 0.2)",
                    border: "1px solid rgba(255, 153, 51, 0.3)",
                  }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "var(--saffron-500)" }}
                  />
                </div>
                <span className="text-sm" style={{ color: "var(--gray-300)" }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div
        className="flex-1 flex items-center justify-center px-6 py-12 overflow-y-auto"
        style={{ background: "var(--navy-900)" }}
      >
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <a href="/" className="flex lg:hidden items-center gap-2 mb-8">
            <div
              className="flex items-center justify-center w-9 h-9 rounded-lg"
              style={{ background: "linear-gradient(135deg, #FF9933, #ff6b00)" }}
            >
              <Brain size={20} color="#fff" strokeWidth={2.5} />
            </div>
            <span
              className="text-lg font-bold"
              style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
            >
              UPSC <span style={{ color: "var(--saffron-500)" }}>DNA</span>
            </span>
          </a>

          <h2
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
          >
            Create your account
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--gray-500)" }}>
            Already have an account?{" "}
            <a href="/login" className="font-semibold" style={{ color: "var(--saffron-400)" }}>
              Log in
            </a>
          </p>

          {/* Google Signup */}
          <button
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 mb-6"
            style={{
              background: "rgba(248, 250, 255, 0.06)",
              border: "1px solid rgba(248, 250, 255, 0.15)",
              color: "var(--white)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(248, 250, 255, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(248, 250, 255, 0.06)";
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Sign up with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px" style={{ background: "rgba(99,102,241,0.15)" }} />
            <span className="text-xs uppercase tracking-wider" style={{ color: "var(--gray-500)" }}>or</span>
            <div className="flex-1 h-px" style={{ background: "rgba(99,102,241,0.15)" }} />
          </div>

          {/* Form */}
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <Input
              label="Full Name"
              type="text"
              placeholder="Your full name"
              icon={<User size={16} />}
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              id="signup-name"
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              icon={<Mail size={16} />}
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              id="signup-email"
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Min 8 characters"
                icon={<Lock size={16} />}
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                id="signup-password"
              />
              <Input
                label="Confirm Password"
                type={showPassword ? "text" : "password"}
                placeholder="Re-enter password"
                icon={<Lock size={16} />}
                value={form.confirmPassword}
                onChange={(e) => update("confirmPassword", e.target.value)}
                id="signup-confirm-password"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="flex items-center gap-1 text-xs self-start -mt-1"
              style={{ color: "var(--gray-500)" }}
            >
              {showPassword ? <EyeOff size={12} /> : <Eye size={12} />}
              {showPassword ? "Hide" : "Show"} passwords
            </button>

            {/* Exam & Attempt */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium" style={{ color: "var(--gray-300)" }}>
                  Target Exam
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--gray-500)" }}>
                    <BookOpen size={16} />
                  </span>
                  <select
                    className="input-field pl-10 appearance-none cursor-pointer"
                    value={form.exam}
                    onChange={(e) => update("exam", e.target.value)}
                    id="signup-exam"
                  >
                    <option value="">Select exam</option>
                    {examOptions.map((ex) => (
                      <option key={ex} value={ex}>{ex}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium" style={{ color: "var(--gray-300)" }}>
                  Attempt Number
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--gray-500)" }}>
                    <Hash size={16} />
                  </span>
                  <select
                    className="input-field pl-10 appearance-none cursor-pointer"
                    value={form.attempt}
                    onChange={(e) => update("attempt", e.target.value)}
                    id="signup-attempt"
                  >
                    <option value="">Select</option>
                    <option value="1">1st Attempt</option>
                    <option value="2">2nd Attempt</option>
                    <option value="3">3rd Attempt</option>
                    <option value="4">4th Attempt</option>
                    <option value="5">5th Attempt</option>
                    <option value="6+">6+ Attempts</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Optional Subject */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium" style={{ color: "var(--gray-300)" }}>
                Optional Subject <span className="text-xs font-normal" style={{ color: "var(--gray-500)" }}>(if applicable)</span>
              </label>
              <select
                className="input-field appearance-none cursor-pointer"
                value={form.optionalSubject}
                onChange={(e) => update("optionalSubject", e.target.value)}
                id="signup-optional-subject"
              >
                <option value="">Select optional subject</option>
                {optionalSubjects.map((sub) => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer mt-1">
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(e) => update("terms", e.target.checked)}
                className="mt-1 accent-orange-500"
                id="signup-terms"
              />
              <span className="text-xs leading-relaxed" style={{ color: "var(--gray-500)" }}>
                I agree to the{" "}
                <a href="/terms" className="underline" style={{ color: "var(--saffron-400)" }}>
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="/privacy" className="underline" style={{ color: "var(--saffron-400)" }}>
                  Privacy Policy
                </a>
              </span>
            </label>

            <Button
              variant="primary"
              type="submit"
              className="w-full justify-center py-3.5 mt-2"
            >
              Create Account
              <ArrowRight size={16} />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
