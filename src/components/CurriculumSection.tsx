import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CHAPTERS_DATA, CURRICULUM_COPY, ChapterItem } from "../content/bookData";
import { BuyNowButton } from "./BuyNowButton";
import { RevealSection } from "./RevealSection";

type StageFilter = "all" | "foundation" | "channels" | "conversion";

const STAGE_TABS: { id: StageFilter; label: string }[] = [
  { id: "all", label: "All 14 Chapters" },
  { id: "foundation", label: "Foundation (1–4)" },
  { id: "channels", label: "Channels (5–10)" },
  { id: "conversion", label: "Conversion & System (11–14)" },
];

export function CurriculumSection() {
  const [filter, setFilter] = useState<StageFilter>("all");
  const [expandedNumbers, setExpandedNumbers] = useState<number[]>(
    CHAPTERS_DATA.map((ch) => ch.number)
  );

  const filteredChapters =
    filter === "all"
      ? CHAPTERS_DATA
      : CHAPTERS_DATA.filter((ch) => ch.stage === filter);

  const toggleChapter = (num: number) => {
    setExpandedNumbers((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const allExpanded = filteredChapters.every((ch) =>
    expandedNumbers.includes(ch.number)
  );

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedNumbers([]);
    } else {
      setExpandedNumbers(filteredChapters.map((ch) => ch.number));
    }
  };

  return (
    <RevealSection
      id="what-youll-learn"
      className="py-12 sm:py-20 lg:py-24 bg-[#F5F0E5] border-t border-[#172B49]/10"
    >
      <div className="max-w-7xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-[#172B49]/12">
          <div className="max-w-3xl min-w-0">
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase text-[#347C78]">
              {CURRICULUM_COPY.kicker}
            </p>
            <h2 className="mt-2.5 sm:mt-3 font-serif-display text-xl min-[375px]:text-2xl sm:text-3xl lg:text-4xl font-bold text-[#172B49] leading-tight text-balance">
              {CURRICULUM_COPY.headline}
            </h2>
            <div className="mt-3.5 sm:mt-4 space-y-2.5 sm:space-y-3 text-[13px] min-[375px]:text-sm sm:text-base text-[#172B49]/85 leading-relaxed">
              {CURRICULUM_COPY.introParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-3.5 sm:mt-4 text-xs sm:text-base font-semibold text-[#172B49]">
              {CURRICULUM_COPY.leadIn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleToggleAll}
              className="min-h-[38px] px-3.5 py-2 text-xs font-medium text-[#172B49] bg-white border border-[#172B49]/15 rounded-md hover:border-[#347C78] transition-colors whitespace-normal min-[260px]:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
            >
              {allExpanded ? "Collapse All" : "Expand All Chapters"}
            </button>
          </div>
        </div>

        {/* Interactive Stage Filter Tabs */}
        <div className="mt-5 sm:mt-6">
          <div
            role="tablist"
            aria-label="Filter chapters by stage"
            className="grid grid-cols-1 min-[340px]:grid-cols-2 sm:inline-flex sm:flex-wrap items-stretch sm:items-center gap-1 p-1 bg-white border border-[#172B49]/12 rounded-md w-full sm:w-auto"
          >
            {STAGE_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-sm font-medium rounded-sm transition-colors text-center leading-tight whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78] ${
                    isActive
                      ? "bg-[#172B49] text-white"
                      : "text-[#172B49]/75 hover:text-[#172B49] hover:bg-[#F5F0E5]/70"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 14-Chapter Interactive Grid */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {filteredChapters.map((chapter: ChapterItem) => {
            const isExpanded = expandedNumbers.includes(chapter.number);
            const panelId = `chapter-panel-${chapter.number}`;

            return (
              <div
                key={chapter.number}
                className={`bg-white border transition-colors rounded-md overflow-hidden ${
                  isExpanded
                    ? "border-[#347C78]/50 shadow-xs"
                    : "border-[#172B49]/12 hover:border-[#172B49]/30"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => toggleChapter(chapter.number)}
                  className="w-full text-left p-4 sm:p-6 flex items-start justify-between gap-3 sm:gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#347C78]"
                >
                  <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                    <span className="font-serif-display text-lg sm:text-xl font-bold text-[#347C78] tabular-nums shrink-0 leading-none pt-0.5">
                      {String(chapter.number).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs font-medium text-[#172B49]/60 mb-1">
                        Chapter {chapter.number} · {chapter.stageLabel}
                      </p>
                      <h3 className="text-sm min-[375px]:text-base sm:text-lg font-semibold text-[#172B49] leading-snug">
                        {chapter.title}
                      </h3>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-[#172B49]/60 shrink-0 mt-1 transition-transform duration-200 ${
                      isExpanded ? "rotate-180 text-[#347C78]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  className={`grid transition-all duration-300 ease-out ${
                    isExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-1 border-t border-[#172B49]/8">
                      <p className="text-[13px] sm:text-[0.9375rem] text-[#172B49]/85 leading-relaxed mt-2.5 sm:mt-3">
                        {chapter.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Conversion CTA */}
        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#172B49]/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <p className="text-[13px] sm:text-base font-medium text-[#172B49] max-w-2xl">
            {CURRICULUM_COPY.closingLine}
          </p>
          <BuyNowButton
            label={`BUY NOW · ${CURRICULUM_COPY.ctaLabel}`}
            variant="navy"
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    </RevealSection>
  );
}
