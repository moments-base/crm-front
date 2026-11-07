import Link from "next/link";
import { serviceFaqs } from "@/lib/site";

export function LandingFaq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 id="faq-title" className="text-3xl font-extrabold tracking-tight text-primary">
          MomentsBase 자주 묻는 질문
        </h2>
        <dl className="mt-8 divide-y divide-primary/10">
          {serviceFaqs.map(({ question, answer }) => (
            <div key={question} className="py-6">
              <dt className="text-lg font-bold text-slate-900">{question}</dt>
              <dd className="mt-3 text-sm leading-7 text-slate-600">{answer}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex flex-wrap gap-6 text-sm font-semibold text-primary">
          <Link href="/contact" className="underline underline-offset-4">서비스 이용 문의</Link>
          <Link href="/blog" className="underline underline-offset-4">고객관리 인사이트 읽기</Link>
        </div>
      </div>
    </section>
  );
}
