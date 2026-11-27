import {
  PauseIcon,
  PlayIcon,
  Repeat2Icon,
  ShuffleIcon,
  SkipBackIcon,
  SkipForwardIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { MusicPlayer } from "@/hooks/useMusicPlayer";
import { cn } from "@/lib/utils";

/** 셔플·이전·다음·반복 버튼 (shadcn Button ghost/icon 위에 덮어쓰기) */
const ICON_BUTTON =
  "size-11 cursor-pointer rounded-full text-zoa-ink hover:bg-zoa-ink/8 hover:text-zoa-ink aria-pressed:bg-zoa-butter max-[360px]:size-10";
/** 셔플/반복 아이콘 */
const SMALL_ICON = "size-5 stroke-[2.4] max-[360px]:size-4";
/** 이전/다음 아이콘 */
const SKIP_ICON = "size-6 max-[360px]:size-5";

/** 셔플 · 이전 · 재생/일시정지 · 다음 · 반복 */
export function PlayerControls({ player }: { player: MusicPlayer }) {
  const { isPlaying, isShuffle, isRepeat } = player;

  return (
    <div className="-mt-3 mb-10 flex items-center justify-center gap-3 max-[360px]:gap-1 short:mb-2">
      <Button
        aria-label="셔플"
        aria-pressed={isShuffle}
        className={cn(ICON_BUTTON, !isShuffle && "opacity-50")}
        onClick={player.toggleShuffle}
        size="icon"
        variant="ghost"
      >
        <ShuffleIcon aria-hidden="true" className={SMALL_ICON} />
      </Button>

      <Button
        aria-label="이전 곡"
        className={ICON_BUTTON}
        onClick={player.playPrev}
        size="icon"
        variant="ghost"
      >
        <SkipBackIcon
          aria-hidden="true"
          className={SKIP_ICON}
          fill="currentColor"
        />
      </Button>

      <Button
        aria-label={isPlaying ? "일시정지" : "재생"}
        className="size-13 cursor-pointer rounded-full bg-zoa-ink text-zoa-cream transition-transform hover:bg-zoa-ink/90 active:scale-96 max-[360px]:size-12 short:size-12"
        onClick={player.togglePlay}
        size="icon"
      >
        {isPlaying ? (
          <PauseIcon
            aria-hidden="true"
            className="size-6 stroke-0"
            fill="currentColor"
          />
        ) : (
          <PlayIcon
            aria-hidden="true"
            className="ml-0.5 size-6 stroke-0"
            fill="currentColor"
          />
        )}
      </Button>

      <Button
        aria-label="다음 곡"
        className={ICON_BUTTON}
        onClick={player.playNext}
        size="icon"
        variant="ghost"
      >
        <SkipForwardIcon
          aria-hidden="true"
          className={SKIP_ICON}
          fill="currentColor"
        />
      </Button>

      <Button
        aria-label="한 곡 반복"
        aria-pressed={isRepeat}
        className={cn(ICON_BUTTON, !isRepeat && "opacity-50")}
        onClick={player.toggleRepeat}
        size="icon"
        variant="ghost"
      >
        <Repeat2Icon aria-hidden="true" className={SMALL_ICON} />
      </Button>
    </div>
  );
}
