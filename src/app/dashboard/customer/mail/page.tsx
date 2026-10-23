import { redirect } from "next/navigation";

export default function LegacyMailPage() {
  redirect("/dashboard/mail/pending");
}
