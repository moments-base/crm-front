import { redirect } from "next/navigation";

export default function BusinessPage() {
  redirect("/dashboard/home#business-information");
}
