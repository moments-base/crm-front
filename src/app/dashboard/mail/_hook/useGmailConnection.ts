"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GmailConnectionResponse } from "@/types/mail";
import {
  connectGmail,
  disconnectGmail,
  getGmailAuthorizationUrl,
  getGmailConnection,
  getGmailOAuthErrorMessage,
} from "../_lib/gmailOAuth";
import { useDashboard } from "../../_context/DashboardContext";

type PendingAction = "connect" | "disconnect" | null;

export function useGmailConnection() {
  const { team, isTeamsLoading } = useDashboard();
  const teamId = team?.id;
  const initializedTeamId = useRef<string | null>(null);
  const [connection, setConnection] = useState<GmailConnectionResponse | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [error, setError] = useState("");

  const loadConnection = useCallback(async () => {
    if (!teamId) {
      setConnection(null);
      setIsLoading(isTeamsLoading);
      return false;
    }

    setIsLoading(true);
    setError("");

    try {
      setConnection(await getGmailConnection(teamId));
      return true;
    } catch (loadError) {
      setConnection(null);
      setError(
        getGmailOAuthErrorMessage(
          loadError,
          "Gmail 연결 상태를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
        ),
      );
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [isTeamsLoading, teamId]);

  useEffect(() => {
    if (!teamId) {
      initializedTeamId.current = null;
      queueMicrotask(() => {
        setConnection(null);
        setIsLoading(isTeamsLoading);
      });
      return;
    }
    if (initializedTeamId.current === teamId) return;
    initializedTeamId.current = teamId;
    queueMicrotask(() => setConnection(null));

    const initialize = async () => {
      const searchParams = new URLSearchParams(window.location.search);
      const code = searchParams.get("code");
      const state = searchParams.get("state");
      const oauthError = searchParams.get("error");

      if (oauthError) {
        window.history.replaceState(null, "", "/dashboard/mail/pending");
        const loaded = await loadConnection();
        if (loaded) {
          setError("Google 계정 연결이 취소되었거나 승인되지 않았습니다.");
        }
        return;
      }

      if (!code && !state) {
        await loadConnection();
        return;
      }

      if (!code || !state) {
        window.history.replaceState(null, "", "/dashboard/mail/pending");
        const loaded = await loadConnection();
        if (loaded) {
          setError("Google 인증 정보가 올바르지 않습니다. 다시 연결해 주세요.");
        }
        return;
      }

      setPendingAction("connect");
      try {
        setConnection(await connectGmail(teamId, { code, state }));
        window.history.replaceState(null, "", "/dashboard/mail/pending");
      } catch (connectError) {
        const connectionError = getGmailOAuthErrorMessage(
          connectError,
          "Gmail 계정을 연결하지 못했습니다. 다시 시도해 주세요.",
        );
        window.history.replaceState(null, "", "/dashboard/mail/pending");
        try {
          setConnection(await getGmailConnection(teamId));
          setError(connectionError);
        } catch (loadError) {
          setConnection(null);
          setError(
            getGmailOAuthErrorMessage(
              loadError,
              "Gmail 연결 상태를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
            ),
          );
        }
      } finally {
        setPendingAction(null);
        setIsLoading(false);
      }
    };

    void initialize();
  }, [isTeamsLoading, loadConnection, teamId]);

  const startConnection = useCallback(async () => {
    if (pendingAction || !teamId) return;

    setPendingAction("connect");
    setError("");

    try {
      const response = await getGmailAuthorizationUrl(teamId);
      const authorizationUrl = new URL(response.authorizationUrl);

      if (authorizationUrl.protocol !== "https:") {
        throw new Error("안전하지 않은 Google 인증 주소가 반환되었습니다.");
      }

      window.location.assign(authorizationUrl.toString());
    } catch (authorizationError) {
      setError(
        getGmailOAuthErrorMessage(
          authorizationError,
          "Google 인증 화면을 열지 못했습니다. 잠시 후 다시 시도해 주세요.",
        ),
      );
      setPendingAction(null);
    }
  }, [pendingAction, teamId]);

  const removeConnection = useCallback(async () => {
    if (pendingAction || !teamId) return false;

    setPendingAction("disconnect");
    setError("");

    try {
      await disconnectGmail(teamId);
      setConnection({ connected: false, email: null, connectedAt: null });
      return true;
    } catch (disconnectError) {
      setError(
        getGmailOAuthErrorMessage(
          disconnectError,
          "Gmail 연결을 해제하지 못했습니다. 잠시 후 다시 시도해 주세요.",
        ),
      );
      return false;
    } finally {
      setPendingAction(null);
    }
  }, [pendingAction, teamId]);

  return {
    connection,
    isLoading,
    pendingAction,
    error,
    clearError: () => setError(""),
    loadConnection,
    startConnection,
    removeConnection,
  };
}
