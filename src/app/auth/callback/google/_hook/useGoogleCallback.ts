"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

type CallbackStatus = "processing" | "success" | "error";

export function useGoogleCallback() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { handleGoogleCallback } = useAuth();
  const hasStarted = useRef(false);
  const [status, setStatus] = useState<CallbackStatus>("processing");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");

    if (error || !code) {
      queueMicrotask(() => {
        setStatus("error");
        setErrorMessage(
          error
            ? "Google 로그인이 취소되었거나 승인되지 않았습니다."
            : "로그인 정보를 확인할 수 없습니다. 다시 로그인해 주세요.",
        );
      });
      return;
    }

    handleGoogleCallback(code, state)
      .then(() => {
        setStatus("success");
        router.replace("/dashboard");
      })
      .catch((callbackError: unknown) => {
        console.error("Google OAuth callback failed:", callbackError);
        setStatus("error");
        setErrorMessage(
          "로그인을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.",
        );
      });
  }, [handleGoogleCallback, router, searchParams]);

  return { status, errorMessage };
}
