import YouTube from "react-youtube";

import popupMusic from "@/assets/images/popup-music.webp";
import popupTitle from "@/assets/images/popup-title.webp";
import type { MusicPlayer } from "@/hooks/useMusicPlayer";

/** 유튜브 플레이어 설정 (렌더마다 새로 만들지 않도록 밖에 둠) */
const YOUTUBE_OPTS = {
  playerVars: {
    autoplay: 1,
    playsinline: 1, // 모바일에서 전체화면으로 바뀌지 않게
    rel: 0,
  },
} as const;

/**
 * 간판 → 영상 → 고슴도치(앞) 순서로 겹쳐서
 * 고슴도치들이 영상을 같이 보는 듯한 연출
 */
export function VideoStage({
  track,
  handlers,
}: {
  track: MusicPlayer["track"];
  handlers: MusicPlayer["youtubeHandlers"];
}) {
  return (
    <div className="flex flex-col items-center short:px-6">
      {/* "Music Zoa" 간판 */}
      <img
        alt=""
        aria-hidden="true"
        className="relative z-1 -mb-8 w-[70%] short:-mb-6 short:w-[60%]"
        height={267}
        src={popupTitle}
        width={800}
      />

      {/* 영상 프레임 */}
      <div className="relative w-full rounded-[22px] border-3 border-zoa-ink bg-zoa-honey p-1">
        <div className="aspect-video overflow-hidden rounded-2xl bg-zoa-ink">
          {track && (
            <YouTube
              className="size-full"
              iframeClassName="size-full"
              opts={YOUTUBE_OPTS}
              title={track.title}
              videoId={track.id}
              {...handlers}
            />
          )}
        </div>
      </div>

      {/* 영상 앞에 앉은 고슴도치들 */}
      <img
        alt=""
        aria-hidden="true"
        className="pointer-events-none relative z-1 mt-[-23%] w-[calc(100%+40px)] max-w-none max-[360px]:w-[calc(100%+20px)]"
        height={495}
        src={popupMusic}
        width={1000}
      />
    </div>
  );
}
