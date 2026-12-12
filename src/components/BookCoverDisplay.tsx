import { BOOK_ASSETS, BOOK_META } from "../content/siteConfig";

interface CoverFaceProps {
  side: "front" | "back";
  className?: string;
  compact?: boolean;
}

/**
 * Renders the user's actual cover image when configured in `BOOK_ASSETS`,
 * or a clearly labelled, editorial-grade placeholder ready for replacement.
 */
export function BookCoverDisplay({
  side,
  className = "",
  compact = false,
}: CoverFaceProps) {
  const imageSrc =
    side === "front" ? BOOK_ASSETS.frontCoverImage : BOOK_ASSETS.backCoverImage;

  if (imageSrc) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#F5F0E5] ${className}`}
      >
        <img
          src={imageSrc}
          alt={
            side === "front"
              ? `${BOOK_META.title} — ${BOOK_META.subtitle} front book cover by ${BOOK_META.author}`
              : `${BOOK_META.title} back book cover by ${BOOK_META.author}`
          }
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  if (side === "front") {
    return (
      <div
        className={`relative w-full h-full flex flex-col justify-between bg-[#172B49] text-white select-none overflow-hidden ${
          compact ? "p-5" : "p-6 sm:p-8"
        } ${className}`}
      >
        {/* Subtle editorial geometric framing */}
        <div
          aria-hidden="true"
          className="absolute inset-3 border border-[#C6A45A]/35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-36 h-36 bg-[#347C78]/20 rounded-bl-full pointer-events-none"
        />

        {/* Top Placeholder Label + Edition Line */}
        <div className="relative z-10 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] uppercase text-[#C6A45A] font-medium">
            <span>{BOOK_META.productType}</span>
            <span>Guide</span>
          </div>
          <div className="h-px w-10 bg-[#C6A45A]" />
        </div>

        {/* Exact Book Title & Subtitle */}
        <div className="relative z-10 my-auto py-3">
          <p className="text-[10px] tracking-[0.18em] uppercase text-[#F5F0E5]/70 mb-2">
            Practical Business Growth
          </p>
          <h3
            className={`font-serif-display font-bold tracking-tight text-white leading-[1.06] ${
              compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-[1.95rem]"
            }`}
          >
            CUSTOMER
            <br />
            ACQUISITION
          </h3>
          <p
            className={`mt-3 text-[#F5F0E5]/85 leading-snug ${
              compact ? "text-xs" : "text-xs sm:text-sm"
            }`}
          >
            {BOOK_META.subtitle}
          </p>

          {/* Clearly labelled asset drop-in notice */}
          <div className="mt-4 border border-dashed border-[#C6A45A]/60 bg-[#102038]/85 px-3 py-2 text-left">
            <p className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#C6A45A]">
              Front Cover Image Placeholder
            </p>
            <p className="text-[10px] text-[#F5F0E5]/75 leading-tight mt-0.5">
              Set <code className="text-white">frontCoverImage</code> in{" "}
              <code className="text-white">siteConfig.ts</code>
            </p>
          </div>
        </div>

        {/* Author Footer */}
        <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between gap-2">
          <div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-[#F5F0E5]/60">
              Written By
            </p>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-white">
              {BOOK_META.author.toUpperCase()}
            </p>
          </div>
          <span className="text-[10px] tracking-[0.14em] uppercase text-[#347C78] font-semibold bg-[#F5F0E5] px-2 py-0.5">
            PDF
          </span>
        </div>
      </div>
    );
  }

  // Back Cover Placeholder
  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between bg-[#13243E] text-white select-none overflow-hidden ${
        compact ? "p-5" : "p-6 sm:p-8"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-3 border border-[#C6A45A]/30 pointer-events-none"
      />

      <div className="relative z-10">
        <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#C6A45A]">
          {BOOK_META.title}
        </p>
        <p className="text-xs text-[#F5F0E5]/80 mt-1">{BOOK_META.subtitle}</p>
        <div className="h-px w-full bg-white/15 mt-3" />
      </div>

      <div className="relative z-10 my-auto space-y-3">
        <p className="text-xs leading-relaxed text-[#F5F0E5]/85">
          A clear, structured guide covering customer discovery, trust
          building, digital and referral channels, enquiry conversion,
          retention, and a 30-day implementation plan.
        </p>

        <div className="border border-dashed border-[#C6A45A]/60 bg-[#0D1A2E]/90 px-3 py-2.5">
          <p className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#C6A45A]">
            Back Cover Image Placeholder
          </p>
          <p className="text-[10px] text-[#F5F0E5]/75 leading-tight mt-0.5">
            Set <code className="text-white">backCoverImage</code> in{" "}
            <code className="text-white">siteConfig.ts</code>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 text-[10px] text-[#F5F0E5]/75">
          <div className="border border-white/10 px-2 py-1.5">14 Chapters</div>
          <div className="border border-white/10 px-2 py-1.5">
            9 Practical Tools
          </div>
        </div>
      </div>

      <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between text-[10px] text-[#F5F0E5]/70">
        <span>{BOOK_META.author}</span>
        <span>30-Day Action Plan</span>
      </div>
    </div>
  );
}
