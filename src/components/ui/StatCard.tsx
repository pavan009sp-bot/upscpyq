"use client";

import React, { useEffect, useRef, useState } from "react";

interface StatCardProps {
  value: string;
  label: string;
  suffix?: string;
  className?: string;
}

export default function StatCard({
  value,
  label,
  suffix = "",
  className = "",
}: StatCardProps) {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10);
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = numericValue / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
              setDisplayValue(numericValue);
              clearInterval(timer);
            } else {
              setDisplayValue(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericValue]);

  const formatted = displayValue.toLocaleString();

  return (
    <div ref={ref} className={`stat-card ${className}`}>
      <div className="stat-number">
        {formatted}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
