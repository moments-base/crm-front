"use client";

import React from "react";
import { CheckCircle2, User, FileText } from "lucide-react";
import { Activity, Organization } from "@/types/crm";

interface ActivityTimelineFeedProps {
  recentFeed: Activity[];
  getOrgById: (id?: string) => Organization | undefined;
  setSelectedOrgId: (id: string | null) => void;
  navigate: (path: string) => void;
}

export function ActivityTimelineFeed({
  recentFeed,
  getOrgById,
  setSelectedOrgId,
  navigate,
}: ActivityTimelineFeedProps) {
  return (
    <div className="p-8 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between space-y-6">
      <div>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-medium text-neutral-900">
            Buying & Deal History
          </h3>
          <span className="text-xs text-neutral-400 font-normal">최근 업데이트</span>
        </div>

        <div className="space-y-3">
          {recentFeed.map((act) => {
            const org = getOrgById(act.organizationId);
            const isContract = act.type === "contract";
            const isMeeting = act.type === "meeting";

            return (
              <div
                key={act.id}
                onClick={() => {
                  if (org) setSelectedOrgId(org.id);
                }}
                className="p-3.5 rounded-xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer flex items-center gap-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-neutral-200 flex items-center justify-center shrink-0 text-neutral-500">
                  {isContract ? (
                    <CheckCircle2 className="w-4 h-4 text-neutral-900" />
                  ) : isMeeting ? (
                    <User className="w-4 h-4 text-neutral-600" />
                  ) : (
                    <FileText className="w-4 h-4 text-neutral-600" />
                  )}
                </div>

                <div className="flex-1 min-w-0 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-normal text-neutral-900 truncate">
                      {org?.name || act.subject}
                    </span>
                    <span className="text-[11px] text-neutral-400 font-normal">
                      {isContract ? "첫 구매" : "진행 중"}
                    </span>
                  </div>
                  <p className="text-neutral-400 text-xs truncate mt-0.5 font-normal">
                    {act.subject}
                  </p>
                  <div className="text-[11px] text-neutral-400 mt-1 flex justify-between font-normal">
                    <span>{act.createdBy}</span>
                    <span>
                      {new Date(act.occurredAt).toLocaleDateString("ko-KR", {
                        month: "numeric",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button
        onClick={() => navigate("/dashboard/sales")}
        className="w-full py-2.5 text-xs font-normal text-neutral-900 bg-white border border-neutral-200 hover:border-neutral-900 rounded-xl transition-colors text-center"
      >
        전체 영업 칸반 확인하기
      </button>
    </div>
  );
}
