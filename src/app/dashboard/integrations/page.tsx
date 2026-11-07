import Link from "next/link";
import {
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "../_components/CodeBlock";

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080"
).replace(/\/$/, "");

const routeHandlerExample = `// app/api/inquiries/route.ts
export async function POST(request: Request) {
  const inquiry = await request.json();

  const url = new URL("${apiBaseUrl}/api/contacts");
  url.searchParams.set("key", process.env.MOMENTSBASE_CONTACT_KEY!);
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      source: "WEBSITE",
      content: inquiry.message,
      customer: {
        name: inquiry.name,
        email: inquiry.email,
      },
      metadata: {
        subject: inquiry.subject,
      },
    }),
  });

  return new Response(null, { status: response.status });
}`;

const formExample = `await fetch("/api/inquiries", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: form.name,
    email: form.email,
    subject: "웹사이트 문의",
    message: form.message,
  }),
});`;

export default function IntegrationsPage() {
  return (
    <div className="w-full">
      <article className="w-full">
        <header className="border-b border-brand-teal/12 pb-8">
          <Badge variant="secondary" className="mb-4 rounded-full px-2.5 py-1">
            연동 가이드
          </Badge>
          <h2 className="max-w-3xl text-2xl font-extrabold leading-tight tracking-tight text-brand-deep sm:text-4xl sm:leading-tight">
            웹사이트 문의를 MomentsBase에 연결하는 방법
          </h2>
          <p className="mt-4 max-w-2xl text-xs leading-6 text-brand-teal/65 sm:text-sm sm:leading-7">
            문의 폼과 Contact API 사이에 안전한 서버 경로를 하나 두고, 들어온 고객 문의를 대시보드에서 한 번에 확인해 보세요.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px] text-brand-teal/45">
            <span>약 5분</span>
            <span>Next.js 예제</span>
            <span>2026년 11월 8일 업데이트</span>
          </div>
        </header>

        <div className="grid gap-10 pt-9 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-12">
          <div className="min-w-0 space-y-12">
            <section id="overview">
              <h3 className="text-xl font-bold tracking-tight text-brand-deep">먼저, 전체 흐름을 살펴볼게요</h3>
              <p className="mt-4 text-sm leading-7 text-brand-teal/70">
                방문자가 문의 폼을 제출하면 브라우저는 여러분의 서버로 내용을 보냅니다. 서버는 문의 키를 key 쿼리 파라미터에 담아 MomentsBase로 전달합니다. 문의 키가 브라우저에 노출되지 않는 구조가 핵심입니다.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {["문의 폼 제출", "서버에서 키 추가", "대시보드에서 확인"].map((label, index) => (
                  <div key={label} className="rounded-2xl border border-brand-teal/12 bg-white p-4 shadow-[var(--shadow-card)]">
                    <span className="text-[10px] font-extrabold text-brand-cyan">0{index + 1}</span>
                    <p className="mt-2 text-xs font-bold text-brand-deep">{label}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="issue-key" className="scroll-mt-28">
              <p className="text-[10px] font-bold tracking-[0.16em] text-brand-cyan uppercase">Step 1</p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-brand-deep">문의 키를 발급하세요</h3>
              <p className="mt-4 text-sm leading-7 text-brand-teal/70">
                문의 키 화면에서 연동 환경을 알아보기 쉬운 이름으로 키를 만드세요. 발급된 키를 복사해 서버 환경 변수에 저장하세요.
              </p>
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-brand-amber/20 bg-brand-amber/[0.07] p-5">
                <p className="text-xs leading-6 text-amber-950/70">
                  문의 키를 클라이언트 컴포넌트나 공개 저장소에 넣지 마세요. <code className="font-mono font-semibold">.env.local</code> 같은 서버 전용 환경 변수로 관리하세요.
                </p>
              </div>
              <Link href="/dashboard" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-deep px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-brand-teal">
                문의 키 발급하기
              </Link>
            </section>

            <section id="server-route" className="scroll-mt-28">
              <p className="text-[10px] font-bold tracking-[0.16em] text-brand-cyan uppercase">Step 2</p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-brand-deep">서버 전송 경로를 만드세요</h3>
              <p className="mt-4 text-sm leading-7 text-brand-teal/70">
                Next.js Route Handler에서 폼 데이터를 받아 Contact API로 전달합니다. 아래 예제는 현재 프로젝트가 사용하는 App Router 방식입니다.
              </p>
              <div className="mt-5">
                <CodeBlock label="Next.js · Route Handler" code={routeHandlerExample} />
              </div>
            </section>

            <section id="connect-form" className="scroll-mt-28">
              <p className="text-[10px] font-bold tracking-[0.16em] text-brand-cyan uppercase">Step 3</p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-brand-deep">문의 폼을 연결하세요</h3>
              <p className="mt-4 text-sm leading-7 text-brand-teal/70">
                이제 브라우저에서는 방금 만든 내부 경로만 호출하면 됩니다. 공개되는 코드에는 문의 키가 포함되지 않습니다.
              </p>
              <div className="mt-5">
                <CodeBlock label="JavaScript · Client" code={formExample} />
              </div>
            </section>

            <section id="verify" className="scroll-mt-28">
              <p className="text-[10px] font-bold tracking-[0.16em] text-brand-cyan uppercase">Step 4</p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-brand-deep">테스트 문의를 확인하세요</h3>
              <p className="mt-4 text-sm leading-7 text-brand-teal/70">
                폼에서 테스트 문의를 한 건 전송한 뒤 문의 조회 화면을 열어 채널, 고객 정보, 문의 내용이 의도대로 표시되는지 확인합니다.
              </p>
              <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-brand-cyan/20 bg-brand-cyan/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div>
                    <p className="text-xs font-bold text-brand-deep">연동 준비가 끝났습니다</p>
                    <p className="mt-1 text-[11px] leading-5 text-brand-teal/60">실제 폼에서 한 건을 보내 최종 흐름을 확인하세요.</p>
                  </div>
                </div>
                <Link href="/dashboard/inquiries" className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-bold text-brand-teal hover:text-brand-cyan">
                  문의 조회 <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </section>

            <footer className="border-t border-brand-teal/12 pt-8">
              <p className="text-xs font-bold text-brand-deep">더 자세한 필드가 필요하신가요?</p>
              <Link href="/dashboard/docs" className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal hover:text-brand-cyan">
                Contact API 전체 문서 보기 <ArrowRight className="size-3.5" />
              </Link>
            </footer>
          </div>

          <aside className="hidden lg:block">
            <nav className="sticky top-28 border-l border-brand-teal/12 pl-4 text-[11px]" aria-label="연동 가이드 목차">
              <p className="mb-3 font-bold text-brand-deep">이 글의 순서</p>
              {[
                ["전체 흐름", "#overview"],
                ["1. 문의 키 발급", "#issue-key"],
                ["2. 서버 경로", "#server-route"],
                ["3. 폼 연결", "#connect-form"],
                ["4. 전송 확인", "#verify"],
              ].map(([label, href]) => (
                <a key={href} href={href} className="block py-1.5 text-brand-teal/55 hover:text-brand-deep">{label}</a>
              ))}
            </nav>
          </aside>
        </div>
      </article>
    </div>
  );
}
