"use client";

import React, { useState } from "react";
import { Brain, Mail, ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-12 relative overflow-hidden"
      style={{ background: "var(--navy-900)" }}
    >
      {/* Background */}
      <div className="absolute inset-0 dot-pattern opacity-15" />
      <div
        className="ambient-blob"
        style={{
          width: 500,
          height: 500,
          top: "-10%",
          right: "-5%",
          background: "radial-gradient(circle, rgba(255,153,51,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="ambient-blob"
        style={{
          width: 400,
          height: 400,
          bottom: "-10%",
          left: "-5%",
          background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 mb-10 justify-center">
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

        <div className="glass-card p-8 md:p-10">
          {!submitted ? (
            <>
              <h2
                className="text-2xl font-bold mb-2 text-center"
                style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
              >
                Reset your password
              </h2>
              <p
                className="text-sm text-center mb-8"
                style={{ color: "var(--gray-500)" }}
              >
                Enter the email address associated with your account and we&apos;ll send you a reset link.
              </p>

              <form
                className="flex flex-col gap-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  icon={<Mail size={16} />}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="forgot-email"
                />

                <Button
                  variant="primary"
                  type="submit"
                  className="w-full justify-center py-3.5"
                >
                  Send Reset Link
                  <ArrowRight size={16} />
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{
                  background: "rgba(16, 185, 129, 0.15)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                }}
              >
                <CheckCircle size={32} style={{ color: "var(--success)" }} />
              </div>
              <h2
                className="text-2xl font-bold mb-3"
                style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
              >
                Check your email
              </h2>
              <p className="text-sm mb-2" style={{ color: "var(--gray-300)" }}>
                We&apos;ve sent a password reset link to
              </p>
              <p
                className="text-sm font-semibold mb-6"
                style={{ color: "var(--saffron-400)" }}
              >
                {email}
              </p>
              <p className="text-xs" style={{ color: "var(--gray-500)" }}>
                Didn&apos;t receive it? Check your spam folder or{" "}
                <button
                  onClick={() => setSubmitted(false)}
                  className="underline"
                  style={{ color: "var(--saffron-400)" }}
                >
                  try again
                </button>
              </p>
            </div>
          )}

          <div className="mt-6 text-center">
            <a
              href="/login"
              className="inline-flex items-center gap-1.5 text-sm font-medium"
              style={{ color: "var(--gray-300)" }}
            >
              <ArrowLeft size={14} />
              Back to login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
