import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BOOK_META } from "../content/siteConfig";
import { BuyNowButton } from "./BuyNowButton";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "What You'll Learn", href: "#what-youll-learn" },
  { label: "What's Inside", href: "#whats-inside" },
  { label: "About the Author", href: "#about-the-author" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? "bg-[#F5F0E5]/95 backdrop-blur-md border-[#172B49]/12 shadow-xs"
          : "bg-[#F5F0E5] border-[#172B49]/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-2.5 min-[360px]:px-4 sm:px-6 lg:px-8 h-13 sm:h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Responsive Brand Logo */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center min-w-0 shrink py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
        >
          {!logoError ? (
            <img
              src="https://i.ibb.co/hJGJP98J/taviq-logo.png"
              alt="taviq logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-6 min-[340px]:h-7 sm:h-9 md:h-10 w-auto max-w-[105px] min-[340px]:max-w-[135px] sm:max-w-[180px] md:max-w-[200px] object-contain block border-0"
            />
          ) : (
            <span className="font-serif-display text-xs min-[360px]:text-sm sm:text-lg font-bold tracking-tight text-[#172B49] truncate">
              {BOOK_META.title}
            </span>
          )}
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#172B49]/80"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#172B49] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#347C78] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          <BuyNowButton
            label="BUY NOW"
            variant="compact"
            className="hidden min-[320px]:inline-flex"
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-md text-[#172B49] hover:bg-[#172B49]/8 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden grid transition-all duration-300 ease-out bg-white border-b border-[#172B49]/10 ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none border-b-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 py-2.5 text-sm font-medium text-[#172B49] rounded-md hover:bg-[#F5F0E5] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#172B49]/10">
              <BuyNowButton label="BUY NOW" variant="navy" className="w-full" />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
