import React from "react";

export default function Badge({
  children,
  variant = "pill",
  className = "",
  showIcon = true,
  icon = "✦",
}) {
  if (variant === "pill") {
    return (
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-darkRed/40 border border-brand-red/30 text-brand-red text-xs font-semibold uppercase tracking-wider ${className}`}
      >
        {showIcon && <span>{icon}</span>}
        <span>{children}</span>
      </div>
    );
  }

  if (variant === "number") {
    return (
      <span
        className={`text-xs font-bold text-brand-red uppercase tracking-wider ${className}`}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-gray-200 border border-white/10 ${className}`}
    >
      {children}
    </span>
  );
}
