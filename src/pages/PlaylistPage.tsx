import { useEffect, useRef } from "react";
import { TrackRow } from "@/components/playlist/TrackRow";
import type { Favorites } from "@/hooks/useFavorites";
import popupTitle3 from "@/assets/images/popup-title3.webp";
import type { MusicPlayer } from "@/hooks/useMusicPlayer";
import type { Track } from "@/lib/chart";
import {
  PopupCard,
  PopupScrollArea,
  PopupSign,
} from "@/components/popup/PopupCard";

type PlaylistPageProps = {
  /** 이 장이 화면에 보이는 중인지 (보일 때 지금 곡 위치로 스크롤) */
  isActive: boolean;
  playlist: Track[] | null;
  player: MusicPlayer;
  /** 지금 이 목록(차트)을 재생 중인지 */
  isSource: boolean;
  favorites: Favorites;
  onSelect: (index: number) => void;
  onToggleFavorite: (track: Track) => void;
};

/** 2장: 재생목록 (차트 1~100위) */
export function PlaylistPage({
  isActive,
  playlist,
  player,
  isSource,
  favorites,
  onSelect,
  onToggleFavorite,
}: PlaylistPageProps) {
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
    <PopupCard label="재생목록">
      <PopupSign alt="재생 리스트" height={270} src={popupTitle3} width={800} />

      {/* 목록 칸이 카드의 남는 높이를 채움 */}
      <div className="-mt-11 mb-5 flex min-h-0 flex-1 flex-col rounded-[22px] border-3 border-zoa-ink px-1">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-zoa-cream">
          <PopupScrollArea className="flex-1" ref={listRef}>
            {playlist === null ? (
              <p className="py-6 text-center text-sm opacity-60">
                차트 불러오는 중…
              </p>
            ) : (
              <ul className="flex flex-col gap-1 py-4 px-2">
                {playlist.map((item, index) => (
                  <li key={`${index}-${item.id}`}>
                    <TrackRow
                      isCurrent={isSource && index === currentIndex}
                      isFavorite={favorites.isFavorite(item.id)}
                      isPlaying={player.isPlaying}
                      onSelect={() => onSelect(index)}
                      onToggleFavorite={() => onToggleFavorite(item)}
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
