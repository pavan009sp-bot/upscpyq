"use client";
export const dynamic = "force-dynamic";

import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { Brain, Mail, Lock, Loader2, AlertCircle, Eye, EyeOff, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/admin");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Login failed";
      if (msg.includes("invalid-credential") || msg.includes("wrong-password") || msg.includes("user-not-found")) {
        setError("Invalid email or password.");
      } else if (msg.includes("too-many-requests")) {
        setError("Too many attempts. Please wait a few minutes.");
      } else {
        setError("Login failed. Check your Firebase config in .env.local");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "var(--page-bg)" }}
    >
      {/* Subtle decorative blobs */}
      <div
        className="fixed w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: "var(--saffron-400)", top: "-8%", right: "5%", filter: "blur(80px)" }}
      />
      <div
        className="fixed w-80 h-80 rounded-full opacity-5 pointer-events-none"
        style={{ background: "var(--navy-700)", bottom: "5%", left: "5%", filter: "blur(80px)" }}
      />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
            style={{ background: "linear-gradient(135deg, var(--saffron-400), var(--saffron-600))" }}>
            <Brain size={28} color="#fff" strokeWidth={2.5} />
          </div>
          <h1
            className="text-2xl font-bold"
            style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}
          >
            UPSC <span style={{ color: "var(--saffron-500)" }}>DNA</span>
          </h1>
          <div
            className="flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: "var(--info-bg)", color: "var(--navy-600)", border: "1px solid var(--info-border)" }}
          >
            <ShieldCheck size={12} />
            Admin Panel
          </div>
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          <h2
            className="text-xl font-bold mb-1"
            style={{ fontFamily: "Outfit", color: "var(--navy-900)" }}
          >
            Admin Sign In
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--gray-500)" }}>
            Access the question management system
          </p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {/* Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="text-xs font-semibold uppercase tracking-wider block mb-2"
                style={{ color: "var(--gray-600)" }}
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--gray-500)" }}
                />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@upscdna.in"
                  className="input-field w-full pl-10 pr-4 py-3 text-sm"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="text-xs font-semibold uppercase tracking-wider block mb-2"
                style={{ color: "var(--gray-600)" }}
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--gray-500)" }}
                />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field w-full pl-10 pr-10 py-3 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--gray-500)" }}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm"
                style={{ background: "var(--danger-bg)", color: "var(--danger)", border: "1px solid var(--danger-border)" }}>
                <AlertCircle size={14} className="flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center mt-2"
              id="admin-login-btn"
            >
              {loading ? (
                <><Loader2 size={16} className="animate-spin" /> Signing in...</>
              ) : (
                "Sign In to Admin"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs mt-4" style={{ color: "var(--gray-400)" }}>
          This area is restricted to authorized administrators only.
        </p>
      </div>
    </div>
  );
}
