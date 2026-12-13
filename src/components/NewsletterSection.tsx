import { Mail } from "lucide-react";
import { NewsletterForm } from "./NewsletterForm";
import { RevealSection } from "./RevealSection";

export function NewsletterSection() {
  return (
    <RevealSection
      id="newsletter"
      className="py-12 sm:py-20 bg-[#F5F0E5] border-t border-[#172B49]/10"
    >
      <div className="max-w-5xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#172B49]/12 rounded-md p-4 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 min-w-0">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase text-[#347C78]">
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>Practical Business Notes</span>
            </div>
            <h2 className="mt-2.5 sm:mt-3 font-serif-display text-xl min-[375px]:text-2xl sm:text-3xl font-bold text-[#172B49] leading-snug text-balance">
              Stay Ahead with Customer Acquisition Insights
            </h2>
            <p className="mt-2.5 sm:mt-3 text-[13px] sm:text-base text-[#172B49]/80 leading-relaxed">
              Subscribe voluntarily to receive practical notes on attracting
              ideal customers, handling sales enquiries, improving retention,
              and updates related to CUSTOMER ACQUISITION.
            </p>
          </div>

          <div className="lg:col-span-7">
            <NewsletterForm idPrefix="inline-newsletter" isPrimary />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
