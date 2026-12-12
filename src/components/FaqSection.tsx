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
      className="py-16 sm:py-24 bg-white border-t border-[#172B49]/10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#347C78]">
            {FAQ_COPY.kicker}
          </p>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-bold text-[#172B49] leading-tight text-balance">
            {FAQ_COPY.headline}
          </h2>
          <p className="mt-3 text-base text-[#172B49]/80">{FAQ_COPY.intro}</p>
        </div>

        <div className="mt-10 divide-y divide-[#172B49]/12 border-y border-[#172B49]/12">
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
                  className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#347C78]"
                >
                  <span className="text-base sm:text-lg font-semibold text-[#172B49] group-hover:text-[#347C78] transition-colors">
                    {item.question}
                  </span>
                  <span className="w-8 h-8 rounded-sm bg-[#F5F0E5] flex items-center justify-center shrink-0 text-[#172B49]">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#347C78]" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4" aria-hidden="true" />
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
                    <p className="pb-5 pr-8 text-sm sm:text-base text-[#172B49]/80 leading-relaxed">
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
