import { useEffect, useRef } from "react";
import { ChevronLeftIcon } from "lucide-react";

import popupTitle3 from "@/assets/images/popup-title3.webp";
import { CountrySelect } from "@/components/player/CountrySelect";
import { PillButton } from "@/components/popup/PillButton";
import {
  PopupCard,
  PopupScrollArea,
  PopupSign,
} from "@/components/popup/PopupCard";
import type { MusicPlayer } from "@/hooks/useMusicPlayer";
import type { ChartCountry, Track } from "@/lib/chart";
import { cn } from "@/lib/utils";

type PlaylistPageProps = {
  /** 이 장이 화면에 보이는 중인지 (보일 때 지금 곡 위치로 스크롤) */
  isActive: boolean;
  playlist: Track[] | null;
  player: MusicPlayer;
  country: ChartCountry;
  onChangeCountry: (code: string) => void;
  onGoPlayer: () => void;
};

/** 2장: 재생목록 (차트 1~100위) */
export function PlaylistPage({
  isActive,
  playlist,
  player,
  country,
  onChangeCountry,
  onGoPlayer,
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

      <div className="flex items-center gap-2">
        <p className="fontzoa-bm-jua min-w-0 flex-1 truncate text-xl font-extrabold">
          재생목록
          <span className="ml-1.5 text-sm font-bold opacity-60">
            {playlist?.length ?? 0}곡
          </span>
        </p>
        <CountrySelect country={country} onChange={onChangeCountry} />
      </div>

      <PopupScrollArea className="-mx-2 px-2 py-1" ref={listRef}>
        {playlist === null ? (
          <p className="py-6 text-center text-sm opacity-60">차트 불러오는 중…</p>
        ) : (
          <ul className="flex flex-col gap-1">
            {playlist.map((item, index) => (
              <li key={`${index}-${item.id}`}>
                <TrackRow
                  isCurrent={index === currentIndex}
                  isPlaying={player.isPlaying}
                  onSelect={() => player.selectTrack(index)}
                  track={item}
                />
              </li>
            ))}
          </ul>
        )}
      </PopupScrollArea>

      <PillButton onClick={onGoPlayer}>
        <ChevronLeftIcon aria-hidden="true" className="size-5 stroke-[2.6]" />
        플레이어로 돌아가기
      </PillButton>
    </PopupCard>
  );
}

/** 재생목록 한 줄: 순위 · 썸네일 · 제목/아티스트 */
function TrackRow({
  track,
  isCurrent,
  isPlaying,
  onSelect,
}: {
  track: Track;
  isCurrent: boolean;
  isPlaying: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      aria-current={isCurrent ? "true" : undefined}
      className={cn(
        "flex w-full cursor-pointer items-center gap-2.5 rounded-xl border-2 p-1.5 text-left transition-colors",
        isCurrent
          ? "border-zoa-ink bg-zoa-butter"
          : "border-transparent hover:bg-zoa-butter/60",
      )}
      onClick={onSelect}
      type="button"
    >
      {track.ranking !== undefined && (
        <span className="fontzoa-bm-jua w-6 flex-none text-center text-sm font-bold tabular-nums">
          {track.ranking}
        </span>
      )}
      <img
        alt=""
        className="aspect-video w-18 flex-none rounded-lg border-2 border-zoa-ink bg-zoa-ink object-cover"
        loading="lazy"
        src={`https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`}
      />
      <span className="min-w-0 flex-1">
        <span className="fontzoa-bm-jua block truncate text-sm leading-snug font-bold">
          {track.title}
        </span>
        <span className="mt-0.5 block truncate text-xs opacity-75">
          {isCurrent && isPlaying && <span className="font-bold">재생 중 · </span>}
          {track.artist}
        </span>
      </span>
    </button>
  );
}
