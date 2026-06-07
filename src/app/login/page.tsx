"use client";

import React, { useState } from "react";
import { Brain, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex">
      {/* Left Panel — Brand */}
      <div
        className="hidden lg:flex lg:w-1/2 relative flex-col justify-center px-16 xl:px-24 overflow-hidden"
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
            background: "radial-gradient(circle, rgba(255,153,51,0.1) 0%, transparent 70%)",
          }}
        />
        <div
          className="ambient-blob"
          style={{
            width: 350,
            height: 350,
            bottom: "10%",
            left: "-10%",
            background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10">
          {/* Logo */}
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
            Welcome back,
            <br />
            <span className="gradient-text">Aspirant.</span>
          </h1>
          <p
            className="text-base leading-relaxed max-w-md mb-10"
            style={{ color: "var(--gray-300)" }}
          >
            Continue your preparation journey. Your progress, analytics, and practice sessions are waiting for you.
          </p>

          {/* Mini stats */}
          <div className="flex gap-8">
            {[
              { val: "50K+", label: "PYQs" },
              { val: "12+", label: "Exams" },
              { val: "24/7", label: "Access" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="text-xl font-bold"
                  style={{ fontFamily: "Outfit, sans-serif", color: "var(--saffron-400)" }}
                >
                  {s.val}
                </div>
                <div className="text-xs uppercase tracking-wider" style={{ color: "var(--gray-500)" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div
        className="flex-1 flex items-center justify-center px-6 py-12"
        style={{ background: "var(--navy-900)" }}
      >
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <a href="/" className="flex lg:hidden items-center gap-2 mb-10">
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
            Log in to your account
          </h2>
          <p className="text-sm mb-8" style={{ color: "var(--gray-500)" }}>
            Don&apos;t have an account?{" "}
            <a href="/signup" className="font-semibold" style={{ color: "var(--saffron-400)" }}>
              Sign up free
            </a>
          </p>

          {/* Google Login */}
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
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px" style={{ background: "rgba(99,102,241,0.15)" }} />
            <span className="text-xs uppercase tracking-wider" style={{ color: "var(--gray-500)" }}>
              or
            </span>
            <div className="flex-1 h-px" style={{ background: "rgba(99,102,241,0.15)" }} />
          </div>

          {/* Email/Password Form */}
          <form
            className="flex flex-col gap-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              icon={<Mail size={16} />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="login-email"
            />
            <div>
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                icon={<Lock size={16} />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                id="login-password"
              />
              <div className="flex items-center justify-between mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={() => setShowPassword(!showPassword)}
                    className="sr-only"
                  />
                  <span
                    className="flex items-center gap-1 text-xs"
                    style={{ color: "var(--gray-500)" }}
                  >
                    {showPassword ? <EyeOff size={12} /> : <Eye size={12} />}
                    {showPassword ? "Hide" : "Show"} password
                  </span>
                </label>
                <a
                  href="/forgot-password"
                  className="text-xs font-medium"
                  style={{ color: "var(--saffron-400)" }}
                >
                  Forgot password?
                </a>
              </div>
            </div>

            <Button
              variant="primary"
              type="submit"
              className="w-full justify-center py-3.5 mt-2"
            >
              Log In
              <ArrowRight size={16} />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
