import { HeartIcon, PlayIcon } from "lucide-react";

import type { Track } from "@/lib/chart";
import { cn } from "@/lib/utils";

/** 재생목록 한 줄: 순위 · 썸네일 · 제목/아티스트 · 찜 버튼 */
export function TrackRow({
  track,
  isCurrent,
  isPlaying,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: {
  track: Track;
  isCurrent: boolean;
  isPlaying: boolean;
  isFavorite: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
}) {
  const showPlayingIcon = isCurrent && isPlaying;

  return (
    <div
      className={cn(
        "flex items-center rounded transition-colors",
        isCurrent ? "bg-zoa-butter" : "hover:bg-zoa-butter/60",
      )}
    >
      <button
        aria-current={isCurrent ? "true" : undefined}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 p-1 text-left"
        onClick={onSelect}
        type="button"
      >
        <div className="relative flex-none">
          <img
            alt=""
            className="aspect-video w-18 rounded-lg border-2 border-zoa-ink bg-zoa-ink object-cover"
            loading="lazy"
            src={`https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`}
          />
          {(track.ranking !== undefined || showPlayingIcon) && (
            <span
              className={cn(
                "fontzoa-nanum-barunpen-bold absolute -top-1 -left-1 flex size-6 items-center justify-center rounded-full border-2 border-zoa-ink text-[13px] leading-none tabular-nums",
                showPlayingIcon
                  ? "bg-zoa-ink text-zoa-cream"
                  : "bg-zoa-butter text-zoa-ink",
              )}
            >
              {showPlayingIcon ? (
                <PlayIcon
                  aria-label="재생 중"
                  className="ml-px size-3 stroke-0"
                  fill="currentColor"
                />
              ) : (
                track.ranking
              )}
            </span>
          )}
        </div>
        <span className="min-w-0 flex-1">
          <span className="fontzoa-bm-jua block truncate text-sm leading-snug font-bold">
            {track.title}
          </span>
          <span className="fontzoa-nanum-barunpen-bold mt-0.5 block truncate text-xs opacity-75">
            {showPlayingIcon && <span className="font-bold">재생 중 · </span>}
            {track.artist}
          </span>
        </span>
      </button>

      <FavoriteButton
        className="mr-1"
        isFavorite={isFavorite}
        onToggle={onToggleFavorite}
        size="sm"
      />
    </div>
  );
}

/** 하트 모양 찜 버튼 */
export function FavoriteButton({
  isFavorite,
  onToggle,
  size = "md",
  className,
}: {
  isFavorite: boolean;
  onToggle: () => void;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <button
      aria-label={isFavorite ? "나만의 리스트에서 빼기" : "나만의 리스트에 담기"}
      aria-pressed={isFavorite}
      className={cn(
        "flex flex-none cursor-pointer items-center justify-center rounded-full text-zoa-ink transition-transform hover:bg-zoa-ink/8 active:scale-90",
        size === "sm" ? "size-8" : "size-10",
        className,
      )}
      onClick={onToggle}
      type="button"
    >
      <HeartIcon
        aria-hidden="true"
        className={cn(
          "stroke-[2.4]",
          size === "sm" ? "size-4.5" : "size-6",
          isFavorite ? "fill-[#e65b52] text-[#d54b43]" : "opacity-50",
        )}
      />
    </button>
  );
}
