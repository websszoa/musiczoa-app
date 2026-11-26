import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * 팝업 하단의 알약 모양 버튼 (진갈색 테두리 + 버터색 배경).
 * size="half"는 두 개를 나란히 놓을 때 반씩 차지한다.
 */
export function PillButton({
  size = "full",
  className,
  ...props
}: Omit<ComponentProps<typeof Button>, "size" | "variant"> & {
  size?: "full" | "half";
}) {
  return (
    <Button
      className={cn(
        "fontzoa-bm-jua relative z-2 h-auto cursor-pointer rounded-full border-3 border-zoa-ink bg-zoa-butter py-2 text-[15px] font-bold text-zoa-ink hover:bg-[#ffe2a0] hover:text-zoa-ink max-[360px]:text-sm",
        size === "full"
          ? "gap-2 self-center px-6.5 max-[360px]:px-5"
          : "min-w-0 flex-1 gap-1.5 px-3 max-[360px]:gap-1",
        className,
      )}
      variant="outline"
      {...props}
    />
  );
}
