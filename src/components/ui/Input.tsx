"use client";

import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  wrapperClassName?: string;
}

export default function Input({
  label,
  error,
  icon,
  wrapperClassName = "",
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={`flex flex-col gap-1.5 ${wrapperClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-gray-300"
          style={{ color: "var(--gray-300)" }}
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={`input-field ${icon ? "pl-10" : ""} ${error ? "border-red-500/60" : ""} ${className}`}
          {...props}
        />
      </div>
      {error && (
        <span className="text-xs font-medium" style={{ color: "var(--danger)" }}>
          {error}
        </span>
      )}
    </div>
  );
}
