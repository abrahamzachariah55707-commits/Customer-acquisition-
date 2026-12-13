import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { FINAL_PURCHASE_COPY } from "../content/bookData";
import { BOOK_META, BOOK_PRICING } from "../content/siteConfig";
import { BookCoverDisplay } from "./BookCoverDisplay";
import { BuyNowButton } from "./BuyNowButton";
import { RevealSection } from "./RevealSection";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "What You'll Learn", href: "#what-youll-learn" },
  { label: "What's Inside", href: "#whats-inside" },
  { label: "About the Author", href: "#about-the-author" },
  { label: "FAQ", href: "#faq" },
];

type LegalModalType = "privacy" | "terms" | null;

export function FinalPurchaseAndFooter() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLegalModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [legalModal]);

  return (
    <>
      {/* Final Conversion Section */}
      <RevealSection
        id="final-purchase"
        className="py-12 sm:py-20 lg:py-24 bg-[#172B49] text-white"
      >
        <div className="max-w-6xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Actual E-book Cover Presentation */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[175px] min-[320px]:max-w-[215px] sm:max-w-[285px] aspect-[3/4] rounded-sm overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.45)] border border-white/15 bg-[#F5F0E5]">
                <BookCoverDisplay side="front" compact />
              </div>
            </div>

            {/* Final Sales Copy & Prominent BUY NOW */}
            <div className="lg:col-span-7 min-w-0">
              <p className="text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase text-[#C6A45A]">
                {FINAL_PURCHASE_COPY.kicker}
              </p>

              <h2 className="mt-2.5 sm:mt-3 font-serif-display text-xl min-[375px]:text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-white leading-tight text-balance">
                {FINAL_PURCHASE_COPY.headline}
              </h2>

              <div className="mt-4 sm:mt-5 space-y-3 text-[13px] min-[375px]:text-sm sm:text-base text-[#F5F0E5]/85 leading-relaxed">
                {FINAL_PURCHASE_COPY.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/15">
                <p className="text-xs sm:text-sm font-semibold tracking-[0.1em] sm:tracking-[0.12em] uppercase text-[#C6A45A]">
                  {FINAL_PURCHASE_COPY.subheadline}
                </p>
                <p className="mt-1.5 sm:mt-2 text-sm sm:text-base font-medium text-white">
                  {FINAL_PURCHASE_COPY.closingLine}
                </p>
              </div>

              {/* Prominent Final Purchase Pricing Presentation */}
              <div className="mt-5 sm:mt-6 bg-[#102038] border border-[#C6A45A]/50 rounded-md p-4 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3 sm:gap-4">
                  <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
                    <del className="text-base sm:text-xl text-[#F5F0E5]/55 line-through tabular-nums">
                      {BOOK_PRICING.originalPrice}
                    </del>
                    <span className="font-serif-display text-2xl sm:text-4xl font-bold text-white tracking-tight tabular-nums leading-none">
                      {BOOK_PRICING.currentPrice}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#C6A45A]">
                    You Save {BOOK_PRICING.savings}
                  </p>
                </div>
              </div>

              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                <BuyNowButton
                  label={FINAL_PURCHASE_COPY.ctaLabel}
                  variant="gold"
                  className="w-full sm:w-auto"
                />
                <div className="text-xs sm:text-sm text-[#F5F0E5]/80 space-y-0.5">
                  <p>{FINAL_PURCHASE_COPY.trustLine}</p>
                  <p className="text-[#C6A45A] font-medium">
                    {FINAL_PURCHASE_COPY.authorLine}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#112138] text-[#F5F0E5] border-t border-white/10 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <p className="font-serif-display text-base sm:text-lg font-bold tracking-tight text-white">
                {BOOK_META.title}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#F5F0E5]/80">
                {BOOK_META.subtitle}
              </p>
              <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs font-medium tracking-wide text-[#C6A45A]">
                Author: {BOOK_META.author}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white/60 mb-2.5 sm:mb-3">
                Quick Navigation
              </p>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-[#F5F0E5]/80 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white/60 mb-2.5 sm:mb-3">
                Legal &amp; Checkout
              </p>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("privacy")}
                    className="text-[#F5F0E5]/80 hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("terms")}
                    className="text-[#F5F0E5]/80 hover:text-white transition-colors cursor-pointer"
                  >
                    Terms and Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] sm:text-xs text-[#F5F0E5]/65">
            <p>
              © {BOOK_META.copyrightYear} {BOOK_META.author}. All rights
              reserved.
            </p>
            <p>{BOOK_META.productType}</p>
          </div>
        </div>
      </footer>

      {/* Legal Notice Placeholder Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#172B49]/65 backdrop-blur-xs"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-white text-[#172B49] rounded-md p-4 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close legal notice"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 sm:w-9 sm:h-9 rounded-md flex items-center justify-center text-[#172B49]/70 hover:text-[#172B49] hover:bg-[#F5F0E5] cursor-pointer"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#347C78] pr-8">
              Legal Information Placeholder
            </p>
            <h3
              id="legal-modal-title"
              className="mt-2 font-serif-display text-xl sm:text-2xl font-bold text-[#172B49]"
            >
              {legalModal === "privacy"
                ? "Privacy Policy"
                : "Terms and Conditions"}
            </h3>
            <div className="mt-3.5 sm:mt-4 border border-dashed border-[#C6A45A] bg-[#F5F0E5]/70 p-3.5 sm:p-4 rounded-md text-xs sm:text-sm text-[#172B49]">
              {legalModal === "privacy"
                ? "[PASTE PRIVACY POLICY TEXT HERE — Outline how subscriber emails and Selar purchase notifications are handled.]"
                : "[PASTE TERMS AND CONDITIONS TEXT HERE — Outline digital e-book licensing, personal use terms, and refund policy.]"}
            </div>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="mt-5 sm:mt-6 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold bg-[#172B49] text-white rounded-md hover:bg-[#347C78] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
