import { cn } from "@/lib/utils";
import type { ReactNode, Ref } from "react";

import popupBottomLeft from "@/assets/images/popup-bottom-left.png";
import popupTopLeft from "@/assets/images/popup-top-left.png";

type PopupCardProps = {
  /** 스크린리더용 카드 이름 */
  label: string;
  className?: string;
  children: ReactNode;
};

/**
 * 꽃 장식이 달린 크림색 팝업 카드. 네 장의 팝업이 모두 이 틀을 쓴다.
 * 높이는 화면에 맞춰 고정(index.css .welcome-popup)이고, 안의 목록 칸이 남는 높이를 채운다.
 */
export function PopupCard({ label, className, children }: PopupCardProps) {
  return (
    <div className="welcome-popup">
      <PopupDecorations />
      <section
        aria-label={label}
        className={cn(
          "relative mt-1 flex min-h-0 min-w-0 flex-1 flex-col gap-4.5 px-7 pt-9 pb-9 text-zoa-ink max-[360px]:px-4 short:gap-2.5 short:pt-6 short:pb-7",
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
      className="welcome-popup-sign"
      height={height}
      src={src}
      width={width}
    />
  );
}

/** 내용 높이만큼 늘어나되, 지정된 최대 높이를 넘으면 안에서 스크롤 */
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
    <div className={cn("min-h-0 overflow-y-auto", className)} ref={ref}>
      {children}
    </div>
  );
}

/** 카드 모서리 꽃 장식 (상단 좌우 / 왼쪽 아래 / 오른쪽 아래) */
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
        className="welcome-popup-top-right"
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
