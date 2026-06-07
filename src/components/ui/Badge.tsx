import React from "react";

type BadgeVariant = "saffron" | "indigo" | "success";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  icon?: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  saffron: "badge-saffron",
  indigo: "badge-indigo",
  success: "badge-success",
};

export default function Badge({
  children,
  variant = "saffron",
  icon,
  className = "",
}: BadgeProps) {
  return (
    <span className={`badge ${variantClasses[variant]} ${className}`}>
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
}
