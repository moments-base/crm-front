import type { Metadata } from "next";

const title = "서비스 이용 문의";
const description =
  "MomentsBase 서비스 이용, 문의 폼 연결, Contact API 연동에 관해 문의하세요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `${title} | MomentsBase`,
    description,
    url: "/contact",
    type: "website",
    locale: "ko_KR",
    siteName: "MomentsBase",
    images: [{ url: "/service.png", alt: "MomentsBase 서비스 이용 문의" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | MomentsBase`,
    description,
    images: ["/service.png"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
