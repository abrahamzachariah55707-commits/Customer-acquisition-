import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ_COPY, FAQ_ITEMS } from "../content/bookData";
import { RevealSection } from "./RevealSection";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <RevealSection
      id="faq"
      className="py-12 sm:py-20 lg:py-24 bg-white border-t border-[#172B49]/10"
    >
      <div className="max-w-4xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase text-[#347C78]">
            {FAQ_COPY.kicker}
          </p>
          <h2 className="mt-2.5 sm:mt-3 font-serif-display text-xl min-[375px]:text-2xl sm:text-3xl lg:text-4xl font-bold text-[#172B49] leading-tight text-balance">
            {FAQ_COPY.headline}
          </h2>
          <p className="mt-2.5 sm:mt-3 text-[13px] sm:text-base text-[#172B49]/80">
            {FAQ_COPY.intro}
          </p>
        </div>

        <div className="mt-7 sm:mt-10 divide-y divide-[#172B49]/12 border-y border-[#172B49]/12">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#347C78]"
                >
                  <span className="text-sm min-[375px]:text-[15px] sm:text-lg font-semibold text-[#172B49] group-hover:text-[#347C78] transition-colors leading-snug">
                    {item.question}
                  </span>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-[#F5F0E5] flex items-center justify-center shrink-0 text-[#172B49]">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#347C78]" aria-hidden="true" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <div
                  id={panelId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-4 sm:pb-5 pr-4 sm:pr-8 text-[13px] sm:text-base text-[#172B49]/80 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
