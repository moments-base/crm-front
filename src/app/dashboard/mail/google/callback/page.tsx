"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CircleAlert, LoaderCircle, Mail } from "lucide-react";
import { connectGmail, getGmailOAuthErrorMessage } from "../../_lib/gmailOAuth";
import { useDashboard } from "../../../_context/DashboardContext";

function GmailCallbackHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { team, isTeamsLoading } = useDashboard();
  const handled = useRef(false);
  const [connectionError, setConnectionError] = useState("");
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const oauthError = searchParams.get("error");
  const parameterError = oauthError
    ? "Google 계정 연결이 취소되었거나 승인되지 않았습니다."
    : !code || !state
      ? "Google 인증 정보가 올바르지 않습니다. Gmail 연동 페이지에서 다시 시도해 주세요."
      : "";
  const teamError =
    !isTeamsLoading && !team ? "Gmail을 연결할 팀을 찾지 못했습니다." : "";
  const error = parameterError || teamError || connectionError;

  useEffect(() => {
    if (handled.current || parameterError || !code || !state) return;
    if (isTeamsLoading) return;
    if (!team) return;
    handled.current = true;

    connectGmail(team.id, { code, state })
      .then(() => router.replace("/dashboard/mail/pending"))
      .catch((connectError) => {
        setConnectionError(
          getGmailOAuthErrorMessage(
            connectError,
            "Gmail 계정을 연결하지 못했습니다. 다시 시도해 주세요.",
          ),
        );
      });
  }, [code, isTeamsLoading, parameterError, router, state, team]);

  if (error) {
    return (
      <div className="mx-auto grid min-h-[60vh] max-w-md place-items-center px-4 text-center">
        <div>
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-red-50 text-red-600">
            <CircleAlert className="h-5 w-5" />
          </span>
          <h1 className="mt-4 text-lg font-bold text-brand-deep">
            Gmail 연결을 완료하지 못했습니다.
          </h1>
          <p role="alert" className="mt-2 text-xs leading-5 text-brand-teal/65">
            {error}
          </p>
          <Link
            href="/dashboard/mail/pending"
            className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-brand-deep px-4 text-xs font-semibold text-white hover:bg-brand-teal"
          >
            Gmail 연동으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  return <GmailCallbackLoading />;
}

function GmailCallbackLoading() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-md place-items-center px-4 text-center">
      <div>
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-cyan/10 text-brand-cyan">
          <Mail className="h-5 w-5" />
        </span>
        <LoaderCircle className="mx-auto mt-5 h-5 w-5 animate-spin text-brand-cyan" />
        <h1 className="mt-3 text-base font-bold text-brand-deep">
          Gmail 계정을 연결하고 있습니다.
        </h1>
        <p className="mt-1.5 text-xs text-brand-teal/60">
          잠시만 기다려 주세요.
        </p>
      </div>
    </div>
  );
}

export default function GmailCallbackPage() {
  return (
    <Suspense fallback={<GmailCallbackLoading />}>
      <GmailCallbackHandler />
    </Suspense>
  );
}
