import { CustomerResponse } from "@/types/crm";

export const INITIAL_CUSTOMERS: CustomerResponse[] = [
  {
    id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    companyName: "(주)넥스트소프트",
    name: "홍길동",
    email: "gildong@nextsoft.com",
    phone: "010-1234-5678",
    memo: "B2B 솔루션 도입 검토 및 제품 데모 시연 후 긍정적인 반응 보임",
    createdAt: "2026-03-01T09:00:00Z",
    updatedAt: "2026-03-08T14:30:00Z",
  },
  {
    id: "4ba85f64-5717-4562-b3fc-2c963f66afb7",
    companyName: "알파클라우드",
    name: "이영희",
    email: "yh.lee@alphacloud.io",
    phone: "010-9876-5432",
    memo: "상반기 CRM 통합 프로젝트 예산 승인 완료, 기술 검토 진행 중",
    createdAt: "2026-03-02T10:15:00Z",
    updatedAt: "2026-03-07T11:00:00Z",
  },
  {
    id: "5ca85f64-5717-4562-b3fc-2c963f66afc8",
    companyName: "베타로지스틱스",
    name: "김철수",
    email: "chulsoo.kim@betalogis.co.kr",
    phone: "010-5555-8888",
    memo: "물류 및 재고 데이터 실시간 연동 기능 요구, RFP 발송 예정",
    createdAt: "2026-03-03T11:30:00Z",
    updatedAt: "2026-03-06T16:45:00Z",
  },
  {
    id: "6da85f64-5717-4562-b3fc-2c963f66afd9",
    companyName: "감마커머스",
    name: "박지민",
    email: "jimin@gammacommerce.com",
    phone: "010-3333-7777",
    memo: "1차 계약 체결 후 온보딩 완료. 재계약 및 고객 관리 단계 진입",
    createdAt: "2026-02-15T08:00:00Z",
    updatedAt: "2026-03-05T13:20:00Z",
  },
];
