/**
 * 날짜 및 통화 포맷 유틸리티
 */

// 지정된 일자로부터 경과한 일수 계산
export function getDaysSince(dateString?: string): number {
  if (!dateString) return 0;
  const diff = Date.now() - new Date(dateString).getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

// 목표일까지 남은 일수 계산
export function getDaysUntil(dateString?: string): number {
  if (!dateString) return 0;
  const diff = new Date(dateString).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// 한화(KRW) 금액 포맷 (예: 25,000,000 -> 2,500만원)
export function formatCurrencyKR(amount: number): string {
  if (!amount || amount <= 0) return "0원";
  const eok = Math.floor(amount / 100000000);
  const man = Math.floor((amount % 100000000) / 10000);
  const remainder = amount % 10000;

  let result = "";
  if (eok > 0) {
    result += `${eok.toLocaleString()}억 `;
  }
  if (man > 0) {
    result += `${man.toLocaleString()}만원`;
  } else if (eok === 0 && remainder > 0) {
    result += `${remainder.toLocaleString()}원`;
  }
  return result.trim() || `${amount.toLocaleString()}원`;
}
