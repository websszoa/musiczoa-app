import { ChevronRightIcon } from "lucide-react";
import { PillButton } from "@/components/popup/PillButton";
import { NOTICE_ITEMS } from "@/data/notice";
import {
  PopupCard,
  PopupScrollArea,
  PopupSign,
} from "@/components/popup/PopupCard";

import popupTitle1 from "@/assets/images/popup-title1.webp";

/** 0장: 공지사항 (처음 온 사람에게 보이는 소개 페이지) */
export function NoticePage({ onGoPlayer }: { onGoPlayer: () => void }) {
  return (
    <PopupCard label="공지사항">
      <PopupSign alt="환영합니다!" height={262} src={popupTitle1} width={800} />

      <PopupScrollArea className="-mx-1 flex flex-col gap-2.5 px-1 py-1">
        {NOTICE_ITEMS.map(({ icon: Icon, title, body }) => (
          <div
            className="rounded-2xl border-2 border-zoa-ink/15 bg-zoa-butter/60 px-3.5 py-3"
            key={title}
          >
            <p className="fontzoa-bm-jua flex items-center gap-1.5 text-[15px] font-bold">
              <Icon
                aria-hidden="true"
                className="size-4.5 flex-none stroke-[2.4]"
              />
              {title}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed break-keep opacity-85">
              {body}
            </p>
          </div>
        ))}
      </PopupScrollArea>

      <PillButton onClick={onGoPlayer}>
        음악 들으러 가기
        <ChevronRightIcon aria-hidden="true" className="size-5 stroke-[2.6]" />
      </PillButton>
    </PopupCard>
  );
}
