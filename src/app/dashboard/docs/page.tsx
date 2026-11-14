import Link from "next/link";
import {
  ArrowRight,
} from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "../_components/CodeBlock";

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080"
).replace(/\/$/, "");

const curlExample = `curl -X POST '${apiBaseUrl}/api/contacts?key=YOUR_CONTACT_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "source": "WEBSITE",
    "content": "도입 상담을 받고 싶습니다.",
    "externalId": "contact-form-1024",
    "customer": {
      "name": "홍길동",
      "email": "hello@example.com",
      "company": "모먼츠컴퍼니"
    },
    "metadata": {
      "subject": "제품 도입 문의",
      "pageUrl": "https://example.com/contact"
    }
  }'`;

const fetchExample = `const url = new URL("${apiBaseUrl}/api/contacts");
url.searchParams.set("key", process.env.NEXT_PUBLIC_MOMENTSBASE_CONTACT_KEY!);
const response = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    source: "WEBSITE",
    content: "도입 상담을 받고 싶습니다.",
    customer: {
      name: "홍길동",
      email: "hello@example.com",
    },
    metadata: {
      subject: "제품 도입 문의",
    },
  }),
});

if (!response.ok) {
  throw new Error("문의 전송에 실패했습니다.");
}`;

const fields = [
  ["source", "string", "필수", "문의가 발생한 채널. 예: WEBSITE, EMAIL"],
  ["content", "string", "필수", "실제 문의 내용"],
  ["externalId", "string", "선택", "외부 서비스에서 사용하는 문의 식별자"],
  ["customer", "object", "선택", "이름, 이메일, 회사 등 고객 식별 정보"],
  ["metadata", "object", "선택", "제목, 유입 페이지 등 문의별 추가 정보"],
  ["rawData", "object", "선택", "외부 플랫폼에서 받은 원본 데이터"],
] as const;

export default function ApiDocsPage() {
  return (
    <div className="w-full">
      <header className="border-b border-brand-teal/12 pb-8">
        <Badge variant="secondary" className="mb-3 rounded-full px-2.5 py-1">
          Contact API
        </Badge>
        <h2 className="text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">
          문의 전송 API
        </h2>
        <p className="mt-3 max-w-2xl text-xs leading-6 text-brand-teal/65 sm:text-sm">
          웹사이트, 폼, 외부 채널에서 들어온 문의를 MomentsBase로 전송합니다.
          문의 키 하나와 JSON 요청만 있으면 바로 시작할 수 있습니다.
        </p>
      </header>

      <div className="grid gap-10 pt-8 xl:grid-cols-[12rem_minmax(0,1fr)] xl:gap-14">
        <aside className="hidden xl:block">
          <nav className="sticky top-28 space-y-1 text-mini" aria-label="API 문서 목차">
            {[
              ["시작하기", "#getting-started"],
              ["인증", "#authentication"],
              ["요청 본문", "#request-body"],
              ["요청 예시", "#examples"],
              ["응답", "#response"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="block rounded-lg px-3 py-2 font-semibold text-brand-teal/55 hover:bg-brand-cyan/8 hover:text-brand-deep">
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <main className="min-w-0">
          <section id="getting-started" className="scroll-mt-28">
            <div className="flex items-center gap-3">
              <div>
                <p className="text-mini font-bold tracking-widest text-brand-cyan uppercase">Endpoint</p>
                <h3 className="text-lg font-bold text-brand-deep">문의 생성</h3>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-brand-teal/12 bg-white p-4 shadow-[var(--shadow-card)] sm:flex-row sm:items-center">
              <Badge className="rounded-lg bg-brand-cyan px-3 py-1.5">POST</Badge>
              <code className="min-w-0 overflow-x-auto font-mono text-xs font-semibold text-brand-deep">
                {apiBaseUrl}/api/contacts
              </code>
            </div>
          </section>

          <section id="authentication" className="scroll-mt-28 border-t border-brand-teal/10 pt-9 mt-9">
            <h3 className="text-lg font-bold text-brand-deep">인증</h3>
            <p className="mt-3 text-xs leading-6 text-brand-teal/65 sm:text-sm">
              모든 문의 생성 요청에는 발급받은 문의 키를 <code className="rounded bg-brand-cyan/8 px-1.5 py-0.5 font-mono text-brand-deep">key</code> 쿼리 파라미터로 전달해야 합니다.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-teal/12 bg-white p-5">
                <p className="text-xs font-bold text-brand-deep">쿼리 파라미터 이름</p>
                <code className="mt-1 block font-mono text-mini text-brand-teal">key</code>
              </div>
              <div className="rounded-2xl border border-brand-teal/12 bg-white p-5">
                <p className="text-xs font-bold text-brand-deep">보관 위치</p>
                <p className="mt-1 text-mini leading-5 text-brand-teal/60">브라우저 코드가 아닌 서버 환경 변수에 보관하세요.</p>
              </div>
            </div>
            <Link href="/dashboard/key" className="mt-4 inline-flex items-center gap-1.5 text-mini font-bold text-brand-teal hover:text-brand-cyan">
              문의 키 발급하기 <ArrowRight className="size-3.5" />
            </Link>
          </section>

          <section id="request-body" className="scroll-mt-28 border-t border-brand-teal/10 pt-9 mt-9">
            <h3 className="text-lg font-bold text-brand-deep">요청 본문</h3>
            <p className="mt-3 text-xs leading-6 text-brand-teal/65 sm:text-sm">
              요청 본문은 <code className="font-mono text-brand-deep">application/json</code> 형식입니다.
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-brand-teal/12 bg-white">
              <div className="hidden grid-cols-[8rem_6rem_5rem_minmax(0,1fr)] gap-4 bg-slate-50 px-5 py-3 text-mini font-bold tracking-wide text-brand-teal/45 uppercase sm:grid">
                <span>필드</span><span>타입</span><span>필수 여부</span><span>설명</span>
              </div>
              <div className="divide-y divide-brand-teal/8">
                {fields.map(([name, type, required, description]) => (
                  <div key={name} className="grid gap-2 px-5 py-4 sm:grid-cols-[8rem_6rem_5rem_minmax(0,1fr)] sm:items-center sm:gap-4">
                    <code className="font-mono text-xs font-bold text-brand-deep">{name}</code>
                    <span className="font-mono text-mini text-brand-teal/55">{type}</span>
                    <Badge variant={required === "필수" ? "warning" : "outline"} className="rounded-full">{required}</Badge>
                    <p className="text-mini leading-5 text-brand-teal/65">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="examples" className="scroll-mt-28 border-t border-brand-teal/10 pt-9 mt-9">
            <h3 className="text-lg font-bold text-brand-deep">요청 예시</h3>
            <div className="mt-5 space-y-5">
              <CodeBlock label="cURL" code={curlExample} />
              <CodeBlock label="JavaScript · Server" code={fetchExample} />
            </div>
          </section>

          <section id="response" className="scroll-mt-28 border-t border-brand-teal/10 pt-9 mt-9">
            <h3 className="text-lg font-bold text-brand-deep">응답</h3>
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-brand-cyan/20 bg-brand-cyan/[0.06] p-5">
              <div>
                <p className="text-xs font-bold text-brand-deep">200 OK</p>
                <p className="mt-1 text-mini leading-5 text-brand-teal/65">
                  문의가 정상적으로 등록되었습니다. 현재 OpenAPI 명세에는 성공 응답 본문이 정의되어 있지 않습니다.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
