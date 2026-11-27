import { useEffect, useState } from "react";

import { FALLBACK_PLAYLIST } from "@/lib/playlist";
import { CHART_COUNTRIES, fetchChartPlaylist, type Track } from "@/lib/chart";
import { getSaved, save, STORAGE_KEY } from "@/lib/storage";

const DEFAULT_COUNTRY = "kr";

/**
 * 선택한 나라의 유튜브 주간 차트를 불러와 재생목록으로 제공.
 * 선택한 나라는 앱 저장소에 저장해서 다음에 열어도 유지한다.
 */
export function useChartPlaylist() {
  const [country, setCountry] = useState(
    () => getSaved(STORAGE_KEY.country) ?? DEFAULT_COUNTRY,
  );
  /** null = 불러오는 중 */
  const [playlist, setPlaylist] = useState<Track[] | null>(null);
  const [chartDate, setChartDate] = useState<string | null>(null);

  const currentCountry =
    CHART_COUNTRIES.find((item) => item.code === country) ?? CHART_COUNTRIES[0];

  useEffect(() => {
    const controller = new AbortController();
    fetchChartPlaylist(country, controller.signal)
      .then(({ date, tracks }) => {
        setChartDate(date);
        setPlaylist(tracks.length > 0 ? tracks : FALLBACK_PLAYLIST);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setChartDate(null);
        setPlaylist(FALLBACK_PLAYLIST);
      });
    return () => controller.abort();
  }, [country]);

  /** 나라를 바꾸면 true (이미 선택된 나라면 false) */
  const changeCountry = (code: string) => {
    if (code === country) return false;
    save(STORAGE_KEY.country, code);
    setCountry(code);
    setChartDate(null);
    setPlaylist(null);
    return true;
  };

  return { country, currentCountry, chartDate, playlist, changeCountry };
}

export type ChartPlaylist = ReturnType<typeof useChartPlaylist>;
