import { useEffect, useRef, useState } from "react";
import YouTube, { type YouTubeEvent } from "react-youtube";

import type { Track } from "@/lib/chart";
import { getSavedJson, saveJson, STORAGE_KEY } from "@/lib/storage";

type PlayMode = { shuffle: boolean; repeat: boolean };

/** react-youtube가 넘겨주는 IFrame 플레이어 중 여기서 쓰는 메서드만 */
type Player = {
  playVideo: () => void;
  pauseVideo: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
};

/**
 * 유튜브 플레이어 상태와 조작(재생/정지, 이전/다음, 셔플/반복, 위치 이동)을 묶은 훅.
 * `youtubeHandlers`를 <YouTube>에 그대로 넘기면 된다.
 */
export function useMusicPlayer(
  playlist: Track[] | null,
  /** 처음 목록이 들어오면 이 곡부터 (지난번에 듣던 곡 이어 듣기) */
  initialTrackId?: string | null,
) {
  const playerRef = useRef<Player | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pendingTrackId, setPendingTrackId] = useState(initialTrackId ?? null);

  // 목록이 처음 들어왔을 때 지난번 곡 위치로 (렌더 중 상태 맞추기)
  if (pendingTrackId && playlist) {
    setPendingTrackId(null);
    const index = playlist.findIndex((item) => item.id === pendingTrackId);
    if (index > 0) setCurrentIndex(index);
  }
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playMode, setPlayMode] = useState<PlayMode>(() => ({
    shuffle: false,
    repeat: false,
    ...getSavedJson<Partial<PlayMode>>(STORAGE_KEY.playMode, {}),
  }));
  const { shuffle: isShuffle, repeat: isRepeat } = playMode;
  /** 진행 바를 드래그하는 동안의 위치(%) — 손 떼기 전까지 시간 표시만 미리 바꿈 */
  const [scrubPercent, setScrubPercent] = useState<number | null>(null);

  const track = playlist?.[currentIndex];

  // 셔플/반복 설정 저장
  useEffect(() => {
    saveJson(STORAGE_KEY.playMode, playMode);
  }, [playMode]);

  // 재생 중일 때만 0.5초마다 현재 시간 갱신
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      const player = playerRef.current;
      if (player) setCurrentTime(player.getCurrentTime());
    }, 500);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  /* ───── 곡 선택 ───── */

  const selectTrack = (index: number) => {
    setCurrentIndex(index);
    setCurrentTime(0);
    setDuration(0);
  };

  /** 재생 중인 곡은 그대로 두고 번호만 옮김 (목록에서 앞쪽 곡이 빠졌을 때) */
  const moveIndex = (index: number) => setCurrentIndex(index);

  const playNext = () => {
    if (!playlist) return;
    if (isShuffle && playlist.length > 1) {
      let next = currentIndex;
      while (next === currentIndex) {
        next = Math.floor(Math.random() * playlist.length);
      }
      selectTrack(next);
    } else {
      selectTrack((currentIndex + 1) % playlist.length);
    }
  };

  const playPrev = () => {
    // 3초 이상 재생했으면 처음으로, 아니면 이전 곡
    if (currentTime > 3) {
      playerRef.current?.seekTo(0, true);
      setCurrentTime(0);
      return;
    }
    if (!playlist) return;
    selectTrack((currentIndex - 1 + playlist.length) % playlist.length);
  };

  /* ───── 재생 조작 ───── */

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) player.pauseVideo();
    else player.playVideo();
  };

  const seekToPercent = (percent: number) => {
    const player = playerRef.current;
    if (!player || duration <= 0) return;
    const seconds = (percent / 100) * duration;
    player.seekTo(seconds, true);
    setCurrentTime(seconds);
  };

  /** 나라를 바꾸는 등 재생목록이 통째로 바뀔 때 초기화 */
  const reset = () => {
    setCurrentIndex(0);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    playerRef.current = null;
  };

  /* ───── <YouTube> 이벤트 ───── */

  const youtubeHandlers = {
    onReady: (event: YouTubeEvent) => {
      const player = event.target as Player;
      playerRef.current = player;
      setDuration(player.getDuration());
    },
    onStateChange: (event: YouTubeEvent<number>) => {
      setIsPlaying(event.data === YouTube.PlayerState.PLAYING);
      const player = playerRef.current;
      if (player) {
        setCurrentTime(player.getCurrentTime());
        setDuration(player.getDuration());
      }
    },
    onEnd: () => {
      if (isRepeat) {
        playerRef.current?.seekTo(0, true);
        playerRef.current?.playVideo();
      } else {
        playNext();
      }
    },
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const shownTime =
    scrubPercent !== null ? (scrubPercent / 100) * duration : currentTime;

  return {
    track,
    currentIndex,
    isPlaying,
    duration,
    progress,
    shownTime,
    isShuffle,
    isRepeat,
    toggleShuffle: () =>
      setPlayMode((mode) => ({ ...mode, shuffle: !mode.shuffle })),
    toggleRepeat: () =>
      setPlayMode((mode) => ({ ...mode, repeat: !mode.repeat })),
    selectTrack,
    moveIndex,
    playNext,
    playPrev,
    togglePlay,
    seekToPercent,
    setScrubPercent,
    reset,
    youtubeHandlers,
  };
}

export type MusicPlayer = ReturnType<typeof useMusicPlayer>;
