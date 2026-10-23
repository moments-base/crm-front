import { redirect } from "next/navigation";

type LegacyCallbackPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LegacyGmailCallbackPage({
  searchParams,
}: LegacyCallbackPageProps) {
  const current = await searchParams;
  const next = new URLSearchParams();

  Object.entries(current).forEach(([key, value]) => {
    if (Array.isArray(value)) value.forEach((item) => next.append(key, item));
    else if (value) next.set(key, value);
  });

  const query = next.toString();
  redirect(
    query
      ? `/dashboard/mail/google/callback?${query}`
      : "/dashboard/mail/google/callback",
  );
}
