import { NextResponse } from "next/server";
import type {
  ContactCreateRequest,
  WebsiteContactRequest,
} from "@/types/contact";

export async function POST(request: Request) {
  const contactKey = process.env.CONTACT_API_KEY;

  if (!contactKey) {
    return NextResponse.json(
      { message: "문의 접수 키가 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  const body = (await request.json()) as Partial<WebsiteContactRequest>;

  if (
    !body.name?.trim() ||
    !body.email?.trim() ||
    !body.type ||
    !body.content?.trim()
  ) {
    return NextResponse.json(
      { message: "필수 문의 정보가 누락되었습니다." },
      { status: 400 },
    );
  }
  const apiBaseUrl =
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "http://localhost:8080";
  const payload: ContactCreateRequest = {
    source: "WEBSITE",
    content: body.content.trim(),
    customer: {
      name: body.name.trim(),
      email: body.email.trim(),
    },
    metadata: {
      type: body.type,
    },
  };

  try {
    const response = await fetch(`${apiBaseUrl}/api/contacts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Contact-Key": contactKey,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "문의 접수 API 요청에 실패했습니다." },
        { status: response.status },
      );
    }

    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json(
      { message: "문의 접수 서버에 연결할 수 없습니다." },
      { status: 502 },
    );
  }
}
