import Link from "next/link";
import { ArrowLeft, FileText, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "서비스 이용약관",
  description: "MomentsBase(미니스튜디오)의 서비스 이용약관입니다.",
  alternates: { canonical: "/terms" },
};

export default function TermsOfServicePage() {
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
            <FileText className="w-4 h-4" />
            <span>표준 전자상거래 이용약관</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight mb-3">
            서비스 이용약관
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            본 약관은 미니스튜디오(이하 &apos;회사&apos;)가 제공하는 MomentsBase
            서비스(이하 &apos;서비스&apos;)의 이용과 관련하여 회사와 회원 간의
            권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs text-slate-400">
            <span>시행일자: 2025년 1월 1일</span>
            <span>최종 변경일자: 2026년 3월 20일</span>
          </div>
        </div>

        {/* Document Content */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-8 sm:p-10 shadow-xs space-y-10 text-sm text-slate-700 leading-relaxed">
          {/* 제1조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">제1조 (목적)</h2>
            <p>
              본 약관은 회사가 운영하는 웹 기반 B2B 고객 관계 및 영업 파이프라인
              관리 소프트웨어인 MomentsBase의 이용조건 및 절차, 회사와 회원 간의
              권리, 의무, 책임사항 및 기타 필요한 제반 사항을 규정함을 목적으로
              합니다.
            </p>
          </section>

          {/* 제2조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제2조 (용어의 정의)
            </h2>
            <p>본 약관에서 사용하는 용어의 정의는 다음과 같습니다.</p>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                <strong>&apos;서비스&apos;:</strong> 회사가 웹 및 모바일을 통해
                제공하는 영업 기회 관리, 고객 퍼널 관리, 통계 대시보드 등 제반
                고객 및 영업 관리 기능을 의미합니다.
              </li>
              <li>
                <strong>&apos;회원&apos;:</strong> 본 약관에 동의하고 회사가
                승인하여 Google 계정 연동 등을 통해 회원 가입을 완료한 개인 또는
                법인을 의미합니다.
              </li>
              <li>
                <strong>&apos;이용자 데이터&apos;:</strong> 회원이 서비스를
                이용하는 과정에서 직접 입력, 등록, 저장하는 영업 리드, 고객사
                정보, 상담 기록, 첨부 파일 등의 모든 데이터를 의미합니다.
              </li>
            </ul>
          </section>

          {/* 제3조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제3조 (약관의 게시와 개정)
            </h2>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                회사는 본 약관의 내용을 회원이 쉽게 알 수 있도록 서비스 초기
                화면 또는 연결 화면에 게시합니다.
              </li>
              <li>
                회사는 관련 법령을 위배하지 않는 범위에서 본 약관을 개정할 수
                있으며, 약관을 개정할 경우 적용일자 및 개정사유를 명시하여
                적용일자 7일 전(중대한 변경의 경우 30일 전)부터 공지합니다.
              </li>
            </ul>
          </section>

          {/* 제4조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제4조 (회원가입 및 계정 관리)
            </h2>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                회원가입은 회사가 정한 절차에 따라 Google 소셜 계정 인증을
                완료함으로써 체결됩니다.
              </li>
              <li>
                회원은 자신의 계정 및 로그인 정보에 대한 관리 책임이 있으며,
                이를 타인에게 양도하거나 대여할 수 없습니다.
              </li>
            </ul>
          </section>

          {/* 제5조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제5조 (서비스의 제공 및 변경)
            </h2>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                회사는 연중무휴, 1일 24시간 서비스를 제공함을 원칙으로 합니다.
              </li>
              <li>
                회사는 컴퓨터 등 정보통신설비의 보수점검, 교체 및 고장, 통신의
                두절 등 상당한 이유가 있는 경우 서비스의 제공을 일시적으로
                중단할 수 있습니다.
              </li>
              <li>
                회사는 서비스의 안정적인 운영과 품질 향상을 위해 서비스의 일부
                또는 전부를 수정, 변경하거나 업데이트할 수 있습니다.
              </li>
            </ul>
          </section>

          {/* 제6조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제6조 (이용자 데이터의 권리 및 보안)
            </h2>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                회원이 서비스에 입력한 모든 &apos;이용자 데이터&apos;에 대한
                저작권 및 소유권은 전적으로 회원에게 있습니다.
              </li>
              <li>
                회사는 회원의 사전 동의 없이 이용자 데이터를 열람하거나
                제3자에게 제공하지 않으며, 서비스 운영 및 백업, 기술 지원 목적에
                한하여 안전하게 처리합니다.
              </li>
            </ul>
          </section>

          {/* 제7조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제7조 (회원의 의무 및 금지행위)
            </h2>
            <p>
              회원은 서비스를 이용함에 있어 다음 각 호의 행위를 하여서는 안
              됩니다.
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>타인의 정보 도용 또는 허위 사실 등록</li>
              <li>
                서비스의 정상적인 운영을 방해하거나 시스템에 과도한 부하를
                발생시키는 행위
              </li>
              <li>
                회사의 지식재산권을 침해하거나 서비스의 소스 코드를 무단 복제,
                역설계, 변형하는 행위
              </li>
              <li>기타 관계 법령이나 공서양속에 반하는 행위</li>
            </ul>
          </section>

          {/* 제8조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제8조 (면책 조항)
            </h2>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
              <li>
                회사는 천재지변, 불가항력적 사유 또는 제3자의 고의적인 침해 행위
                등으로 인하여 서비스를 제공할 수 없는 경우에는 서비스 제공에
                관한 책임이 면제됩니다.
              </li>
              <li>
                회사는 회원의 귀책사유로 인한 서비스 이용의 장애 및 회원이
                서비스에 게재한 정보의 정확성에 대하여 책임을 지지 않습니다.
              </li>
            </ul>
          </section>

          {/* 제9조 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary">
              제9조 (분쟁의 해결 및 관할법원)
            </h2>
            <p>
              서비스 이용과 관련하여 회사와 회원 사이에 분쟁이 발생한 경우
              신의성실의 원칙에 따라 상호 협의하여 원만히 해결하도록 노력하며,
              소송이 제기될 경우 회사의 본점 소재지를 관할하는 법원을 관할
              법원으로 합니다.
            </p>
          </section>

          {/* 문의처 */}
          <section className="bg-slate-50 border border-slate-100 rounded-xl p-5 space-y-1.5 text-xs sm:text-sm">
            <p className="font-bold text-primary text-base mb-1">
              서비스 운영 및 고객지원
            </p>
            <p>
              <strong>상호명:</strong> 미니스튜디오(mini studio)
            </p>
            <p>
              <strong>대표자:</strong> 박건우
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
          </section>
        </div>
      </div>
    </main>
  );
}
