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
          className="relative py-12 sm:py-16 lg:py-20 bg-[#F5F0E5] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Column: Editorial Sales Copy & CTAs */}
              <div className="lg:col-span-6 xl:col-span-7">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#347C78]">
                  {HERO_COPY.eyebrow}
                </p>

                <h1 className="mt-3 font-serif-display text-[clamp(2.15rem,4vw,3.45rem)] font-bold text-[#172B49] leading-[1.1] tracking-tight text-balance">
                  {HERO_COPY.headline}
                </h1>

                <div className="mt-6 space-y-4 text-base sm:text-[1.0625rem] text-[#172B49]/85 leading-relaxed max-w-2xl">
                  {HERO_COPY.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Hero Pricing Display */}
                <div className="mt-7 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                  <del className="text-base sm:text-lg text-[#172B49]/50 line-through tabular-nums">
                    {BOOK_PRICING.originalPrice}
                  </del>
                  <span className="font-serif-display text-3xl sm:text-[2.125rem] font-bold text-[#172B49] tracking-tight tabular-nums leading-none">
                    {BOOK_PRICING.currentPrice}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#347C78]">
                    Save {BOOK_PRICING.savings} · Instant PDF Access
                  </span>
                </div>

                {/* Primary & Secondary Action Buttons */}
                <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                  <BuyNowButton
                    label={`BUY NOW · ${HERO_COPY.primaryCta}`}
                    variant="navy"
                    className="w-full sm:w-auto"
                  />
                  <a
                    href="#whats-inside"
                    className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-[#172B49] bg-white border border-[#172B49]/20 hover:border-[#347C78] hover:text-[#347C78] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{HERO_COPY.secondaryCta}</span>
                  </a>
                </div>

                {/* Supporting Line & Audience Metadata */}
                <div className="mt-7 pt-6 border-t border-[#172B49]/12 space-y-2 max-w-2xl">
                  <p className="text-sm font-medium text-[#172B49]">
                    {HERO_COPY.supportingLine}
                  </p>
                  <p className="text-xs tracking-[0.08em] uppercase text-[#172B49]/65">
                    {HERO_COPY.audienceNote} · {BOOK_META.productType} · By{" "}
                    {BOOK_META.author}
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive 3D Book Showcase */}
              <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center">
                <BookShowcase3D />
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROBLEM SECTION */}
        <RevealSection
          id="problem"
          className="py-16 sm:py-24 bg-white border-t border-[#172B49]/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#347C78]">
                {PROBLEM_COPY.kicker}
              </p>
              <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-bold text-[#172B49] leading-tight text-balance">
                {PROBLEM_COPY.headline}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#172B49]/85 leading-relaxed">
                {PROBLEM_COPY.intro}
              </p>
              <p className="mt-4 text-sm sm:text-base font-semibold text-[#172B49]">
                {PROBLEM_COPY.leadIn}
              </p>
            </div>

            {/* 6 Customer Acquisition Challenge Cards */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {PROBLEM_COPY.points.map((point) => (
                <div
                  key={point.number}
                  className="p-6 bg-[#F5F0E5]/60 border border-[#172B49]/12 rounded-md flex flex-col justify-between"
                >
                  <div>
                    <span className="font-serif-display text-lg font-bold text-[#C6A45A] tabular-nums">
                      {point.number}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-[#172B49] leading-snug">
                      {point.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#172B49]/80 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Editorial Truth Realization Block */}
            <div className="mt-10 bg-[#172B49] text-white rounded-md p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-white leading-snug text-balance">
                    {PROBLEM_COPY.truthHeadline}
                  </h3>
                  <div className="mt-5 space-y-3.5 text-sm sm:text-base text-[#F5F0E5]/85 leading-relaxed">
                    {PROBLEM_COPY.truthParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                  <p className="mt-5 text-base font-semibold text-[#C6A45A]">
                    {PROBLEM_COPY.closingLine}
                  </p>
                </div>

                <div className="lg:col-span-4 flex lg:justify-end">
                  <BuyNowButton label="BUY NOW" variant="gold" />
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 3. SOLUTION SECTION */}
        <RevealSection
          id="solution"
          className="py-16 sm:py-24 bg-[#F5F0E5] border-t border-[#172B49]/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Sticky Intro */}
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#347C78]">
                  {SOLUTION_COPY.kicker}
                </p>
                <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-bold text-[#172B49] leading-tight text-balance">
                  {SOLUTION_COPY.headline}
                </h2>

                <div className="mt-5 space-y-4 text-sm sm:text-base text-[#172B49]/85 leading-relaxed">
                  {SOLUTION_COPY.introParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-7">
                  <BuyNowButton
                    label={`BUY NOW · ${SOLUTION_COPY.ctaLabel}`}
                    variant="teal"
                  />
                </div>
              </div>

              {/* Right 6-Pillar Strategy Breakdown */}
              <div className="lg:col-span-7 space-y-4">
                {SOLUTION_COPY.pillars.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="p-6 bg-white border border-[#172B49]/12 rounded-md flex items-start gap-4 sm:gap-5"
                  >
                    <span className="font-serif-display text-xl font-bold text-[#347C78] tabular-nums shrink-0 leading-none pt-1">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#172B49] tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#172B49]/80 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Editorial Closing Summary */}
                <div className="mt-6 p-6 sm:p-8 bg-white border border-[#C6A45A]/60 rounded-md">
                  <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#347C78]">
                    {SOLUTION_COPY.summaryHeadline}
                  </p>
                  <div className="mt-4 space-y-3 text-sm sm:text-base text-[#172B49]/85 leading-relaxed">
                    {SOLUTION_COPY.summaryParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-6">
                    <BuyNowButton label="BUY NOW" variant="navy" />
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
