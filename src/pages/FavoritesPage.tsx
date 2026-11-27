import { useEffect, useRef } from "react";
import { HeartIcon } from "lucide-react";

import { TrackRow } from "@/components/playlist/TrackRow";
import {
  PopupCard,
  PopupScrollArea,
  PopupSign,
} from "@/components/popup/PopupCard";
import type { MusicPlayer } from "@/hooks/useMusicPlayer";
import type { Track } from "@/lib/chart";
import popupTitle4 from "@/assets/images/popup-title4.webp";

type FavoritesPageProps = {
  /** 이 장이 화면에 보이는 중인지 (보일 때 지금 곡 위치로 스크롤) */
  isActive: boolean;
  favorites: Track[];
  player: MusicPlayer;
  /** 지금 이 목록(나만의 리스트)을 재생 중인지 */
  isSource: boolean;
  onSelect: (index: number) => void;
  onRemove: (track: Track) => void;
};

/** 3장: 나만의 리스트 (찜한 노래) */
export function FavoritesPage({
  isActive,
  favorites,
  player,
  isSource,
  onSelect,
  onRemove,
}: FavoritesPageProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const { currentIndex } = player;

  // 이 장으로 넘어오면 지금 곡이 가운데 보이도록 스크롤
  useEffect(() => {
    if (!isActive) return;
    const list = listRef.current;
    const current = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !current) return;
    list.scrollTop =
      current.offsetTop - list.clientHeight / 2 + current.clientHeight / 2;
  }, [isActive, currentIndex]);

  return (
    <PopupCard label="나만의 리스트">
      <PopupSign
        alt="나만의 리스트"
        height={267}
        src={popupTitle4}
        width={800}
      />

      {/* 목록 칸이 카드의 남는 높이를 채움 */}
      <div className="-mt-11 mb-5 flex min-h-0 flex-1 flex-col rounded-[22px] border-3 border-zoa-ink p-1">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-zoa-cream">
          <PopupScrollArea className="flex-1" ref={listRef}>
            {favorites.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-2 px-6 py-10 text-center">
                <HeartIcon
                  aria-hidden="true"
                  className="size-8 stroke-[2.4] opacity-40"
                />
                <p className="fontzoa-bm-jua text-[15px]">
                  아직 담은 노래가 없어요
                </p>
                <p className="fontzoa-nanum-barunpen-bold text-[13px] leading-relaxed break-keep opacity-75">
                  플레이어나 재생목록에서 하트를 누르면
                  <br />
                  여기에 모아서 들을 수 있어요.
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-1 px-2 py-4">
                {favorites.map((item, index) => (
                  <li key={item.id}>
                    <TrackRow
                      isCurrent={isSource && index === currentIndex}
                      isFavorite
                      isPlaying={player.isPlaying}
                      onSelect={() => onSelect(index)}
                      onToggleFavorite={() => onRemove(item)}
                      track={item}
                    />
                  </li>
                ))}
              </ul>
            )}
          </PopupScrollArea>
        </div>
      </div>
    </PopupCard>
  );
}
