import { HeroDots } from "./_components/landing/HeroDots";

export default function Loading() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center">
      <div
        className="flex flex-col items-center gap-4"
        role="status"
        aria-label="페이지를 불러오는 중"
      >
        <HeroDots animated />
        <span className="sr-only">페이지를 불러오는 중입니다.</span>
      </div>
    </main>
  );
}
