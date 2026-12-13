import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  BOOK_META,
  BOOK_PRICING,
  SELAR_CHECKOUT_URL,
} from "../content/siteConfig";

/**
 * Compact mobile-only floating BUY NOW bar.
 * Automatically hides when near the top of the page, when a form field is focused,
 * or when the Final Purchase section is visible so it never covers forms or primary content.
 */
export function FloatingMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const scrolledPastHero = window.scrollY > 420;
      const activeTag = document.activeElement?.tagName.toLowerCase();
      const typingInForm =
        activeTag === "input" ||
        activeTag === "textarea" ||
        activeTag === "select";

      const finalSection = document.getElementById("final-purchase");
      let finalInView = false;
      if (finalSection) {
        const rect = finalSection.getBoundingClientRect();
        finalInView = rect.top < window.innerHeight - 60 && rect.bottom > 0;
      }

      setVisible(scrolledPastHero && !typingInForm && !finalInView);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("focusin", updateVisibility);
    window.addEventListener("focusout", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("focusin", updateVisibility);
      window.removeEventListener("focusout", updateVisibility);
    };
  }, []);

  return (
    <div
      className={`md:hidden fixed bottom-0 inset-x-0 z-30 transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md border-t border-[#172B49]/15 px-3 min-[360px]:px-4 py-2 flex items-center justify-center min-[260px]:justify-between gap-2 min-[360px]:gap-3 shadow-[0_-4px_16px_rgba(23,43,73,0.1)]">
        <div className="hidden min-[260px]:block min-w-0">
          <p className="text-[11px] min-[360px]:text-xs font-bold text-[#172B49] truncate">
            {BOOK_META.title}
          </p>
          <div className="flex items-baseline gap-1 min-[360px]:gap-1.5 text-[11px] min-[360px]:text-xs">
            <del className="text-[10px] min-[360px]:text-[11px] text-[#172B49]/50 line-through tabular-nums">
              {BOOK_PRICING.originalPrice}
            </del>
            <span className="font-bold text-xs min-[360px]:text-sm text-[#172B49] tabular-nums">
              {BOOK_PRICING.currentPrice}
            </span>
            <span className="hidden min-[340px]:inline text-[10px] min-[360px]:text-[11px] text-[#347C78] font-medium truncate">
              · PDF
            </span>
          </div>
        </div>

        <a
          href={SELAR_CHECKOUT_URL}
          className="w-full min-[260px]:w-auto inline-flex items-center justify-center gap-1 min-[360px]:gap-1.5 px-3 min-[360px]:px-4 py-2 min-[360px]:py-2.5 bg-[#172B49] text-white text-[11px] min-[360px]:text-xs font-semibold rounded-md hover:bg-[#347C78] transition-colors text-center whitespace-normal min-[240px]:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
        >
          <span>BUY · {BOOK_PRICING.currentPrice}</span>
          <ArrowRight className="w-3 h-3 min-[360px]:w-3.5 min-[360px]:h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
