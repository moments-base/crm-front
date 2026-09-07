export type BlogCategory =
  | "파이프라인 전략"
  | "리텐션 & 재구매"
  | "세일즈 자동화"
  | "CRM 플레이북";

export interface BlogAuthor {
  name: string;
  role: string;
  avatarText: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: BlogCategory;
  author: BlogAuthor;
  publishedAt: string;
  readTime: string;
  tags: string[];
  coverColor?: string;
  isFeatured?: boolean;
}
