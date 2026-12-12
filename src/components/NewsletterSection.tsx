import { Mail } from "lucide-react";
import { NewsletterForm } from "./NewsletterForm";
import { RevealSection } from "./RevealSection";

export function NewsletterSection() {
  return (
    <RevealSection
      id="newsletter"
      className="py-16 sm:py-20 bg-[#F5F0E5] border-t border-[#172B49]/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#172B49]/12 rounded-md p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#347C78]">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Practical Business Notes</span>
            </div>
            <h2 className="mt-3 font-serif-display text-2xl sm:text-3xl font-bold text-[#172B49] leading-snug text-balance">
              Receive Customer Acquisition Insights Directly in Your Inbox
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#172B49]/80 leading-relaxed">
              Subscribe voluntarily to receive practical notes on attracting
              ideal customers, handling sales enquiries, improving retention,
              and updates related to CUSTOMER ACQUISITION.
            </p>
          </div>

          <div className="lg:col-span-7">
            <NewsletterForm idPrefix="inline-newsletter" />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
