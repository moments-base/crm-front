"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export function useGoogleCallback(): void {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { handleGoogleCallback } = useAuth();
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");

    if (error || !code) {
      console.error(
        error
          ? `Google OAuth error: ${error}`
          : "Google OAuth callback code is missing."
      );
      return;
    }

    handleGoogleCallback(code, state)
      .then(() => {
        router.push("/dashboard");
      })
      .catch((callbackError: unknown) => {
        console.error("Google OAuth callback failed:", callbackError);
      });
  }, [handleGoogleCallback, router, searchParams]);
}
