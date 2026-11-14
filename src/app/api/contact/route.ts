import { NextResponse } from "next/server";
import type {
  ContactCreateRequest,
  WebsiteContactRequest,
} from "@/types/contact";

export async function POST(request: Request) {
  const contactKey = process.env.NEXT_PUBLIC_MOMENTSBASE_CONTACT_KEY;

  if (!contactKey) {
    return NextResponse.json(
      { message: "문의 접수 키가 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  let body: Partial<WebsiteContactRequest>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "올바른 JSON 요청이 필요합니다." }, { status: 400 });
  }

  if (
    !body ||
    typeof body.name !== "string" || !body.name.trim() ||
    typeof body.email !== "string" || !body.email.trim() ||
    !["SERVICE_USE", "ACCOUNT", "BILLING", "PARTNERSHIP", "OTHER"].includes(body.type ?? "") ||
    typeof body.content !== "string" || !body.content.trim()
  ) {
    return NextResponse.json(
      { message: "필수 문의 정보가 누락되었습니다." },
      { status: 400 },
    );
  }
  const apiBaseUrl =
    process.env.NEXT_PUBLIC_MOMENTSBASE_CONTACT_API_BASE_URL ||
    "https://api.momentsbase.com";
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
    const url = new URL(`${apiBaseUrl.replace(/\/$/, "")}/api/contacts`);
    url.searchParams.set("key", contactKey);
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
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
