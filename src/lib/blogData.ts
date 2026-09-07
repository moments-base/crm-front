import { BlogPost, BlogCategory } from "@/types/blog";

export const BLOG_CATEGORIES: BlogCategory[] = [
  "파이프라인 전략",
  "리텐션 & 재구매",
  "세일즈 자동화",
  "CRM 플레이북",
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "post-1",
    slug: "b2b-pipeline-conversion-guide",
    title: "B2B 영업 파이프라인 전환율을 2배 높이는 4단계 리드 관리법",
    summary:
      "영업 리드가 '제안' 단계에서 자꾸 멈추나요? 정체 기간 모니터링과 다음 행동(Next Action) 강제화로 성약률을 극대화하는 실전 노하우를 공개합니다.",
    category: "파이프라인 전략",
    author: {
      name: "김민우",
      role: "NextCRM 대표 & B2B 영업 컨설턴트",
      avatarText: "김",
    },
    publishedAt: "2026. 09. 05",
    readTime: "5분",
    tags: ["파이프라인", "전환율개선", "병목관리", "B2B세일즈"],
    isFeatured: true,
    content: `## 왜 우리의 유망 고객은 '제안' 단계에서 사라질까?

많은 B2B 기업들이 마케팅을 통해 신규 리드를 유치하는 데에는 수천만 원의 예산을 쓰지만, 정작 유입된 리드가 파이프라인의 어느 구간에서 새어나가는지는 제대로 파악하지 못합니다.

실제 B2B 스타트업들의 영업 데이터를 분석해 보면, **'제안(Proposal)' 단계에서 전체 딜의 60% 이상이 병목**에 빠집니다. 견적서나 제안서를 보낸 후 고객의 회신을 마냥 기다리다가 흐지부지 성약 기회를 잃는 것입니다.

---

### 1. 딜(Deal)마다 반드시 '다음 행동(Next Action)'을 지정하라

영업 칸반에서 가장 치명적인 상태는 **'다음 일정이나 할 일이 없는 카드'**입니다. 
- "제안서 발송 완료"는 결과이지 다음 행동이 아닙니다.
- **"9월 12일 14시: 제안서 피드백 확인 및 질의응답 미팅"**과 같이 명확한 일정과 담당자가 지정되어 있어야 합니다.

NextCRM에서는 카드를 이동할 때 다음 행동과 예정일을 입력하지 않으면 경고를 표시하도록 설계되어 있습니다. 이 간단한 원칙 하나만으로도 리드의 후속 조치 누락을 90% 이상 방지할 수 있습니다.

---

### 2. 7일 이상 멈춘 카드는 '위험 신호'로 규정하라

체류 기간(Dwell Time)은 딜의 생존율과 직결됩니다. 통계적으로 B2B 영업에서 제안 단계에 머문 지 **7일이 넘어가면 성약 확률이 절반 이하로 급락**합니다.

> "고객의 침묵은 거절의 완곡한 표현이거나, 경쟁사와의 협상이 진전되고 있다는 강력한 신호입니다."

따라서 칸반 보드에서 7일 이상 체류한 카드는 시각적 경고 태그를 부여하고, 즉각적인 재접촉 전략(추가 자료 제공, 임원진 미팅 제안 등)을 가동해야 합니다.

---

### 3. 전환 허들을 낮추는 '단계별 필수 데이터' 구축

영업 단계가 진행될 때마다 필요한 핵심 정보가 다릅니다:
1. **신규 리드**: 의사결정권자(Key Decision Maker) 식별 및 예산 범위
2. **제안**: 고객의 핵심 Pain Point와 도입 희망 시점
3. **협상**: SLA 및 보안 검수 요구사항, 최종 계약 금액
4. **첫 구매**: 결제 조건 및 온보딩 일정

이 정보들이 채워지지 않은 채 다음 단계로 넘어가면 나중에 계약 직전에서 무산될 가능성이 큽니다.

---

### 요약: 지속 가능한 세일즈 파이프라인의 핵심

- 모든 딜에 다음 행동과 예정일을 빠짐없이 기록할 것
- 7일 이상 멈춘 정체 리드를 집중 모니터링할 것
- 퍼널 전환율 데이터를 실시간으로 보며 병목 구간을 지속적으로 개선할 것`,
  },
  {
    id: "post-2",
    slug: "customer-retention-playbook-30days",
    title: "첫 구매 고객을 충성 고객(VIP)으로 만드는 30일 리텐션 플레이북",
    summary:
      "B2B 비즈니스의 진정한 수익은 신규 계약이 아니라 갱신과 업셀에서 시작됩니다. 건강도(Health Status) 기반의 이탈 방지 전략을 확인하세요.",
    category: "리텐션 & 재구매",
    author: {
      name: "이지현",
      role: "Customer Success 리드",
      avatarText: "이",
    },
    publishedAt: "2026. 09. 01",
    readTime: "6분",
    tags: ["리텐션", "고객생애주기", "재구매", "CS전략"],
    isFeatured: true,
    content: `## 신규 고객 1명을 유치하는 비용은 기존 고객 유지 비용의 5배입니다

많은 초기 B2B 창업자들은 신규 계약 체결(Won)에 환호하며 모든 에너지를 쏟지만, 계약 체결 직후 고객을 방치하는 치명적인 실수를 범합니다.

진정한 B2B 스케일업은 **첫 구매 고객이 정기 고객(Regular)으로 안착하고, 궁극적으로 충성 고객(Loyal VIP)으로 성장하여 자발적 추천과 추가 구매를 일으킬 때** 완성됩니다.

---

### 첫 30일이 고객 생애 가치(LTV)를 결정한다

계약 직후 첫 30일은 고객이 "우리가 올바른 선택을 했는가?"를 끊임없이 검증하는 **'온보딩 골든타임'**입니다.

1. **D+1 온보딩 킥오프 미팅**: 계약서 서명 다음 날 즉시 담당자와 실무 사용자를 위한 셋업 가이드를 제공합니다.
2. **D+7 첫 번째 가치 실현(First Value Moment)**: 고객이 제품을 통해 실제 작은 성공(Quick Win)을 경험할 수 있도록 서포트합니다.
3. **D+14 체크인 콜**: 제품 사용 중 발생한 불편 사항이나 추가 교육 필요 여부를 점검합니다.
4. **D+30 첫 달 성과 리뷰**: 1개월간 달성한 정량적/정성적 지표를 공유하고 향후 로드맵을 논의합니다.

---

### 건강도(Health Status) 조기 경보 시스템 구축

NextCRM의 고객 생애주기 관리 기능에서는 모든 고객의 건강 상태를 **정상(Normal), 관심 필요(Attention), 위험(Risk), 이탈(Churned)**로 분류합니다.

- **관심 필요**: 마지막 인바운드/아웃바운드 소통 후 30일 이상 연락이 두절된 고객
- **위험**: 갱신 예정일(Renewal Date)이 30일 이내로 다가왔으나 재구매 확답이 없는 상태
- **충성 고객 추천 요건**: 누적 결제 3회 이상, 총 매출 1,500만원 이상, NPS 9점 이상

위험 신호가 감지된 고객은 기다리지 말고 먼저 찾아가 애로사항을 해결해야 합니다. 갱신 시점이 임박해서야 연락하는 공급사는 고객에게 신뢰를 얻을 수 없습니다.`,
  },
  {
    id: "post-3",
    slug: "escape-spreadsheet-sales-management",
    title: "엑셀·스프레드시트 영업 관리에서 지금 당장 탈출해야 하는 3가지 결정적 신호",
    summary:
      "담당자 퇴사 시 히스토리 증발, 가중 매출 예측의 오차, 파이프라인 누락... 스프레드시트가 비즈니스 성장의 병목이 되는 순간을 진단합니다.",
    category: "세일즈 자동화",
    author: {
      name: "박성훈",
      role: "NextCRM 제품 총괄",
      avatarText: "박",
    },
    publishedAt: "2026. 08. 28",
    readTime: "4분",
    tags: ["스프레드시트탈출", "세일즈CRM", "영업효율화"],
    isFeatured: false,
    content: `## 엑셀은 훌륭한 계산 도구이지만, 최악의 영업 협업 툴입니다

영업 인원이 1~2명일 때는 노션이나 구글 스프레드시트만으로도 충분해 보입니다. 하지만 영업 딜이 월 20건을 넘어가고 팀원이 늘어나는 순간, 스프레드시트는 회사의 성장을 가로막는 블랙홀이 됩니다.

다음 3가지 신호 중 하나라도 겪고 있다면, 귀사는 이미 전용 CRM으로 전환할 시점을 지난 것입니다.

---

### 신호 1. 영업 담당자가 퇴사하면 고객과의 대화 맥락이 사라진다

스프레드시트의 셀 하나에는 기껏해야 '미팅 완료, 긍정적 검토 중' 정도의 단편적인 메모만 남습니다.
- 그 고객이 과거에 어떤 기능에 난색을 표했는지
- 왜 지난달 제안 단계에서 협상이 멈췄었는지
- 주 의사결정권자와 나눈 핵심 조건은 무엇이었는지

이 모든 맥락이 퇴사자의 머릿속과 함께 사라지면, 새로운 담당자는 고객에게 처음부터 다시 질문해야 하고 고객은 피로감을 느낍니다.

---

### 신호 2. 이번 분기 예상 매출을 대표 혼자서 감으로 때려 맞춘다

스프레드시트에서는 각 영업 단계별 전환율이나 가중치(Default Probability)가 실시간으로 반영되지 않습니다.
- 신규 리드 10건(성약 확률 10%)
- 제안 단계 5건(성약 확률 40%)
- 최종 협상 2건(성약 확률 70%)

NextCRM은 각 단계별 가중치를 자동 계산하여 **'가중 예상 매출'**을 1초 만에 산출해 줍니다. 감이 아닌 데이터에 기반한 재무 예측이 가능해지는 것입니다.

---

### 신호 3. 누가 언제 마지막으로 연락했는지 아무도 모른다

고객사 하나에 여러 명의 영업 담당자가 중복 연락을 하거나, 반대로 모두가 잊어버려 수개월간 방치되는 참사가 발생합니다.
실시간 드래그앤드롭 칸반과 활동 타임라인(Activity Log)이 필요한 이유입니다.`,
  },
  {
    id: "post-4",
    slug: "deal-dwell-time-impact-analysis",
    title: "B2B 딜 체류 기간(Dwell Time)이 성약률에 미치는 치명적 영향",
    summary:
      "7일 이상 정체된 딜의 수주율은 60% 이상 급락합니다. 영업 단계별 적정 체류 기간을 설정하고 골든타임을 사수하는 방법.",
    category: "CRM 플레이북",
    author: {
      name: "김민우",
      role: "NextCRM 대표 & B2B 영업 컨설턴트",
      avatarText: "김",
    },
    publishedAt: "2026. 08. 20",
    readTime: "5분",
    tags: ["체류기간", "병목분석", "데이터세일즈", "B2B영업"],
    isFeatured: false,
    content: `## '빠른 거절'이 '끝없는 대기'보다 100배 낫다

영업팀의 한정된 시간과 리소스는 승산이 높은 기회에 집중되어야 합니다. 하지만 많은 영업 담당자들은 이미 가망이 없어진 딜을 파이프라인에 몇 달씩 방치하며 "아직 검토 중"이라고 보고합니다.

이를 방지하기 위해 가장 객관적인 지표가 바로 **'단계별 체류 기간(Dwell Time)'**입니다.

---

### 단계별 표준 체류 기간 가이드라인

업종마다 차이가 있지만, 일반적인 B2B SaaS 및 솔루션 세일즈 기준 표준 체류 기간은 다음과 같습니다:

- **1단계 (신규 리드)**: 평균 3~4일 이내 초기 니즈 확인 및 제안 미팅 확정
- **2단계 (제안/견적)**: 평균 7~10일 이내 제안서 검토 및 질의응답 완료 (10일 초과 시 적색 경보)
- **3단계 (조건 협상)**: 평균 4~7일 이내 SLA 및 계약서 조항 최종 조율
- **4단계 (첫 구매/수주)**: 전자계약 서명 및 결제 완료

---

### 정체 딜을 처리하는 3가지 실전 액션

1. **데드라인 설정**: 고객에게 일방적인 독촉 대신 "본 제안 프로모션 혜택은 9월 15일까지 유효합니다"와 같은 명분을 제공합니다.
2. **콜드 리드(Cold Lead) 전환**: 응답이 없는 딜은 과감히 'Lost(실주)' 또는 '장기 보류'로 처리하고, 불필요한 영업 리소스 소모를 중단합니다.
3. **병목 단계 원인 분석**: 만약 팀 전체에서 '제안' 단계 체류 기간만 유독 길다면 제안서의 내용이 너무 어렵거나 가격 정책에 허들이 있는지 점검해야 합니다.`,
  },
];

const STORAGE_KEY_POSTS = "nextcrm_blog_posts";
const STORAGE_KEY_ADMIN = "nextcrm_blog_admin_session";
export const ADMIN_PASSWORD = "admin1234";

// Read all blog posts (from localStorage if available, otherwise initial seed)
export function getBlogPosts(): BlogPost[] {
  if (typeof window === "undefined") {
    return INITIAL_BLOG_POSTS;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY_POSTS);
    if (!saved) {
      localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(INITIAL_BLOG_POSTS));
      return INITIAL_BLOG_POSTS;
    }
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (e) {
    console.error("Failed to load blog posts from localStorage", e);
  }

  return INITIAL_BLOG_POSTS;
}

// Get single post by slug or ID
export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const posts = getBlogPosts();
  return posts.find((p) => p.slug === slug || p.id === slug);
}

// Save or Update a blog post
export function saveBlogPost(postData: Partial<BlogPost> & { title: string; content: string }): BlogPost {
  const posts = getBlogPosts();
  const now = new Date();
  const formattedDate = `${now.getFullYear()}. ${String(now.getMonth() + 1).padStart(2, "0")}. ${String(
    now.getDate()
  ).padStart(2, "0")}`;

  const slug =
    postData.slug?.trim() ||
    postData.title
      .toLowerCase()
      .replace(/[^a-zA-Z0-9가-힣\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-") ||
    `post-${Date.now()}`;

  const existingIdx = posts.findIndex((p) => p.id === postData.id || p.slug === slug);

  let updatedPost: BlogPost;

  if (existingIdx >= 0) {
    updatedPost = {
      ...posts[existingIdx],
      ...postData,
      slug,
    };
    posts[existingIdx] = updatedPost;
  } else {
    updatedPost = {
      id: postData.id || `post-${Date.now()}`,
      slug,
      title: postData.title,
      summary: postData.summary || postData.content.slice(0, 120) + "...",
      content: postData.content,
      category: postData.category || "CRM 플레이북",
      author: postData.author || {
        name: "김민우",
        role: "NextCRM 대표 & 관리자",
        avatarText: "김",
      },
      publishedAt: postData.publishedAt || formattedDate,
      readTime: postData.readTime || `${Math.max(2, Math.round(postData.content.length / 400))}분`,
      tags: postData.tags && postData.tags.length > 0 ? postData.tags : ["B2B세일즈", "CRM"],
      isFeatured: postData.isFeatured || false,
    };
    posts.unshift(updatedPost);
  }

  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
    }
  } catch (e) {
    console.error("Failed to save blog post to localStorage", e);
  }

  return updatedPost;
}

// Delete a blog post
export function deleteBlogPost(idOrSlug: string): boolean {
  const posts = getBlogPosts();
  const filtered = posts.filter((p) => p.id !== idOrSlug && p.slug !== idOrSlug);
  if (filtered.length !== posts.length) {
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(filtered));
      }
      return true;
    } catch (e) {
      console.error("Failed to delete post from localStorage", e);
    }
  }
  return false;
}

// Admin Authentication Helpers
export function isAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(STORAGE_KEY_ADMIN) === "true";
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(auth: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (auth) {
      localStorage.setItem(STORAGE_KEY_ADMIN, "true");
    } else {
      localStorage.removeItem(STORAGE_KEY_ADMIN);
    }
  } catch (e) {
    console.error("Failed to update admin session", e);
  }
}

export function verifyAdminPassword(password: string): boolean {
  return password.trim() === ADMIN_PASSWORD;
}
