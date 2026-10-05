"use client";

import { useEffect, useState } from "react";
import { ConvexReactClient, useConvexAuth, useMutation, useQuery } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { api } from "../../convex/_generated/api";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL || "https://good-crocodile-256.convex.cloud";
const convex = new ConvexReactClient(convexUrl);

function AuthenticatedUserSync() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const getOrCreateUser = useMutation(api.users.getOrCreateCurrentUser);
  const [syncedUser, setSyncedUser] = useState(null);

  useEffect(() => {
    let isMounted = true;
    if (isAuthenticated && !isLoading) {
      getOrCreateUser()
        .then((user) => {
          if (isMounted && user) {
            setSyncedUser(user);
            if (process.env.NODE_ENV === "development") {
              console.log("[Convex Auth Sync] Connected user:", {
                role: user.role,
                createdAt: user.createdAt,
              });
            }
          }
        })
        .catch((err) => {
          console.error("[Convex Auth Sync] Error syncing user:", err);
        });
    }
    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, isLoading, getOrCreateUser]);

  return null;
}

export function ConvexClientProvider({ children }) {
  return (
    <ClerkProvider>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <AuthenticatedUserSync />
        {children}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

export default ConvexClientProvider;

