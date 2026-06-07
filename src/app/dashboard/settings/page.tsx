"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import {
  User,
  Mail,
  Bell,
  Shield,
  CreditCard,
  LogOut,
  ChevronRight,
  Check,
  BookOpen,
  Target,
  Globe,
  Smartphone,
  Moon,
  Volume2,
  Save,
} from "lucide-react";

type SettingsTab = "profile" | "notifications" | "preferences" | "security" | "subscription";

const TABS: { key: SettingsTab; label: string; icon: React.ReactNode }[] = [
  { key: "profile", label: "Profile", icon: <User size={16} /> },
  { key: "notifications", label: "Notifications", icon: <Bell size={16} /> },
  { key: "preferences", label: "Preferences", icon: <Globe size={16} /> },
  { key: "security", label: "Security", icon: <Shield size={16} /> },
  { key: "subscription", label: "Subscription", icon: <CreditCard size={16} /> },
];

// ─── Toggle switch ────────────────────────────────────────────────────────────
function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className="relative flex-shrink-0 w-10 h-5 rounded-full transition-colors duration-200"
      style={{ background: checked ? "var(--saffron-500)" : "rgba(99,102,241,0.15)" }}
      role="switch"
      aria-checked={checked}
    >
      <span
        className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200"
        style={{ transform: checked ? "translateX(20px)" : "translateX(0)" }}
      />
    </button>
  );
}

// ─── Section row ──────────────────────────────────────────────────────────────
function SettingRow({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div
      className="flex items-center justify-between gap-4 py-4"
      style={{ borderBottom: "1px solid rgba(99,102,241,0.08)" }}
    >
      <div>
        <p className="text-sm font-medium" style={{ color: "var(--white)" }}>{label}</p>
        {description && <p className="text-xs mt-0.5" style={{ color: "var(--gray-500)" }}>{description}</p>}
      </div>
      {children}
    </div>
  );
}

// ─── Profile Tab ─────────────────────────────────────────────────────────────
function ProfileTab() {
  const [name, setName] = useState("Pavan Aspirant");
  const [email, setEmail] = useState("pavan@example.com");
  const [exam, setExam] = useState("UPSC CSE");
  const [attempt, setAttempt] = useState("2nd");
  const [optional, setOptional] = useState("Political Science & IR");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Avatar */}
      <div className="flex items-center gap-5">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold"
          style={{
            background: "linear-gradient(135deg, rgba(255,153,51,0.3), rgba(99,102,241,0.3))",
            border: "2px solid rgba(255,153,51,0.3)",
            color: "var(--white)",
            fontFamily: "Outfit",
          }}
        >
          PA
        </div>
        <div>
          <p className="text-base font-semibold" style={{ color: "var(--white)" }}>{name}</p>
          <p className="text-sm mb-2" style={{ color: "var(--gray-500)" }}>{email}</p>
          <button
            className="text-xs px-3 py-1.5 rounded-lg font-medium"
            style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)" }}
          >
            Change Photo
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: "var(--gray-300)" }}>
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field w-full py-3 px-4 text-sm"
              id="settings-name"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: "var(--gray-300)" }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field w-full py-3 px-4 text-sm"
              id="settings-email"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: "var(--gray-300)" }}>
              Target Exam
            </label>
            <select value={exam} onChange={(e) => setExam(e.target.value)} className="input-field w-full py-3 px-4 text-sm" id="settings-exam">
              {["UPSC CSE", "CAPF", "CDS", "NDA", "ESE", "EPFO"].map((e) => (
                <option key={e}>{e}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: "var(--gray-300)" }}>
              Attempt
            </label>
            <select value={attempt} onChange={(e) => setAttempt(e.target.value)} className="input-field w-full py-3 px-4 text-sm" id="settings-attempt">
              {["1st", "2nd", "3rd", "4th", "5th", "6th+"].map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: "var(--gray-300)" }}>
              Optional Subject
            </label>
            <select value={optional} onChange={(e) => setOptional(e.target.value)} className="input-field w-full py-3 px-4 text-sm" id="settings-optional">
              {[
                "Not Selected", "Political Science & IR", "History", "Geography",
                "Public Administration", "Sociology", "Philosophy", "Psychology",
                "Economics", "Mathematics", "PSIR", "Anthropology",
              ].map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: "var(--gray-300)" }}>
            Bio / Preparation Note
          </label>
          <textarea
            rows={3}
            placeholder="Tell us about your preparation strategy, goals, or any notes..."
            className="input-field w-full py-3 px-4 text-sm resize-none"
            id="settings-bio"
            style={{ color: "var(--gray-300)" }}
          />
        </div>

        <button
          onClick={handleSave}
          className="btn-primary self-start"
        >
          {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Changes</>}
        </button>
      </div>
    </div>
  );
}

// ─── Notifications Tab ────────────────────────────────────────────────────────
function NotificationsTab() {
  const [notifs, setNotifs] = useState({
    dailyQuiz: true,
    streakReminder: true,
    weakAreaAlert: true,
    newPosters: false,
    testReminders: true,
    currentAffairsDigest: true,
    telegram: false,
    email: true,
    pushMobile: false,
  });

  const toggle = (key: keyof typeof notifs) =>
    setNotifs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div>
      <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--white)" }}>Activity Alerts</h3>
      <p className="text-xs mb-4" style={{ color: "var(--gray-500)" }}>Control which notifications you receive</p>
      <SettingRow label="Daily Quiz Reminder" description="Notified at 9 AM every day to attempt the daily quiz">
        <Toggle checked={notifs.dailyQuiz} onChange={() => toggle("dailyQuiz")} />
      </SettingRow>
      <SettingRow label="Streak Reminder" description="Reminded before midnight if you haven't practiced today">
        <Toggle checked={notifs.streakReminder} onChange={() => toggle("streakReminder")} />
      </SettingRow>
      <SettingRow label="Weak Area Alerts" description="Weekly report on your lowest accuracy subjects">
        <Toggle checked={notifs.weakAreaAlert} onChange={() => toggle("weakAreaAlert")} />
      </SettingRow>
      <SettingRow label="New Revision Posters" description="Alert when new posters are uploaded in your subjects">
        <Toggle checked={notifs.newPosters} onChange={() => toggle("newPosters")} />
      </SettingRow>
      <SettingRow label="Test Reminders" description="Reminder 1 hour before any scheduled mock test">
        <Toggle checked={notifs.testReminders} onChange={() => toggle("testReminders")} />
      </SettingRow>
      <SettingRow label="Current Affairs Digest" description="Daily summary of important current affairs links">
        <Toggle checked={notifs.currentAffairsDigest} onChange={() => toggle("currentAffairsDigest")} />
      </SettingRow>

      <h3 className="text-sm font-semibold mt-6 mb-1" style={{ color: "var(--white)" }}>Channels</h3>
      <p className="text-xs mb-4" style={{ color: "var(--gray-500)" }}>Where to receive notifications</p>
      <SettingRow label="Email Notifications" description="pavan@example.com">
        <Toggle checked={notifs.email} onChange={() => toggle("email")} />
      </SettingRow>
      <SettingRow label="Telegram Channel" description="@upscdna_bot — join our Telegram for daily alerts">
        <Toggle checked={notifs.telegram} onChange={() => toggle("telegram")} />
      </SettingRow>
      <SettingRow label="Push Notifications (Mobile)" description="Browser/PWA push notifications">
        <Toggle checked={notifs.pushMobile} onChange={() => toggle("pushMobile")} />
      </SettingRow>
    </div>
  );
}

// ─── Preferences Tab ─────────────────────────────────────────────────────────
function PreferencesTab() {
  const [prefs, setPrefs] = useState({
    darkMode: true,
    sounds: false,
    compactView: false,
    autoExplanation: true,
    showElimination: true,
    timerVisible: true,
  });
  const toggle = (key: keyof typeof prefs) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div>
      <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--white)" }}>Display</h3>
      <SettingRow label="Dark Mode" description="Use the dark analytical theme (recommended)">
        <Toggle checked={prefs.darkMode} onChange={() => toggle("darkMode")} />
      </SettingRow>
      <SettingRow label="Compact View" description="Denser layout showing more content per screen">
        <Toggle checked={prefs.compactView} onChange={() => toggle("compactView")} />
      </SettingRow>

      <h3 className="text-sm font-semibold mt-6 mb-4" style={{ color: "var(--white)" }}>Practice</h3>
      <SettingRow label="Auto-Show Explanation" description="Show explanation automatically after answering">
        <Toggle checked={prefs.autoExplanation} onChange={() => toggle("autoExplanation")} />
      </SettingRow>
      <SettingRow label="Elimination Logic Panel" description="Always show the elimination logic panel in explanations">
        <Toggle checked={prefs.showElimination} onChange={() => toggle("showElimination")} />
      </SettingRow>
      <SettingRow label="Timer Visible in Tests" description="Show countdown timer during test attempts">
        <Toggle checked={prefs.timerVisible} onChange={() => toggle("timerVisible")} />
      </SettingRow>
      <SettingRow label="Answer Sounds" description="Play a sound when you answer correctly or incorrectly">
        <Toggle checked={prefs.sounds} onChange={() => toggle("sounds")} />
      </SettingRow>
    </div>
  );
}

// ─── Security Tab ─────────────────────────────────────────────────────────────
function SecurityTab() {
  return (
    <div>
      <SettingRow label="Change Password" description="Last changed: 45 days ago">
        <button className="text-xs px-3 py-1.5 rounded-lg" style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)" }}>
          Update
        </button>
      </SettingRow>
      <SettingRow label="Two-Factor Authentication" description="Add an extra layer of security to your account">
        <button className="text-xs px-3 py-1.5 rounded-lg" style={{ background: "rgba(16,185,129,0.1)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.2)" }}>
          Enable 2FA
        </button>
      </SettingRow>
      <SettingRow label="Active Sessions" description="Currently logged in on 1 device">
        <button className="text-xs px-3 py-1.5 rounded-lg" style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.15)" }}>
          Manage
        </button>
      </SettingRow>
      <SettingRow label="Download My Data" description="Request a copy of all your data">
        <button className="text-xs px-3 py-1.5 rounded-lg" style={{ background: "rgba(99,102,241,0.08)", color: "var(--gray-300)", border: "1px solid rgba(99,102,241,0.15)" }}>
          Request
        </button>
      </SettingRow>
      <SettingRow label="Delete Account" description="Permanently delete your account and all data">
        <button className="text-xs px-3 py-1.5 rounded-lg" style={{ background: "rgba(239,68,68,0.08)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.2)" }}>
          Delete
        </button>
      </SettingRow>
    </div>
  );
}

// ─── Subscription Tab ─────────────────────────────────────────────────────────
function SubscriptionTab() {
  return (
    <div>
      {/* Current plan */}
      <div
        className="p-5 rounded-2xl mb-6"
        style={{ background: "rgba(255,153,51,0.06)", border: "1px solid rgba(255,153,51,0.15)" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold mb-1" style={{ color: "var(--saffron-400)" }}>Current Plan</p>
            <p className="text-xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>Free Tier</p>
            <p className="text-xs mt-1" style={{ color: "var(--gray-500)" }}>Access to 500 PYQs, 3 tests/month, basic analytics</p>
          </div>
          <a href="/upgrade" className="btn-primary text-xs px-5 py-2.5">
            Upgrade to Pro
          </a>
        </div>
      </div>

      {/* Feature comparison */}
      <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--white)" }}>Plan Comparison</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" style={{ borderCollapse: "separate", borderSpacing: "0 4px" }}>
          <thead>
            <tr>
              <th className="text-left py-2 px-4 text-xs font-semibold" style={{ color: "var(--gray-300)" }}>Feature</th>
              <th className="text-center py-2 px-4 text-xs font-semibold" style={{ color: "var(--gray-300)" }}>Free</th>
              <th className="text-center py-2 px-4 text-xs font-semibold" style={{ color: "var(--saffron-400)" }}>Pro ₹399/mo</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["PYQ Access", "500 questions", "50,000+ questions"],
              ["Test Series", "3 tests/month", "Unlimited"],
              ["Elimination Drills", "2/month", "Unlimited"],
              ["Uncertainty Drills", "❌", "✅"],
              ["Full-Length Mocks", "❌", "✅ (monthly)"],
              ["Analytics", "Basic", "Full behavioral insights"],
              ["Revision Posters", "5 posters", "All posters + downloads"],
              ["Current Affairs", "3 articles/day", "Full archive"],
              ["AI Recommendations", "❌", "✅ Personalized"],
              ["Telegram Alerts", "❌", "✅ Daily digest"],
              ["Priority Support", "❌", "✅ 24h response"],
            ].map(([feat, free, pro]) => (
              <tr
                key={feat}
                style={{ background: "rgba(13,27,62,0.3)", borderRadius: 8 }}
              >
                <td className="py-3 px-4 text-xs rounded-l-xl" style={{ color: "var(--gray-300)" }}>{feat}</td>
                <td className="py-3 px-4 text-xs text-center" style={{ color: "var(--gray-500)" }}>{free}</td>
                <td className="py-3 px-4 text-xs text-center rounded-r-xl" style={{ color: "#6ee7b7" }}>{pro}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
//  SETTINGS PAGE
// ═══════════════════════════════════════════════
export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  const TabContent = () => {
    switch (activeTab) {
      case "profile": return <ProfileTab />;
      case "notifications": return <NotificationsTab />;
      case "preferences": return <PreferencesTab />;
      case "security": return <SecurityTab />;
      case "subscription": return <SubscriptionTab />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "Outfit", color: "var(--white)" }}>
          Settings
        </h1>
        <p className="text-sm" style={{ color: "var(--gray-500)" }}>Manage your account, preferences, and subscription.</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <div className="w-48 flex-shrink-0 hidden md:block">
          <div className="glass-card p-3 flex flex-col gap-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-all"
                  style={{
                    background: isActive ? "rgba(255,153,51,0.1)" : "transparent",
                    color: isActive ? "var(--saffron-400)" : "var(--gray-300)",
                    borderLeft: `3px solid ${isActive ? "var(--saffron-500)" : "transparent"}`,
                  }}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
            {/* Logout */}
            <div className="mt-2 pt-2" style={{ borderTop: "1px solid rgba(99,102,241,0.08)" }}>
              <button
                onClick={async () => { await signOut(auth); window.location.href = "/login"; }}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium w-full text-left transition-all"
                style={{ color: "#fca5a5" }}
              >
                <LogOut size={16} />
                Log Out
              </button>
            </div>
          </div>
        </div>

        {/* Mobile tabs */}
        <div className="md:hidden flex gap-1.5 mb-4 flex-wrap w-full">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{
                background: activeTab === tab.key ? "rgba(255,153,51,0.12)" : "rgba(13,27,62,0.4)",
                color: activeTab === tab.key ? "var(--saffron-400)" : "var(--gray-300)",
                border: `1px solid ${activeTab === tab.key ? "rgba(255,153,51,0.3)" : "rgba(99,102,241,0.1)"}`,
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="glass-card p-6">
            <TabContent />
          </div>
        </div>
      </div>
    </div>
  );
}
