import { FormEvent, useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { MAILCHIMP_CONFIG } from "../content/siteConfig";

interface NewsletterFormProps {
  idPrefix: string;
  compact?: boolean;
  isPrimary?: boolean;
}

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "error"; message: string }
  | { status: "success"; message: string };

interface MailchimpJsonpResponse {
  result: "success" | "error";
  msg?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeMailchimpMessage(rawMsg?: string): string {
  if (!rawMsg) return "";
  const plainText = rawMsg
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return plainText.replace(/^\d+\s*-\s*/, "");
}

export function NewsletterForm({
  idPrefix,
  compact = false,
  isPrimary = false,
}: NewsletterFormProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<SubmissionState>({ status: "idle" });

  const formRef = useRef<HTMLFormElement | null>(null);
  const activeCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (activeCleanupRef.current) {
        activeCleanupRef.current();
      }
    };
  }, []);

  const formId = isPrimary
    ? "mc-embedded-subscribe-form"
    : `${idPrefix}-mc-form`;
  const emailInputId = isPrimary ? "mce-EMAIL" : `${idPrefix}-mce-EMAIL`;
  const firstNameInputId = isPrimary ? "mce-FNAME" : `${idPrefix}-mce-FNAME`;
  const submitButtonId = isPrimary
    ? "mc-embedded-subscribe"
    : `${idPrefix}-mc-subscribe`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setState({
        status: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (!consent) {
      setState({
        status: "error",
        message:
          "Please confirm your consent to receive email updates before subscribing.",
      });
      return;
    }

    if (activeCleanupRef.current) {
      activeCleanupRef.current();
    }

    setState({ status: "submitting" });

    const callbackName = `mcCallback_${Date.now()}_${Math.floor(
      Math.random() * 100000
    )}`;
    const win = window as unknown as Record<string, unknown>;
    let scriptEl: HTMLScriptElement | null = null;
    let settled = false;

    const cleanup = () => {
      window.clearTimeout(timeoutId);
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
      delete win[callbackName];
      activeCleanupRef.current = null;
    };

    const fallbackToStandardPost = () => {
      if (settled) return;
      settled = true;
      cleanup();
      if (formRef.current) {
        formRef.current.submit();
        setState({
          status: "idle",
        });
      } else {
        setState({
          status: "error",
          message:
            "Unable to confirm your subscription right now. Please try again shortly.",
        });
      }
    };

    const timeoutId = window.setTimeout(fallbackToStandardPost, 10000);

    win[callbackName] = (response: MailchimpJsonpResponse) => {
      if (settled) return;
      settled = true;
      cleanup();

      const cleanMessage = sanitizeMailchimpMessage(response?.msg);

      if (response?.result === "success") {
        setState({
          status: "success",
          message:
            cleanMessage ||
            "Thank you for subscribing. Please check your email to confirm.",
        });
        setFirstName("");
        setEmail("");
        setConsent(false);
      } else {
        setState({
          status: "error",
          message:
            cleanMessage ||
            "Your subscription could not be completed. Please check your email address and try again.",
        });
      }
    };

    activeCleanupRef.current = cleanup;

    const params = new URLSearchParams({
      u: MAILCHIMP_CONFIG.u,
      id: MAILCHIMP_CONFIG.id,
      f_id: MAILCHIMP_CONFIG.fId,
      EMAIL: trimmedEmail,
      FNAME: firstName.trim(),
      [MAILCHIMP_CONFIG.honeypotFieldName]: honeypot,
      subscribe: "Subscribe",
      c: callbackName,
    });

    scriptEl = document.createElement("script");
    scriptEl.src = `${MAILCHIMP_CONFIG.postJsonUrl}?${params.toString()}`;
    scriptEl.async = true;
    scriptEl.onerror = fallbackToStandardPost;
    document.body.appendChild(scriptEl);
  };

  return (
    <form
      ref={formRef}
      action={MAILCHIMP_CONFIG.postUrl}
      method="post"
      id={formId}
      name="mc-embedded-subscribe-form"
      target="_blank"
      onSubmit={handleSubmit}
      noValidate
      className={compact ? "space-y-3" : "space-y-4"}
    >
      <div
        className={
          compact
            ? "grid grid-cols-1 gap-2.5 sm:gap-3"
            : "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5"
        }
      >
        <div>
          <label
            htmlFor={emailInputId}
            className="block text-[11px] sm:text-xs font-medium text-[#172B49] mb-1 sm:mb-1.5"
          >
            Email Address <span className="text-[#347C78]">*</span>
          </label>
          <input
            id={emailInputId}
            name="EMAIL"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@yourbusiness.com"
            className="required email w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-[#172B49]/20 rounded-md text-[#172B49] placeholder:text-[#172B49]/40 focus:outline-none focus:border-[#347C78] focus:ring-2 focus:ring-[#347C78]/20"
          />
        </div>

        <div>
          <label
            htmlFor={firstNameInputId}
            className="block text-[11px] sm:text-xs font-medium text-[#172B49] mb-1 sm:mb-1.5"
          >
            First Name <span className="text-[#172B49]/55">(Optional)</span>
          </label>
          <input
            id={firstNameInputId}
            name="FNAME"
            type="text"
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Your first name"
            className="text w-full px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-[#172B49]/20 rounded-md text-[#172B49] placeholder:text-[#172B49]/40 focus:outline-none focus:border-[#347C78] focus:ring-2 focus:ring-[#347C78]/20"
          />
        </div>
      </div>

      {/* Mailchimp Bot-Protection Honeypot Field (preserved verbatim) */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-5000px" }}
      >
        <input
          type="text"
          name={MAILCHIMP_CONFIG.honeypotFieldName}
          tabIndex={-1}
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Consent Notice */}
      <div className="flex items-start gap-2 sm:gap-2.5 pt-1">
        <input
          id={`${idPrefix}-consent`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#172B49]/30 text-[#347C78] focus:ring-[#347C78] cursor-pointer"
        />
        <label
          htmlFor={`${idPrefix}-consent`}
          className="text-[11px] sm:text-xs text-[#172B49]/75 leading-relaxed cursor-pointer"
        >
          I agree to receive practical business, marketing, and customer
          acquisition notes by email. I understand my address will be kept
          private, never sold or shared with third parties, and I can
          unsubscribe at any time via the link in any email.
        </label>
      </div>

      {/* Mailchimp Confirmed Response Feedback */}
      {state.status === "error" && (
        <div
          id={isPrimary ? "mce-error-response" : undefined}
          role="alert"
          className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-md text-xs sm:text-sm text-red-900"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{state.message}</span>
        </div>
      )}

      {state.status === "success" && (
        <div
          id={isPrimary ? "mce-success-response" : undefined}
          role="status"
          className="flex items-start gap-2.5 p-3 bg-[#347C78]/10 border border-[#347C78]/40 rounded-md text-xs sm:text-sm text-[#172B49]"
        >
          <CheckCircle2 className="w-4 h-4 text-[#347C78] shrink-0 mt-0.5" />
          <span>{state.message}</span>
        </div>
      )}

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <button
          type="submit"
          name="subscribe"
          id={submitButtonId}
          disabled={state.status === "submitting"}
          className="min-h-[42px] sm:min-h-[44px] w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-[#172B49] hover:bg-[#347C78] disabled:opacity-60 rounded-md transition-colors whitespace-normal min-[260px]:whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
        >
          {state.status === "submitting" ? "Subscribing..." : "Subscribe"}
        </button>
        <p className="text-[10px] sm:text-[11px] text-[#172B49]/60">
          Zero spam · Unsubscribe with one click anytime.
        </p>
      </div>
    </form>
  );
}
