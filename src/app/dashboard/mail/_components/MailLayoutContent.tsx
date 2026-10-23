"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import ConnectedMailContent from "./ConnectedMailContent";
import MailConnectionState from "./MailConnectionState";
import { useGmailConnection } from "../_hook/useGmailConnection";

type MailContentContextValue = { messageListVersion: number };

const MailContentContext = createContext<MailContentContextValue | null>(null);

export function useMailContent() {
  const context = useContext(MailContentContext);
  if (!context)
    throw new Error("useMailContent must be used within MailLayoutContent");
  return context;
}

export default function MailLayoutContent({
  children,
}: {
  children: ReactNode;
}) {
  const searchParams = useSearchParams();
  const {
    connection,
    isLoading,
    pendingAction,
    error,
    clearError,
    loadConnection,
    startConnection,
    removeConnection,
  } = useGmailConnection();
  const [messageListVersion, setMessageListVersion] = useState(0);
  const connected = Boolean(connection?.connected);

  return (
    <div className="min-h-screen">
      <MailContentContext.Provider value={{ messageListVersion }}>
        <MailConnectionState
          connected={connected}
          connectionCheckFailed={!isLoading && connection === null}
          error={error}
          isConnecting={pendingAction === "connect"}
          isLoading={isLoading}
          onClearError={clearError}
          onConnect={() => void startConnection()}
          onRetry={() => void loadConnection()}
        >
          {connection && (
            <ConnectedMailContent
              connection={connection}
              isComposerOpen={searchParams.get("compose") === "1"}
              isConnecting={pendingAction === "connect"}
              isDisconnecting={pendingAction === "disconnect"}
              onChangeAccount={() => void startConnection()}
              onDisconnect={removeConnection}
              onMessageSent={() =>
                setMessageListVersion((version) => version + 1)
              }
            >
              {children}
            </ConnectedMailContent>
          )}
        </MailConnectionState>
      </MailContentContext.Provider>
    </div>
  );
}
