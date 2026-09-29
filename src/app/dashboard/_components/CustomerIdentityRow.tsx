import Link from "next/link";

const AVATAR_COLORS = [
  "bg-primary text-white",
  "bg-sub text-white",
  "bg-accent text-white",
  "bg-highlight text-white",
  "bg-brand-deep text-white",
  "bg-brand-teal text-white",
];

function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

interface CustomerIdentityRowProps {
  customerId: string;
  name: string;
  affiliation?: string | null;
}

export default function CustomerIdentityRow({
  customerId,
  name,
  affiliation,
}: CustomerIdentityRowProps) {
  const displayName = name || "고객";

  return (
    <div className="flex items-center gap-3 pb-3 sm:pb-3.5">
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ring-2 ring-white shadow-xs ${getAvatarColor(displayName)}`}
        aria-hidden="true"
      >
        {displayName.slice(0, 1)}
      </span>
      <div className="flex min-w-0 flex-1 items-center gap-1.5">
        <p className="truncate text-sm font-bold text-primary">{displayName}</p>
        {affiliation && (
          <span className="max-w-[120px] truncate rounded-md border border-sub/20 bg-sub/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
            {affiliation}
          </span>
        )}
      </div>
      <Link
        href={{ pathname: "/dashboard/customers", query: { customerId } }}
        className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-primary/15 bg-white px-3 text-xs font-semibold text-primary shadow-2xs transition-colors hover:border-primary/30 hover:bg-slate-50"
      >
        <span>고객 바로가기</span>
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </div>
  );
}
