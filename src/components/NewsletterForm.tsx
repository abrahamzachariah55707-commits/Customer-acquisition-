import { FormEvent, useState } from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { NEWSLETTER_INTEGRATION } from "../content/siteConfig";

interface NewsletterFormProps {
  idPrefix: string;
  compact?: boolean;
}

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "error"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "success"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm({
  idPrefix,
  compact = false,
}: NewsletterFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<SubmissionState>({ status: "idle" });

  const handleSubmit = async (e: FormEvent) => {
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

    // Honest handling when Brevo / MailerLite endpoint is not yet connected
    if (!NEWSLETTER_INTEGRATION.endpointUrl) {
      setState({
        status: "unconfigured",
        message: `Email platform integration (${NEWSLETTER_INTEGRATION.providerName}) is not connected yet. Add your form endpoint in src/content/siteConfig.ts to activate live subscriptions.`,
      });
      return;
    }

    setState({ status: "submitting" });
    try {
      const response = await fetch(NEWSLETTER_INTEGRATION.endpointUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          name: name.trim() || undefined,
          list: NEWSLETTER_INTEGRATION.listIdentifier,
        }),
      });

      if (!response.ok) {
        throw new Error("Subscription request could not be completed.");
      }

      setState({
        status: "success",
        message: "Thank you for subscribing. Please check your inbox to confirm.",
      });
      setName("");
      setEmail("");
      setConsent(false);
    } catch {
      setState({
        status: "error",
        message:
          "Unable to reach the newsletter service right now. Please try again shortly.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? "space-y-3" : "space-y-4"}
    >
      {/* Integration Status Notice (clearly labelled for developer setup, honest to visitors) */}
      {!NEWSLETTER_INTEGRATION.endpointUrl && (
        <div className="border border-dashed border-[#C6A45A] bg-[#F5F0E5]/85 px-3.5 py-2.5 rounded-md text-xs text-[#172B49]/80">
          <span className="font-semibold text-[#172B49]">
            Integration Placeholder ({NEWSLETTER_INTEGRATION.providerName}):
          </span>{" "}
          Ready to connect in{" "}
          <code className="text-[#172B49]">src/content/siteConfig.ts</code>.
        </div>
      )}

      <div
        className={
          compact
            ? "grid grid-cols-1 gap-3"
            : "grid grid-cols-1 sm:grid-cols-2 gap-3.5"
        }
      >
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-medium text-[#172B49] mb-1.5"
          >
            First Name <span className="text-[#172B49]/55">(Optional)</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="given-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#172B49]/20 rounded-md text-[#172B49] placeholder:text-[#172B49]/40 focus:outline-none focus:border-[#347C78] focus:ring-2 focus:ring-[#347C78]/20"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-medium text-[#172B49] mb-1.5"
          >
            Email Address <span className="text-[#347C78]">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@yourbusiness.com"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#172B49]/20 rounded-md text-[#172B49] placeholder:text-[#172B49]/40 focus:outline-none focus:border-[#347C78] focus:ring-2 focus:ring-[#347C78]/20"
          />
        </div>
      </div>

      {/* Consent Notice */}
      <div className="flex items-start gap-2.5 pt-1">
        <input
          id={`${idPrefix}-consent`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#172B49]/30 text-[#347C78] focus:ring-[#347C78] cursor-pointer"
        />
        <label
          htmlFor={`${idPrefix}-consent`}
          className="text-xs text-[#172B49]/75 leading-relaxed cursor-pointer"
        >
          I agree to receive practical business, marketing, and customer
          acquisition notes by email. I understand my address will be kept
          private, never sold or shared with third parties, and I can
          unsubscribe at any time via the link in any email.
        </label>
      </div>

      {/* Feedback Banner */}
      {state.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-md text-xs text-red-900"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{state.message}</span>
        </div>
      )}

      {state.status === "unconfigured" && (
        <div
          role="status"
          className="flex items-start gap-2.5 p-3 bg-[#F5F0E5] border border-[#C6A45A] rounded-md text-xs text-[#172B49]"
        >
          <Info className="w-4 h-4 text-[#347C78] shrink-0 mt-0.5" />
          <span>{state.message}</span>
        </div>
      )}

      {state.status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 p-3 bg-[#347C78]/10 border border-[#347C78]/40 rounded-md text-xs text-[#172B49]"
        >
          <CheckCircle2 className="w-4 h-4 text-[#347C78] shrink-0 mt-0.5" />
          <span>{state.message}</span>
        </div>
      )}

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={state.status === "submitting"}
          className="px-6 py-3 text-sm font-semibold text-white bg-[#347C78] hover:bg-[#172B49] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347C78]"
        >
          {state.status === "submitting" ? "Subscribing..." : "Subscribe to Notes"}
        </button>
        <p className="text-[11px] text-[#172B49]/60">
          Zero spam · Unsubscribe with one click anytime.
        </p>
      </div>
    </form>
  );
}
