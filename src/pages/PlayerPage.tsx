import { CountrySelect } from "@/components/player/CountrySelect";
import { MarqueeText } from "@/components/player/MarqueeText";
import { PlayerControls } from "@/components/player/PlayerControls";
import { FavoriteButton } from "@/components/playlist/TrackRow";
import { SliderBar } from "@/components/player/SliderBar";
import { VideoStage } from "@/components/player/VideoStage";
import { PopupCard } from "@/components/popup/PopupCard";
import type { MusicPlayer } from "@/hooks/useMusicPlayer";
import type { ChartCountry } from "@/lib/chart";
import { formatTime } from "@/lib/utils";

type PlayerPageProps = {
  player: MusicPlayer;
  country: ChartCountry;
  chartDate: string | null;
  onChangeCountry: (code: string) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

/** 1장: 플레이어 (영상 + 곡 정보 + 진행 바 + 컨트롤) */
export function PlayerPage({
  player,
  country,
  chartDate,
  onChangeCountry,
  isFavorite,
  onToggleFavorite,
}: PlayerPageProps) {
  const { track, duration, shownTime } = player;
  const timeText = `${formatTime(shownTime)} / ${formatTime(duration)}`;

  return (
    <PopupCard className="justify-center" label="음악 플레이어">
      <VideoStage handlers={player.youtubeHandlers} track={track} />

      <div className="flex items-center gap-2 -mt-3 mb-2">
        {track?.ranking !== undefined && (
          <RankBadge prev={track.prev} ranking={track.ranking} />
        )}
        <div className="min-w-0 flex-1">
          <CountrySelect
            country={country}
            onChange={onChangeCountry}
            variant="summary"
          />
        </div>
      </div>

      {/* 곡 정보 */}
      <div className="-mt-5 min-w-0">
        <div className="flex items-center gap-1">
          <MarqueeText
            className="fontzoa-bm-jua min-w-0 flex-1 text-2xl leading-snug font-extrabold tracking-tight max-[400px]:text-lg max-[360px]:text-base"
            text={track?.title ?? "차트 불러오는 중…"}
          />
          {track && (
            <FavoriteButton
              className="-mr-2"
              isFavorite={isFavorite}
              onToggle={onToggleFavorite}
            />
          )}
        </div>
        <p className="fontzoa-nanum-barunpen-bold truncate text-[14px] opacity-85 max-[360px]:text-[13px]">
          {track?.artist ?? "YouTube Music Chart"}
          {chartDate && (
            <span className="opacity-60">
              {" · "}
              {chartDate.replaceAll("-", ".")}
            </span>
          )}
        </p>
      </div>

      {/* 재생 진행 바 (드래그 중에는 슬라이드 안 넘어가게 data-no-swipe) */}
      <div className="flex flex-col gap-1.5 mb-3" data-no-swipe>
        <SliderBar
          disabled={duration <= 0}
          label="재생 위치"
          onCommit={player.seekToPercent}
          onScrub={player.setScrubPercent}
          value={player.progress}
          valueText={timeText}
        />
        <div className="mt-1 flex justify-between text-[13px] font-semibold tabular-nums">
          <span>{formatTime(shownTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <PlayerControls player={player} />
    </PopupCard>
  );
}

function RankBadge({ ranking, prev }: { ranking: number; prev?: string }) {
  const previousRanking = prev && /^\d+$/.test(prev) ? Number(prev) : null;
  const change = previousRanking === null ? 0 : previousRanking - ranking;

  return (
    <div className="fontzoa-bm-jua flex size-14 flex-none flex-col items-center justify-center rounded-full border-3 border-zoa-ink bg-zoa-butter p-1 text-center text-zoa-ink shadow-[inset_0_0_0_2px_rgb(255_255_255/45%)]">
      <span className="text-xl leading-none font-extrabold tabular-nums drop-shadow-[0_1px_0_rgb(255_255_255/70%)]">
        {ranking}
      </span>
      <span className="flex h-3.5 items-center justify-center gap-1 text-xs tabular-nums">
        {change > 0 ? (
          <>
            <span
              aria-hidden="true"
              className="size-0 border-x-[5px] border-b-[7px] border-x-transparent border-b-[#45a557]"
            />
            <span className="text-[#368b48]">{change}</span>
          </>
        ) : change < 0 ? (
          <>
            <span
              aria-hidden="true"
              className="size-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-[#e65b52]"
            />
            <span className="text-[#d54b43]">{Math.abs(change)}</span>
          </>
        ) : (
          <span
            aria-label="순위 변동 없음"
            className="size-2 rounded-full bg-zoa-ink/35"
          />
        )}
      </span>
    </div>
  );
}
