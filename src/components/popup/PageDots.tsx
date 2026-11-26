import { cn } from "@/lib/utils";

/** 팝업 아래 페이지 표시 점. 누르면 그 장으로 이동 */
export function PageDots({
  labels,
  current,
  onSelect,
}: {
  labels: string[];
  current: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex justify-center gap-2 pt-1">
      {labels.map((label, index) => {
        const isCurrent = current === index;
        return (
          <button
            aria-current={isCurrent ? "true" : undefined}
            aria-label={`${label} 보기`}
            className={cn(
              "h-2.5 cursor-pointer rounded-full border-2 border-zoa-ink transition-all",
              isCurrent ? "w-6 bg-zoa-ink" : "w-2.5 bg-zoa-cream",
            )}
            key={label}
            onClick={() => onSelect(index)}
            type="button"
          />
        );
      })}
    </div>
  );
}
