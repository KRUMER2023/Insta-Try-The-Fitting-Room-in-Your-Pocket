import React from "react";

export default function GlassCard({
  children,
  className = "",
  hover = false,
  ...props
}) {
  return (
    <div
      className={`card-glass rounded-2xl ${
        hover ? "hover:border-brand-red/30 transition duration-300" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
