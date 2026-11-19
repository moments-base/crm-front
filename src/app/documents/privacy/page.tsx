import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail } from "@/components/ui/icons";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보 처리방침 | MomentsBase",
  description: "MomentsBase 및 MomentsBase Mail Service의 개인정보 처리방침입니다.",
  alternates: { canonical: "/documents/privacy" },
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-3">
    <h2 className="text-lg font-bold text-primary">{title}</h2>
    <div className="space-y-3 text-slate-600">{children}</div>
  </section>
);

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-12 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-primary">
            <ArrowLeft className="size-4" /> <span>메인으로 돌아가기</span>
          </Link>
        </div>
        <header className="mb-10 border-b border-slate-200 pb-6">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
            <ShieldCheck className="size-4" /> 개인정보 처리방침
          </p>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">개인정보 처리방침</h1>
          <p className="text-sm leading-relaxed text-slate-500">
            미니스튜디오(이하 “회사”)는 MomentsBase 및 부가 서비스인 MomentsBase Mail Service(이하 통칭 “서비스”)를 제공하면서
            「개인정보 보호법」 등 관계 법령을 준수하고 이용자의 개인정보를 안전하게 처리하고자 본 방침을 수립·공개합니다.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400">
            <span>최초 시행일: 2026년 10월 27일</span>
            <span>개정 시행일: 2026년 11월 19일</span>
          </div>
        </header>

         <article className="space-y-10 text-sm leading-7 text-slate-700 sm:text-base">
          <Section title="제1조 (개인정보의 처리 목적)">
            <p>회사는 다음 목적에 필요한 범위에서 개인정보를 처리합니다. 목적이 변경될 경우 관계 법령에 따라 필요한 조치를 취합니다.</p>
            <ul className="list-inside list-disc space-y-1 pl-2">
              <li><strong>회원 관리:</strong> 소셜 로그인, 계정 식별, 서비스 제공, 부정 이용 방지 및 고객 지원</li>
              <li><strong>문의 수집·관리:</strong> 이용자가 연동한 웹사이트·시스템에서 API로 전송한 고객 문의를 접수, 저장, 조회 및 관리</li>
              <li><strong>AI 질의응답:</strong> 이용자의 명시적인 AI 질문에 따라 저장된 문의의 내용을 검색·분석·요약하고 답변 생성</li>
              <li><strong>MomentsBase Mail Service:</strong> 이용자가 작성·선택하고 발송을 지시한 이메일을 Gmail API로 전송하고 발송 내역 및 열람 관련 정보를 표시</li>
              <li><strong>서비스 운영:</strong> 장애 대응, 보안, 이용 기록 관리 및 문의 응대</li>
            </ul>
          </Section>

          <Section title="제2조 (처리하는 개인정보 항목 및 수집 방법)">
            <p><strong>1. 회원 가입 및 로그인:</strong> Google 계정 식별자, 이메일 주소, 이름·닉네임, 프로필 이미지 URL(실제 제공·수집되는 항목에 한함)</p>
            <p><strong>2. 문의 수집 API:</strong> 문의 내용, 문의 채널(source), 외부 문의 식별자(externalId), 문의자 이름·이메일·전화번호·회사명 등 연동 시스템이 전송한 고객 정보(customer), 메타데이터(metadata), 원본 추가 데이터(rawData), 접수 및 처리 상태·시각. 이 중 개인정보에 해당하는 값은 이용자의 API 연동 설정 및 전송 내용에 따라 달라집니다.</p>
            <p><strong>3. AI 서비스:</strong> 이용자가 입력한 질문, 답변 생성에 필요한 관련 문의 내용 및 생성된 답변, 서비스 이용 내역</p>
            <p><strong>4. Mail Service:</strong> Gmail 연동에 필요한 OAuth 인증 정보 및 접근 토큰, 발송자가 지정한 수신자 이메일 주소, 이메일 제목·본문, 개인화 입력 데이터, 발송 시각·상태, 발송 메시지 식별정보, 추적 식별자 및 이미지 요청에 따른 열람 관련 기록(예: 요청 시각·IP 주소·사용자 에이전트 등 실제 수집 항목에 한함)</p>
            <p><strong>5. 자동 수집 정보:</strong> IP 주소, 접속 로그, 브라우저·기기 정보, 서비스 이용 기록, 쿠키 등 실제 운영 과정에서 생성되는 정보</p>
            <p>정보는 이용자의 직접 입력, Google OAuth 및 Gmail API, 이용자가 연동한 외부 시스템의 API 요청, 서비스·추적 이미지 서버의 접근 기록 등을 통해 수집될 수 있습니다.</p>
          </Section>

          <Section title="제3조 (Gmail API 사용 및 Google 사용자 데이터 보호)">
            <p>MomentsBase Mail Service는 이용자가 선택적으로 Gmail 계정을 연동한 경우에 한해 Gmail API의 <strong>gmail.send</strong> 권한(https://www.googleapis.com/auth/gmail.send)을 요청합니다.</p>
            <p>해당 권한은 이용자가 직접 작성하거나 선택한 개별·일괄 이메일을 본인의 Gmail 계정으로 발송하기 위한 목적에 사용됩니다. 일괄 발송 시 수신자별 이메일을 개별적으로 생성·전송할 수 있습니다.</p>
            <p>발송 요청의 처리와 결과 표시를 위해 수신 주소, 제목·본문, 발송 결과 및 Gmail API가 반환하는 메시지 식별정보 등을 처리할 수 있습니다. 이메일 열람 추적 기능을 사용하는 경우 발송 메일에 개별 추적 이미지를 삽입하고 해당 이미지의 요청 정보를 이용해 열람 관련 상태를 표시할 수 있습니다. 이미지 차단·자동 로딩 등에 따라 표시 결과는 실제 열람 여부와 다를 수 있습니다.</p>
            <p><strong>gmail.send 권한 자체로 Gmail 받은편지함을 읽거나 기존 이메일을 조회·수정·삭제하지 않습니다.</strong> 회사는 해당 기능에 필요하지 않은 Gmail 데이터 접근을 요청하지 않습니다.</p>
            <p>Google API에서 수신한 사용자 데이터의 이용 및 다른 앱으로의 전송에는 <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer" className="text-primary underline">Google API Services User Data Policy</a>의 Limited Use 요건을 적용합니다. 해당 정보는 이용자에게 명확하게 고지한 기능 제공 및 보안 목적에 필요한 범위에서만 사용하며, 광고 타기팅·광고 개인화 또는 이용자와 무관한 AI 모델 학습을 위해 사용하지 않습니다. 제3자 제공은 이용자 동의나 법적 근거가 있는 경우 및 정책상 허용되는 서비스 제공·보안 등 목적에 한정합니다.</p>
            <p>Google 계정 연결은 이용자가 Google 계정의 제3자 앱 접근 관리 페이지에서 철회할 수 있습니다. 연동 해제는 이후 접근을 중단하기 위한 조치이며, 이미 저장된 서비스 내 발송 기록 등의 삭제는 별도 요청 또는 계정 삭제 절차에 따릅니다.</p>
          </Section>

          <Section title="제4조 (문의 데이터 및 AI 처리)">
            <p>서비스 이용자가 연동한 사이트·시스템에서 보내는 문의에는 문의자의 개인정보가 포함될 수 있습니다. 문의 데이터의 수집·전송에 필요한 고지와 적법한 처리 근거를 확보할 책임은 해당 문의를 수집·연동하는 이용자에게 있으며, 회사는 계약 및 관계 법령에 따라 해당 데이터를 처리합니다.</p>
            <p>AI 답변 생성 시 이용자의 질문 및 답변에 필요한 문의 데이터 일부 또는 전부가 AI 모델 제공업체의 API로 전달될 수 있습니다. 회사는 요청된 답변 생성에 필요한 정보를 대상으로 처리하고, AI 모델 제공업체의 이용 범위와 보유 조건은 실제 사용 중인 계약·설정에 따릅니다. 주민등록번호, 계정 비밀번호, 금융정보 등 불필요한 민감 정보의 문의 입력은 지양해 주시기 바랍니다.</p>
            <p>AI 관련 수탁자, 데이터 처리·보관 국가 및 기간 등 법정 고지 사항은 실제 서비스 공급업체 및 계약 설정에 따라 아래 위탁·국외이전 항목에서 공개합니다.</p>
          </Section>
          
          <Section title="제4조 (문의 데이터 및 AI 처리)">
            <p>서비스 이용자가 연동한 사이트·시스템에서 보내는 문의에는 문의자의 개인정보가 포함될 수 있습니다. 문의 데이터의 수집·전송에 필요한 고지와 적법한 처리 근거를 확보할 책임은 해당 문의를 수집·연동하는 이용자에게 있으며, 회사는 계약 및 관계 법령에 따라 해당 데이터를 처리합니다.</p>
            <p>AI 답변 생성 시 이용자의 질문 및 답변에 필요한 문의 데이터 일부 또는 전부가 AI 모델 제공업체의 API로 전달될 수 있습니다. 회사는 요청된 답변 생성에 필요한 정보를 대상으로 처리하고, AI 모델 제공업체의 이용 범위와 보유 조건은 실제 사용 중인 계약·설정에 따릅니다. 주민등록번호, 계정 비밀번호, 금융정보 등 불필요한 민감 정보의 문의 입력은 지양해 주시기 바랍니다.</p>
            <p>AI 관련 수탁자, 데이터 처리·보관 국가 및 기간 등 법정 고지 사항은 실제 서비스 공급업체 및 계약 설정에 따라 아래 위탁·국외이전 항목에서 공개합니다.</p>
          </Section>

          <Section title="제5조 (개인정보의 보유 및 이용 기간)">
            <p>회사는 개인정보 처리 목적을 달성하거나 보유기간이 끝나면 지체 없이 파기합니다. 회원 정보는 원칙적으로 탈퇴 시까지, 이용자가 등록한 문의 및 발송 기록은 서비스 제공을 위해 보관하며 이용자의 삭제 요청·탈퇴 등에 따라 처리합니다. 다만 처리 의무, 계약상 보유기간 또는 법령상 보존 의무가 있는 정보는 그에 따른 기간 동안 별도 보관할 수 있습니다.</p>
            <p>관련 법령이 적용되는 경우 계약·청약철회 등에 관한 기록 5년, 소비자 불만·분쟁처리 기록 3년, 법령상 보존 대상인 접속 기록 3개월 등 해당 법정기간을 준수합니다. 특정 기록에 해당 법령이 적용되지 않으면 그 기간을 일률적으로 적용하지 않습니다.</p>
          </Section>

          <Section title="제6조 (개인정보의 제3자 제공, 처리위탁 및 국외이전)">
            <p>회사는 원칙적으로 정보주체의 동의 또는 법령상 근거 없이 개인정보를 제3자에게 제공하지 않습니다. 다만 Google Gmail 발송, 외부 AI API 호출, 서버 호스팅·데이터베이스 운영 등 서비스 제공 과정에서 개인정보 처리위탁이나 국외이전이 발생할 수 있습니다.</p>
            <p><strong>공개 전 필수 확인:</strong> 현재 실제로 이용 중인 AI API 제공업체, 클라우드·인프라 운영업체 및 기타 수탁자의 명칭, 위탁 업무, 처리 데이터, 국외이전 여부·국가·시점·방법·법적 근거·보유기간·거부 방법과 효과를 확인하여 여기에 구체적으로 기재해야 합니다. 이 부분이 확정되지 않은 상태의 본 초안은 최종 게시용으로 사용하지 않아야 합니다.</p>
          </Section>

          <Section title="제7조 (개인정보의 파기 절차 및 방법)">
            <p>보유 기간 만료 또는 처리 목적 달성으로 불필요해진 정보는 관계 법령에 따라 파기합니다. 전자적 파일은 복구가 어렵도록 안전하게 삭제하며, 종이 문서는 분쇄 또는 소각합니다. 법정 보관이 필요한 정보는 다른 정보와 분리하여 보관하고 기간 종료 후 파기합니다.</p>
          </Section>

          <Section title="제8조 (정보주체의 권리와 행사 방법)">
            <p>정보주체는 개인정보의 열람·정정·삭제·처리정지 및 동의 철회 등을 요청할 수 있습니다. 이메일(<a href="mailto:ministudio1010@gmail.com" className="text-primary underline">ministudio1010@gmail.com</a>)로 문의하면 법령에서 정한 절차에 따라 처리합니다. 타사 이용자가 수집한 문의자 정보에 관한 권리 요청은 해당 개인정보처리자와 회사의 책임 범위에 따라 처리합니다.</p>
          </Section>

          <Section title="제9조 (쿠키 및 이메일 열람 추적)">
            <p>서비스는 로그인 및 이용 환경 유지 등을 위해 쿠키를 사용할 수 있으며, 이용자는 브라우저 설정에서 쿠키를 차단·삭제할 수 있습니다. 일부 기능 이용이 제한될 수 있습니다.</p>
            <p>Mail Service의 이메일 열람 추적은 수신자가 이메일을 열었을 때 메일에 포함된 이미지 리소스가 요청되는 방식으로 동작할 수 있습니다. 추적 식별자와 요청 시각 등은 발송자에게 열람 관련 정보를 제공하는 데 사용되며, 정확한 열람 사실을 보장하지 않습니다. 발송자는 관련 법령에 따른 수신자 고지 및 적법한 발송·추적 책임을 준수해야 합니다.</p>
          </Section>

          <Section title="제10조 (개인정보의 안전성 확보 조치)">
            <p>회사는 접근 권한 최소화, HTTPS 등 전송 구간 보호, 인증 정보·토큰 보호, 접속 관리 및 보안 점검 등의 조치를 실제 시스템 환경에 맞게 이행합니다. 구체적인 암호화·보관 방법은 운영 환경에 적용된 사항을 기준으로 관리합니다.</p>
          </Section>

          <Section title="제11조 (개인정보 보호책임자)">
            <div className="space-y-1.5 border-l-2 border-primary pl-4 text-xs sm:text-sm">
              <p className="mb-2 text-base font-bold text-primary">개인정보 보호책임자</p>
              <p><strong>성명:</strong> 박건우</p>
              <p><strong>소속 / 직책:</strong> 미니스튜디오(mini studio) / 대표</p>
              <p className="flex items-center gap-1.5"><Mail className="size-4 text-primary" /><strong>문의 이메일:</strong> <a href="mailto:ministudio1010@gmail.com" className="text-primary underline">ministudio1010@gmail.com</a></p>
            </div>
          </Section>

          <Section title="제12조 (개인정보 처리방침의 변경)">
            <p>본 방침은 2026년 11월 19일부터 시행합니다. 개인정보 처리 내용이 변경되는 경우 서비스 공지 등을 통해 변경 내용 및 시행일을 안내합니다.</p>
          </Section>
        </article>
      </div>
    </main>
  );
}