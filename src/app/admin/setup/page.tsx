"use client";
export const dynamic = "force-dynamic";

import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { Brain, ShieldCheck, CheckCircle, Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";

const DEFAULT_EMAIL = "admin@upscdna.in";
const DEFAULT_PASSWORD = "UPSCdna@2024!";

export default function AdminSetupPage() {
  const router = useRouter();
  const [email, setEmail] = useState(DEFAULT_EMAIL);
  const [password, setPassword] = useState(DEFAULT_PASSWORD);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setDone(true);
      setTimeout(() => router.replace("/admin/login"), 3000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed";
      if (msg.includes("email-already-in-use")) {
        setError("This email already has an account. Go to /admin/login to sign in.");
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "var(--navy-900)" }}
    >
      {/* Ambient */}
      <div className="fixed w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "var(--saffron-500)", top: "-10%", right: "10%" }} />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: "linear-gradient(135deg,#FF9933,#ff6b00)" }}>
            <Brain size={28} color="#fff" strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            UPSC <span style={{ color: "var(--saffron-500)" }}>DNA</span>
          </h1>
          <div className="flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: "rgba(239,68,68,0.1)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.2)" }}>
            <ShieldCheck size={12} /> One-Time Admin Setup
          </div>
        </div>

        {done ? (
          <div className="glass-card p-8 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(16,185,129,0.15)", border: "2px solid rgba(16,185,129,0.3)" }}>
              <CheckCircle size={32} style={{ color: "#6ee7b7" }} />
            </div>
            <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              Admin Created! ✅
            </h2>
            <p className="text-sm mb-4" style={{ color: "var(--gray-400)" }}>
              Redirecting to login in 3 seconds…
            </p>
            <div className="p-4 rounded-xl text-left" style={{ background: "rgba(13,27,62,0.6)", border: "1px solid rgba(16,185,129,0.2)" }}>
              <p className="text-xs font-semibold mb-2" style={{ color: "#6ee7b7" }}>Your Admin Credentials:</p>
              <p className="text-sm font-mono" style={{ color: "var(--white)" }}>📧 {email}</p>
              <p className="text-sm font-mono" style={{ color: "var(--white)" }}>🔑 {password}</p>
              <p className="text-xs mt-3" style={{ color: "var(--gray-500)" }}>
                ⚠️ Save these credentials — you'll need them every time you log in.
              </p>
            </div>
          </div>
        ) : (
          <div className="glass-card p-8">
            <h2 className="text-xl font-bold mb-1" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              Create Admin Account
            </h2>
            <p className="text-xs mb-5" style={{ color: "var(--gray-500)" }}>
              Run this once to register your admin user. Delete this page afterwards.
            </p>

            <div className="p-3 rounded-xl mb-5 text-xs" style={{ background: "rgba(245,158,11,0.08)", color: "#fcd34d", border: "1px solid rgba(245,158,11,0.2)" }}>
              ⚠️ Delete <code className="mx-1 px-1 rounded" style={{ background: "rgba(0,0,0,0.3)" }}>src/app/admin/setup</code> after creating your account.
            </div>

            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field w-full py-3 px-4 text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5" style={{ color: "var(--gray-300)" }}>Password</label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field w-full py-3 px-4 pr-10 text-sm"
                    required
                    minLength={8}
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "var(--gray-500)" }}>
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2 px-4 py-3 rounded-xl text-sm"
                  style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.2)" }}>
                  <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 mt-1">
                {loading
                  ? <><Loader2 size={16} className="animate-spin" /> Creating admin account...</>
                  : "Create Admin Account"}
              </button>
            </form>
          </div>
        )}

        <p className="text-center text-xs mt-4" style={{ color: "var(--gray-500)" }}>
          Already have an account?{" "}
          <a href="/admin/login" style={{ color: "#a5b4fc" }}>Sign in here →</a>
        </p>
      </div>
    </div>
  );
}
