"use client";

import React, { useState } from "react";
import {
  Image,
  Search,
  Download,
  Bookmark,
  BookmarkCheck,
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Star,
  Filter,
} from "lucide-react";

type PosterCategory =
  | "Indian Polity"
  | "Economy"
  | "Geography"
  | "Indian History"
  | "Environment"
  | "Science & Tech"
  | "Art & Culture"
  | "Current Affairs";

interface Poster {
  id: string;
  title: string;
  subtitle: string;
  category: PosterCategory;
  subject: string;
  tags: string[];
  filename: string;
  premium: boolean;
  new?: boolean;
  popular?: boolean;
  bookmarked?: boolean;
  downloads: number;
  rating: number;
}

const POSTERS: Poster[] = [
  {
    id: "p1",
    title: "Fundamental Rights",
    subtitle: "Article 12-35 — Complete Overview",
    category: "Indian Polity",
    subject: "Constitutional Law",
    tags: ["Article 12-35", "UPSC CSE", "Polity"],
    filename: "/poster_polity_1780577612617.png",
    premium: false,
    popular: true,
    downloads: 8432,
    rating: 4.8,
  },
  {
    id: "p2",
    title: "Monetary Policy Tools",
    subtitle: "RBI Instruments — Repo, CRR, SLR & more",
    category: "Economy",
    subject: "Banking & Finance",
    tags: ["RBI", "Monetary Policy", "Interest Rates"],
    filename: "/poster_economy_1780577626216.png",
    premium: false,
    popular: true,
    downloads: 6211,
    rating: 4.7,
  },
  {
    id: "p3",
    title: "Indian Monsoon Mechanism",
    subtitle: "Onset, Branches & Jet Stream",
    category: "Geography",
    subject: "Physical Geography",
    tags: ["Monsoon", "Jet Stream", "ITCZ"],
    filename: "/poster_geography_1780577640360.png",
    premium: false,
    new: true,
    downloads: 3108,
    rating: 4.6,
  },
  {
    id: "p4",
    title: "Nationalist Movements",
    subtitle: "1905-1947 — Complete Timeline",
    category: "Indian History",
    subject: "Modern History",
    tags: ["Freedom Struggle", "Gandhi", "Timeline"],
    filename: "/poster_history_1780577653002.png",
    premium: true,
    popular: true,
    downloads: 9871,
    rating: 4.9,
  },
  {
    id: "p5",
    title: "Biodiversity & Conservation",
    subtitle: "Hotspots, National Parks & Protected Areas",
    category: "Environment",
    subject: "Biodiversity",
    tags: ["Hotspots", "National Parks", "IUCN"],
    filename: "/poster_environment_1780577679492.png",
    premium: false,
    new: true,
    downloads: 2744,
    rating: 4.5,
  },
  {
    id: "p6",
    title: "ISRO — Space Milestones",
    subtitle: "1975-2023 Mission Timeline",
    category: "Science & Tech",
    subject: "Space Technology",
    tags: ["ISRO", "Chandrayaan", "Space"],
    filename: "/poster_current_affairs_1780577689663.png",
    premium: false,
    new: true,
    downloads: 5102,
    rating: 4.7,
  },
  {
    id: "p7",
    title: "Temple Architecture",
    subtitle: "Nagara vs Dravidian — Key Differences",
    category: "Art & Culture",
    subject: "Architecture",
    tags: ["Nagara", "Dravidian", "Temples"],
    filename: "/poster_art_culture_1780577702604.png",
    premium: true,
    downloads: 4320,
    rating: 4.6,
  },
];

const CAT_COLORS: Record<PosterCategory, { bg: string; color: string }> = {
  "Indian Polity": { bg: "rgba(99,102,241,0.15)", color: "#a5b4fc" },
  "Economy": { bg: "rgba(255,153,51,0.15)", color: "#FFB347" },
  "Geography": { bg: "rgba(16,185,129,0.15)", color: "#6ee7b7" },
  "Indian History": { bg: "rgba(245,158,11,0.15)", color: "#fcd34d" },
  "Environment": { bg: "rgba(52,211,153,0.15)", color: "#34d399" },
  "Science & Tech": { bg: "rgba(139,92,246,0.15)", color: "#c4b5fd" },
  "Art & Culture": { bg: "rgba(251,146,60,0.15)", color: "#fb923c" },
  "Current Affairs": { bg: "rgba(59,130,246,0.15)", color: "#93c5fd" },
};

const ALL_CATS: PosterCategory[] = [
  "Indian Polity", "Economy", "Geography", "Indian History",
  "Environment", "Science & Tech", "Art & Culture",
];

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({
  poster,
  all,
  onClose,
  onPrev,
  onNext,
}: {
  poster: Poster;
  all: Poster[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const idx = all.findIndex((p) => p.id === poster.id);
  const catStyle = CAT_COLORS[poster.category];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />

      <div
        className="relative z-10 flex flex-col"
        style={{ maxWidth: 900, width: "100%", maxHeight: "95vh" }}
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-5 py-3 rounded-t-2xl"
          style={{ background: "rgba(10,15,30,0.95)", border: "1px solid rgba(99,102,241,0.2)", borderBottom: "none" }}
        >
          <div>
            <h3 className="font-bold text-base" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
              {poster.title}
            </h3>
            <p className="text-xs" style={{ color: "var(--gray-500)" }}>{poster.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="text-xs px-2.5 py-1 rounded-lg font-semibold"
              style={{ background: catStyle.bg, color: catStyle.color }}
            >
              {poster.category}
            </span>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 rounded-lg"
              style={{ background: "rgba(99,102,241,0.1)", color: "var(--gray-300)" }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Image */}
        <div
          className="relative flex-1 overflow-hidden"
          style={{
            background: "rgba(10,15,30,0.98)",
            border: "1px solid rgba(99,102,241,0.15)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster.filename}
            alt={poster.title}
            className="w-full h-full object-contain"
            style={{ maxHeight: "70vh" }}
          />

          {/* Prev/Next arrows */}
          {idx > 0 && (
            <button
              onClick={onPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full"
              style={{ background: "rgba(10,15,30,0.8)", color: "var(--white)", border: "1px solid rgba(99,102,241,0.2)" }}
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {idx < all.length - 1 && (
            <button
              onClick={onNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full"
              style={{ background: "rgba(10,15,30,0.8)", color: "var(--white)", border: "1px solid rgba(99,102,241,0.2)" }}
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        {/* Bottom bar */}
        <div
          className="flex items-center justify-between px-5 py-3 rounded-b-2xl"
          style={{ background: "rgba(10,15,30,0.95)", border: "1px solid rgba(99,102,241,0.2)", borderTop: "none" }}
        >
          <div className="flex flex-wrap gap-1.5">
            {poster.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2 py-0.5 rounded"
                style={{ background: "rgba(99,102,241,0.08)", color: "#a5b4fc" }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: "var(--gray-500)" }}>
              {idx + 1} / {all.length}
            </span>
            <a
              href={poster.filename}
              download
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{ background: "rgba(255,153,51,0.12)", color: "var(--saffron-400)", border: "1px solid rgba(255,153,51,0.2)" }}
            >
              <Download size={13} />
              Download
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Poster Card ─────────────────────────────────────────────────────────────
function PosterCard({
  poster,
  onOpen,
  onToggleBookmark,
}: {
  poster: Poster;
  onOpen: () => void;
  onToggleBookmark: () => void;
}) {
  const catStyle = CAT_COLORS[poster.category];

  return (
    <article
      className="glass-card overflow-hidden group cursor-pointer flex flex-col"
      onClick={onOpen}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden" style={{ height: 200 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={poster.filename}
          alt={poster.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          style={{ background: "rgba(3,7,18,0.6)" }}
        >
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
            style={{ background: "rgba(255,153,51,0.2)", color: "var(--saffron-400)", border: "1px solid rgba(255,153,51,0.3)" }}
          >
            <ZoomIn size={15} />
            View Poster
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {poster.new && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase" style={{ background: "rgba(16,185,129,0.9)", color: "#fff" }}>New</span>
          )}
          {poster.popular && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase" style={{ background: "rgba(255,153,51,0.9)", color: "#fff" }}>Popular</span>
          )}
          {poster.premium && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase" style={{ background: "rgba(139,92,246,0.9)", color: "#fff" }}>Premium</span>
          )}
        </div>

        {/* Bookmark */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggleBookmark(); }}
          className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full"
          style={{ background: "rgba(10,15,30,0.7)", color: poster.bookmarked ? "var(--saffron-400)" : "var(--gray-300)" }}
        >
          {poster.bookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
        </button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded-md self-start"
          style={{ background: catStyle.bg, color: catStyle.color }}
        >
          {poster.category}
        </span>
        <h3
          className="text-sm font-bold leading-tight"
          style={{ fontFamily: "Outfit", color: "var(--white)" }}
        >
          {poster.title}
        </h3>
        <p className="text-xs" style={{ color: "var(--gray-500)" }}>{poster.subtitle}</p>
        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex items-center gap-1">
            <Star size={11} style={{ color: "#fcd34d" }} />
            <span className="text-xs font-medium" style={{ color: "var(--gray-300)" }}>{poster.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-xs" style={{ color: "var(--gray-500)" }}>
            <Download size={11} />
            {poster.downloads.toLocaleString()}
          </div>
        </div>
      </div>
    </article>
  );
}

// ═══════════════════════════════════════════════
//  REVISION POSTERS PAGE
// ═══════════════════════════════════════════════
export default function PostersPage() {
  const [posters, setPosters] = useState(POSTERS);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<PosterCategory | "All" | "Bookmarked">("All");
  const [lightboxPoster, setLightboxPoster] = useState<Poster | null>(null);

  const toggleBookmark = (id: string) => {
    setPosters((prev) =>
      prev.map((p) => (p.id === id ? { ...p, bookmarked: !p.bookmarked } : p))
    );
  };

  const filtered = posters.filter((p) => {
    const matchSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.subject.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchCat =
      activeCategory === "All"
        ? true
        : activeCategory === "Bookmarked"
        ? p.bookmarked
        : p.category === activeCategory;
    return matchSearch && matchCat;
  });

  const lightboxIdx = lightboxPoster ? filtered.findIndex((p) => p.id === lightboxPoster.id) : -1;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Image size={20} style={{ color: "var(--saffron-400)" }} />
          <h1 className="text-2xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
            Revision Posters
          </h1>
        </div>
        <p className="text-sm" style={{ color: "var(--gray-500)" }}>
          Visual infographics for rapid revision — designed for exam-day recall.
        </p>
      </div>

      {/* Stats */}
      <div
        className="flex flex-wrap gap-6 mb-6 px-5 py-3.5 rounded-xl"
        style={{ background: "rgba(13,27,62,0.4)", border: "1px solid rgba(99,102,241,0.1)" }}
      >
        {[
          { val: "7", label: "Total Posters" },
          { val: posters.filter((p) => p.new).length.toString(), label: "New This Week" },
          { val: posters.filter((p) => p.bookmarked).length.toString(), label: "Bookmarked" },
          { val: "12", label: "Subjects Covered" },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-2">
            <span className="text-lg font-bold" style={{ fontFamily: "Outfit", color: "var(--saffron-400)" }}>
              {s.val}
            </span>
            <span className="text-xs" style={{ color: "var(--gray-500)" }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--gray-500)" }} />
        <input
          type="text"
          placeholder="Search posters by title, subject, or tag..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field pl-10 pr-4 py-3 text-sm w-full"
          id="poster-search"
        />
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {(["All", "Bookmarked", ...ALL_CATS] as (PosterCategory | "All" | "Bookmarked")[]).map((cat) => {
          const isActive = activeCategory === cat;
          const style = cat !== "All" && cat !== "Bookmarked" ? CAT_COLORS[cat as PosterCategory] : null;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: isActive ? (style?.bg ?? "rgba(255,153,51,0.15)") : "rgba(13,27,62,0.4)",
                color: isActive ? (style?.color ?? "var(--saffron-400)") : "var(--gray-300)",
                border: `1px solid ${isActive ? ((style?.color ?? "var(--saffron-500)") + "40") : "rgba(99,102,241,0.1)"}`,
              }}
            >
              {cat === "Bookmarked" ? `⭐ ${cat}` : cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <Layers size={36} className="mx-auto mb-3" style={{ color: "var(--gray-500)" }} />
          <p className="text-sm" style={{ color: "var(--gray-500)" }}>No posters found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((poster) => (
            <PosterCard
              key={poster.id}
              poster={poster}
              onOpen={() => setLightboxPoster(poster)}
              onToggleBookmark={() => toggleBookmark(poster.id)}
            />
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxPoster && (
        <Lightbox
          poster={lightboxPoster}
          all={filtered}
          onClose={() => setLightboxPoster(null)}
          onPrev={() => lightboxIdx > 0 && setLightboxPoster(filtered[lightboxIdx - 1])}
          onNext={() => lightboxIdx < filtered.length - 1 && setLightboxPoster(filtered[lightboxIdx + 1])}
        />
      )}
    </div>
  );
}
