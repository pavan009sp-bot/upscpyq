"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Brain,
  Target,
  Zap,
  BarChart3,
  Newspaper,
  Shield,
  TrendingUp,
  ChevronRight,
  ArrowRight,
  Crosshair,
  Layers,
  Sparkles,
} from "lucide-react";

/* ─── Hero Animated Text ─── */
function HeroText() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <h1
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
        style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
      >
        UPSC cannot always
        <br />
        be predicted.
        <br />
        <span className="gradient-text">
          But uncertainty can{" "}
          <br className="hidden sm:block" />
          be trained for.
        </span>
      </h1>
    </div>
  );
}

/* ─── Animated Counter ─── */
function AnimatedCounter({
  target,
  suffix = "",
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done.current) {
          done.current = true;
          const dur = 2000;
          const steps = 50;
          const inc = target / steps;
          let cur = 0;
          const id = setInterval(() => {
            cur += inc;
            if (cur >= target) {
              setCount(target);
              clearInterval(id);
            } else {
              setCount(Math.floor(cur));
            }
          }, dur / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center px-4">
      <div className="stat-number text-2xl sm:text-3xl md:text-4xl">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="stat-label text-xs sm:text-sm mt-1">{label}</div>
    </div>
  );
}

/* ─── Feature Card ─── */
function FeatureCard({
  icon,
  title,
  description,
  color,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  delay: number;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="glass-card p-6 md:p-8 group cursor-default"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s ease ${delay}ms`,
      }}
    >
      <div
        className="feature-icon mb-5"
        style={{ background: color }}
      >
        {icon}
      </div>
      <h3
        className="text-lg font-semibold mb-2"
        style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: "var(--gray-300)" }}>
        {description}
      </p>
    </div>
  );
}

/* ─── Step Card ─── */
function StepCard({
  step,
  title,
  description,
  icon,
  delay,
}: {
  step: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: number;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative flex flex-col items-center text-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s ease ${delay}ms`,
      }}
    >
      {/* Step number */}
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold mb-4"
        style={{
          fontFamily: "Outfit, sans-serif",
          background: "linear-gradient(135deg, rgba(255,153,51,0.2), rgba(99,102,241,0.2))",
          border: "1px solid rgba(255,153,51,0.3)",
          color: "var(--saffron-400)",
        }}
      >
        {step}
      </div>
      <div className="mb-3" style={{ color: "var(--indigo-500)" }}>
        {icon}
      </div>
      <h4
        className="text-base font-semibold mb-2"
        style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
      >
        {title}
      </h4>
      <p className="text-sm" style={{ color: "var(--gray-500)" }}>
        {description}
      </p>
    </div>
  );
}

/* ─── Exam Badge ─── */
function ExamBadge({ name, delay }: { name: string; delay: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="glass-card px-6 py-4 text-center cursor-default"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.9)",
        transition: `all 0.5s ease ${delay}ms`,
      }}
    >
      <span
        className="text-sm font-semibold"
        style={{ color: "var(--white)" }}
      >
        {name}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   HOMEPAGE
   ═══════════════════════════════════════════════ */
export default function HomePage() {
  const features = [
    {
      icon: <Brain size={24} color="#fff" />,
      title: "PYQ Intelligence Engine",
      description:
        "Deep analytics on 50,000+ questions across UPSC CSE, CAPF, CDS, NDA, ESE, and more. Filter by difficulty, trap-type, elimination patterns, and conceptual depth.",
      color: "rgba(255, 153, 51, 0.2)",
    },
    {
      icon: <Target size={24} color="#fff" />,
      title: "Adaptive Test Series",
      description:
        "Simulates real UPSC uncertainty with randomized distributions, mixed difficulty, statement-based confusion, and elimination-heavy questions.",
      color: "rgba(99, 102, 241, 0.2)",
    },
    {
      icon: <Sparkles size={24} color="#fff" />,
      title: "AI-Powered Learning",
      description:
        "Personalized recommendations, weak-area analysis, adaptive revision planning, and performance prediction powered by advanced AI.",
      color: "rgba(139, 92, 246, 0.2)",
    },
    {
      icon: <Newspaper size={24} color="#fff" />,
      title: "Current Affairs Ecosystem",
      description:
        "Poster-based revision notes, concise summaries, infographic content, static-current linkage, and monthly compilations for rapid revision.",
      color: "rgba(16, 185, 129, 0.2)",
    },
    {
      icon: <Shield size={24} color="#fff" />,
      title: "Uncertainty Training",
      description:
        "Elimination drills, trap detection, guessing pattern analysis, and panic-zone identification to build real exam resilience.",
      color: "rgba(245, 158, 11, 0.2)",
    },
    {
      icon: <BarChart3 size={24} color="#fff" />,
      title: "Performance Analytics",
      description:
        "Heatmaps, panic zones, behavioral insights, uncertainty handling scores, and subject-wise strength tracking with actionable intelligence.",
      color: "rgba(59, 130, 246, 0.2)",
    },
  ];

  const steps = [
    {
      title: "Analyze",
      description: "Understand your strengths, weaknesses, and behavioral patterns through deep diagnostics.",
      icon: <Crosshair size={28} />,
    },
    {
      title: "Practice",
      description: "Engage with categorized PYQs, adaptive tests, and elimination drills.",
      icon: <Target size={28} />,
    },
    {
      title: "Adapt",
      description: "AI learns your patterns and adjusts difficulty, recommendations, and revision schedules.",
      icon: <Layers size={28} />,
    },
    {
      title: "Master",
      description: "Build genuine uncertainty resilience and walk into the exam hall with analytical confidence.",
      icon: <TrendingUp size={28} />,
    },
  ];

  const exams = [
    "UPSC CSE",
    "CAPF",
    "CDS",
    "NDA",
    "ESE",
    "EPFO",
    "IFoS",
    "CMS",
    "Geo Scientist",
    "State PSCs",
  ];

  const philosophyCards = [
    {
      quote:
        "Traditional coaching teaches you to predict the paper. We train you for what happens when the paper cannot be predicted.",
      author: "The UPSC DNA Approach",
    },
    {
      quote:
        "Elimination ability matters more than knowledge recall. The aspirant who can rule out 2 wrong options has a 50% chance even in total uncertainty.",
      author: "Elimination-First Philosophy",
    },
    {
      quote:
        "Your preparation should be measured not by how many facts you know, but by how well you handle questions you've never seen before.",
      author: "Uncertainty Quotient",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0" style={{ background: "var(--navy-950)" }} />
        <div className="absolute inset-0 dot-pattern opacity-40" />

        {/* Ambient blobs */}
        <div
          className="ambient-blob animate-pulse-slow"
          style={{
            width: 500,
            height: 500,
            top: "-10%",
            right: "-5%",
            background: "radial-gradient(circle, rgba(255,153,51,0.08) 0%, transparent 70%)",
          }}
        />
        <div
          className="ambient-blob animate-pulse-slow"
          style={{
            width: 600,
            height: 600,
            bottom: "-15%",
            left: "-10%",
            background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
            animationDelay: "2s",
          }}
        />
        <div
          className="ambient-blob animate-float"
          style={{
            width: 300,
            height: 300,
            top: "30%",
            right: "15%",
            background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="section-container relative z-10 py-20">
          <div className="max-w-4xl">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-8 animate-fade-in"
              style={{
                background: "rgba(255, 153, 51, 0.1)",
                border: "1px solid rgba(255, 153, 51, 0.25)",
                color: "var(--saffron-400)",
              }}
            >
              <Zap size={12} />
              Intelligence-Driven UPSC Preparation
            </div>

            {/* Hero Heading */}
            <HeroText />

            {/* Subtext */}
            <div
              className="mt-8 flex flex-wrap gap-3 animate-fade-in"
              style={{ animationDelay: "0.5s" }}
            >
              {[
                "Elimination Ability",
                "Analytical Thinking",
                "Conceptual Clarity",
                "Real Exam Pressure",
                "UPSC-Level Uncertainty",
              ].map((item) => (
                <span
                  key={item}
                  className="tag"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div
              className="mt-10 flex flex-wrap gap-4 animate-fade-in"
              style={{ animationDelay: "0.8s" }}
            >
              <a href="/signup" className="btn-primary">
                Start Practicing
                <ArrowRight size={16} />
              </a>
              <a href="/dashboard/pyq" className="btn-secondary">
                Explore PYQs
              </a>
              <a href="/dashboard/quiz" className="btn-ghost">
                Attempt Daily Quiz
              </a>
            </div>
          </div>

          {/* Hero Visual — Abstract analytical graphic */}
          <div className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2">
            <div className="relative w-[380px] h-[380px]">
              {/* Concentric rings */}
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute inset-0 rounded-full"
                  style={{
                    border: `1px solid rgba(99, 102, 241, ${0.15 - i * 0.04})`,
                    transform: `scale(${1 - i * 0.2})`,
                    top: `${i * 10}%`,
                    left: `${i * 10}%`,
                    right: `${i * 10}%`,
                    bottom: `${i * 10}%`,
                    animation: `pulseSlow ${4 + i}s ease-in-out infinite`,
                    animationDelay: `${i * 0.5}s`,
                  }}
                />
              ))}
              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-24 h-24 rounded-2xl flex items-center justify-center animate-float"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,153,51,0.15), rgba(99,102,241,0.15))",
                    border: "1px solid rgba(255,153,51,0.2)",
                  }}
                >
                  <Brain size={40} style={{ color: "var(--saffron-400)" }} />
                </div>
              </div>
              {/* Floating data points */}
              {[
                { x: "10%", y: "20%", label: "PYQ", delay: 0 },
                { x: "75%", y: "15%", label: "Analysis", delay: 1 },
                { x: "85%", y: "65%", label: "Adapt", delay: 2 },
                { x: "5%", y: "70%", label: "Drill", delay: 1.5 },
              ].map((pt) => (
                <div
                  key={pt.label}
                  className="absolute animate-float"
                  style={{
                    left: pt.x,
                    top: pt.y,
                    animationDelay: `${pt.delay}s`,
                  }}
                >
                  <div
                    className="glass-card px-3 py-1.5 text-xs font-medium"
                    style={{ color: "var(--gray-300)" }}
                  >
                    {pt.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <section
        className="relative py-8 md:py-10"
        style={{
          background: "linear-gradient(180deg, var(--navy-950) 0%, var(--navy-900) 100%)",
          borderTop: "1px solid rgba(99,102,241,0.1)",
          borderBottom: "1px solid rgba(99,102,241,0.1)",
        }}
      >
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <AnimatedCounter target={50000} suffix="+" label="PYQs Analyzed" />
            <AnimatedCounter target={12} suffix="+" label="Exams Covered" />
            <AnimatedCounter target={25000} suffix="+" label="Active Aspirants" />
            <AnimatedCounter target={98} suffix="%" label="Satisfaction Rate" />
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="section-container relative z-10">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="badge badge-indigo mb-4 inline-flex">
              <Sparkles size={12} />
              Platform Features
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
            >
              Everything You Need to{" "}
              <span className="gradient-text">Master Uncertainty</span>
            </h2>
            <p
              className="text-base md:text-lg max-w-2xl mx-auto"
              style={{ color: "var(--gray-300)" }}
            >
              A complete ecosystem designed around how UPSC actually tests you — not how coaching institutes want you to study.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section
        className="relative py-20 md:py-28"
        style={{ background: "var(--navy-950)" }}
      >
        <div className="section-container relative z-10">
          <div className="text-center mb-16">
            <span className="badge badge-saffron mb-4 inline-flex">
              Methodology
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
            >
              The{" "}
              <span className="gradient-text">4-Step</span>{" "}
              Intelligence Loop
            </h2>
            <p
              className="text-base md:text-lg max-w-2xl mx-auto"
              style={{ color: "var(--gray-300)" }}
            >
              A continuous cycle that evolves with your preparation, making you sharper with every attempt.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <StepCard key={s.title} step={i + 1} {...s} delay={i * 150} />
            ))}
          </div>

          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block relative -mt-[140px] mb-8 mx-auto max-w-3xl">
            <div
              className="h-[2px] w-full"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,153,51,0.3), rgba(99,102,241,0.3), transparent)",
              }}
            />
          </div>
        </div>
      </section>

      {/* ═══ EXAM COVERAGE ═══ */}
      <section className="relative py-20 md:py-28">
        <div className="section-container relative z-10">
          <div className="text-center mb-12">
            <span className="badge badge-success mb-4 inline-flex">
              Comprehensive Coverage
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
            >
              PYQs From{" "}
              <span className="gradient-text">Every Major Exam</span>
            </h2>
            <p
              className="text-base md:text-lg max-w-2xl mx-auto"
              style={{ color: "var(--gray-300)" }}
            >
              Deep-categorized questions spanning a decade of competitive examinations.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {exams.map((exam, i) => (
              <ExamBadge key={exam} name={exam} delay={i * 60} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PHILOSOPHY ═══ */}
      <section
        className="relative py-20 md:py-28"
        style={{ background: "var(--navy-950)" }}
      >
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="section-container relative z-10">
          <div className="text-center mb-14">
            <span className="badge badge-saffron mb-4 inline-flex">
              Our Philosophy
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold"
              style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
            >
              Why UPSC DNA Is{" "}
              <span className="gradient-text">Different</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {philosophyCards.map((card, i) => (
              <div
                key={i}
                className="glass-card p-8 flex flex-col justify-between"
              >
                <div>
                  <div
                    className="text-3xl mb-4"
                    style={{ color: "var(--saffron-500)", fontFamily: "serif" }}
                  >
                    &ldquo;
                  </div>
                  <p
                    className="text-sm md:text-base leading-relaxed mb-6"
                    style={{ color: "var(--gray-300)" }}
                  >
                    {card.quote}
                  </p>
                </div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--saffron-400)" }}
                >
                  — {card.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(255,153,51,0.08) 0%, rgba(99,102,241,0.08) 50%, rgba(139,92,246,0.08) 100%)",
          }}
        />
        <div className="absolute inset-0 dot-pattern opacity-20" />

        {/* Glow spots */}
        <div
          className="ambient-blob"
          style={{
            width: 400,
            height: 400,
            top: "-20%",
            left: "50%",
            transform: "translateX(-50%)",
            background: "radial-gradient(circle, rgba(255,153,51,0.12) 0%, transparent 70%)",
          }}
        />

        <div className="section-container relative z-10 text-center">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
          >
            Begin Your Preparation
            <br />
            <span className="gradient-text">Journey Today</span>
          </h2>
          <p
            className="text-base md:text-lg max-w-xl mx-auto mb-10"
            style={{ color: "var(--gray-300)" }}
          >
            Join thousands of aspirants who are training for uncertainty, not memorizing for prediction. Your first step starts here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/signup" className="btn-primary text-base px-8 py-4">
              Create Free Account
              <ChevronRight size={18} />
            </a>
            <a href="/dashboard/pyq" className="btn-secondary text-base px-8 py-4">
              Browse PYQs
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
