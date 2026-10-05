"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function TopLeftLogo({ href = "/", className = "" }) {
  return (
    <Link
      href={href}
      className={`text-[19px] sm:text-[20px] font-bold tracking-tighter uppercase whitespace-nowrap text-white hover:opacity-70 transition-opacity duration-200 select-none flex items-center gap-2.5 min-h-[40px] group cursor-pointer ${className}`}
    >
      <Image
        src="/Logo.png"
        alt="InstaTry Logo"
        width={32}
        height={32}
        className="w-8 h-8 object-contain rounded-md group-hover:scale-105 transition-transform duration-200 flex-shrink-0"
        priority
      />
      <span className="flex items-center">
        <span className="text-white">INSTA</span>
        <span className="text-brand-red">TRY</span>
      </span>
    </Link>
  );
}
