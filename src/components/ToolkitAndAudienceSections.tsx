import {
  CalendarCheck,
  CheckSquare,
  ClipboardList,
  Compass,
  FileSpreadsheet,
  FileText,
  Layers,
  MessageSquareText,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import {
  AUDIENCE_COPY,
  AUTHOR_COPY,
  BENEFITS_COPY,
  TOOLKIT_COPY,
} from "../content/bookData";
import { BOOK_ASSETS, BOOK_META, BOOK_PRICING } from "../content/siteConfig";
import { BuyNowButton } from "./BuyNowButton";
import { RevealSection } from "./RevealSection";

const TOOLKIT_ICONS = [
  UserCheck,
  Layers,
  CalendarCheck,
  ClipboardList,
  MessageSquareText,
  FileText,
  TrendingUp,
  FileSpreadsheet,
  CheckSquare,
];

export function BenefitsSection() {
  return (
    <RevealSection className="py-16 sm:py-24 bg-white border-t border-[#172B49]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#347C78]">
              {BENEFITS_COPY.kicker}
            </p>
            <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-bold text-[#172B49] leading-tight text-balance">
              {BENEFITS_COPY.headline}
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#172B49]/85 leading-relaxed">
              {BENEFITS_COPY.introParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-5 text-sm sm:text-base font-semibold text-[#172B49]">
              {BENEFITS_COPY.leadIn}
            </p>

            <div className="mt-7 pt-6 border-t border-[#172B49]/10">
              <p className="text-sm text-[#172B49]/80 leading-relaxed mb-5">
                {BENEFITS_COPY.closingNote}
              </p>
              <BuyNowButton
                label={`BUY NOW · ${BENEFITS_COPY.ctaLabel}`}
                variant="navy"
              />
            </div>
          </div>

          {/* Right 7 Practical Benefit Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {BENEFITS_COPY.cards.map((item, idx) => (
              <div
                key={item.number}
                className={`p-6 bg-[#F5F0E5]/55 border border-[#172B49]/12 rounded-md flex flex-col justify-between ${
                  idx === BENEFITS_COPY.cards.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-serif-display text-lg font-bold text-[#C6A45A] tabular-nums">
                      {item.number}
                    </span>
                    <Compass
                      className="w-4 h-4 text-[#347C78]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-[#172B49] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#172B49]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Post-Benefits Value & Pricing Highlight */}
        <div className="mt-10 bg-[#F5F0E5] border border-[#172B49]/15 rounded-md p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#347C78]">
              Complete Digital E-book Package
            </p>
            <h3 className="mt-1.5 font-serif-display text-xl sm:text-2xl font-bold text-[#172B49]">
              14 Chapters, 9 Practical Resources &amp; 30-Day Action Plan
            </h3>
            <p className="mt-1.5 text-sm text-[#172B49]/80">
              One-time payment via Selar with immediate PDF download and no hidden fees.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 shrink-0">
            <div className="flex flex-col sm:items-end">
              <div className="flex items-baseline gap-2.5">
                <del className="text-base text-[#172B49]/50 line-through tabular-nums">
                  {BOOK_PRICING.originalPrice}
                </del>
                <span className="font-serif-display text-3xl font-bold text-[#172B49] tabular-nums leading-none">
                  {BOOK_PRICING.currentPrice}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-[#347C78]">
                You Save {BOOK_PRICING.savings}
              </p>
            </div>

            <BuyNowButton label="BUY NOW" variant="navy" />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export function ToolkitSection() {
  return (
    <RevealSection
      id="whats-inside"
      className="py-16 sm:py-24 bg-[#F5F0E5] border-t border-[#172B49]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#347C78]">
            {TOOLKIT_COPY.kicker}
          </p>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-bold text-[#172B49] leading-tight text-balance">
            {TOOLKIT_COPY.headline}
          </h2>
          <div className="mt-4 space-y-3 text-base text-[#172B49]/85 leading-relaxed">
            {TOOLKIT_COPY.introParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-5 text-sm sm:text-base font-semibold text-[#172B49]">
            {TOOLKIT_COPY.leadIn}
          </p>
        </div>

        {/* 9 Practical Toolkit Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TOOLKIT_COPY.resources.map((resource, index) => {
            const IconComponent = TOOLKIT_ICONS[index] || FileText;
            return (
              <div
                key={resource.number}
                className={`bg-white border border-[#172B49]/12 rounded-md p-6 flex flex-col justify-between hover:border-[#347C78]/50 transition-colors ${
                  index === TOOLKIT_COPY.resources.length - 1
                    ? "sm:col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#172B49]/60 mb-4">
                    <span className="font-semibold text-[#347C78] tabular-nums">
                      {resource.number} · {resource.formatLabel}
                    </span>
                    <IconComponent
                      className="w-4 h-4 text-[#C6A45A]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#172B49] leading-snug">
                    {resource.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#172B49]/80 leading-relaxed">
                    {resource.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlighted 30-Day Customer Acquisition Action Plan Spotlight */}
        <div className="mt-8 bg-[#172B49] text-white rounded-md p-6 sm:p-8 lg:p-10 border border-[#C6A45A]/30">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C6A45A]">
                {TOOLKIT_COPY.actionPlanHighlight.kicker}
              </p>
              <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                {TOOLKIT_COPY.actionPlanHighlight.title}
              </h3>
              <div className="mt-3 space-y-2.5 text-sm sm:text-base text-[#F5F0E5]/85 leading-relaxed">
                {TOOLKIT_COPY.actionPlanHighlight.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
            <BuyNowButton
              label={`BUY NOW · ${TOOLKIT_COPY.actionPlanHighlight.ctaLabel}`}
              variant="gold"
            />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export function AudienceSection() {
  return (
    <RevealSection className="py-16 sm:py-24 bg-white border-t border-[#172B49]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#347C78]">
            {AUDIENCE_COPY.kicker}
          </p>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-bold text-[#172B49] leading-tight text-balance">
            {AUDIENCE_COPY.headline}
          </h2>
          <div className="mt-4 space-y-3 text-base text-[#172B49]/85 leading-relaxed">
            {AUDIENCE_COPY.introParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-5 text-sm sm:text-base font-semibold text-[#172B49]">
            {AUDIENCE_COPY.leadIn}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {AUDIENCE_COPY.groups.map((group, idx) => (
            <div
              key={group.title}
              className="p-6 bg-[#F5F0E5]/50 border border-[#172B49]/12 rounded-md"
            >
              <p className="text-xs font-semibold text-[#347C78] tabular-nums mb-2">
                {String(idx + 1).padStart(2, "0")}
              </p>
              <h3 className="text-base sm:text-lg font-bold text-[#172B49] tracking-tight">
                {group.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#172B49]/80 leading-relaxed">
                {group.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-8 border-t border-[#172B49]/10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#347C78]">
              {AUDIENCE_COPY.closingHeadline}
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#172B49]/85 leading-relaxed">
              {AUDIENCE_COPY.closingNote}
            </p>
          </div>
          <BuyNowButton
            label={`BUY NOW · ${AUDIENCE_COPY.ctaLabel}`}
            variant="navy"
          />
        </div>
      </div>
    </RevealSection>
  );
}

export function AuthorSection() {
  return (
    <RevealSection
      id="about-the-author"
      className="py-16 sm:py-24 bg-[#F5F0E5] border-t border-[#172B49]/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#172B49]/12 rounded-md p-6 sm:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Author Photograph Frame / Clearly Labelled Placeholder */}
          <div className="md:col-span-5">
            <div className="aspect-[4/5] w-full max-w-[320px] mx-auto bg-[#F5F0E5] border border-[#172B49]/15 rounded-md overflow-hidden flex items-center justify-center">
              {BOOK_ASSETS.authorPhotoImage ? (
                <img
                  src={BOOK_ASSETS.authorPhotoImage}
                  alt={`${BOOK_META.author}, author of ${BOOK_META.title}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center border-2 border-dashed border-[#C6A45A]/70 m-3 rounded-sm bg-[#F5F0E5]/70">
                  <div className="w-16 h-16 rounded-full bg-[#172B49]/10 flex items-center justify-center mb-4">
                    <span className="font-serif-display text-xl font-bold text-[#172B49]">
                      AZ
                    </span>
                  </div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#347C78]">
                    Author Photograph Placeholder
                  </p>
                  <p className="mt-2 text-xs text-[#172B49]/70 leading-relaxed">
                    Replace by setting{" "}
                    <code className="text-[#172B49] font-medium">
                      authorPhotoImage
                    </code>{" "}
                    in{" "}
                    <code className="text-[#172B49] font-medium">
                      src/content/siteConfig.ts
                    </code>
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Author Biography Editorial Area */}
          <div className="md:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#347C78]">
              {AUTHOR_COPY.kicker}
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#172B49]">
              {AUTHOR_COPY.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#172B49]/65">
              {AUTHOR_COPY.roleLabel}
            </p>

            <div className="h-px w-14 bg-[#C6A45A] my-6" />

            <div className="space-y-4 text-sm sm:text-base text-[#172B49]/85 leading-relaxed">
              {AUTHOR_COPY.biographyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
