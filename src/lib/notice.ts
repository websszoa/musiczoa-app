import {
  BugIcon,
  GlobeIcon,
  HandIcon,
  HeartIcon,
  HistoryIcon,
  InfoIcon,
  type LucideIcon,
  MailIcon,
  MusicIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
} from "lucide-react";

/** 문의 메일 주소 */
export const CONTACT_EMAIL = "helpzoa@naver.com";

type NoticeItem = { icon: LucideIcon; title: string; body: string };

export type NoticeTab = {
  id: "welcome" | "about" | "rules" | "contact";
  label: string;
  items: NoticeItem[];
};

/** 첫 페이지(공지사항) 탭별 안내 문구 */
export const NOTICE_TABS: NoticeTab[] = [
  {
    id: "welcome",
    label: "환영",
    items: [
      {
        icon: MusicIcon,
        title: "뮤직조아에 오신 걸 환영해요!",
        body: "광고 없이 유튜브 노래를 편하게 듣고 싶어서 만들었어요. 듣고 싶은 노래를 고르고, 바로 재생하면 끝!",
      },
      {
        icon: HandIcon,
        title: "이렇게 사용해요",
        body: "화면을 옆으로 넘기면 플레이어 → 재생목록 → 나만의 리스트 순서로 이동해요. 아래 점을 눌러도 원하는 페이지로 바로 갈 수 있어요.",
      },
    ],
  },
  {
    id: "about",
    label: "소개",
    items: [
      {
        icon: GlobeIcon,
        title: "전 세계 61개 차트",
        body: "전 세계 60개국과 글로벌, 총 61개 유튜브 차트의 1위부터 100위까지 노래를 들을 수 있어요. 차트는 매주 새로 바뀌어요.",
      },
      {
        icon: HeartIcon,
        title: "나만의 리스트 만들기",
        body: "마음에 드는 노래는 하트를 눌러 나만의 리스트에 담아 두세요. 담은 노래만 모아서 언제든 다시 들을 수 있어요.",
      },
      {
        icon: HistoryIcon,
        title: "이어서 듣기",
        body: "앱을 다시 열면 마지막에 듣던 노래부터 이어서 들려드려요. 고른 나라와 셔플·반복 설정도 그대로 기억해요.",
      },
    ],
  },
  {
    id: "rules",
    label: "규칙",
    items: [
      {
        icon: InfoIcon,
        title: "유튜브 공식 플레이어로 재생해요",
        body: "유튜브 재생 규칙을 지키기 위해 유튜브 공식 플레이어로 재생해요. 그래서 자동재생이나 일부 세부 기능은 기기에 따라 동작하지 않을 수 있어요.",
      },
      {
        icon: ShieldCheckIcon,
        title: "재생이 안 되는 노래도 있어요",
        body: "순위와 곡 정보는 유튜브 주간 차트를 바탕으로 해요. 일부 영상은 저작권자 설정에 따라 이 앱에서 재생되지 않을 수 있어요.",
      },
      {
        icon: SmartphoneIcon,
        title: "내 정보는 모으지 않아요",
        body: "찜한 노래와 설정은 지금 쓰는 기기에만 저장돼요. 회원 정보나 개인정보는 따로 모으지 않아요.",
      },
    ],
  },
  {
    id: "contact",
    label: "문의",
    items: [
      {
        icon: MailIcon,
        title: "언제든 편하게 알려주세요",
        body: "궁금한 점, 불편한 점, 있었으면 하는 기능이 있다면 아래 메일로 보내주세요. 꼼꼼히 읽고 답장드릴게요.",
      },
      {
        icon: BugIcon,
        title: "오류를 알려주실 때는",
        body: "어느 나라 차트의 몇 위 노래에서 어떤 문제가 생겼는지 함께 적어주시면 더 빨리 고칠 수 있어요.",
      },
    ],
  },
];
