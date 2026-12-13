import { ArrowRight } from "lucide-react";
import { SELAR_CHECKOUT_URL } from "../content/siteConfig";

interface BuyNowButtonProps {
  label?: string;
  variant?: "navy" | "gold" | "teal" | "compact";
  className?: string;
}

/**
 * Direct Selar checkout button. Always opens in the same browser tab.
 */
export function BuyNowButton({
  label = "BUY NOW",
  variant = "navy",
  className = "",
}: BuyNowButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-1.5 sm:gap-2 font-semibold tracking-wide transition-all duration-200 rounded-md text-center max-w-full whitespace-normal sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]";

  const variantClasses = {
    navy: "min-h-[42px] sm:min-h-[44px] bg-[#172B49] text-white hover:bg-[#347C78] active:scale-[0.99] px-4 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-sm shadow-sm",
    teal: "min-h-[42px] sm:min-h-[44px] bg-[#347C78] text-white hover:bg-[#172B49] active:scale-[0.99] px-4 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-sm shadow-sm",
    gold: "min-h-[44px] sm:min-h-[46px] bg-[#C6A45A] text-[#172B49] hover:bg-[#d5b56f] active:scale-[0.99] px-4 sm:px-8 py-3 sm:py-4 text-xs sm:text-base shadow-sm font-bold",
    compact:
      "min-h-[34px] sm:min-h-[40px] bg-[#172B49] text-white hover:bg-[#347C78] px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm whitespace-nowrap",
  }[variant];

  return (
    <a
      href={SELAR_CHECKOUT_URL}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
