import { useRef, useState, type KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

type SliderBarProps = {
  label: string;
  /** 0~100 */
  value: number;
  /** 접근성용 현재 값 텍스트 (예: "01:24 / 03:52") */
  valueText?: string;
  disabled?: boolean;
  /** 드래그 중 위치 미리보기 (손 떼면 null) */
  onScrub?: (percent: number | null) => void;
  /** 손을 뗐을 때 / 키보드로 바꿨을 때 최종 위치 */
  onCommit?: (percent: number) => void;
};

const KEY_STEPS: Record<string, number> = {
  ArrowRight: 5,
  ArrowUp: 5,
  ArrowLeft: -5,
  ArrowDown: -5,
};

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/** 드래그·탭·키보드로 위치를 바꿀 수 있는 진행 바 */
export function SliderBar({
  label,
  value,
  valueText,
  disabled = false,
  onScrub,
  onCommit,
}: SliderBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragValue, setDragValue] = useState<number | null>(null);
  // 이벤트 핸들러 안에서 바로 읽어야 해서 ref로도 들고 있음 (중복 커밋 방지)
  const dragRef = useRef<number | null>(null);
  const shown = dragValue ?? value;

  const percentFromX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    return clamp(((clientX - rect.left) / rect.width) * 100);
  };

  const updateDrag = (percent: number) => {
    dragRef.current = percent;
    setDragValue(percent);
    onScrub?.(percent);
  };

  const endDrag = (percent: number) => {
    if (dragRef.current === null) return; // 이미 끝난 드래그
    dragRef.current = null;
    setDragValue(null);
    onScrub?.(null);
    onCommit?.(percent);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (disabled) return;
    let next: number | null = null;
    if (event.key in KEY_STEPS) next = clamp(value + KEY_STEPS[event.key]);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 100;
    if (next === null) return;
    event.preventDefault();
    onCommit?.(next);
  };

  return (
    <div
      aria-disabled={disabled}
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={Math.round(shown)}
      aria-valuetext={valueText}
      className={cn(
        "group relative h-6 flex-1 touch-none outline-none select-none",
        disabled ? "cursor-default" : "cursor-pointer",
      )}
      onKeyDown={handleKeyDown}
      onLostPointerCapture={() => {
        if (dragRef.current !== null) endDrag(dragRef.current);
      }}
      onPointerDown={(event) => {
        if (disabled || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        updateDrag(percentFromX(event.clientX));
      }}
      onPointerMove={(event) => {
        if (dragRef.current === null) return;
        updateDrag(percentFromX(event.clientX));
      }}
      onPointerUp={(event) => endDrag(percentFromX(event.clientX))}
      ref={trackRef}
      role="slider"
      tabIndex={disabled ? -1 : 0}
    >
      {/* 바탕 */}
      <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-zoa-track" />
      {/* 채워진 부분 */}
      <span
        className="absolute top-1/2 left-0 h-1 -translate-y-1/2 rounded-full bg-zoa-ink"
        style={{ width: `${shown}%` }}
      />
      {/* 동그라미 */}
      <span
        className={cn(
          "absolute top-1/2 size-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-zoa-ink bg-[#fff8e2] transition-transform group-focus-visible:outline-3 group-focus-visible:outline-offset-1 group-focus-visible:outline-zoa-honey",
          dragValue !== null && "scale-125",
        )}
        style={{ left: `${shown}%` }}
      />
    </div>
  );
}
