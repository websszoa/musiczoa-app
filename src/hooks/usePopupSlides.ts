import { useEffect, useState, type KeyboardEvent } from "react";

import type { CarouselApi } from "@/components/ui/carousel";
import { getSaved, save, STORAGE_KEY } from "@/lib/storage";

/** 팝업 슬라이드 순서 */
export const SLIDE = { notice: 0, player: 1, playlist: 2, favorites: 3 } as const;
export const SLIDE_LABELS = ["공지사항", "플레이어", "재생목록", "나만의 리스트"];

/**
 * 처음 온 사람 → 공지사항, 다시 온 사람 → 재생목록부터 보여준다.
 * 페이지를 열 때 한 번만 판단하고, 방문 기록은 화면이 뜬 뒤 저장한다.
 * (main.tsx에서 저장소를 다 읽은 뒤 App을 불러오므로 여기서 바로 읽어도 됨)
 */
const IS_RETURNING_VISITOR = getSaved(STORAGE_KEY.visited) !== null;
const START_SLIDE = IS_RETURNING_VISITOR ? SLIDE.playlist : SLIDE.notice;

/**
 * 캐러셀 옵션은 한 번만 만든다.
 * (렌더마다 새로 만들면 embla가 다시 초기화되면서 startIndex로 되돌아감)
 */
export const CAROUSEL_OPTIONS = {
  startIndex: START_SLIDE,
  // 진행 바(data-no-swipe) 위에서는 슬라이드 드래그 안 함
  watchDrag: (_api: unknown, event: MouseEvent | TouchEvent) =>
    !(event.target as Element | null)?.closest?.("[data-no-swipe]"),
};

/** 팝업 슬라이드(캐러셀) 상태: 현재 장, 이동, 키보드 처리 */
export function usePopupSlides() {
  const [api, setApi] = useState<CarouselApi>();
  const [slide, setSlide] = useState<number>(START_SLIDE);

  // 방문 기록 저장 (다음부터는 재생목록부터 보임)
  useEffect(() => {
    save(STORAGE_KEY.visited, new Date().toISOString());
  }, []);

  // 캐러셀이 넘어갈 때마다 현재 장 갱신
  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSlide(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const goTo = (index: number) => api?.scrollTo(index);

  /** ← → 키로 이동 (진행 바에 포커스가 있을 땐 진행 바가 우선) */
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest('[role="slider"]')) {
      event.stopPropagation();
      return;
    }
    if (event.key === "ArrowLeft") api?.scrollPrev();
    if (event.key === "ArrowRight") api?.scrollNext();
  };

  return { setApi, slide, goTo, handleKeyDown };
}
