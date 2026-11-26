import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ListMusicIcon,
  MegaphoneIcon,
} from "lucide-react";

import { CountrySelect } from "@/components/player/CountrySelect";
import { MarqueeText } from "@/components/player/MarqueeText";
import { PlayerControls } from "@/components/player/PlayerControls";
import { SliderBar } from "@/components/player/SliderBar";
import { VideoStage } from "@/components/player/VideoStage";
import { PillButton } from "@/components/popup/PillButton";
import { PopupCard } from "@/components/popup/PopupCard";
import type { MusicPlayer } from "@/hooks/useMusicPlayer";
import type { ChartCountry } from "@/lib/chart";
import { formatTime } from "@/lib/format";

type PlayerPageProps = {
  player: MusicPlayer;
  country: ChartCountry;
  onChangeCountry: (code: string) => void;
  onGoNotice: () => void;
  onGoPlaylist: () => void;
};

/** 1장: 플레이어 (영상 + 곡 정보 + 진행 바 + 컨트롤) */
export function PlayerPage({
  player,
  country,
  onChangeCountry,
  onGoNotice,
  onGoPlaylist,
}: PlayerPageProps) {
  const { track, duration, shownTime } = player;
  const timeText = `${formatTime(shownTime)} / ${formatTime(duration)}`;

  return (
    <PopupCard label="음악 플레이어" layout="auto">
      <VideoStage handlers={player.youtubeHandlers} track={track} />

      {/* 곡 정보 + 국가 선택 */}
      <div className="-mt-2 flex items-center gap-4 max-[360px]:gap-2.5">
        <div className="min-w-0 flex-1">
          <MarqueeText
            className="fontzoa-bm-jua text-2xl leading-snug font-extrabold tracking-tight max-[400px]:text-lg max-[360px]:text-base"
            text={track?.title ?? "차트 불러오는 중…"}
          />
          <p className="fontzoa-bm-jua truncate text-[14px] font-medium opacity-85 max-[360px]:text-[13px]">
            {track?.artist ?? "YouTube Music Chart"}
          </p>
        </div>
        <CountrySelect country={country} onChange={onChangeCountry} />
      </div>

      {/* 재생 진행 바 (드래그 중에는 슬라이드 안 넘어가게 data-no-swipe) */}
      <div className="flex flex-col gap-1.5" data-no-swipe>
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

      {/* 하단: 왼쪽 공지사항 / 오른쪽 재생목록 */}
      <div className="relative z-2 mt-1 flex gap-2">
        <PillButton onClick={onGoNotice} size="half">
          <ChevronLeftIcon aria-hidden="true" className="size-4.5 stroke-[2.6]" />
          <MegaphoneIcon aria-hidden="true" className="size-4.5 stroke-[2.4]" />
          공지사항
        </PillButton>
        <PillButton onClick={onGoPlaylist} size="half">
          <ListMusicIcon aria-hidden="true" className="size-4.5 stroke-[2.4]" />
          재생목록
          <ChevronRightIcon aria-hidden="true" className="size-4.5 stroke-[2.6]" />
        </PillButton>
      </div>
    </PopupCard>
  );
}
