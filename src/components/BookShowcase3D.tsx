import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { BOOK_ASSETS, BOOK_META, BOOK_PRICING } from "../content/siteConfig";

interface ShowcaseSlide {
  id: "front" | "standing-open" | "back";
  label: string;
  caption: string;
  src: string;
  alt: string;
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: "standing-open",
    label: "3D & Open",
    caption: "Hardcover 3D Edition & Chapter 14 Open Spread",
    src:
      BOOK_ASSETS.standingAndOpenImage ||
      "/assets/aistudio/Gemini_Generated_Image__33__b1ff255d.jpeg",
    alt: `${BOOK_META.title} standing hardcover book and open Chapter 14 action plan pages by ${BOOK_META.author}`,
  },
  {
    id: "front",
    label: "Front Cover",
    caption: "Complete Practical Guide — Front Cover",
    src:
      BOOK_ASSETS.frontCoverImage ||
      "/assets/aistudio/Gemini_Generated_Image__34__0a598b12.jpeg",
    alt: `${BOOK_META.title}: ${BOOK_META.subtitle} front cover by ${BOOK_META.author}`,
  },
  {
    id: "back",
    label: "Back Cover",
    caption: "Key Takeaways Overview — Back Cover",
    src:
      BOOK_ASSETS.backCoverImage ||
      "/assets/aistudio/Gemini_Generated_Image_qgh34rqgh34rqgh3_33ea0fe4.jpeg",
    alt: `${BOOK_META.title} back cover overview by ${BOOK_META.author}`,
  },
];

export function BookShowcase3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mqMotion.matches);
    const onMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    mqMotion.addEventListener("change", onMotionChange);

    const mqCompact = window.matchMedia("(max-width: 639px)");
    setIsCompactViewport(mqCompact.matches);
    const onCompactChange = (e: MediaQueryListEvent) =>
      setIsCompactViewport(e.matches);
    mqCompact.addEventListener("change", onCompactChange);

    return () => {
      mqMotion.removeEventListener("change", onMotionChange);
      mqCompact.removeEventListener("change", onCompactChange);
    };
  }, []);

  useEffect(() => {
    if (!autoCycle || isHovered || reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [autoCycle, isHovered, reducedMotion]);

  const handlePrev = () => {
    setAutoCycle(false);
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setAutoCycle(false);
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const handleSelectIndex = (idx: number) => {
    setAutoCycle(false);
    setActiveIndex(idx);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 36) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isCompactViewport) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerTilt({
      x: Math.round(relY * -6 * 10) / 10,
      y: Math.round(relX * 8 * 10) / 10,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setPointerTilt({ x: 0, y: 0 });
  };

  const getRelativeSlot = (idx: number): "center" | "left" | "right" => {
    const diff = (idx - activeIndex + SLIDES.length) % SLIDES.length;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    return "left";
  };

  const activeSlide = SLIDES[activeIndex];
  const wingPercent = isCompactViewport ? 24 : 35;

  return (
    <div
      className="relative flex flex-col items-center w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Coordinated 3-Image Depth Stage */}
      <div className="book-stage relative w-full max-w-[210px] min-[260px]:max-w-[260px] min-[320px]:max-w-[320px] min-[380px]:max-w-[360px] sm:max-w-[500px] lg:max-w-[540px] h-[185px] min-[260px]:h-[225px] min-[320px]:h-[280px] min-[380px]:h-[320px] sm:h-[420px] lg:h-[465px] flex items-center justify-center overflow-hidden sm:overflow-visible touch-pan-y">
        {/* Subtle Warm Cream + Teal Ambient Backdrop Glow */}
        <div
          aria-hidden="true"
          className="absolute w-32 min-[260px]:w-36 min-[320px]:w-48 sm:w-80 h-32 min-[260px]:h-36 min-[320px]:h-48 sm:h-80 rounded-full bg-[#347C78]/10 blur-3xl pointer-events-none"
        />

        {/* Grounded Editorial Shadow Beneath Center Card */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 sm:bottom-4 w-28 min-[260px]:w-32 min-[320px]:w-44 sm:w-64 h-4 sm:h-7 rounded-full bg-[#172B49]/22 blur-xl pointer-events-none transition-transform duration-700"
        />

        {/* All Three Uploaded Book Visuals in Coordinated Motion */}
        {SLIDES.map((slide, idx) => {
          const slot = getRelativeSlot(idx);
          const isCenter = slot === "center";

          const slotTransform =
            slot === "center"
              ? `translateX(0%) scale(1) rotateX(${pointerTilt.x}deg) rotateY(${pointerTilt.y}deg) rotateZ(0deg)`
              : slot === "left"
              ? `translateX(-${wingPercent}%) scale(0.75) rotateY(10deg) rotateZ(-4deg)`
              : `translateX(${wingPercent}%) scale(0.75) rotateY(-10deg) rotateZ(4deg)`;

          return (
            <div
              key={slide.id}
              onClick={() => {
                if (!isCenter) handleSelectIndex(idx);
              }}
              role={isCenter ? undefined : "button"}
              tabIndex={isCenter ? undefined : 0}
              aria-label={isCenter ? undefined : `View ${slide.label}`}
              onKeyDown={(e) => {
                if (!isCenter && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  handleSelectIndex(idx);
                }
              }}
              style={{
                transform: slotTransform,
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className={`absolute transition-all duration-700 will-change-transform ${
                isCenter
                  ? "z-30 w-[108px] min-[260px]:w-[132px] min-[320px]:w-[172px] min-[380px]:w-[202px] sm:w-[262px] lg:w-[290px] opacity-100"
                  : "z-10 w-[94px] min-[260px]:w-[116px] min-[320px]:w-[152px] min-[380px]:w-[178px] sm:w-[238px] lg:w-[264px] opacity-55 sm:opacity-75 hover:opacity-95 cursor-pointer"
              }`}
            >
              <div
                className={
                  isCenter && !reducedMotion ? "animate-book-float" : ""
                }
              >
                <div
                  className={`relative aspect-[3/4] w-full rounded-sm overflow-hidden bg-[#F5F0E5] transition-shadow duration-700 ${
                    isCenter
                      ? "shadow-[0_18px_36px_rgba(23,43,73,0.26)] sm:shadow-[0_22px_46px_rgba(23,43,73,0.28)] ring-1 ring-[#172B49]/15"
                      : "shadow-[0_10px_22px_rgba(23,43,73,0.16)] sm:shadow-[0_14px_28px_rgba(23,43,73,0.16)] ring-1 ring-[#172B49]/10 brightness-[0.96]"
                  }`}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain select-none"
                    draggable={false}
                  />

                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C6A45A]/30"
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Caption for Active Book View & Compact Price Note */}
      <p className="mt-2 px-2 text-[11px] sm:text-xs font-medium text-[#172B49]/75 text-center">
        {activeSlide.caption}
      </p>
      <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-[#172B49]/80">
        <del className="text-[#172B49]/45 line-through tabular-nums">
          {BOOK_PRICING.originalPrice}
        </del>
        <span className="font-bold text-xs sm:text-sm text-[#172B49] tabular-nums">
          {BOOK_PRICING.currentPrice}
        </span>
        <span aria-hidden="true" className="text-[#C6A45A]">
          ·
        </span>
        <span className="text-[#347C78] font-medium">
          {BOOK_META.productType}
        </span>
      </div>

      {/* Responsive Interactive Controls & Sequence Indicators */}
      <div className="mt-3 w-full max-w-[440px] flex flex-col sm:flex-row items-center justify-center gap-2">
        <div
          role="tablist"
          aria-label="Book presentation views"
          className="grid grid-cols-1 min-[260px]:grid-cols-3 sm:inline-flex items-center p-1 bg-white border border-[#172B49]/12 rounded-md shadow-xs w-full sm:w-auto gap-0.5"
        >
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectIndex(idx)}
                className={`min-h-[36px] sm:min-h-[38px] px-1.5 sm:px-3 py-1.5 text-[10px] min-[360px]:text-[11px] sm:text-xs font-medium rounded-sm transition-colors text-center leading-tight min-[360px]:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78] ${
                  isActive
                    ? "bg-[#172B49] text-white"
                    : "text-[#172B49]/75 hover:text-[#172B49] hover:bg-[#F5F0E5]/70"
                }`}
              >
                {slide.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous book view"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 text-[#172B49]/75 hover:text-[#172B49] bg-white border border-[#172B49]/12 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setAutoCycle((prev) => !prev)}
            aria-label={
              autoCycle
                ? "Pause automatic book showcase sequence"
                : "Resume automatic book showcase sequence"
            }
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-9 sm:h-10 text-[11px] sm:text-xs font-medium text-[#172B49]/75 hover:text-[#172B49] bg-white border border-[#172B49]/12 rounded-md transition-colors whitespace-normal min-[240px]:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
          >
            {autoCycle && !reducedMotion ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#347C78]" />
                <span>Auto</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#347C78]" />
                <span>Paused</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next book view"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 text-[#172B49]/75 hover:text-[#172B49] bg-white border border-[#172B49]/12 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
