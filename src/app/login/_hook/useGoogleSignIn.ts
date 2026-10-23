"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getGoogleClientId } from "@/lib/auth";

export default function useGoogleSignIn() {
  const { isAuthenticated, loginWithGoogle, user } = useAuth();
  const [clientIdConfigured] = useState<boolean>(() => {
    const cid = getGoogleClientId();
    return Boolean(cid && cid.trim() !== "");
  });

  const handleGoogleLogin = () => {
    if (!clientIdConfigured) {
      alert(
        "Google Client ID가 설정되지 않았습니다.\n.env.local 파일에 NEXT_PUBLIC_GOOGLE_CLIENT_ID를 입력해주세요.",
      );
      return;
    }
    loginWithGoogle();
  };

  return {
    handleGoogleLogin,
    isAuthenticated,
    user,
    clientIdConfigured,
  };
}
