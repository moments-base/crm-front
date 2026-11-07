"use client";

import { useState, type FormEvent } from "react";
import { LoaderCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

export default function SettingsPage() {
  const { user, updateProfile, deleteAccount } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [picture, setPicture] = useState(user?.picture ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [deleteConfirmation, setDeleteConfirmation] = useState("");

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving || isDeleting || !name.trim()) return;
    setIsSaving(true);
    setMessage("");
    setError("");
    try {
      await updateProfile({ name: name.trim(), picture: picture.trim() });
      setMessage("계정 정보를 저장했습니다.");
    } catch {
      setError("계정 정보를 저장하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteAccount() {
    if (deleteConfirmation !== "회원 탈퇴" || isDeleting || isSaving) return;
    if (!window.confirm("계정을 삭제할까요? 이 작업은 되돌릴 수 없습니다.")) return;
    setIsDeleting(true);
    setMessage("");
    setError("");
    try {
      await deleteAccount();
    } catch {
      setError("회원 탈퇴에 실패했습니다. 다시 시도해 주세요.");
    } finally {
      setIsDeleting(false);
    }
  }

  const inputClass = "mt-2 h-11 w-full rounded-xl border border-brand-teal/15 bg-white px-3.5 text-xs font-medium text-brand-deep outline-none focus:border-brand-cyan focus:ring-3 focus:ring-brand-cyan/10";

  return (
    <div className="w-full space-y-6">
      <header className="mb-8">
        <Badge variant="secondary" className="mb-3 rounded-full px-2.5 py-1">Workspace</Badge>
        <h2 className="text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">기본 설정</h2>
        <p className="mt-2 text-sm leading-6 text-brand-teal/60">계정 정보를 확인하고 수정하세요.</p>
      </header>

      <form onSubmit={saveProfile}>
        <Card className="rounded-2xl border-brand-teal/12 shadow-[var(--shadow-card)]">
          <CardHeader><CardTitle>계정 정보</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <fieldset disabled={isSaving || isDeleting} className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-bold text-brand-deep">
                이름
                <input required maxLength={255} value={name} onChange={(event) => { setName(event.target.value); setMessage(""); }} className={inputClass} />
              </label>
              <label className="text-xs font-bold text-brand-deep">
                이메일
                <input value={user?.email ?? ""} readOnly className={inputClass + " bg-slate-50"} />
              </label>
              <label className="text-xs font-bold text-brand-deep sm:col-span-2">
                프로필 이미지 URL
                <input type="url" maxLength={255} value={picture} onChange={(event) => { setPicture(event.target.value); setMessage(""); }} placeholder="https://example.com/profile.jpg" className={inputClass} />
              </label>
            </fieldset>
            <div className="flex items-center justify-end gap-3">
              {message && <p role="status" className="text-xs text-brand-teal">{message}</p>}
              <Button type="submit" disabled={isSaving || isDeleting || !name.trim()}>
                {isSaving && <LoaderCircle className="animate-spin" />}
                {isSaving ? "저장 중..." : "변경사항 저장"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-xs text-red-700">{error}</p>}

      <Card className="rounded-2xl border-brand-teal/12">
        <CardHeader><CardTitle>지역 및 알림 설정</CardTitle></CardHeader>
        <CardContent className="text-xs leading-6 text-brand-teal/60">
          언어·시간대 설정과 이메일 알림은 서비스 준비 중입니다.
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-red-100">
        <CardHeader><CardTitle>회원 탈퇴</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <p className="text-xs leading-6 text-brand-teal/60">탈퇴하면 계정이 삭제되며 되돌릴 수 없습니다. 진행하려면 아래에 “회원 탈퇴”를 입력하세요.</p>
          <label className="block text-xs font-semibold text-brand-deep">
            탈퇴 확인
            <input value={deleteConfirmation} onChange={(event) => setDeleteConfirmation(event.target.value)} disabled={isDeleting || isSaving} autoComplete="off" className={inputClass} />
          </label>
          <Button variant="outline" className="text-red-600" disabled={deleteConfirmation !== "회원 탈퇴" || isDeleting || isSaving} onClick={() => void handleDeleteAccount()}>
            {isDeleting && <LoaderCircle className="animate-spin" />}
            {isDeleting ? "탈퇴 처리 중..." : "회원 탈퇴"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
