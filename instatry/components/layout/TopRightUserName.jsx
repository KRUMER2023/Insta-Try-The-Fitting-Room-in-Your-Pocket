"use client";

import React from "react";
import { useUser } from "@clerk/nextjs";

export default function TopRightUserName({ name, className = "" }) {
  const { user } = useUser();

  const displayName =
    name ||
    user?.username ||
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.firstName ||
    "User";

  return (
    <div
      className={`text-[15px] tracking-wider font-bold opacity-75 text-white select-none whitespace-nowrap hidden md:block ${className}`}
    >
      {displayName}
    </div>
  );
}
