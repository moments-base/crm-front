import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: "MomentsBase(미니스튜디오)의 개인정보 처리방침입니다.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-slate-800 py-12 px-6 sm:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>메인으로 돌아가기</span>
          </Link>
        </div>

        {/* Document Header */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-8 sm:p-10 shadow-xs mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 text-primary text-xs font-bold mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>개인정보보호 가이드라인 준수</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight mb-3">
            개인정보 처리방침
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            미니스튜디오(이하 &apos;회사&apos;)는 MomentsBase 서비스(이하
            &apos;서비스&apos;)를 이용하는 정보주체의 자유와 권리 보호를 위해
            「개인정보 보호법」 및 관계 법령이 정한 바를 준수하여, 적법하게
            개인정보를 처리하고 안전하게 관리하고 있습니다.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs text-slate-400">
            <span>시행일자: 2026년 10월 27일</span>
            <span>최종 변경일자: 2026년 10월 27일</span>
          </div>
        </div>

        {/* Document Content */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-8 sm:p-10 shadow-xs space-y-10 text-sm text-slate-700 leading-relaxed">
          {/* 제1조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제1조 (개인정보의 처리 목적)
            </h2>
            <p>
              회사는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는
              개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용
              목적이 변경되는 경우에는 「개인정보 보호법」 제18조에 따라 별도의
              동의를 받는 등 필요한 조치를 이행할 예정입니다.
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                <strong>회원 가입 및 관리:</strong> Google 계정(OAuth 2.0)을
                통한 회원 식별 및 본인 확인, 서비스 이용 의사 확인, 회원자격
                유지·관리, 부정이용 방지
              </li>
              <li>
                <strong>서비스 제공:</strong> 영업 파이프라인 관리, 고객 관계
                관리, 거래 기록 및 통계 제공
              </li>
              <li>
                <strong>고객 지원 및 문의 응대:</strong> 서비스 이용 관련
                문의사항 확인, 사실조사 및 통지
              </li>
            </ul>
          </section>

          {/* 제2조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제2조 (수집하는 개인정보 항목 및 수집방법)
            </h2>
            <p>
              회사는 서비스 제공을 위해 다음의 개인정보를 수집하고 있습니다.
            </p>
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-2">
              <p className="font-semibold text-primary">
                1. Google 소셜 로그인 시 수집 항목
              </p>
              <p className="text-slate-600 pl-2">
                - 필수항목: Google 계정 식별자(ID), 이름(닉네임), 이메일 주소,
                프로필 이미지 URL
              </p>
              <p className="font-semibold text-primary pt-2">
                2. 서비스 이용 과정에서 생성·수집되는 정보
              </p>
              <p className="text-slate-600 pl-2">
                - IP 주소, 쿠키(Cookie), 서비스 이용 기록, 접속 로그, 불량 이용
                기록, 브라우저 정보
              </p>
              <p className="font-semibold text-primary pt-2">
                3. 고객이 직접 입력하는 데이터
              </p>
              <p className="text-slate-600 pl-2">
                - 영업 기회 데이터, 고객사/담당자 정보, 상담 내역, 계약 정보 등
              </p>
            </div>
          </section>

          {/* 제3조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제3조 (개인정보의 보유 및 이용기간)
            </h2>
            <p>
              회사는 정보주체로부터 개인정보를 수집할 때 동의받은 개인정보
              보유·이용기간 또는 법령에 따른 개인정보 보유·이용기간 내에서
              개인정보를 처리·보유합니다.
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                <strong>회원 정보 및 이용자 데이터:</strong> 회원 탈퇴 시까지
                (탈퇴 즉시 지체 없이 파기)
              </li>
              <li>
                <strong>관계 법령에 의한 보존:</strong>
                <ul className="list-circle list-inside pl-4 mt-1 space-y-0.5">
                  <li>
                    전자상거래 등에서의 소비자보호에 관한 법률에 따른
                    계약·청약철회 기록: 5년
                  </li>
                  <li>소비자의 불만 또는 분쟁처리에 관한 기록: 3년</li>
                  <li>통신비밀보호법에 따른 접속 로그 기록: 3개월</li>
                </ul>
              </li>
            </ul>
          </section>

          {/* 제4조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제4조 (개인정보의 파기절차 및 방법)
            </h2>
            <p>
              회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가
              불필요하게 되었을 때에는 지체없이 해당 개인정보를 파기합니다.
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                <strong>전자적 파일 형태:</strong> 복구 및 재생이 불가능하도록
                안전한 기술적 방법을 사용하여 영구 삭제
              </li>
              <li>
                <strong>기록물, 인쇄물 등:</strong> 분쇄기로 분쇄하거나 소각하여
                파기
              </li>
            </ul>
          </section>

          {/* 제5조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제5조 (이용자 및 법정대리인의 권리와 그 행사방법)
            </h2>
            <p>
              정보주체는 회사에 대해 언제든지 개인정보 열람·정정·삭제·처리정지
              요구 등의 권리를 행사할 수 있습니다. 권리 행사는 회사에 대해 서면,
              전자우편(
              <a
                href="mailto:ministudio1010@gmail.com"
                className="text-primary underline font-medium"
              >
                ministudio1010@gmail.com
              </a>
              ) 등을 통하여 하실 수 있으며 회사는 이에 대해 지체없이
              조치하겠습니다.
            </p>
          </section>

          {/* 제6조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제6조 (개인정보의 안전성 확보조치)
            </h2>
            <p>
              회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고
              있습니다.
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                <strong>관리적 조치:</strong> 개인정보 취급 직원의 최소화 및
                정기적 보안 교육
              </li>
              <li>
                <strong>기술적 조치:</strong> 비밀번호 및 주요 토큰 암호화 저장,
                HTTPS 보안 프로토콜 적용, 접근 권한 관리
              </li>
              <li>
                <strong>물리적 조치:</strong> 비인가자에 대한 데이터 보관 시스템
                접근 통제
              </li>
            </ul>
          </section>

          {/* 제7조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제7조 (개인정보 보호책임자 및 연락처)
            </h2>
            <p>
              회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보
              처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와
              같이 개인정보 보호책임자를 지정하고 있습니다.
            </p>
            <div className="bg-primary/5 border border-primary/15 rounded-xl p-5 space-y-1.5 text-xs sm:text-sm">
              <p className="font-bold text-primary text-base mb-2">
                개인정보 보호책임자
              </p>
              <p>
                <strong>성명:</strong> 박건우
              </p>
              <p>
                <strong>소속 / 직책:</strong> 미니스튜디오(mini studio) / 대표
              </p>
              <p className="flex items-center gap-1.5 pt-1">
                <Mail className="w-4 h-4 text-primary" />
                <strong>문의 이메일:</strong>
                <a
                  href="mailto:ministudio1010@gmail.com"
                  className="text-primary underline font-medium"
                >
                  ministudio1010@gmail.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
