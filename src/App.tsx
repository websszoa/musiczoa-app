import { PageDots } from "@/components/popup/PageDots";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { useChartPlaylist } from "@/hooks/useChartPlaylist";
import { useFavorites } from "@/hooks/useFavorites";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";
import type { Track } from "@/lib/chart";
import { getSavedJson, saveJson, STORAGE_KEY } from "@/lib/storage";
import { FavoritesPage } from "@/pages/FavoritesPage";
import { NoticePage } from "@/pages/NoticePage";
import { PlayerPage } from "@/pages/PlayerPage";
import { PlaylistPage } from "@/pages/PlaylistPage";
import {
  CAROUSEL_OPTIONS,
  SLIDE,
  SLIDE_LABELS,
  usePopupSlides,
} from "@/hooks/usePopupSlides";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

/** 각 팝업 카드가 들어가는 슬라이드 칸 (꽃 장식이 잘리지 않게 여백) */
const SLIDE_ITEM = "flex justify-center px-5 py-3";

/** 지금 재생 중인 목록: 차트 재생목록 / 나만의 리스트 */
type Source = "chart" | "favorites";
type NowPlaying = { source: Source; trackId: string };

/** 지난번에 듣던 곡 (앱 시작 때 한 번만 읽음) */
const SAVED_NOW_PLAYING = getSavedJson<Partial<NowPlaying>>(
  STORAGE_KEY.nowPlaying,
  {},
);

function App() {
  const chart = useChartPlaylist();
  const favorites = useFavorites();
  const [source, setSource] = useState<Source>(() =>
    SAVED_NOW_PLAYING.source === "favorites" && favorites.favorites.length > 0
      ? "favorites"
      : "chart",
  );
  const queue = source === "favorites" ? favorites.favorites : chart.playlist;
  const player = useMusicPlayer(queue, SAVED_NOW_PLAYING.trackId);
  const slides = usePopupSlides();

  // 듣던 목록과 곡을 저장 → 다음에 열면 이어서
  const trackId = player.track?.id;
  useEffect(() => {
    if (trackId) saveJson(STORAGE_KEY.nowPlaying, { source, trackId });
  }, [source, trackId]);

  // 나라를 바꾸면 새 차트를 받는 동안 플레이어도 초기화 (나만의 리스트 재생 중이면 그대로)
  const changeCountry = (code: string) => {
    if (chart.changeCountry(code) && source === "chart") player.reset();
  };

  const playFrom = (next: Source, index: number) => {
    setSource(next);
    player.selectTrack(index);
  };

  /** 나만의 리스트에서 빼기: 재생 중인 목록이면 지금 곡 위치도 맞춰줌 */
  const removeFavorite = (track: Track) => {
    const removedIndex = favorites.favorites.findIndex(
      (item) => item.id === track.id,
    );
    favorites.remove(track.id);
    if (source !== "favorites" || removedIndex < 0) return;

    const { currentIndex } = player;
    const remaining = favorites.favorites.length - 1;
    if (remaining === 0) {
      // 다 빠지면 차트 재생목록으로 돌아감
      setSource("chart");
      player.reset();
    } else if (removedIndex < currentIndex) {
      player.moveIndex(currentIndex - 1);
    } else if (removedIndex === currentIndex) {
      // 듣던 곡이 빠지면 다음 곡으로
      player.selectTrack(currentIndex % remaining);
    }
  };

  const toggleFavorite = (track: Track) => {
    if (favorites.isFavorite(track.id)) removeFavorite(track);
    else favorites.add(track);
  };

  return (
    <main className="app min-h-screen">
      {/* 항상 열려 있는 팝업: open 고정 → 바깥 클릭/ESC로 닫히지 않음 */}
      <Dialog open>
        <DialogContent
          aria-describedby={undefined}
          className="music-dialog"
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">Music Zoa 플레이어</DialogTitle>

          {/* 팝업 전체가 좌우로 넘어가는 슬라이드: 공지사항 / 플레이어 / 재생목록 / 나만의 리스트 */}
          <Carousel
            className="w-full min-w-0"
            onKeyDownCapture={slides.handleKeyDown}
            opts={CAROUSEL_OPTIONS}
            setApi={slides.setApi}
          >
            <CarouselContent className="ml-0 items-center">
              <CarouselItem className={SLIDE_ITEM}>
                <NoticePage />
              </CarouselItem>

              <CarouselItem className={SLIDE_ITEM}>
                <PlayerPage
                  chartDate={chart.chartDate}
                  country={chart.currentCountry}
                  isFavorite={
                    player.track ? favorites.isFavorite(player.track.id) : false
                  }
                  onChangeCountry={changeCountry}
                  onToggleFavorite={() =>
                    player.track && toggleFavorite(player.track)
                  }
                  player={player}
                />
              </CarouselItem>

              <CarouselItem className={SLIDE_ITEM}>
                <PlaylistPage
                  favorites={favorites}
                  isActive={slides.slide === SLIDE.playlist}
                  isSource={source === "chart"}
                  onSelect={(index) => playFrom("chart", index)}
                  onToggleFavorite={toggleFavorite}
                  player={player}
                  playlist={chart.playlist}
                />
              </CarouselItem>

              <CarouselItem className={SLIDE_ITEM}>
                <FavoritesPage
                  favorites={favorites.favorites}
                  isActive={slides.slide === SLIDE.favorites}
                  isSource={source === "favorites"}
                  onRemove={removeFavorite}
                  onSelect={(index) => playFrom("favorites", index)}
                  player={player}
                />
              </CarouselItem>
            </CarouselContent>
          </Carousel>

          <PageDots
            current={slides.slide}
            labels={SLIDE_LABELS}
            onSelect={slides.goTo}
          />
        </DialogContent>
      </Dialog>
    </main>
  );
}

export default App;
