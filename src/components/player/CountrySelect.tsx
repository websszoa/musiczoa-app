import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CHART_COUNTRIES, type ChartCountry } from "@/lib/chart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** 차트 국가 선택 버튼 (🇰🇷 KR ⌄) + 드롭다운 */
export function CountrySelect({
  country,
  onChange,
  variant = "compact",
}: {
  country: ChartCountry;
  onChange: (code: string) => void;
  variant?: "compact" | "summary";
}) {
  const shortName =
    country.code === "global" ? "GLOBAL" : country.code.toUpperCase();
  const isSummary = variant === "summary";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label={`차트 국가: ${country.name}`}
          className={
            isSummary
              ? "fontzoa-bm-jua h-10 w-full cursor-pointer justify-start gap-2 rounded-full border-3 border-zoa-ink bg-zoa-butter px-4 text-base text-zoa-ink shadow-[inset_0_0_0_2px_rgb(255_255_255/45%)] hover:bg-[#ffe2a0] hover:text-zoa-ink aria-expanded:bg-[#ffe2a0] aria-expanded:text-zoa-ink"
              : "fontzoa-bm-jua h-8 flex-none cursor-pointer gap-1 self-start rounded-full border-2 border-zoa-ink bg-zoa-butter px-2.5 text-[13px] text-zoa-ink hover:bg-[#ffe2a0] hover:text-zoa-ink aria-expanded:bg-[#ffe2a0] aria-expanded:text-zoa-ink"
          }
          variant="outline"
        >
          <span aria-hidden="true" className="text-base leading-none">
            {country.flag}
          </span>
          {isSummary ? (
            <span className="min-w-0 flex-1 truncate text-left">
              {country.name}
            </span>
          ) : (
            shortName
          )}
          <ChevronDownIcon
            aria-hidden="true"
            className="ml-auto size-3.5 stroke-[2.6]"
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="center"
        className="fontzoa-bm-jua max-h-[min(var(--radix-dropdown-menu-content-available-height),320px)] w-48 rounded-2xl border-3 border-zoa-ink bg-zoa-cream p-1.5 text-zoa-ink shadow-none ring-0"
        sideOffset={6}
      >
        <DropdownMenuLabel className="fontzoa-bm-jua px-2 pt-1 pb-1.5 text-[13px] font-bold opacity-70">
          차트 국가
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup onValueChange={onChange} value={country.code}>
          {CHART_COUNTRIES.map((item) => (
            <DropdownMenuRadioItem
              className="cursor-pointer gap-2 rounded-lg py-1.5 focus:bg-zoa-butter/70 focus:text-zoa-ink data-[state=checked]:bg-zoa-butter data-[state=checked]:font-bold"
              key={item.code}
              value={item.code}
            >
              <span aria-hidden="true" className="text-base leading-none">
                {item.flag}
              </span>
              {item.name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
