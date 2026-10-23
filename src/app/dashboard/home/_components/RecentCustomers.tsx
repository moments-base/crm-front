import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { CustomerListResponse } from "@/types/customer";
import {
  getCustomerAvatarClass,
  getCustomerDisplayName,
} from "../../_lib/customerPresentation";

export default function RecentCustomers({
  customers,
}: {
  customers: CustomerListResponse[];
}) {
  return (
    <section className="rounded-2xl border border-brand-teal/15 bg-white p-5 shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-brand-deep">최근 등록 고객</h2>
          <p className="mt-1 text-mini text-brand-teal/60">
            새롭게 관계를 시작한 고객이에요.
          </p>
        </div>
        <Link
          href="/dashboard/customer"
          className="text-mini font-semibold text-brand-teal hover:text-brand-deep"
        >
          전체 보기
        </Link>
      </div>
      <div className="space-y-1">
        {customers.length ? (
          customers.map((customer) => {
            const customerName = getCustomerDisplayName(customer.name);

            return (
              <Link
                key={customer.id}
                href={`/dashboard/customer?customerId=${encodeURIComponent(customer.id)}`}
                className="group flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-brand-cyan/5"
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-extrabold ${getCustomerAvatarClass(customerName)}`}
                >
                  {customerName.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-brand-deep">
                    {customerName}
                  </p>
                  <p className="mt-0.5 truncate text-mini text-brand-teal/60">
                    {customer.affiliation || customer.email || "소속 정보 없음"}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-brand-teal/30 group-hover:text-brand-deep" />
              </Link>
            );
          })
        ) : (
          <p className="py-8 text-center text-xs text-brand-teal/55">
            등록된 고객이 없습니다.
          </p>
        )}
      </div>
    </section>
  );
}
