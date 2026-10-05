"use client";

import React, { useEffect, useState, useRef } from "react";
import { useUser } from "@clerk/nextjs";

export default function Notification({
  message,
  type = "success",
  duration = 3000,
  onClose,
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!message) return;
    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
      if (onClose) onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!visible || !message) return null;

  return (
    <div
      role="alert"
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999] animate-toast-in pointer-events-none"
    >
      <div className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#121217]/90 backdrop-blur-xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.8)] text-sm font-medium text-white pointer-events-auto">
        {type === "success" && (
          <span className="w-6 h-6 rounded-lg bg-gradient-to-tr from-brand-crimson to-brand-red text-white flex items-center justify-center text-xs font-bold shadow-md shadow-brand-red/30 shrink-0">
            ✓
          </span>
        )}
        <span className="tracking-wide text-gray-100 font-medium">
          {message}
        </span>
      </div>
    </div>
  );
}

/**
 * Global Auth Notification Listener:
 * Automatically triggers the 3-second glassmorphic notification when a user signs in or signs up.
 */
export function AuthNotification() {
  const { isSignedIn, isLoaded, user } = useUser();
  const [notificationMsg, setNotificationMsg] = useState(null);
  const prevSignedInRef = useRef(false);

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn && user) {
      const activeUserKey = "instatry_active_user";
      const recordedUser = typeof window !== "undefined" ? sessionStorage.getItem(activeUserKey) : null;
      const wasAuthAttempt = typeof window !== "undefined" ? sessionStorage.getItem("instatry_auth_attempt") : null;

      // Trigger if user is newly signed in, or just completed auth redirect, or new user session
      if (recordedUser !== user.id || wasAuthAttempt === "true" || !prevSignedInRef.current) {
        if (typeof window !== "undefined") {
          sessionStorage.setItem(activeUserKey, user.id);
          sessionStorage.removeItem("instatry_auth_attempt");
        }

        const username = user.username
          ? `@${user.username}`
          : user.firstName
          ? `@${user.firstName.toLowerCase()}`
          : "@user";

        // Check if user was registered within the last 5 minutes
        const isNewUser =
          user.createdAt &&
          Date.now() - new Date(user.createdAt).getTime() < 5 * 60 * 1000;

        const msg = isNewUser
          ? `Welcome to InstaTry, ${username}!`
          : `Welcome back, ${username}!`;

        setNotificationMsg(msg);
      }
      prevSignedInRef.current = true;
    } else if (!isSignedIn) {
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("instatry_active_user");
      }
      prevSignedInRef.current = false;
    }
  }, [isLoaded, isSignedIn, user]);

  if (!notificationMsg) return null;

  return (
    <Notification
      message={notificationMsg}
      type="success"
      duration={3000}
      onClose={() => setNotificationMsg(null)}
    />
  );
}
