"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { z } from "zod/v4";
import { ArrowUpRight, Loader2, PhoneCall, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTurnstile } from "@/lib/use-turnstile";
import { forgetIdempotencyKey, idempotencyKeyFor } from "@/lib/idempotency-key";
import { revealFormTarget } from "@/lib/form-navigation";
import { cn } from "@/lib/utils";
import { localePath } from "@/lib/i18n";
import { track, trackConversion } from "@/lib/measurement/gateway";
import { firstTouchHeaders } from "@/lib/measurement/attribution";
import { failureOfStatus, formTiming } from "@/lib/form-analytics";
import { readEnquiryPrefill } from "@/lib/prefill";
import { TURNSTILE_SCRIPT_URL } from "@/lib/turnstile";
import { contactFieldSchema, HEADCOUNT_BAND_OPTIONS, type ContactFormData } from "@/lib/contact-contract";
import { CALLBACK_WINDOW, crewPrefill } from "@/lib/crew-request";
import { noteAudience } from "@/context/runtime";
import { FieldError, field, referringPath } from "./contact-form";
import { useContactMode } from "./contact-mode";

/**
 * The short way to ask for a crew (10 Nov 2026): a name, the company, a
 * phone and the number of workers, and we phone back. For a buyer who will
 * not fill in the requirement. On the page it is one button; the four
 * fields open in a dialog, so the page shows one form (owner direction,
 * 10 Nov 2026: with both forms open the page was all inputs).
 * It is a business enquiry like the long form
 * (/api/contact, requestType "callback", contract 1.4.0): the same staff
 * email, case ID and Twenty record; the rest is asked on the call.
 *
 * The company is asked here too (the contract leaves it optional): it keeps
 * job seekers off a form that ends in a phone call.
 */

type Values = { name: string; company: string; phone: string; headcountBand: string };
type Field = keyof Values;
const ORDER: Field[] = ["name", "company", "phone", "headcountBand"];
const SCHEMA = z.object({
  name: contactFieldSchema("name"),
  company: contactFieldSchema("company", { required: true }),
  phone: contactFieldSchema("phone"),
  headcountBand: contactFieldSchema("headcountBand", { required: true }),
});
const IDEMPOTENCY = "vayasya-callback:idempotency";
const FORM_TYPE = "callback";

type Origin = { pageCluster?: string; sourcePath?: string };

/** The button on /contact, and the dialog it opens. Crew requests only. */
export function CallbackForm({ variant = "button" }: { variant?: "button" | "row" } = {}) {
  const mode = useContactMode();
  const [open, setOpen] = useState(false);
  const [reference, setReference] = useState<string | null | undefined>(undefined);
  // Set by the page or link (#location=…), never typed: the market and the page they came from.
  const [origin, setOrigin] = useState<Origin>({});
  const [prefilled, setPrefilled] = useState<Partial<Values>>({});

  useEffect(() => {
    // Reads the browser once on mount: the referrer and the link's fragment
    // (a location page's #location=…, or an assistant's link with the person's details).
    /* eslint-disable react-hooks/set-state-in-effect */
    const prefill = readEnquiryPrefill();
    const mapped = prefill ? crewPrefill(prefill).fields : {};
    setOrigin({ pageCluster: mapped.pageCluster, sourcePath: referringPath() ?? undefined });
    setPrefilled({ name: mapped.name, company: mapped.company, phone: mapped.phone, headcountBand: mapped.headcountBand });
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // The other requests (a site assessment, compliance help) have their own questions.
  if (mode !== "crew") return null;

  const sent = reference !== undefined;
  return (
    <div className={variant === "row" ? "talk-callback" : "callback"}>
      {sent ? (
        <p role="status" className="callback-sent">
          We will call you. {CALLBACK_WINDOW}.
          {reference && (
            <>
              {" "}
              Your reference: <span className="font-data text-foreground">{reference}</span>
            </>
          )}
        </p>
      ) : (
        variant === "button" && <p className="callback-note">Short on time? Leave your number and we call you.</p>
      )}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        {!sent && variant === "row" && (
          // The call-back as a row of the "Talk to us" card (page.tsx).
          <Dialog.Trigger className="talk-row">
            <PhoneCall className="talk-row-icon" aria-hidden="true" />
            <span className="talk-row-label">Call me back</span>
            <span className="talk-row-note">Within one working day</span>
          </Dialog.Trigger>
        )}
        {!sent && variant === "button" && (
          <Dialog.Trigger asChild>
            <Button type="button" size="lg" variant="outline" className="callback-open">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              Request a call back
            </Button>
          </Dialog.Trigger>
        )}
        <Dialog.Portal>
          <Dialog.Overlay className="callback-overlay" />
          <Dialog.Content className="callback-dialog" aria-describedby="callback-window">
            <Dialog.Title className="callback-title">{sent ? "We will call you." : "We\u2019ll call you."}</Dialog.Title>
            <Dialog.Description id="callback-window" className="callback-note">
              {CALLBACK_WINDOW}
              {sent ? ", on the number you gave." : "."}
            </Dialog.Description>
            {sent ? (
              <>
                {reference && (
                  <p className="callback-note">
                    Your reference: <span className="font-data text-foreground">{reference}</span>
                  </p>
                )}
                <Dialog.Close asChild>
                  <Button type="button" size="lg" variant="outline" className="callback-send">Close</Button>
                </Dialog.Close>
              </>
            ) : (
              <CallbackFields origin={origin} prefilled={prefilled} onSent={setReference} />
            )}
            <Dialog.Close className="callback-close" aria-label="Close">
              <X size={20} aria-hidden="true" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

/** The four fields, mounted while the dialog is open. */
function CallbackFields({ origin, prefilled, onSent }: { origin: Origin; prefilled: Partial<Values>; onSent: (reference: string | null) => void }) {
  const [values, setValues] = useState<Values>(() => ({
    name: prefilled.name ?? "",
    company: prefilled.company ?? "",
    phone: prefilled.phone ?? "",
    headcountBand: prefilled.headcountBand ?? "",
  }));
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [formStartedAt] = useState(() => Date.now());
  const { token, box, onReady, reset, challenged } = useTurnstile("contact", "callback");
  const started = useRef(false);
  const startedAt = useRef<number | undefined>(undefined);
  const problem = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (error) return revealFormTarget(problem.current);
  }, [error]);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    startedAt.current = Date.now();
    noteAudience("business");
    track("contact_form_start", { form_type: FORM_TYPE, prefilled: Object.values(prefilled).some(Boolean) ? "yes" : "no" });
  }

  function set(key: Field, value: string) {
    markStarted();
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    markStarted();
    setError(null);
    const parsed = SCHEMA.safeParse(values);
    if (!parsed.success) {
      const found: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) found[issue.path[0] as Field] ??= issue.message;
      setErrors(found);
      track("contact_form_error", { form_type: FORM_TYPE, reason: "validation", checks: Object.keys(found).join(",") });
      const first = ORDER.find((key) => found[key]);
      if (first) revealFormTarget(document.getElementById(`cb-${first}`));
      return;
    }
    if (!token) {
      track("contact_form_error", { form_type: FORM_TYPE, reason: "verification", challenged });
      setError("Please wait a moment while we check this browser, then send again.");
      return;
    }
    const body = {
      requestType: "callback",
      name: values.name.trim(),
      company: values.company.trim(),
      phone: values.phone.trim(),
      headcountBand: values.headcountBand,
      ...origin,
    } satisfies Partial<ContactFormData>;
    setSubmitting(true);
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        "x-contact-form-started-at": String(formStartedAt),
        "x-turnstile-token": token,
        // The same key for the same request: a retry after a lost answer gets the first case ID back.
        "idempotency-key": await idempotencyKeyFor(IDEMPOTENCY, body),
        ...firstTouchHeaders(),
      };
      if (honeypot.trim().length > 0) headers["x-contact-form-honeypot"] = honeypot;
      const response = await fetch("/api/contact", { method: "POST", headers, body: JSON.stringify(body) });
      reset(); // tokens are single-use
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        track("contact_form_error", { form_type: FORM_TYPE, reason: failureOfStatus(response.status), challenged });
        setError(result.error ?? "That could not be sent. Please try again.");
        return;
      }
      forgetIdempotencyKey(IDEMPOTENCY);
      trackConversion("businessEnquiry");
      track("contact_form_submit", {
        form_type: FORM_TYPE,
        cluster: origin.pageCluster ?? "none",
        headcount_band: values.headcountBand,
        // No duration yet, so not judged (src/lib/crew-request.ts).
        qualified: "no",
        // Not a tracked form (no abandon or draft records): timed from the first change.
        form_seconds: formTiming("callback", startedAt.current).form_seconds,
        challenged,
      });
      onSent(typeof result.caseId === "string" && /^[A-Z]{3}-[0-9A-Z-]{6,40}$/.test(result.caseId) ? result.caseId : null);
    } catch {
      reset(); // the server may have used the token before the connection dropped
      track("contact_form_error", { form_type: FORM_TYPE, reason: "network", challenged });
      setError("That could not be sent. Please try again, or call us.");
    } finally {
      setSubmitting(false);
    }
  }

  const invalid = (key: Field) => Boolean(errors[key]) || undefined;
  const describedBy = (key: Field) => (errors[key] ? `cb-${key}-error` : undefined);

  return (
    <form aria-busy={submitting} onSubmit={onSubmit} noValidate>
      {/* onLoad as well: two forms on this page ask for the script, and
          next/script calls only onLoad on the one that waited for the other. */}
      <Script src={TURNSTILE_SCRIPT_URL} onReady={onReady} onLoad={onReady} />
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <Label htmlFor="cb-website">Website</Label>
        <Input id="cb-website" autoComplete="new-password" tabIndex={-1} value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>
      <div className="callback-fields">
        <div>
          <Label htmlFor="cb-name" className="text-sm font-medium">Your name</Label>
          <Input id="cb-name" name="name" value={values.name} aria-invalid={invalid("name")} aria-describedby={describedBy("name")} enterKeyHint="next" autoComplete="name" onChange={(event) => set("name", event.target.value)} className={cn(field, errors.name && "border-destructive")} />
          <FieldError id="cb-name" error={errors.name} />
        </div>
        <div>
          <Label htmlFor="cb-company" className="text-sm font-medium">Company</Label>
          <Input id="cb-company" name="company" value={values.company} aria-invalid={invalid("company")} aria-describedby={describedBy("company")} enterKeyHint="next" autoComplete="organization" onChange={(event) => set("company", event.target.value)} className={cn(field, errors.company && "border-destructive")} />
          <FieldError id="cb-company" error={errors.company} />
        </div>
        <div>
          <Label htmlFor="cb-phone" className="text-sm font-medium">Phone</Label>
          <Input id="cb-phone" name="phone" type="tel" inputMode="tel" value={values.phone} aria-invalid={invalid("phone")} aria-describedby={describedBy("phone")} enterKeyHint="next" autoComplete="tel" onChange={(event) => set("phone", event.target.value)} className={cn(field, "font-data", errors.phone && "border-destructive")} />
          <FieldError id="cb-phone" error={errors.phone} />
        </div>
        <div>
          <Label htmlFor="cb-headcountBand" className="text-sm font-medium">How many workers?</Label>
          <select
            id="cb-headcountBand"
            name="headcountBand"
            value={values.headcountBand}
            aria-invalid={invalid("headcountBand")}
            aria-describedby={describedBy("headcountBand")}
            onChange={(event) => set("headcountBand", event.target.value)}
            className={cn(field, "crew-select w-full border", !values.headcountBand && "text-neutral-400", errors.headcountBand && "border-destructive")}
          >
            <option value="" disabled>Choose</option>
            {Object.entries(HEADCOUNT_BAND_OPTIONS).map(([id, label]) => (
              <option key={id} value={id} className="text-foreground">{label}</option>
            ))}
          </select>
          <FieldError id="cb-headcountBand" error={errors.headcountBand} />
        </div>
      </div>
      <div ref={box} className="mt-4" />
      {error && (
        <p ref={problem} tabIndex={-1} role="alert" className="form-scroll-target mt-4 text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" className="callback-send" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending
          </>
        ) : (
          <>
            Call me back
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </Button>
      <p className="callback-note">
        We use these details to call you about this enquiry.{" "}
        <a href={localePath("/privacy", "en-IN")} target="_blank" rel="noopener" className="underline underline-offset-4">
          Privacy Policy
        </a>
      </p>
    </form>
  );
}
