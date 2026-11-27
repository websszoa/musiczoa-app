import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

const MARQUEE_GAP = 48; // 반복되는 텍스트 사이 간격(px)
const MARQUEE_SPEED = 35; // 초당 이동 거리(px)

/** 한 줄 텍스트. 칸보다 길면 왼쪽으로 천천히 흐르고, 짧으면 그대로 표시 */
export function MarqueeText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [textWidth, setTextWidth] = useState(0);
  const [overflow, setOverflow] = useState(false);

  // 칸 너비가 바뀌거나 텍스트가 바뀌면 다시 측정
  useLayoutEffect(() => {
    const box = boxRef.current;
    const span = textRef.current;
    if (!box || !span) return;
    const measure = () => {
      setTextWidth(span.scrollWidth);
      setOverflow(span.scrollWidth > box.clientWidth + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(span);
    return () => observer.disconnect();
  }, [text]);

  const distance = textWidth + MARQUEE_GAP;
  const marqueeStyle = {
    "--marquee-distance": `-${distance}px`,
    "--marquee-duration": `${distance / MARQUEE_SPEED}s`,
  } as CSSProperties;

  return (
    <div
      className={cn(
        "overflow-hidden whitespace-nowrap",
        overflow &&
          "mask-[linear-gradient(to_right,transparent,black_12px,black_calc(100%-24px),transparent)]",
        className,
      )}
      ref={boxRef}
      title={text}
    >
      <div
        className={cn(
          "inline-flex",
          overflow && "animate-marquee motion-reduce:animate-none",
        )}
        key={text}
        style={overflow ? marqueeStyle : undefined}
      >
        <span ref={textRef}>{text}</span>
        {/* 끊김 없이 이어지도록 같은 텍스트를 한 번 더 */}
        {overflow && (
          <span aria-hidden="true" style={{ paddingLeft: MARQUEE_GAP }}>
            {text}
          </span>
        )}
      </div>
    </div>
  );
}
