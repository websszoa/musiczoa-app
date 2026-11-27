import { Storage } from "@apps-in-toss/web-framework";

/**
 * 앱 저장소.
 *
 * 토스 인앱에서는 웹뷰 localStorage가 지워지거나 도메인이 바뀌면 사라질 수 있어서
 * 토스 네이티브 저장소(Storage)를 기준으로 쓰고, localStorage는 예비로 함께 쓴다.
 * 네이티브 저장소는 비동기라서, 앱을 그리기 전에 initStorage()로 한 번에 읽어
 * 메모리에 올려두고 이후에는 동기로 읽는다.
 */

export const STORAGE_KEY = {
  country: "musiczoa:chart-country",
  favorites: "musiczoa:favorites",
  visited: "musiczoa:visited",
  /** 마지막으로 듣던 곡 { source, trackId } */
  nowPlaying: "musiczoa:now-playing",
  /** 셔플/반복 { shuffle, repeat } */
  playMode: "musiczoa:play-mode",
} as const;

type StorageKey = (typeof STORAGE_KEY)[keyof typeof STORAGE_KEY];

const cache = new Map<string, string | null>();

/** 네이티브 응답이 늦어도 앱 시작이 막히지 않게 시간 제한 */
function withTimeout<T>(promise: Promise<T>, ms: number) {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("storage timeout")), ms),
    ),
  ]);
}

/** 네이티브 저장 (토스 밖에서는 바로 예외가 나므로 조용히 무시) */
function writeNative(key: string, value: string) {
  try {
    Storage.setItem(key, value).catch(() => {});
  } catch {
    // 토스 앱 밖
  }
}

function readLocal(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** 앱 시작 전에 저장된 값을 모두 읽어 메모리에 올림 */
export async function initStorage() {
  await Promise.all(
    Object.values(STORAGE_KEY).map(async (key) => {
      let value: string | null = null;
      try {
        value = await withTimeout(Storage.getItem(key), 1500);
      } catch {
        // 네이티브 저장소를 못 쓰면 localStorage로
      }
      // 네이티브에 없으면 예전에 localStorage에 저장한 값을 옮겨옴
      if (value === null) {
        value = readLocal(key);
        if (value !== null) writeNative(key, value);
      }
      cache.set(key, value);
    }),
  );
}

export function getSaved(key: StorageKey) {
  return cache.has(key) ? (cache.get(key) ?? null) : readLocal(key);
}

export function save(key: StorageKey, value: string) {
  cache.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch {
    // 용량 초과/차단 등은 무시
  }
  writeNative(key, value);
}

/** JSON 값 읽기 (깨졌거나 없으면 fallback) */
export function getSavedJson<T>(key: StorageKey, fallback: T): T {
  const raw = getSaved(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJson(key: StorageKey, value: unknown) {
  save(key, JSON.stringify(value));
}
