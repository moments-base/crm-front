import type { CustomerListResponse } from "@/types/crm";

export const INITIAL_CUSTOMERS: CustomerListResponse[] = [
  {
    id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    affiliation: "(주)넥스트소프트",
    name: "홍길동",
    email: "gildong@nextsoft.com",
    phoneNumber: "010-1234-5678",
    createdAt: "2026-03-01T09:00:00Z",
  },
  {
    id: "4ba85f64-5717-4562-b3fc-2c963f66afb7",
    affiliation: "알파클라우드",
    name: "이영희",
    email: "yh.lee@alphacloud.io",
    phoneNumber: "010-9876-5432",
    createdAt: "2026-03-02T10:15:00Z",
  },
  {
    id: "5ca85f64-5717-4562-b3fc-2c963f66afc8",
    affiliation: "베타로지스틱스",
    name: "김철수",
    email: "chulsoo.kim@betalogis.co.kr",
    phoneNumber: "010-5555-8888",
    createdAt: "2026-03-03T11:30:00Z",
  },
  {
    id: "6da85f64-5717-4562-b3fc-2c963f66afd9",
    affiliation: "감마커머스",
    name: "박지민",
    email: "jimin@gammacommerce.com",
    phoneNumber: "010-3333-7777",
    createdAt: "2026-02-15T08:00:00Z",
  },
];
