import Image from "next/image";
import { Badge } from "@/components/ui/badge";

type ComingSoonProps = {
  title?: string;
  description?: string;
};

export function ComingSoon({
  title = "새로운 기능을 준비하고 있어요",
  description = "더 편리한 서비스를 제공하기 위해 준비 중입니다.",
}: ComingSoonProps) {
  return (
    <section className="flex min-h-[32rem] w-full flex-col items-center justify-center rounded-2xl border border-brand-teal/10 bg-white px-6 py-12 text-center shadow-[var(--shadow-card)] sm:px-10">
      <div className="relative mb-6 size-48 sm:size-60">
        <Image
          src="/charactor/sales-character.png"
          alt="MomentsBase 세일즈 캐릭터"
          fill
          sizes="(min-width: 640px) 15rem, 12rem"
          className="object-contain"
        />
      </div>
      <Badge variant="secondary" className="rounded-full px-3 py-1">
        준비 중
      </Badge>
      <h2 className="mt-4 text-xl font-bold tracking-tight text-brand-deep sm:text-2xl">
        {title}
      </h2>
      <p className="mt-3 max-w-lg text-xs leading-6 text-brand-teal/65 sm:text-sm">
        {description}
      </p>
    </section>
  );
}
