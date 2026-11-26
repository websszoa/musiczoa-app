import { useEffect, useState } from "react";

import { FALLBACK_PLAYLIST } from "@/data/fallback-playlist";
import { CHART_COUNTRIES, fetchChartPlaylist, type Track } from "@/lib/chart";

const DEFAULT_COUNTRY = "kr";
const COUNTRY_STORAGE_KEY = "musiczoa:chart-country";

/**
 * 선택한 나라의 유튜브 주간 차트를 불러와 재생목록으로 제공.
 * 선택한 나라는 localStorage에 저장해서 다음에 열어도 유지한다.
 */
export function useChartPlaylist() {
  const [country, setCountry] = useState(
    () => localStorage.getItem(COUNTRY_STORAGE_KEY) ?? DEFAULT_COUNTRY,
  );
  /** null = 불러오는 중 */
  const [playlist, setPlaylist] = useState<Track[] | null>(null);

  const currentCountry =
    CHART_COUNTRIES.find((item) => item.code === country) ?? CHART_COUNTRIES[0];

  useEffect(() => {
    const controller = new AbortController();
    fetchChartPlaylist(country, controller.signal)
      .then((tracks) => {
        setPlaylist(tracks.length > 0 ? tracks : FALLBACK_PLAYLIST);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setPlaylist(FALLBACK_PLAYLIST);
      });
    return () => controller.abort();
  }, [country]);

  /** 나라를 바꾸면 true (이미 선택된 나라면 false) */
  const changeCountry = (code: string) => {
    if (code === country) return false;
    localStorage.setItem(COUNTRY_STORAGE_KEY, code);
    setCountry(code);
    setPlaylist(null);
    return true;
  };

  return { country, currentCountry, playlist, changeCountry };
}

export type ChartPlaylist = ReturnType<typeof useChartPlaylist>;
