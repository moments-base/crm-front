import {
  Organization,
  Contact,
  Employment,
  Deal,
  PipelineStage,
  StageTransition,
  Activity,
  Purchase,
  CustomerResponse,
} from "@/types/crm";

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

export const SALES_STAGES: PipelineStage[] = [
  {
    id: "lead",
    pipelineId: "sales",
    name: "신규 리드",
    position: 0,
    defaultProbability: 0.1,
    color: "#64748b", // slate
    isWonStage: false,
    isLostStage: false,
    maxDaysWarning: 7,
  },
  {
    id: "proposal",
    pipelineId: "sales",
    name: "제안",
    position: 1,
    defaultProbability: 0.4,
    color: "#f59e0b", // amber
    isWonStage: false,
    isLostStage: false,
    maxDaysWarning: 10,
  },
  {
    id: "negotiation",
    pipelineId: "sales",
    name: "협상",
    position: 2,
    defaultProbability: 0.7,
    color: "#06b6d4", // cyan
    isWonStage: false,
    isLostStage: false,
    maxDaysWarning: 7,
  },
  {
    id: "won",
    pipelineId: "sales",
    name: "첫 구매",
    position: 3,
    defaultProbability: 1.0,
    color: "#10b981", // emerald
    isWonStage: true,
    isLostStage: false,
  },
];

export const CUSTOMER_STAGES: PipelineStage[] = [
  {
    id: "new",
    pipelineId: "customer",
    name: "신규 고객",
    position: 0,
    color: "#38bdf8", // light blue
    isWonStage: false,
    isLostStage: false,
  },
  {
    id: "active",
    pipelineId: "customer",
    name: "이용 중",
    position: 1,
    color: "#10b981", // emerald
    isWonStage: false,
    isLostStage: false,
  },
  {
    id: "repeat",
    pipelineId: "customer",
    name: "반복 고객",
    position: 2,
    color: "#8b5cf6", // purple
    isWonStage: false,
    isLostStage: false,
  },
  {
    id: "loyal",
    pipelineId: "customer",
    name: "충성 고객",
    position: 3,
    color: "#ec4899", // pink
    isWonStage: false,
    isLostStage: false,
  },
];
