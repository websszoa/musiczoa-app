import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";
import popupBottomLeft from "@/assets/images/popup-bottom-left.png";
import popupTopLeft from "@/assets/images/popup-top-left.png";

type PopupCardProps = {
  /** 스크린리더용 카드 이름 */
  label: string;
  /**
   * auto: 내용만큼 높이 (플레이어 카드 — 슬라이드 높이의 기준)
   * fill: 옆 카드 높이에 맞춰 늘어남 (공지사항·재생목록 카드)
   */
  layout?: "auto" | "fill";
  className?: string;
  children: ReactNode;
};

/** 꽃 장식이 달린 크림색 팝업 카드. 세 장의 팝업이 모두 이 틀을 쓴다. */
export function PopupCard({
  label,
  layout = "fill",
  className,
  children,
}: PopupCardProps) {
  const isFill = layout === "fill";

  return (
    <div className={cn("welcome-popup", isFill && "flex flex-col")}>
      <PopupDecorations />
      <section
        aria-label={label}
        className={cn(
          "relative mt-1 flex flex-col px-9 pt-9 pb-9 text-zoa-ink max-[360px]:px-5 short:pb-7",
          isFill ? "min-h-0 flex-1 gap-3" : "min-w-0 gap-4.5 short:gap-3",
          className,
        )}
      >
        {children}
      </section>
    </div>
  );
}

/** 카드 맨 위 나무 간판 이미지 */
export function PopupSign({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <img
      alt={alt}
      className="mx-auto w-[78%]"
      height={height}
      src={src}
      width={width}
    />
  );
}

/** 카드 남은 높이를 채우고, 넘치는 내용은 안에서만 스크롤 */
export function PopupScrollArea({
  className,
  ref,
  children,
}: {
  className?: string;
  ref?: Ref<HTMLDivElement>;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-0 flex-1">
      <div
        className={cn("absolute inset-0 overflow-y-auto", className)}
        ref={ref}
      >
        {children}
      </div>
    </div>
  );
}

/** 카드 모서리 꽃 장식 (왼쪽 위 / 왼쪽 아래 / 오른쪽 아래) */
function PopupDecorations() {
  return (
    <>
      <img
        alt=""
        aria-hidden="true"
        className="welcome-popup-top-left"
        src={popupTopLeft}
      />
      <img
        alt=""
        aria-hidden="true"
        className="welcome-popup-bottom-left"
        src={popupBottomLeft}
      />
      <img
        alt=""
        aria-hidden="true"
        className="welcome-popup-bottom-right"
        src={popupBottomLeft}
      />
    </>
  );
}
