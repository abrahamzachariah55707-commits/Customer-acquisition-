import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { NewsletterForm } from "./NewsletterForm";

const SESSION_KEY = "ca_newsletter_popup_shown";

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // Ignore storage access errors in restricted frames
    }

    let triggered = false;
    const mountTime = Date.now();

    const triggerPopup = () => {
      if (triggered) return;
      // Do not interrupt if user is actively typing in any input or textarea
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === "input" || activeTag === "textarea") return;

      triggered = true;
      setOpen(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore
      }
    };

    // Reasonable dwell timer (22 seconds)
    const dwellTimer = window.setTimeout(triggerPopup, 22000);

    // Desktop exit-intent after at least 10s dwell
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 8 && Date.now() - mountTime >= 10000) {
        triggerPopup();
      }
    };

    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.clearTimeout(dwellTimer);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="newsletter-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172B49]/60 backdrop-blur-xs"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-white border border-[#172B49]/15 rounded-md shadow-xl p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close newsletter popup"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 rounded-md flex items-center justify-center text-[#172B49]/70 hover:text-[#172B49] hover:bg-[#F5F0E5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.15em] uppercase text-[#347C78]">
          Free Practical Updates
        </p>
        <h3
          id="newsletter-popup-title"
          className="mt-1.5 sm:mt-2 font-serif-display text-lg sm:text-2xl font-bold text-[#172B49] leading-snug pr-8"
        >
          Get Practical Customer Acquisition Insights by Email
        </h3>
        <p className="mt-2 text-[13px] sm:text-sm text-[#172B49]/75 leading-relaxed mb-4 sm:mb-5">
          Join the list for thoughtful marketing, customer conversion, and
          retention tips. Unsubscribe anytime.
        </p>

        <NewsletterForm idPrefix="popup-newsletter" compact />
      </div>
    </div>
  );
}
