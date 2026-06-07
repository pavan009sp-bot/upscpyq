import React from "react";
import Badge from "./Badge";

interface SectionHeaderProps {
  badge?: string;
  badgeVariant?: "saffron" | "indigo" | "success";
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  badge,
  badgeVariant = "saffron",
  title,
  titleHighlight,
  subtitle,
  centered = true,
  className = "",
}: SectionHeaderProps) {
  const alignment = centered ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 ${alignment} ${className}`}>
      {badge && <Badge variant={badgeVariant}>{badge}</Badge>}
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold"
        style={{ color: "var(--white)" }}
      >
        {title}{" "}
        {titleHighlight && (
          <span className="gradient-text">{titleHighlight}</span>
        )}
      </h2>
      {subtitle && (
        <p
          className="text-base md:text-lg max-w-2xl leading-relaxed"
          style={{ color: "var(--gray-300)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
