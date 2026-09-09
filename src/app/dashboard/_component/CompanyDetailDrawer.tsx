"use client";

import React from "react";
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
  Building2,
  Mail,
  Edit3,
} from "lucide-react";
import { formatCurrencyKR } from "@/lib/analytics";
import { ActivityType } from "@/types/crm";
import { useCompanyDetailDrawer, UseCompanyDetailDrawerProps } from "../_hook";

function getActivityIcon(type: ActivityType) {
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
}

export function CompanyDetailDrawer(props: UseCompanyDetailDrawerProps = {}) {
  const {
    isOpen,
    customer,
    org,
    activeDeal,
    orgContacts,
    orgEmployments,
    orgActivities,
    currentStage,
    dwellDays,
    lastResponseDays,
    newActivityType,
    setNewActivityType,
    newActivitySubject,
    setNewActivitySubject,
    newActivityContent,
    setNewActivityContent,
    isEditingNextAction,
    setIsEditingNextAction,
    editNextActionText,
    setEditNextActionText,
    editNextActionDate,
    setEditNextActionDate,
    isEditingCustomer,
    setIsEditingCustomer,
    editCustomerName,
    setEditCustomerName,
    editCustomerCompany,
    setEditCustomerCompany,
    editCustomerEmail,
    setEditCustomerEmail,
    editCustomerPhone,
    setEditCustomerPhone,
    editCustomerMemo,
    setEditCustomerMemo,
    handleClose,
    handleSaveNextAction,
    handleSaveCustomer,
    handleAddActivity,
  } = useCompanyDetailDrawer(props);

  if (!isOpen || (!customer && !org)) return null;

  const displayTitle = customer?.companyName || org?.companyName || org?.name || "고객사";
  const displayContactName = customer?.name || (orgContacts[0]?.name) || "담당자";

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-2xs animate-fadeIn">
      <div
        className="w-full max-w-xl bg-white h-full shadow-xl border-l border-neutral-200 flex flex-col overflow-hidden animate-slideLeft"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-8 border-b border-neutral-100 flex items-start justify-between bg-white shrink-0">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-normal border border-neutral-200 text-neutral-700 bg-white">
                {org?.industry || "B2B 고객"}
              </span>
              <span className="text-xs text-neutral-500 font-normal">
                고객/담당자: <strong className="text-neutral-900 font-medium">{displayContactName}</strong>
              </span>
            </div>
            <h2 className="text-xl font-medium text-neutral-900 mt-2 tracking-tight">
              {displayTitle}
            </h2>
            {org?.website && (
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
        <div className="flex-1 overflow-y-auto p-8 space-y-7">
          {/* Customer DTO Card (Backend CustomerResponse / CustomerUpdateRequest) */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-neutral-900 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-neutral-500" />
                <span>고객 정보 (Customer)</span>
              </span>
              {!isEditingCustomer ? (
                <button
                  onClick={() => setIsEditingCustomer(true)}
                  className="text-xs font-medium text-neutral-900 hover:underline inline-flex items-center gap-1"
                >
                  <Edit3 className="w-3 h-3 text-neutral-500" />
                  <span>정보 수정</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSaveCustomer}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-neutral-900 text-white hover:bg-neutral-800 transition-colors shadow-2xs"
                  >
                    저장
                  </button>
                  <button
                    onClick={() => setIsEditingCustomer(false)}
                    className="px-2 py-1 rounded-lg text-xs font-normal text-neutral-500 hover:text-neutral-900"
                  >
                    취소
                  </button>
                </div>
              )}
            </div>

            {!isEditingCustomer ? (
              <div className="space-y-2.5 text-xs">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-xl bg-neutral-50/70 border border-neutral-100">
                    <span className="text-neutral-400 block text-[11px] font-normal">고객/담당자 이름</span>
                    <span className="font-medium text-neutral-900 mt-0.5 block">
                      {customer?.name || org?.name || "미지정"}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-neutral-50/70 border border-neutral-100">
                    <span className="text-neutral-400 block text-[11px] font-normal">회사명</span>
                    <span className="font-medium text-neutral-900 mt-0.5 block">
                      {customer?.companyName || org?.companyName || "미지정"}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-xl bg-neutral-50/70 border border-neutral-100">
                    <span className="text-neutral-400 block text-[11px] font-normal">이메일 주소</span>
                    <span className="font-medium text-neutral-900 mt-0.5 block truncate">
                      {customer?.email || org?.email || "미등록"}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-neutral-50/70 border border-neutral-100">
                    <span className="text-neutral-400 block text-[11px] font-normal">휴대전화 번호</span>
                    <span className="font-medium text-neutral-900 mt-0.5 block">
                      {customer?.phone || org?.phone || "미등록"}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-50/70 border border-neutral-100">
                  <span className="text-neutral-400 block text-[11px] font-normal">고객 특이사항 및 메모</span>
                  <p className="font-normal text-neutral-700 mt-1 leading-relaxed whitespace-pre-wrap">
                    {customer?.memo || org?.memo || "등록된 특이사항 메모가 없습니다."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 pt-1 text-xs">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-neutral-500 mb-1">고객/담당자 이름 *</label>
                    <input
                      type="text"
                      value={editCustomerName}
                      onChange={(e) => setEditCustomerName(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl"
                      placeholder="이름"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-500 mb-1">회사명</label>
                    <input
                      type="text"
                      value={editCustomerCompany}
                      onChange={(e) => setEditCustomerCompany(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl"
                      placeholder="회사명"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-neutral-500 mb-1">이메일 주소</label>
                    <input
                      type="email"
                      value={editCustomerEmail}
                      onChange={(e) => setEditCustomerEmail(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl"
                      placeholder="이메일"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-500 mb-1">휴대전화 번호</label>
                    <input
                      type="tel"
                      value={editCustomerPhone}
                      onChange={(e) => setEditCustomerPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl"
                      placeholder="010-0000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-500 mb-1">고객 특이사항 및 메모</label>
                  <textarea
                    rows={3}
                    value={editCustomerMemo}
                    onChange={(e) => setEditCustomerMemo(e.target.value)}
                    className="w-full p-3 text-xs bg-white border border-neutral-200 rounded-xl"
                    placeholder="특이사항 및 메모 입력..."
                  />
                </div>
              </div>
            )}
          </div>

          {/* Active Deal Status */}
          {activeDeal && (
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
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-neutral-900 text-white shadow-2xs"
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
                  placeholder="활동 제목 (예: 담당자 미팅 완료)"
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
                  className="px-4 py-2 text-xs font-medium bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-colors flex items-center gap-1.5 shadow-2xs"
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
