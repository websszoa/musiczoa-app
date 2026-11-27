/**
 * websszoa/data-music 저장소의 유튜브 주간 차트 JSON을 불러온다.
 *
 * 저장소 구조:
 *   youtube/{YYYY-MM-DD}/youtube-charts-top-songs-{국가}-weekly-{YYYYMMDD}.json
 *
 * 날짜 폴더가 매주 추가되므로, GitHub API로 폴더 목록을 읽어 가장 최근 날짜를 고른다.
 */

const REPO = "websszoa/data-music";
const BRANCH = "main";

export type Track = {
  id: string;
  title: string;
  artist: string;
  /** 차트 순위 (직접 넣은 곡은 없음) */
  ranking?: number;
  /** 지난주 순위 */
  prev?: string;
  /** 차트 연속 진입 주차 */
  streak?: string;
};

type ChartRow = {
  ranking: string;
  prev?: string;
  streak?: string;
  title: string;
  artist: string;
  youtubeID: string | null;
};

type GithubEntry = { name: string; type: string };

/** 저장소에 있는 차트 국가 코드 (youtube/{날짜}/ 안의 파일 기준) */
const COUNTRY_CODES = [
  "ae", "ar", "at", "au", "be", "bo", "br", "ca", "ch", "cl", "co", "cr",
  "cz", "de", "dk", "do", "ec", "ee", "eg", "es", "fi", "fr", "gb", "gt",
  "hn", "hu", "id", "il", "in", "is", "it", "jp", "ke", "kr", "lu", "mx",
  "ng", "ni", "nl", "no", "nz", "pa", "pe", "pl", "pt", "py", "ro", "rs",
  "ru", "sa", "se", "sv", "tr", "tz", "ua", "ug", "us", "uy", "za", "zw",
];

export type ChartCountry = { code: string; name: string; flag: string };

const regionNames = new Intl.DisplayNames(["ko"], { type: "region" });

/** "kr" → "🇰🇷" */
function toFlag(code: string) {
  return String.fromCodePoint(
    ...[...code.toUpperCase()].map((char) => 0x1f1a5 + char.charCodeAt(0)),
  );
}

/** 선택 목록: 전 세계 → 한국/미국/일본 → 나머지 가나다순 */
const PINNED = ["kr", "us", "jp"];
export const CHART_COUNTRIES: ChartCountry[] = [
  { code: "global", name: "전 세계", flag: "🌍" },
  ...PINNED.map((code) => ({ code, name: regionNames.of(code.toUpperCase()) ?? code, flag: toFlag(code) })),
  ...COUNTRY_CODES.filter((code) => !PINNED.includes(code))
    .map((code) => ({ code, name: regionNames.of(code.toUpperCase()) ?? code, flag: toFlag(code) }))
    .sort((a, b) => a.name.localeCompare(b.name, "ko")),
];

/** 최신 날짜는 한 번만 조회 (GitHub API는 비로그인 시간당 60회 제한) */
let cachedLatestDate: string | null = null;

/** 가장 최근 차트 날짜. GitHub API가 막히면(시간당 횟수 제한) 날짜를 직접 찾아본다. */
async function fetchLatestDate(signal?: AbortSignal) {
  if (cachedLatestDate) return cachedLatestDate;
  try {
    cachedLatestDate = await fetchLatestDateFromApi(signal);
  } catch (error) {
    if (signal?.aborted) throw error;
    cachedLatestDate = await findLatestDateByProbe(signal);
  }
  return cachedLatestDate;
}

function chartFileUrl(date: string, country: string) {
  const ymd = date.replaceAll("-", "");
  return `https://raw.githubusercontent.com/${REPO}/${BRANCH}/youtube/${date}/youtube-charts-top-songs-${country}-weekly-${ymd}.json`;
}

/** 예비: 오늘부터 2주 전까지 날짜별로 한국 차트 파일이 있는지 확인해서 가장 최근 날짜 */
async function findLatestDateByProbe(signal?: AbortSignal) {
  const dates = Array.from({ length: 14 }, (_, daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    // 로컬 날짜 기준 YYYY-MM-DD
    return new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
      .toISOString()
      .slice(0, 10);
  });
  const exists = await Promise.all(
    dates.map((date) =>
      fetch(chartFileUrl(date, "kr"), { method: "HEAD", signal })
        .then((res) => res.ok)
        .catch(() => false),
    ),
  );
  const latest = dates.find((_, index) => exists[index]);
  if (!latest) throw new Error("최근 2주 안에 차트가 없어요");
  return latest;
}

/** youtube/ 아래 날짜 폴더 중 가장 최근 것 (예: "2026-11-19") */
async function fetchLatestDateFromApi(signal?: AbortSignal) {
  const res = await fetch(
    `https://api.github.com/repos/${REPO}/contents/youtube?ref=${BRANCH}`,
    { signal },
  );
  if (!res.ok) throw new Error(`차트 폴더 목록을 불러오지 못했어요 (${res.status})`);
  const entries = (await res.json()) as GithubEntry[];
  const dates = entries
    .filter((entry) => entry.type === "dir" && /^\d{4}-\d{2}-\d{2}$/.test(entry.name))
    .map((entry) => entry.name)
    .sort();
  const latest = dates.at(-1);
  if (!latest) throw new Error("차트 폴더가 없어요");
  return latest;
}

/** 최신 주간 차트를 재생목록 형태로 변환해서 반환 */
export async function fetchChartPlaylist(
  country = "kr",
  signal?: AbortSignal,
): Promise<{ date: string; tracks: Track[] }> {
  const date = await fetchLatestDate(signal);
  const res = await fetch(chartFileUrl(date, country), { signal });
  if (!res.ok) throw new Error(`차트를 불러오지 못했어요 (${res.status})`);
  const rows = (await res.json()) as ChartRow[];

  const tracks = rows
    .filter((row): row is ChartRow & { youtubeID: string } => Boolean(row.youtubeID))
    .map((row) => ({
      id: row.youtubeID,
      title: row.title,
      artist: row.artist,
      ranking: Number(row.ranking) || undefined,
      prev: row.prev,
      streak: row.streak,
    }));

  return { date, tracks };
}
