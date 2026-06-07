"use client";

import React, { useState } from "react";
import {
  Newspaper,
  ExternalLink,
  Tag,
  Calendar,
  ChevronRight,
  Search,
  BookOpen,
  Link2,
  FileText,
  ArrowRight,
  Layers,
} from "lucide-react";

type ArticleCategory =
  | "Economy"
  | "International"
  | "Environment"
  | "Polity"
  | "Science & Tech"
  | "Social";

interface Article {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
  category: ArticleCategory;
  staticLink: string;
  readTime: number;
  important: boolean;
  tags: string[];
}

const ARTICLES: Article[] = [
  {
    id: "ca-001",
    title: "RBI Monetary Policy Committee Keeps Repo Rate Unchanged at 6.5%",
    summary: "The Reserve Bank of India's Monetary Policy Committee maintained the repo rate at 6.5% for the 6th consecutive time, citing food inflation concerns while projecting GDP growth at 7.2% for FY2026-27.",
    date: "Jun 4, 2026",
    source: "RBI Press Release",
    category: "Economy",
    staticLink: "Monetary Policy, RBI, FRBM Act, Inflation Targeting Framework",
    readTime: 4,
    important: true,
    tags: ["MPC", "Repo Rate", "Inflation", "GDP"],
  },
  {
    id: "ca-002",
    title: "India Signs Digital Economy Framework Agreement Under IPEF",
    summary: "India has signed the Indo-Pacific Economic Framework for Prosperity (IPEF)'s digital economy chapter, focusing on data flows, AI governance, and cybersecurity standards with 13 partner nations.",
    date: "Jun 3, 2026",
    source: "MEA Press Release",
    category: "International",
    staticLink: "WTO, Digital Trade, RCEP, ASEAN, Trade Agreements",
    readTime: 5,
    important: true,
    tags: ["IPEF", "Digital Economy", "Trade", "Indo-Pacific"],
  },
  {
    id: "ca-003",
    title: "Supreme Court Rules on Forest Rights Act Implementation",
    summary: "The Supreme Court directed states to complete the recognition of forest dwellers' rights under the Forest Rights Act, 2006, and restrain from any evictions until pending claims are resolved.",
    date: "Jun 3, 2026",
    source: "Supreme Court Order",
    category: "Polity",
    staticLink: "Scheduled Tribes, PESA Act, Forest Rights Act 2006, Biodiversity Conservation",
    readTime: 6,
    important: true,
    tags: ["Forest Rights", "Tribal Rights", "Supreme Court", "PESA"],
  },
  {
    id: "ca-004",
    title: "India's First Green Hydrogen Hub to be Set Up in Visakhapatnam",
    summary: "The government announced that India's first dedicated Green Hydrogen production hub will come up in Visakhapatnam, aligned with the National Green Hydrogen Mission targeting 5 MMT production by 2030.",
    date: "Jun 2, 2026",
    source: "Ministry of New & Renewable Energy",
    category: "Science & Tech",
    staticLink: "National Hydrogen Mission, Renewable Energy, Paris Agreement NDCs",
    readTime: 4,
    important: false,
    tags: ["Green Hydrogen", "Renewable Energy", "Net Zero", "MNRE"],
  },
  {
    id: "ca-005",
    title: "IPCC Report Warns About Accelerated Glacial Retreat in Himalayas",
    summary: "A new IPCC-linked study indicates Himalayan glaciers are retreating at a rate 65% faster than the 2000s baseline, threatening water security for 200 million people in the Indus-Ganga plains.",
    date: "Jun 2, 2026",
    source: "IPCC",
    category: "Environment",
    staticLink: "IPCC, Climate Change, Glacial Retreat, River Systems, Cryosphere",
    readTime: 7,
    important: true,
    tags: ["IPCC", "Glaciers", "Climate Change", "Himalayas", "Water Security"],
  },
  {
    id: "ca-006",
    title: "Pradhan Mantri Awas Yojana Urban 2.0 Achieves 50 Lakh Houses Target",
    summary: "The Housing and Urban Affairs Ministry announced that PMAY-Urban 2.0 has achieved the milestone of 50 lakh sanctioned houses, with 32 lakh already delivered ahead of the 2027 deadline.",
    date: "Jun 1, 2026",
    source: "Ministry of Housing",
    category: "Social",
    staticLink: "Urban Development, Affordable Housing, Smart Cities Mission, AMRUT",
    readTime: 3,
    important: false,
    tags: ["PMAY", "Housing", "Urban Development", "Welfare Schemes"],
  },
  {
    id: "ca-007",
    title: "India-Australia Critical Minerals Agreement Signed",
    summary: "India and Australia have finalized a bilateral Critical Minerals Agreement covering lithium, cobalt, and rare earth elements, complementing the Comprehensive Economic Cooperation Agreement (CECA).",
    date: "May 31, 2026",
    source: "MEA",
    category: "International",
    staticLink: "Critical Minerals, Battery Technology, EV Policy, Bilateral Trade, QUAD",
    readTime: 5,
    important: true,
    tags: ["Critical Minerals", "Australia", "QUAD", "EV", "Bilateral"],
  },
  {
    id: "ca-008",
    title: "Digital Personal Data Protection Act Rules Notified",
    summary: "The government has notified detailed rules under the Digital Personal Data Protection Act, 2023, specifying consent mechanisms, data principal rights, and data fiduciary obligations with a 6-month compliance window.",
    date: "May 30, 2026",
    source: "MeitY",
    category: "Polity",
    staticLink: "Data Privacy, IT Act 2000, Right to Privacy (Puttaswamy), Surveillance Laws",
    readTime: 6,
    important: true,
    tags: ["DPDP Act", "Data Privacy", "Digital Rights", "MeitY"],
  },
];

const CAT_COLORS: Record<ArticleCategory, { bg: string; color: string }> = {
  Economy: { bg: "rgba(255,153,51,0.12)", color: "#FFB347" },
  International: { bg: "rgba(59,130,246,0.12)", color: "#93c5fd" },
  Environment: { bg: "rgba(16,185,129,0.12)", color: "#6ee7b7" },
  Polity: { bg: "rgba(99,102,241,0.12)", color: "#a5b4fc" },
  "Science & Tech": { bg: "rgba(139,92,246,0.12)", color: "#c4b5fd" },
  Social: { bg: "rgba(245,158,11,0.12)", color: "#fcd34d" },
};

const ALL_CATS: ArticleCategory[] = [
  "Economy", "International", "Environment", "Polity", "Science & Tech", "Social",
];

function ArticleCard({ article }: { article: Article }) {
  const [expanded, setExpanded] = useState(false);
  const catStyle = CAT_COLORS[article.category];

  return (
    <article className="glass-card p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-lg"
            style={{ background: catStyle.bg, color: catStyle.color }}
          >
            {article.category}
          </span>
          {article.important && (
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider"
              style={{ background: "rgba(239,68,68,0.1)", color: "#fca5a5" }}
            >
              Must Read
            </span>
          )}
          <span className="flex items-center gap-1 text-xs" style={{ color: "var(--gray-500)" }}>
            <Calendar size={11} />
            {article.date}
          </span>
          <span className="text-xs" style={{ color: "var(--gray-500)" }}>
            · {article.readTime} min read
          </span>
        </div>
      </div>

      {/* Title */}
      <h3
        className="text-base font-semibold leading-snug"
        style={{ fontFamily: "Outfit, sans-serif", color: "var(--white)" }}
      >
        {article.title}
      </h3>

      {/* Summary */}
      <p className="text-sm leading-relaxed" style={{ color: "var(--gray-300)" }}>
        {article.summary}
      </p>

      {/* Static Link */}
      <div
        className="p-3 rounded-xl flex items-start gap-2"
        style={{ background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.12)" }}
      >
        <Link2 size={13} className="flex-shrink-0 mt-0.5" style={{ color: "#a5b4fc" }} />
        <div>
          <p className="text-[11px] font-semibold mb-0.5 uppercase tracking-wider" style={{ color: "#a5b4fc" }}>
            Static-Current Linkage
          </p>
          <p className="text-xs" style={{ color: "var(--gray-300)" }}>
            {article.staticLink}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px]"
            style={{ background: "rgba(255,255,255,0.04)", color: "var(--gray-300)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <Tag size={9} />
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3 text-xs" style={{ color: "var(--gray-500)" }}>
        <span>Source: {article.source}</span>
      </div>
    </article>
  );
}

export default function CurrentAffairsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | "All">("All");

  const filtered = ARTICLES.filter((a) => {
    const matchesSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.summary.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCategory === "All" || a.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Newspaper size={20} style={{ color: "var(--saffron-400)" }} />
          <h1 className="text-2xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Current Affairs Ecosystem
          </h1>
        </div>
        <p className="text-sm" style={{ color: "var(--gray-500)" }}>
          Curated with static-current linkages for deep UPSC relevance.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--gray-500)" }} />
        <input
          type="text"
          placeholder="Search current affairs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field pl-10 pr-4 py-3 text-sm w-full"
          id="ca-search"
        />
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {(["All", ...ALL_CATS] as (ArticleCategory | "All")[]).map((cat) => {
          const isActive = activeCategory === cat;
          const style = cat !== "All" ? CAT_COLORS[cat as ArticleCategory] : null;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: isActive ? (style?.bg || "rgba(255,153,51,0.15)") : "rgba(13,27,62,0.4)",
                color: isActive ? (style?.color || "var(--saffron-400)") : "var(--gray-300)",
                border: `1px solid ${isActive ? (style?.color || "var(--saffron-500)") + "40" : "rgba(99,102,241,0.1)"}`,
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Stats */}
      <div className="flex gap-4 mb-6 text-xs" style={{ color: "var(--gray-500)" }}>
        <span>{filtered.length} articles</span>
        <span>·</span>
        <span>{filtered.filter((a) => a.important).length} Must Read</span>
        <span>·</span>
        <span>Updated daily at 9 AM IST</span>
      </div>

      {/* Articles grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </div>
  );
}
