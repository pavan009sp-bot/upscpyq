"use client";

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  animated?: boolean;
  glow?: "saffron" | "indigo";
  hoverable?: boolean;
  padding?: string;
  as?: "div" | "section" | "article";
}

export default function Card({
  children,
  className = "",
  animated = false,
  glow,
  hoverable = true,
  padding = "p-6",
  as: Component = "div",
}: CardProps) {
  const glowClass = glow ? (glow === "saffron" ? "glow-saffron" : "glow-indigo") : "";
  const animatedClass = animated ? "animated-border" : "";
  const hoverClass = hoverable ? "" : "[&]:hover:transform-none [&]:hover:shadow-none";

  return (
    <Component
      className={`glass-card ${padding} ${glowClass} ${animatedClass} ${hoverClass} ${className}`}
    >
      {children}
    </Component>
  );
}
