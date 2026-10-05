import React from "react";

export default function SectionHeading({
  title,
  subtitle,
  align = "left",
  className = "",
}) {
  const alignmentClass =
    align === "center"
      ? "text-center mx-auto"
      : align === "right"
      ? "text-right ml-auto"
      : "text-left";

  return (
    <div className={`space-y-2 ${alignmentClass} ${className}`}>
      <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && <p className="text-gray-400 text-sm">{subtitle}</p>}
    </div>
  );
}
