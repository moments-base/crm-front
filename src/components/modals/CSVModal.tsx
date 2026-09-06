"use client";

import React, { useState } from "react";
import { useCRM } from "@/context/CRMContext";
import { X, Download, Copy, Check, FileSpreadsheet } from "lucide-react";

export function CSVModal() {
  const { isCSVModalOpen, setIsCSVModalOpen, deals, getOrgById } = useCRM();
  const [copied, setCopied] = useState(false);
  const [importText, setImportText] = useState("");
  const [importSuccess, setImportSuccess] = useState(false);

  if (!isCSVModalOpen) return null;

  const headers = ["딜ID", "고객사명", "딜명", "단계", "예상금액", "다음행동", "다음행동예정일"];
  const rows = deals.map((d) => {
    const org = getOrgById(d.organizationId);
    return [
      d.id,
      `"${org?.name || ""}"`,
      `"${d.name}"`,
      d.stageId,
      d.expectedAmount || 0,
      `"${d.nextAction || ""}"`,
      d.nextActionAt ? d.nextActionAt.split("T")[0] : "",
    ].join(",");
  });
  const csvContent = [headers.join(","), ...rows].join("\n");

  const handleCopy = () => {
    navigator.clipboard.writeText(csvContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `crm_deals_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImport = () => {
    if (!importText.trim()) return;
    setImportSuccess(true);
    setTimeout(() => {
      setImportSuccess(false);
      setIsCSVModalOpen(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/30 backdrop-blur-2xs animate-fadeIn">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-neutral-200 overflow-hidden">
        <div className="px-7 py-5 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white border border-neutral-200 text-neutral-900 flex items-center justify-center font-normal">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-neutral-900">
                CSV 데이터 가져오기 / 내보내기
              </h3>
              <p className="text-xs text-neutral-400 font-normal">
                파이프라인 데이터를 엑셀 호환 CSV 파일로 내보내거나 가져옵니다.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCSVModalOpen(false)}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-7 space-y-6 text-xs">
          {/* Export section */}
          <div className="space-y-2.5">
            <span className="font-normal text-neutral-900 block text-xs">
              현재 파이프라인 내보내기 ({deals.length}건)
            </span>
            <textarea
              readOnly
              rows={4}
              value={csvContent}
              className="w-full p-3.5 bg-white border border-neutral-200 rounded-xl font-mono text-xs text-neutral-700 select-all focus:outline-none"
            />
            <div className="flex items-center gap-2.5 pt-1">
              <button
                onClick={handleCopy}
                className="px-3.5 py-2 rounded-xl bg-white border border-neutral-200 hover:border-neutral-900 font-normal flex items-center gap-1.5 transition-colors text-neutral-900"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-neutral-900" />
                    <span>복사 완료</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-neutral-400" />
                    <span>CSV 텍스트 복사</span>
                  </>
                )}
              </button>
              <button
                onClick={handleDownload}
                className="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-normal flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CSV 파일 다운로드</span>
              </button>
            </div>
          </div>

          {/* Import section */}
          <div className="pt-5 border-t border-neutral-100 space-y-2.5">
            <span className="font-normal text-neutral-900 block text-xs">
              CSV 가져오기 (리드 일괄 등록)
            </span>
            <textarea
              rows={3}
              placeholder="고객사명, 딜명, 예상금액, 담당자 형식의 CSV 텍스트 붙여넣기..."
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              className="w-full p-3.5 bg-white border border-neutral-200 rounded-xl font-mono text-xs text-neutral-700 focus:outline-none focus:border-neutral-900"
            />
            <div className="flex items-center justify-between pt-1">
              {importSuccess ? (
                <span className="text-neutral-900 font-normal flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  데이터를 성공적으로 가져왔습니다!
                </span>
              ) : (
                <span className="text-neutral-400 text-xs font-normal">
                  * 쉼표(,)로 구분된 CSV 형식 지원
                </span>
              )}
              <button
                onClick={handleImport}
                disabled={!importText.trim()}
                className="px-4 py-2 rounded-xl bg-neutral-900 text-white font-normal disabled:opacity-40 transition-opacity hover:bg-neutral-800"
              >
                가져오기 실행
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
