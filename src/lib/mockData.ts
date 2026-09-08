import {
  Organization,
  Contact,
  Employment,
  Deal,
  PipelineStage,
  StageTransition,
  Activity,
  Purchase,
} from "@/types/crm";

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
