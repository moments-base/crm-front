"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import {
  X,
  Calendar,
  User,
  Send,
  MessageSquare,
  Phone,
  FileText,
  Briefcase,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { formatCurrencyKR, getDaysSince } from "@/lib/analytics";
import { ActivityType } from "@/types/crm";

export function CompanyDetailDrawer() {
  const {
    selectedOrgId,
    setSelectedOrgId,
    selectedDealId,
    setSelectedDealId,
    getOrgById,
    deals,
    contacts,
    employments,
    activities,
    purchases,
    salesStages,
    updateDeal,
    addActivity,
  } = useCRM();

  const [newActivityType, setNewActivityType] = useState<ActivityType>("note");
  const [newActivitySubject, setNewActivitySubject] = useState("");
  const [newActivityContent, setNewActivityContent] = useState("");

  const [isEditingNextAction, setIsEditingNextAction] = useState(false);
  const [editNextActionText, setEditNextActionText] = useState("");
  const [editNextActionDate, setEditNextActionDate] = useState("");

  if (!selectedOrgId && !selectedDealId) return null;

  let org = selectedOrgId ? getOrgById(selectedOrgId) : undefined;
  let activeDeal = selectedDealId
    ? deals.find((d) => d.id === selectedDealId)
    : deals.find((d) => d.organizationId === org?.id && d.status === "open");

  if (!org && activeDeal) {
    org = getOrgById(activeDeal.organizationId);
  }

  if (!org) return null;

  const orgContacts = contacts.filter(
    (c) => c.currentOrganizationId === org?.id
  );
  const orgEmployments = employments.filter(
    (e) => e.organizationId === org?.id
  );
  const orgActivities = activities
    .filter((a) => a.organizationId === org?.id)
    .sort(
      (a, b) =>
        new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime()
    );
  const orgPurchases = purchases.filter((p) => p.organizationId === org?.id);

  const currentStage = activeDeal
    ? salesStages.find((s) => s.id === activeDeal.stageId)
    : undefined;

  const dwellDays = activeDeal
    ? getDaysSince(activeDeal.enteredCurrentStageAt)
    : 0;

  const lastResponseDays = org.lastInboundAt
    ? getDaysSince(org.lastInboundAt)
    : undefined;

  const handleClose = () => {
    setSelectedOrgId(null);
    setSelectedDealId(null);
    setIsEditingNextAction(false);
  };

  const handleSaveNextAction = () => {
    if (activeDeal) {
      updateDeal(activeDeal.id, {
        nextAction: editNextActionText,
        nextActionAt: editNextActionDate || undefined,
      });
      setIsEditingNextAction(false);
    }
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivitySubject.trim()) return;

    addActivity({
      organizationId: org!.id,
      dealId: activeDeal?.id,
      type: newActivityType,
      subject: newActivitySubject,
      content: newActivityContent,
      direction: "outbound",
    });

    setNewActivitySubject("");
    setNewActivityContent("");
  };

  const getActivityIcon = (type: ActivityType) => {
    switch (type) {
      case "meeting":
        return <User className="w-3.5 h-3.5 text-neutral-600" />;
      case "call":
        return <Phone className="w-3.5 h-3.5 text-neutral-600" />;
      case "proposal":
        return <FileText className="w-3.5 h-3.5 text-neutral-600" />;
      case "contract":
        return <CheckCircle2 className="w-3.5 h-3.5 text-neutral-600" />;
      default:
        return <MessageSquare className="w-3.5 h-3.5 text-neutral-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-2xs animate-fadeIn">
      <div
        className="w-full max-w-xl bg-white h-full shadow-xl border-l border-neutral-200 flex flex-col overflow-hidden animate-slideLeft"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-8 border-b border-neutral-100 flex items-start justify-between bg-white">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-normal border border-neutral-200 text-neutral-700 bg-white">
                {org.industry || "B2B 고객사"}
              </span>
              <span className="text-xs text-neutral-400 font-normal">
                담당: {org.ownerName}
              </span>
            </div>
            <h2 className="text-xl font-medium text-neutral-900 mt-2 tracking-tight">
              {org.name}
            </h2>
            {org.website && (
              <a
                href={org.website}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-neutral-400 hover:text-neutral-900 inline-flex items-center gap-1 mt-1 font-normal"
              >
                <span>{org.website}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <button
            onClick={handleClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* Active Deal Status */}
          {activeDeal ? (
            <div className="bg-white rounded-2xl p-6 border border-neutral-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-normal text-neutral-400 uppercase tracking-wider">
                  현재 진행 중 딜
                </span>
                <span className="text-xs font-medium text-neutral-900">
                  {activeDeal.name}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white border border-neutral-100">
                  <span className="text-neutral-400 block text-[11px] font-normal">현재 단계</span>
                  <span className="font-medium text-neutral-900 text-sm">
                    {currentStage?.name || activeDeal.stageId}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-neutral-100">
                  <span className="text-neutral-400 block text-[11px] font-normal">체류 기간</span>
                  <span
                    className={`font-medium text-sm ${
                      dwellDays >= 7 ? "text-amber-600" : "text-neutral-900"
                    }`}
                  >
                    {dwellDays}일 체류
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-neutral-100">
                  <span className="text-neutral-400 block text-[11px] font-normal">예상 매출</span>
                  <span className="font-medium text-neutral-900 text-sm">
                    {formatCurrencyKR(activeDeal.expectedAmount || 0)}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-neutral-100">
                  <span className="text-neutral-400 block text-[11px] font-normal">고객 응답</span>
                  <span className="font-medium text-neutral-900 text-sm">
                    {lastResponseDays !== undefined
                      ? `${lastResponseDays}일 전`
                      : "기록 없음"}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-6 border border-neutral-200 text-xs text-neutral-700">
              현재 활성 고객사 상태입니다. (누적 매출: {formatCurrencyKR(org.totalRevenue)}, 구매 횟수: {org.purchaseCount}회)
            </div>
          )}

          {/* Next Action Box */}
          {activeDeal && (
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-neutral-400" />
                  <span>다음 행동 및 예정일</span>
                </span>
                {!isEditingNextAction ? (
                  <button
                    onClick={() => {
                      setEditNextActionText(activeDeal?.nextAction || "");
                      setEditNextActionDate(
                        activeDeal?.nextActionAt?.split("T")[0] || ""
                      );
                      setIsEditingNextAction(true);
                    }}
                    className="text-xs font-medium text-neutral-900 hover:underline"
                  >
                    편집
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSaveNextAction}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-neutral-900 text-white"
                    >
                      저장
                    </button>
                    <button
                      onClick={() => setIsEditingNextAction(false)}
                      className="px-2 py-1 rounded-lg text-xs font-normal text-neutral-500"
                    >
                      취소
                    </button>
                  </div>
                )}
              </div>

              {!isEditingNextAction ? (
                <div>
                  <p className="text-sm font-medium text-neutral-900">
                    {activeDeal.nextAction || "지정된 다음 행동이 없습니다"}
                  </p>
                  <p className="text-xs text-neutral-400 mt-1 font-normal">
                    예정일:{" "}
                    {activeDeal.nextActionAt
                      ? new Date(activeDeal.nextActionAt).toLocaleDateString(
                          "ko-KR",
                          { year: "numeric", month: "long", day: "numeric" }
                        )
                      : "미지정"}
                  </p>
                </div>
              ) : (
                <div className="space-y-3 pt-2">
                  <input
                    type="text"
                    value={editNextActionText}
                    onChange={(e) => setEditNextActionText(e.target.value)}
                    placeholder="다음 행동 입력..."
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl"
                  />
                  <input
                    type="date"
                    value={editNextActionDate}
                    onChange={(e) => setEditNextActionDate(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl"
                  />
                </div>
              )}
            </div>
          )}

          {/* Key Contacts */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-neutral-900 flex items-center justify-between">
              <span>주요 관계자</span>
              <span className="text-xs text-neutral-400 font-normal">
                {orgContacts.length}명
              </span>
            </h3>

            <div className="space-y-2.5">
              {orgContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="p-4 rounded-xl bg-white border border-neutral-200 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-neutral-900">
                        {contact.name}
                      </span>
                      <span className="text-neutral-300">·</span>
                      <span className="text-neutral-500 font-normal">
                        {contact.jobTitle || "직함 미지정"}
                      </span>
                    </div>
                    <p className="text-neutral-400 text-[11px] mt-0.5 font-normal">
                      {contact.phone || contact.email || "연락처 미등록"}
                    </p>
                  </div>

                  <span className="px-2 py-0.5 rounded-md text-[11px] font-normal border border-neutral-200 text-neutral-700 bg-white">
                    {contact.decisionRole === "decision_maker"
                      ? "의사결정권자"
                      : contact.decisionRole === "champion"
                      ? "챔피언"
                      : "실무 책임자"}
                  </span>
                </div>
              ))}
            </div>

            {orgEmployments.length > 0 && (
              <div className="p-3.5 rounded-xl bg-white border border-neutral-100 text-xs text-neutral-600 space-y-1">
                <span className="font-normal text-neutral-900 block mb-1">
                  소속 이력:
                </span>
                {orgEmployments.map((emp) => (
                  <div key={emp.id} className="flex items-center gap-2 font-normal">
                    <Briefcase className="w-3.5 h-3.5 text-neutral-400" />
                    <span>
                      {emp.jobTitle} ({emp.relationshipType}) ·{" "}
                      {emp.isCurrent ? "현재 소속" : "이전 소속"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Activity Timeline */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-neutral-900">활동 타임라인</h3>

            {/* Input Form */}
            <form
              onSubmit={handleAddActivity}
              className="p-4 rounded-2xl bg-white border border-neutral-200 space-y-3"
            >
              <div className="flex items-center gap-2">
                <select
                  value={newActivityType}
                  onChange={(e) => setNewActivityType(e.target.value as ActivityType)}
                  className="px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl font-medium text-neutral-900"
                >
                  <option value="note">메모</option>
                  <option value="meeting">미팅</option>
                  <option value="call">통화</option>
                  <option value="proposal">제안서 발송</option>
                  <option value="contract">계약</option>
                </select>
                <input
                  type="text"
                  placeholder="활동 제목 (예: 박대표 미팅 완료)"
                  value={newActivitySubject}
                  onChange={(e) => setNewActivitySubject(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl"
                />
              </div>

              <textarea
                rows={2}
                placeholder="상세 내용 입력..."
                value={newActivityContent}
                onChange={(e) => setNewActivityContent(e.target.value)}
                className="w-full p-3 text-xs bg-white border border-neutral-200 rounded-xl"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3 h-3" />
                  <span>활동 기록</span>
                </button>
              </div>
            </form>

            {/* Timeline Items */}
            <div className="relative pl-6 border-l-2 border-neutral-100 space-y-4">
              {orgActivities.map((act) => (
                <div key={act.id} className="relative group">
                  <div className="absolute -left-[31px] top-0 w-6 h-6 rounded-full bg-white border-2 border-neutral-200 flex items-center justify-center">
                    {getActivityIcon(act.type)}
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-neutral-200 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-neutral-900">
                        {act.subject || act.type}
                      </span>
                      <span className="text-[11px] text-neutral-400 font-normal">
                        {new Date(act.occurredAt).toLocaleDateString("ko-KR", {
                          month: "numeric",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    {act.content && (
                      <p className="text-neutral-600 text-xs leading-relaxed font-normal">
                        {act.content}
                      </p>
                    )}
                    <span className="block text-[10px] text-neutral-400 pt-1 font-normal">
                      작성자: {act.createdBy}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
