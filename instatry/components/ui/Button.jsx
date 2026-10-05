import React from "react";
import Link from "next/link";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  onClick,
  type = "button",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold transition duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-red/50";

  const sizeStyles = {
    sm: "px-4 py-1.5 text-xs rounded-full gap-1.5",
    md: "px-5 py-2 text-sm rounded-full gap-1.5",
    lg: "px-7 py-3.5 text-sm sm:text-base rounded-full gap-2",
    xl: "px-8 py-4 text-sm sm:text-base rounded-full gap-2 font-bold",
  };

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-brand-crimson to-brand-red text-white shadow-md shadow-brand-red/25 hover:shadow-lg hover:shadow-brand-red/40 hover:brightness-110",
    secondary:
      "bg-white/5 border border-white/10 hover:border-white/25 text-gray-300 hover:text-white",
    outline:
      "border border-white/10 hover:border-white/25 text-gray-300 hover:text-white",
    ghost:
      "text-gray-300 hover:text-white hover:bg-white/5",
    link:
      "text-brand-red hover:text-white p-0 rounded-none",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${
    variantStyles[variant] || variantStyles.primary
  } ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
