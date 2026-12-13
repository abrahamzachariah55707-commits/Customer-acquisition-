import { BookOpen } from "lucide-react";
import { BookShowcase3D } from "./components/BookShowcase3D";
import { BuyNowButton } from "./components/BuyNowButton";
import { CurriculumSection } from "./components/CurriculumSection";
import { FaqSection } from "./components/FaqSection";
import { FinalPurchaseAndFooter } from "./components/FinalPurchaseAndFooter";
import { FloatingMobileCta } from "./components/FloatingMobileCta";
import { Navbar } from "./components/Navbar";
import { NewsletterPopup } from "./components/NewsletterPopup";
import { NewsletterSection } from "./components/NewsletterSection";
import { RevealSection } from "./components/RevealSection";
import {
  AudienceSection,
  AuthorSection,
  BenefitsSection,
  ToolkitSection,
} from "./components/ToolkitAndAudienceSections";
import { HERO_COPY, PROBLEM_COPY, SOLUTION_COPY } from "./content/bookData";
import { BOOK_META, BOOK_PRICING } from "./content/siteConfig";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#172B49] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative py-8 sm:py-14 lg:py-20 bg-[#F5F0E5] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Editorial Sales Copy & CTAs */}
              <div className="lg:col-span-6 xl:col-span-7 min-w-0">
                <p className="text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase text-[#347C78]">
                  {HERO_COPY.eyebrow}
                </p>

                <h1 className="mt-2.5 sm:mt-3 font-serif-display text-[clamp(1.375rem,4.5vw,3.35rem)] font-bold text-[#172B49] leading-[1.14] tracking-tight text-balance">
                  {HERO_COPY.headline}
                </h1>

                <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-[13px] min-[375px]:text-sm sm:text-[1.03125rem] text-[#172B49]/85 leading-relaxed max-w-2xl">
                  {HERO_COPY.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Hero Pricing Display */}
                <div className="mt-5 sm:mt-7 flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5 gap-y-1">
                  <del className="text-sm sm:text-lg text-[#172B49]/50 line-through tabular-nums">
                    {BOOK_PRICING.originalPrice}
                  </del>
                  <span className="font-serif-display text-2xl sm:text-[2.125rem] font-bold text-[#172B49] tracking-tight tabular-nums leading-none">
                    {BOOK_PRICING.currentPrice}
                  </span>
                  <span className="text-[11px] sm:text-sm font-semibold text-[#347C78]">
                    Save {BOOK_PRICING.savings} · Instant PDF Access
                  </span>
                </div>

                {/* Primary & Secondary Action Buttons */}
                <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <BuyNowButton
                    label={`BUY NOW · ${HERO_COPY.primaryCta}`}
                    variant="navy"
                    className="w-full sm:w-auto"
                  />
                  <a
                    href="#whats-inside"
                    className="min-h-[42px] sm:min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-[#172B49] bg-white border border-[#172B49]/20 hover:border-[#347C78] hover:text-[#347C78] rounded-md transition-colors text-center whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{HERO_COPY.secondaryCta}</span>
                  </a>
                </div>

                {/* Supporting Line & Audience Metadata */}
                <div className="mt-5 sm:mt-7 pt-5 sm:pt-6 border-t border-[#172B49]/12 space-y-1.5 sm:space-y-2 max-w-2xl">
                  <p className="text-xs sm:text-sm font-medium text-[#172B49]">
                    {HERO_COPY.supportingLine}
                  </p>
                  <p className="text-[10px] sm:text-xs tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[#172B49]/65 leading-relaxed">
                    {HERO_COPY.audienceNote} · {BOOK_META.productType} · By{" "}
                    {BOOK_META.author}
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive 3D Book Showcase */}
              <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center min-w-0 w-full">
                <BookShowcase3D />
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROBLEM SECTION */}
        <RevealSection
          id="problem"
          className="py-12 sm:py-20 lg:py-24 bg-white border-t border-[#172B49]/10"
        >
          <div className="max-w-7xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase text-[#347C78]">
                {PROBLEM_COPY.kicker}
              </p>
              <h2 className="mt-2.5 sm:mt-3 font-serif-display text-xl min-[375px]:text-2xl sm:text-3xl lg:text-4xl font-bold text-[#172B49] leading-tight text-balance">
                {PROBLEM_COPY.headline}
              </h2>
              <p className="mt-3.5 sm:mt-5 text-[13px] min-[375px]:text-sm sm:text-base lg:text-lg text-[#172B49]/85 leading-relaxed">
                {PROBLEM_COPY.intro}
              </p>
              <p className="mt-3 sm:mt-4 text-xs sm:text-base font-semibold text-[#172B49]">
                {PROBLEM_COPY.leadIn}
              </p>
            </div>

            {/* 6 Customer Acquisition Challenge Cards */}
            <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
              {PROBLEM_COPY.points.map((point) => (
                <div
                  key={point.number}
                  className="p-4 sm:p-6 bg-[#F5F0E5]/60 border border-[#172B49]/12 rounded-md flex flex-col justify-between"
                >
                  <div>
                    <span className="font-serif-display text-base sm:text-lg font-bold text-[#C6A45A] tabular-nums">
                      {point.number}
                    </span>
                    <h3 className="mt-2 sm:mt-3 text-sm min-[375px]:text-base sm:text-lg font-semibold text-[#172B49] leading-snug">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-[13px] sm:text-sm text-[#172B49]/80 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Editorial Truth Realization Block */}
            <div className="mt-8 sm:mt-10 bg-[#172B49] text-white rounded-md p-5 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                <div className="lg:col-span-8">
                  <h3 className="font-serif-display text-lg min-[375px]:text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug text-balance">
                    {PROBLEM_COPY.truthHeadline}
                  </h3>
                  <div className="mt-4 sm:mt-5 space-y-3 text-[13px] sm:text-base text-[#F5F0E5]/85 leading-relaxed">
                    {PROBLEM_COPY.truthParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                  <p className="mt-4 sm:mt-5 text-sm sm:text-base font-semibold text-[#C6A45A]">
                    {PROBLEM_COPY.closingLine}
                  </p>
                </div>

                <div className="lg:col-span-4 flex lg:justify-end">
                  <BuyNowButton
                    label="BUY NOW"
                    variant="gold"
                    className="w-full sm:w-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 3. SOLUTION SECTION */}
        <RevealSection
          id="solution"
          className="py-12 sm:py-20 lg:py-24 bg-[#F5F0E5] border-t border-[#172B49]/10"
        >
          <div className="max-w-7xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Sticky Intro */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 min-w-0">
                <p className="text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase text-[#347C78]">
                  {SOLUTION_COPY.kicker}
                </p>
                <h2 className="mt-2.5 sm:mt-3 font-serif-display text-xl min-[375px]:text-2xl sm:text-3xl lg:text-4xl font-bold text-[#172B49] leading-tight text-balance">
                  {SOLUTION_COPY.headline}
                </h2>

                <div className="mt-4 sm:mt-5 space-y-3 sm:space-y-4 text-[13px] min-[375px]:text-sm sm:text-base text-[#172B49]/85 leading-relaxed">
                  {SOLUTION_COPY.introParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 sm:mt-7">
                  <BuyNowButton
                    label={`BUY NOW · ${SOLUTION_COPY.ctaLabel}`}
                    variant="teal"
                    className="w-full sm:w-auto"
                  />
                </div>
              </div>

              {/* Right 6-Pillar Strategy Breakdown */}
              <div className="lg:col-span-7 space-y-3.5 sm:space-y-4 min-w-0">
                {SOLUTION_COPY.pillars.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="p-4 sm:p-6 bg-white border border-[#172B49]/12 rounded-md flex items-start gap-3 sm:gap-5"
                  >
                    <span className="font-serif-display text-lg sm:text-xl font-bold text-[#347C78] tabular-nums shrink-0 leading-none pt-0.5 sm:pt-1">
                      {pillar.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base lg:text-lg font-bold text-[#172B49] tracking-tight leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-sm lg:text-base text-[#172B49]/80 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Editorial Closing Summary */}
                <div className="mt-5 sm:mt-6 p-5 sm:p-8 bg-white border border-[#C6A45A]/60 rounded-md">
                  <p className="text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.15em] uppercase text-[#347C78]">
                    {SOLUTION_COPY.summaryHeadline}
                  </p>
                  <div className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3 text-[13px] sm:text-sm lg:text-base text-[#172B49]/85 leading-relaxed">
                    {SOLUTION_COPY.summaryParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-5 sm:mt-6">
                    <BuyNowButton
                      label="BUY NOW"
                      variant="navy"
                      className="w-full sm:w-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 4. WHAT YOU WILL LEARN (14 Interactive Chapters) */}
        <CurriculumSection />

        {/* 5. BENEFITS SECTION */}
        <BenefitsSection />

        {/* 6. PRACTICAL RESOURCE TOOLKIT & 30-DAY ACTION PLAN */}
        <ToolkitSection />

        {/* 7. WHO THIS BOOK IS FOR */}
        <AudienceSection />

        {/* 8. ABOUT THE AUTHOR */}
        <AuthorSection />

        {/* 9. FREQUENTLY ASKED QUESTIONS */}
        <FaqSection />

        {/* 10. NEWSLETTER SUBSCRIPTION */}
        <NewsletterSection />

        {/* 11. FINAL PURCHASE SECTION & FOOTER */}
        <FinalPurchaseAndFooter />
      </main>

      {/* Mobile Floating Purchase Bar */}
      <FloatingMobileCta />

      {/* Tasteful Dwell / Exit-Intent Newsletter Popup */}
      <NewsletterPopup />
    </div>
  );
}
