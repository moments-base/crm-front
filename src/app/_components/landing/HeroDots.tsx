type HeroDotsProps = {
  animated?: boolean;
};

export function HeroDots({ animated = false }: HeroDotsProps) {
  return (
    <div aria-hidden="true" className="flex items-center gap-2">
      <span
        className={`size-[18px] rounded-full bg-primary ${animated ? "hero-dot-bounce hero-dot-bounce-1" : ""}`}
      />
      <span
        className={`size-[18px] rounded-full bg-accent ${animated ? "hero-dot-bounce hero-dot-bounce-2" : ""}`}
      />
      <span
        className={`size-[18px] rounded-full bg-highlight ${animated ? "hero-dot-bounce hero-dot-bounce-3" : ""}`}
      />
    </div>
  );
}
