import { useEffect, useState } from "react";

import type { Track } from "@/lib/chart";
import { getSavedJson, saveJson, STORAGE_KEY } from "@/lib/storage";

function loadFavorites(): Track[] {
  const saved = getSavedJson<unknown>(STORAGE_KEY.favorites, []);
  return Array.isArray(saved) ? (saved as Track[]) : [];
}

/** 찜한 노래 목록 (앱 저장소에 저장해서 다음에 열어도 유지) */
export function useFavorites() {
  const [favorites, setFavorites] = useState<Track[]>(loadFavorites);

  useEffect(() => {
    saveJson(STORAGE_KEY.favorites, favorites);
  }, [favorites]);

  const isFavorite = (id: string) => favorites.some((item) => item.id === id);

  /** 찜 추가 (차트 순위 정보는 빼고 곡 정보만 저장) */
  const add = (track: Track) =>
    setFavorites((list) =>
      list.some((item) => item.id === track.id)
        ? list
        : [...list, { id: track.id, title: track.title, artist: track.artist }],
    );

  const remove = (id: string) =>
    setFavorites((list) => list.filter((item) => item.id !== id));

  return { favorites, isFavorite, add, remove };
}

export type Favorites = ReturnType<typeof useFavorites>;
