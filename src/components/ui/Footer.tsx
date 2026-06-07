import React from "react";
import {
  Brain,
  Mail,
  ExternalLink,
} from "lucide-react";

const platformLinks = [
  { label: "PYQ Engine", href: "/dashboard/pyq" },
  { label: "Adaptive Tests", href: "/dashboard/tests" },
  { label: "Daily Quiz", href: "/dashboard/quiz" },
  { label: "Analytics", href: "/dashboard/analytics" },
  { label: "Current Affairs", href: "/dashboard/current-affairs" },
];

const resourceLinks = [
  { label: "Revision Posters", href: "/dashboard/posters" },
  { label: "Subject-wise PYQs", href: "/dashboard/pyq" },
  { label: "Elimination Drills", href: "/dashboard/tests" },
  { label: "Uncertainty Training", href: "/dashboard/tests" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Refund Policy", href: "/refund" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative"
      style={{ background: "var(--navy-950)" }}
    >
      {/* Gradient top border */}
      <div className="divider" />

      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2.5 mb-5">
              <div
                className="flex items-center justify-center w-9 h-9 rounded-lg"
                style={{
                  background: "linear-gradient(135deg, #FF9933 0%, #ff6b00 100%)",
                }}
              >
                <Brain size={20} color="#fff" strokeWidth={2.5} />
              </div>
              <span
                className="text-lg font-bold tracking-tight"
                style={{
                  fontFamily: "Outfit, sans-serif",
                  color: "var(--white)",
                }}
              >
                UPSC <span style={{ color: "var(--saffron-500)" }}>DNA</span>
              </span>
            </a>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "var(--gray-500)" }}
            >
              Train for the real nature of competitive examinations. Build elimination ability, handle uncertainty, and prepare with intelligence.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://t.me/upscdna"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-300 hover:scale-110"
                style={{
                  background: "rgba(99, 102, 241, 0.12)",
                  border: "1px solid rgba(99, 102, 241, 0.2)",
                  color: "var(--gray-300)",
                }}
                aria-label="Telegram"
              >
                <ExternalLink size={16} />
              </a>
              <a
                href="mailto:contact@upscdna.com"
                className="flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-300 hover:scale-110"
                style={{
                  background: "rgba(99, 102, 241, 0.12)",
                  border: "1px solid rgba(99, 102, 241, 0.2)",
                  color: "var(--gray-300)",
                }}
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Platform Column */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-wider mb-5"
              style={{ color: "var(--white)" }}
            >
              Platform
            </h4>
            <ul className="flex flex-col gap-3">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: "var(--gray-500)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-wider mb-5"
              style={{ color: "var(--white)" }}
            >
              Resources
            </h4>
            <ul className="flex flex-col gap-3">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: "var(--gray-500)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-wider mb-5"
              style={{ color: "var(--white)" }}
            >
              Legal
            </h4>
            <ul className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: "var(--gray-500)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(99, 102, 241, 0.1)" }}
        >
          <p className="text-xs" style={{ color: "var(--gray-500)" }}>
            © {currentYear} UPSC DNA. All rights reserved.
          </p>
          <p
            className="text-xs italic"
            style={{ color: "var(--gray-500)" }}
          >
            &ldquo;UPSC cannot always be predicted. But uncertainty can be trained for.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
