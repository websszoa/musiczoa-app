import { PageDots } from "@/components/popup/PageDots";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useChartPlaylist } from "@/hooks/useChartPlaylist";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";
import {
  CAROUSEL_OPTIONS,
  SLIDE,
  SLIDE_LABELS,
  usePopupSlides,
} from "@/hooks/usePopupSlides";
import { NoticePage } from "@/pages/NoticePage";
import { PlayerPage } from "@/pages/PlayerPage";
import { PlaylistPage } from "@/pages/PlaylistPage";

/** 각 팝업 카드가 들어가는 슬라이드 칸 (꽃 장식이 잘리지 않게 여백) */
const SLIDE_ITEM = "flex justify-center px-5 py-3";

function App() {
  const chart = useChartPlaylist();
  const player = useMusicPlayer(chart.playlist);
  const slides = usePopupSlides();

  // 나라를 바꾸면 새 차트를 받는 동안 플레이어도 초기화
  const changeCountry = (code: string) => {
    if (chart.changeCountry(code)) player.reset();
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

          {/* 팝업 전체가 좌우로 넘어가는 슬라이드: 공지사항 / 플레이어 / 재생목록 */}
          <Carousel
            className="w-full min-w-0"
            onKeyDownCapture={slides.handleKeyDown}
            opts={CAROUSEL_OPTIONS}
            setApi={slides.setApi}
          >
            <CarouselContent className="ml-0">
              <CarouselItem className={SLIDE_ITEM}>
                <NoticePage onGoPlayer={() => slides.goTo(SLIDE.player)} />
              </CarouselItem>

              <CarouselItem className={SLIDE_ITEM}>
                <PlayerPage
                  country={chart.currentCountry}
                  onChangeCountry={changeCountry}
                  onGoNotice={() => slides.goTo(SLIDE.notice)}
                  onGoPlaylist={() => slides.goTo(SLIDE.playlist)}
                  player={player}
                />
              </CarouselItem>

              <CarouselItem className={SLIDE_ITEM}>
                <PlaylistPage
                  country={chart.currentCountry}
                  isActive={slides.slide === SLIDE.playlist}
                  onChangeCountry={changeCountry}
                  onGoPlayer={() => slides.goTo(SLIDE.player)}
                  player={player}
                  playlist={chart.playlist}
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
