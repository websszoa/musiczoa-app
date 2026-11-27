import { useState } from "react";
import { Device } from "@apps-in-toss/web-framework";
import { MailIcon } from "lucide-react";
import { CONTACT_EMAIL, NOTICE_TABS, type NoticeTab } from "@/lib/notice";
import { PopupCard } from "@/components/popup/PopupCard";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

import popupTitle1 from "@/assets/images/popup-title1.webp";
import popupMusic from "@/assets/images/popup-music.webp";

/** 메일 앱 열기 (토스 앱에서는 네이티브로, 밖에서는 mailto 링크로) */
function openMail() {
  const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[뮤직조아] 문의")}`;
  try {
    Device.openURL(url).catch(() => {
      window.location.href = url;
    });
  } catch {
    window.location.href = url;
  }
}

/** 0장: 공지사항 (처음 온 사람에게 보이는 소개 페이지) — 환영 | 소개 | 규칙 | 문의 탭 */
export function NoticePage() {
  const [tabId, setTabId] = useState<NoticeTab["id"]>("welcome");
  const tab = NOTICE_TABS.find((item) => item.id === tabId) ?? NOTICE_TABS[0];

  return (
    <PopupCard className="gap-2 short:gap-2" label="공지사항">
      <img
        alt="환영합니다!"
        className="pointer-events-none mx-auto w-70"
        height={262}
        src={popupTitle1}
        width={800}
      />
      <img
        alt=""
        aria-hidden="true"
        className="pointer-events-none -mt-14 -mb-4"
        height={495}
        src={popupMusic}
        width={1000}
      />

      <div className="relative mt-3 mb-5 flex min-h-0 flex-1 flex-col rounded-[22px] border-3 border-zoa-ink p-1">
        <div className="flex min-h-0 flex-1 flex-col rounded-2xl bg-zoa-cream">
          {/* 탭 메뉴: 4칸 같은 너비(25%) */}
          <div
            aria-label="공지 메뉴"
            className="grid grid-cols-4 gap-1 border-b-2 border-dashed border-zoa-ink/25 p-1.5"
            role="tablist"
          >
            {NOTICE_TABS.map((item) => {
              const isSelected = item.id === tab.id;
              return (
                <button
                  aria-controls="notice-panel"
                  aria-selected={isSelected}
                  className={cn(
                    "fontzoa-bm-jua cursor-pointer rounded-full py-1.5 text-[15px] transition-colors",
                    isSelected
                      ? "bg-zoa-ink text-zoa-cream"
                      : "text-zoa-ink/70 hover:bg-zoa-butter",
                  )}
                  id={`notice-tab-${item.id}`}
                  key={item.id}
                  onClick={() => setTabId(item.id)}
                  role="tab"
                  type="button"
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* 탭 내용 (탭을 바꾸면 맨 위부터 보이도록 key로 새로 그림) */}
          <ScrollArea className="min-h-0 flex-1" key={tab.id}>
            <div
              aria-labelledby={`notice-tab-${tab.id}`}
              className="flex flex-col gap-5 px-3 py-4 text-center"
              id="notice-panel"
              role="tabpanel"
            >
              {tab.items.map(({ icon: Icon, title, body }) => (
                <div key={title}>
                  <p className="fontzoa-bm-jua flex items-center justify-center gap-1 text-[18px] mb-1">
                    <Icon
                      aria-hidden="true"
                      className="size-4.5 flex-none stroke-[2.4]"
                    />
                    {title}
                  </p>
                  <p className="fontzoa-nanum-barunpen-bold text-[15px] leading-relaxed break-keep opacity-85">
                    {body}
                  </p>
                </div>
              ))}

              {tab.id === "contact" && (
                <button
                  className="fontzoa-bm-jua flex cursor-pointer items-center justify-center gap-1.5 rounded-full border-3 border-zoa-ink bg-zoa-butter px-4 py-2 text-[15px] text-zoa-ink shadow-[inset_0_0_0_2px_rgb(255_255_255/45%)] transition-transform hover:bg-[#ffe2a0] active:scale-97"
                  onClick={openMail}
                  type="button"
                >
                  <MailIcon
                    aria-hidden="true"
                    className="size-4.5 stroke-[2.4]"
                  />
                  {CONTACT_EMAIL}
                </button>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </PopupCard>
  );
}
