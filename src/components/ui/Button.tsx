"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  loading?: boolean;
  href?: string;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  loading = false,
  href,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseClass =
    variant === "primary"
      ? "btn-primary"
      : variant === "secondary"
        ? "btn-secondary"
        : "btn-ghost";

  const sizeClass = sizeClasses[size];
  const disabledClass = disabled || loading ? "opacity-50 pointer-events-none" : "";

  const content = (
    <>
      {loading ? (
        <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : icon ? (
        <span className="flex-shrink-0">{icon}</span>
      ) : null}
      {children && <span>{children}</span>}
      {iconRight && <span className="flex-shrink-0">{iconRight}</span>}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClass} ${sizeClass} ${disabledClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={`${baseClass} ${sizeClass} ${disabledClass} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {content}
    </button>
  );
}
