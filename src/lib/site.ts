export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://momentsbase.com",
).origin;

export const siteTitle = "고객 문의 관리·AI 요약 서비스 | MomentsBase";
export const siteDescription =
  "MomentsBase는 웹사이트와 외부 채널의 고객 문의를 한곳에 모으는 문의 관리 서비스입니다. 문의 키 발급, Contact API 연동, 문의 검색·상세 조회와 AI를 활용한 문의 요약을 지원합니다.";

export const serviceFaqs = [
  {
    question: "MomentsBase는 어떤 서비스인가요?",
    answer: "웹사이트와 외부 채널에서 발생한 고객 문의를 Contact API로 수집하고, 대시보드에서 조회하는 서비스입니다. 문의 내용과 고객 정보, 유입 채널을 함께 확인할 수 있습니다.",
  },
  {
    question: "기존 웹사이트의 문의 폼을 사용할 수 있나요?",
    answer: "네. 기존 문의 폼에서 받은 내용을 서버를 통해 Contact API로 전달하면 됩니다. 대시보드에서 문의 키를 발급하고, 연동 가이드와 API 문서의 요청 예시를 참고해 연결할 수 있습니다.",
  },
  {
    question: "수집된 문의는 어떻게 찾나요?",
    answer: "문의 조회 화면에서 내용, 고객명, 이메일로 검색하거나 채널별로 필터링할 수 있습니다. 문의를 선택하면 고객 이름과 회사, 이메일, 문의 내용과 접수 일시를 확인할 수 있습니다.",
  },
  {
    question: "사용량 화면에서는 무엇을 확인하나요?",
    answer: "현재 저장된 문의 수와 저장 한도, 이번 주 AI 토큰 사용량과 남은 한도를 확인할 수 있습니다. AI 토큰 한도는 매주 월요일 00:00에 갱신됩니다.",
  },
  {
    question: "모비에게 어떤 내용을 물어볼 수 있나요?",
    answer: "대시보드에서 최근 문의를 요약하거나 아직 처리하지 않은 문의를 확인하는 등 저장된 문의 현황을 대화하듯 물어볼 수 있습니다.",
  },
  {
    question: "문의 키는 어떻게 관리하나요?",
    answer: "이름과 만료일을 지정해 문의 키를 발급하고 목록에서 조회하거나 삭제할 수 있습니다. 원본 키는 발급 직후 한 번만 표시되므로 서버 환경 변수에 보관해 주세요.",
  },
];
