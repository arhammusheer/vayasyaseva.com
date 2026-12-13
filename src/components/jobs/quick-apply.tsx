"use client";

import Script from "next/script";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useMemo } from "react";
import { Check, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useTurnstile } from "@/lib/use-turnstile";
import { useSessionDraft } from "@/lib/use-session-draft";
import { FormDraftNotice } from "@/components/form-draft-notice";
import { revealFormTarget } from "@/lib/form-navigation";
import { cn } from "@/lib/utils";
import { currentAdClick, track, trackConversion } from "@/lib/measurement/gateway";
import type { PropsOf } from "@/lib/measurement/catalogue";
import { formTiming } from "@/lib/form-analytics";
import { jobsCopy } from "@/content/pages/jobs";
import { STEP_DEFS, areaOptions, quickApplyCopy, roleFor, type Answers, type AreaSource, type StepDef } from "@/content/pages/quick-apply";
import { CONTEXT_VERSION } from "@/context/weights";
import { pickOutcome } from "@/context/report";
import { readPrefill } from "@/lib/prefill";
import { localePath, splitLocalePath, type Locale, jobsLocale } from "@/lib/i18n";
import { clusterById } from "@/content/registry/clusters";
import { noteAudience, notePick, noteWork } from "@/context/runtime";
import { useVisitorContext } from "@/context/use-context";
import { isMarketId } from "@/markets/index";
import { AREA_CLUSTERS, submissionCluster, type QuickAnswers, MAX_APPLICANT_NAME_LENGTH, WEB_SOURCE, cleanQuickAnswers, isJobRole, isJobHub, isPagePath, normaliseIndianMobile, type IntakeCluster, type JobHub, type JobRole } from "@/lib/talent-intake/rules";
import { JobSubmissionFailure, useJobSubmission } from "@/lib/use-job-submission";
import { TURNSTILE_SCRIPT_URL } from "@/lib/turnstile";
import { JobFilePicker, UploadFailed, declareFiles, uploadAll, useJobFiles } from "@/components/jobs/job-files";
import { Pills } from "@/components/jobs/quick-pills";
import { HomeStep, type HomePick } from "@/components/jobs/home-step";
import { homeStateOf } from "@/markets/india";

/**
 * The page's cluster: the hub's own (/jobs/haridwar), or ?cluster=<id> on
 * /jobs/apply from an ad, when that cluster has public pages. Never asked.
 */
function linkCluster(params: URLSearchParams): IntakeCluster | null {
  const id = params.get("cluster");
  return id && clusterById(id) ? (id as IntakeCluster) : null;
}

/**
 * Answers kept in this browser tab only (sessionStorage), so switching
 * language or going back does not clear them. Never sent anywhere; cleared
 * once the application is sent.
 */
const SAVED_KEY = "vayasya-quick-apply";
type Saved = { answers: Answers; confirmed: string[]; name: string; phone: string; hadFiles: boolean };
function decodeSaved(raw: unknown): Saved | null {
  if (!raw || typeof raw !== "object") return null;
  const saved = raw as Partial<Saved>;
  const answers = cleanQuickAnswers(saved.answers) as Answers | null;
  const name = typeof saved.name === "string" ? saved.name.slice(0, MAX_APPLICANT_NAME_LENGTH) : "";
  const phone = typeof saved.phone === "string" ? saved.phone.slice(0, 20) : "";
  if (!answers && !name && !phone && !saved.hadFiles) return null;
  return { answers: answers ?? {}, confirmed: Array.isArray(saved.confirmed) ? saved.confirmed.filter((id) => typeof id === "string" && STEP_DEFS.some((s) => s.id === id)) : [], name, phone, hadFiles: saved.hadFiles === true };
}

/** Trade pages answer the ITI question and its trade follow-up. */
const WORK_FOR_ROLE: Record<string, string> = { electrician: "iti-trades", welder: "iti-trades", fitter: "iti-trades" };

function pageAnswers(role?: JobRole, hub?: JobHub): Answers {
  const trade = role && WORK_FOR_ROLE[role];
  return {
    ...(role ? { work: [trade ?? role], ...(trade ? { trade: [role] } : {}) } : {}),
    ...(hub === "freshers" ? { experience: ["fresher"] } : {}),
    ...(hub === "10th-pass" ? { education: ["10th"] } : {}),
    ...(hub === "12th-pass" ? { education: ["12th"] } : {}),
  };
}

/**
 * Only the next question shows below the current one, faint and fading out
 * within itself; the rest are not on the page (owner, 2 Dec 2026: a long
 * fade left screens of empty scroll on phones; "even shorter"). The
 * progress count still says how many steps there are.
 */
const FADE_DEPTH = 1;

/** `verifying`: Send is waiting for the browser check (Turnstile) before it goes. */
type Phase = { name: "form" } | { name: "sending"; message: string; verifying?: true } | { name: "done"; ref: string };

/**
 * How long Send waits for the browser check (Turnstile): the check finishing
 * on a slow connection, or a token being renewed. Once the check asks for a
 * tap, the person gets longer to make it. After that the application goes
 * anyway, unchecked, and the server rate-limits it like the agent routes
 * (owner, 10 Dec 2026: 13 people lost in 11 days to a check that never
 * finished; none of them had been asked to tap).
 */
const CHECK_WAIT_MS = 8_000;
/**
 * A click on a waiting question rings the current one only when a second
 * click follows within this long (owner, 2 Dec 2026), so one stray click
 * never moves the page. Longer than a double-click (about 0.5 s) so a
 * deliberate "try again" after nothing happened counts, short enough that
 * two unrelated clicks do not.
 */
const NUDGE_WINDOW_MS = 2_000;
const TAP_WAIT_MS = 60_000;
/** Sent in place of a token when the check gave none (the server then rate-limits the start). */
const UNCHECKED = "unchecked";

/**
 * The guided jobs form. Every question shows from the start, so the whole
 * form can be read before the first tap (owner, 2 Dec 2026); those after
 * the current one stay disabled until it is answered, and answered ones stay
 * editable. Follow-ups that depend on the work chosen (STEP_DEFS: ITI trade,
 * machines, …) show only once that work is picked, in place; area last. Then only
 * name and mobile number, an optional file, and Send. Same intake as the long form (/api/jobs/start and /submit, with
 * Turnstile); the answers reach staff as a short note. Events carry
 * variant "quick" so the two forms can be compared.
 */
export function QuickApply({
  locale,
  role: pageRole,
  hub: pageHub,
  cluster: pageCluster,
}: {
  locale: Locale;
  role?: JobRole;
  hub?: JobHub;
  /** The cluster of the page the form sits on, sent with the application. */
  cluster?: IntakeCluster;
}) {
  const t = quickApplyCopy[jobsLocale(locale)];
  const form = jobsCopy[jobsLocale(locale)].form;
  // Where no market is the page's own (or the link's), the visitor context
  // (src/context) gives the area answers: one decided market's areas (and
  // every other market), else which market, the visitor's markets and
  // nearby ones first. The holdout sees the neutral form unless the visitor
  // picked a market. Only the options follow the context: pageCluster
  // stays the page's own, and nothing is ever answered for the person.
  const ctx = useVisitorContext();
  const neutral = !ctx || ctx.region.band === "unknown" || (ctx.holdout && ctx.region.band !== "stated");
  const decidedMarket = !neutral && ctx.sides.jobs.length === 1 ? ctx.sides.jobs[0] : null;
  const firstMarkets = ctx && !neutral ? [...ctx.sides.jobs, ...ctx.region.nearby] : (ctx?.region.nearby ?? []);
  const [answers, setAnswers] = useState<Answers>({});
  // Multi-choice questions count as answered once Next is pressed.
  const [confirmed, setConfirmed] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [failedChecks, setFailedChecks] = useState<string[] | null>(null);
  const [phase, setPhase] = useState<Phase>({ name: "form" });
  const { token: turnstileToken, box: turnstileBox, onReady: onVerificationReady, onError: onVerificationError, reset: resetTurnstile, fresh: freshToken, waitForToken, isChallenged, interactive, challenged } = useTurnstile("jobs_start", "quick", locale === "hi-IN" ? "hi" : "en");
  const started = useRef(false);
  const linkAnswers = useRef<Answers>({});
  const [hub, setHub] = useState<JobHub | null>(null);
  const [cluster, setCluster] = useState<IntakeCluster | null>(pageCluster ?? null);
  // Where the area answers come from (quick-apply.ts areaOptions): the
  // page's market, the link's ?cluster=, the decided market, or ask.
  const areaSource: AreaSource = pageCluster ? "page" : cluster ? "link" : decidedMarket ? "decision" : "ask";
  const areaMarket = cluster ?? decidedMarket;
  // The form's own area answers; the step ranks them with location guesses (src/markets/home.ts).
  const firstKey = firstMarkets.join(",");
  const areaFirst = useMemo(() => (firstKey ? firstKey.split(",") : []), [firstKey]);
  const areaIntent = useMemo(() => areaOptions(areaMarket, areaSource, areaFirst), [areaMarket, areaSource, areaFirst]);
  const entry = useRef<"preset" | "fresh" | "restored">("fresh");
  const [missingFiles, setMissingFiles] = useState(false);
  const submission = useJobSubmission("vayasya-quick-submission");
  const root = useRef<HTMLDivElement>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLUListElement>(null);
  const pendingStep = useRef<string | null>(null);
  // Answers the link or the page gave (?work=packing, a role or hub page)
  // show as one confirmed line ("Work: Packing ✓ · change") until the
  // visitor reopens them, so the first open question is the active step.
  // Demand Gen visitors toggled a pre-ticked list and left (Oct 2026).
  const [given, setGiven] = useState<string[]>([]);
  // When the last click on a waiting question came (NUDGE_WINDOW_MS).
  const lastWaitingClick = useRef(Number.NEGATIVE_INFINITY);
  const [reopened, setReopened] = useState<string[]>([]);
  // The answer a reopened question had, to report whether it changed.
  const reopenedFrom = useRef<Record<string, string[]>>({});
  const pendingFocus = useRef<string | null>(null);

  // Which questions apply, and how far the visitor has got: every applicable
  // question shows; those after the first unanswered one wait, disabled.
  const active = STEP_DEFS.filter((s) => !s.when || s.when(answers));
  const isDone = (s: StepDef) => (answers[s.id]?.length ?? 0) > 0 && (s.kind === "single" || confirmed.includes(s.id));
  const isAnswered = (s: StepDef) => given.includes(s.id) && !reopened.includes(s.id) && isDone(s);
  const firstOpen = active.findIndex((s) => !isDone(s));
  const isWaiting = (i: number) => firstOpen !== -1 && i > firstOpen;
  // How far below the current question a waiting one is (FADE_DEPTH at
  // most), or undefined for the current and answered ones; null past it.
  const fadeOf = (i: number) => (!isWaiting(i) ? undefined : i - firstOpen <= FADE_DEPTH ? i - firstOpen : null);
  const detailsUnlocked = firstOpen === -1;
  const currentId = firstOpen === -1 ? "details" : active[firstOpen].id;

  // Room after the faded question, so that once the current question lands
  // under the bar, it and the faded one fill the screen and the page below
  // (the FAQ) never shows beside it; no more than that, so there is no
  // empty scroll. Measured, since questions differ in height.
  const [tailRoom, setTailRoom] = useState(0);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const screen = document.createElement("div");
    screen.style.cssText = "position:absolute;top:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none";
    document.body.append(screen);
    const measure = () => {
      const current = el.querySelector<HTMLElement>(`[data-step="${currentId}"]`);
      const steps = el.querySelectorAll<HTMLElement>("[data-step]");
      const last = steps[steps.length - 1];
      if (!current || !last) return;
      // Where a step lands: html's 64px scroll padding plus the step's own margin.
      const stepTop = 64 + parseFloat(getComputedStyle(current).scrollMarginTop || "0");
      const filled = last.getBoundingClientRect().bottom - current.getBoundingClientRect().top;
      setTailRoom(Math.max(0, Math.ceil(screen.offsetHeight - stepTop - filled)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      screen.remove();
    };
    // Re-run when the form comes back after "apply again" (root was gone).
  }, [currentId, phase.name]);

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    // Starting the jobs form says who the visitor is (src/context).
    noteAudience("jobs");
    track("job_form_start", { entry: entry.current, variant: "quick" });
  };
  const filePicker = useJobFiles(locale, markStarted);
  const { files } = filePicker;

  // Answers in the link, from ads, hub pages or AI assistants:
  // ?work=packing,warehouse&experience=fresher (any question, comma-separated
  // answer ids) or ?role=<job role page>. Name and phone come from the hash
  // (#name=…&phone=…), which never reaches the server.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryHub = params.get("hub");
    const raw: Record<string, string[]> = pageAnswers(pageRole, pageHub ?? (isJobHub(queryHub) ? queryHub : undefined));
    for (const [key, value] of params) raw[key] = value.split(",").map((v) => v.trim());
    const role = params.get("role");
    if (isJobRole(role) && !raw.work) {
      const trade = WORK_FOR_ROLE[role];
      raw.work = [trade ?? role];
      if (trade) raw.trade = [role];
    }
    const preset = cleanQuickAnswers(raw);
    linkAnswers.current = (preset ?? {}) as Answers;
    const hash = readPrefill(["name", "phone"] as const);
    // Public landing-page defaults and explicit query answers take priority
    // over conflicting draft choices; the remaining saved fields survive.
    /* eslint-disable react-hooks/set-state-in-effect */
    setHub(pageHub ?? (isJobHub(params.get("hub")) ? params.get("hub") as JobHub : null));
    setCluster(pageCluster ?? linkCluster(params));
    if (preset) {
      entry.current = "preset";
      setAnswers(preset as Answers);
      setConfirmed(Object.keys(preset));
      setGiven(Object.keys(preset));
    }
    if (hash?.name) setName(hash.name.slice(0, MAX_APPLICANT_NAME_LENGTH));
    if (hash?.phone) setPhone(hash.phone);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [pageRole, pageHub, pageCluster]);

  const restoreDraft = useCallback((saved: Saved) => {
    entry.current = "restored";
    setAnswers({ ...saved.answers, ...linkAnswers.current }); setConfirmed([...new Set([...saved.confirmed, ...Object.keys(linkAnswers.current)])]);
    setGiven(Object.keys(linkAnswers.current)); setReopened([]);
    setName(saved.name); setPhone(saved.phone); setMissingFiles(saved.hadFiles);
  }, []);
  const hasDraft = Object.keys(answers).length > 0 || Boolean(name || phone || files.length || missingFiles);
  const draft = useSessionDraft(SAVED_KEY, hasDraft ? { answers, confirmed, name, phone, hadFiles: missingFiles || files.length > 0 } : null, decodeSaved, restoreDraft, phase.name !== "done" && !submission.attempt);

  useEffect(() => {
    const payload = submission.attempt?.payload;
    if (!payload) return;
    // An interrupted send restores the exact request, rather than new edits.
    /* eslint-disable react-hooks/set-state-in-effect */
    setName(payload.name ?? ""); setPhone(payload.phone);
    setAnswers((payload.answers ?? {}) as Answers); setConfirmed(Object.keys(payload.answers ?? {}));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [submission.attempt]);

  const visibleChecks = useMemo(() => (failedChecks ?? []).filter((key) => {
    if (key === "name") return name.trim().length < 2;
    if (key === "phone") return !normaliseIndianMobile(phone);
    if (key === "verification") return !turnstileToken && !submission.attempt;
    return true;
  }), [failedChecks, name, phone, turnstileToken, submission.attempt]);
  const errorFor = (key: string) => visibleChecks.includes(key) ? (key === "name" ? t.errors.name : form.errors[key as keyof typeof form.errors]) : undefined;
  const summaryChecks = visibleChecks.filter((key) => key !== "name" && key !== "phone");
  function clearDraft() {
    draft.clear(); submission.clear(); filePicker.clear();
    const defaults = pageAnswers(pageRole, pageHub);
    setAnswers(defaults); setConfirmed(Object.keys(defaults)); setGiven(Object.keys(defaults)); setReopened([]); setName(""); setPhone(""); setMissingFiles(false); setFailedChecks(null);
    started.current = false;
    resetTurnstile();
    requestAnimationFrame(() => revealFormTarget(root.current?.querySelector<HTMLElement>(".quick-question") ?? null, { instant: true }));
  }

  // Only explicit choices navigate: restored/prefilled answers never move
  // the page. Re-selecting an answer or revisiting Next still advances.
  useEffect(() => {
    const step = pendingStep.current;
    if (!step) return;
    pendingStep.current = null;
    const applicable = STEP_DEFS.filter((s) => !s.when || s.when(answers));
    const next = applicable[applicable.findIndex((s) => s.id === step) + 1]?.id ?? "details";
    const section = root.current?.querySelector<HTMLElement>(`[data-step="${next}"]`);
    return revealFormTarget(section ?? null, { focus: section?.querySelector<HTMLElement>(".quick-question") });
  }, [answers, confirmed]);

  // Send is waiting and the check now asks for a tap: say so, and bring the box into view.
  const waitingForTap = phase.name === "sending" && phase.verifying === true && interactive;
  useEffect(() => {
    if (!waitingForTap) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPhase((p) => (p.name === "sending" && p.verifying ? { ...p, message: form.verifyTap } : p));
    return revealFormTarget(root.current?.querySelector<HTMLElement>("[data-turnstile]") ?? null, { focus: null });
  }, [waitingForTap, form.verifyTap]);

  useEffect(() => {
    if (phase.name === "done") return revealFormTarget(doneHeading.current, { instant: true });
    if (phase.name !== "form" || !failedChecks?.length) return;
    const field = failedChecks?.find((key) => key === "name" || key === "phone");
    const target = field ? root.current?.querySelector<HTMLElement>(`#quick-${field}`) : errorSummary.current;
    return revealFormTarget(target ?? null);
  }, [phase.name, failedChecks]);


  function pick(step: StepDef, value: string, where?: HomePick) {
    markStarted();
    // changed = yes when an answer already given is changed: a sign the
    // question or its choices confused someone.
    if (step.kind === "single") {
      pendingStep.current = step.id;
      const before = answers[step.id]?.[0];
      // Where the person lives goes with the area it files under; an area alone clears it.
      setAnswers((a) => {
        const next = { ...a, [step.id]: [value] };
        if (step.id === "area") {
          if (where?.home) next.home = [where.home];
          else delete next.home;
        }
        return next;
      });
      // Where the person lives: remembered 30 days (owner decision, 18 Oct 2026; src/context).
      if (step.id === "area" && Object.hasOwn(AREA_CLUSTERS, value)) {
        const c = AREA_CLUSTERS[value as keyof typeof AREA_CLUSTERS];
        if (isMarketId(c)) notePick("answer", c);
      }
      // The work they want (model 12): orders the jobs lists for them, kept 30 days.
      if (step.id === "work" && isJobRole(value)) noteWork(value);
      const params: PropsOf<"job_form_step"> = { step: step.id, answer: value };
      if (before && before !== value) params.changed = "yes";
      // A reopened answer closes again on the pick, changed or not.
      if (reopened.includes(step.id)) {
        params.changed = before === value ? "no" : "yes";
        setReopened((r) => r.filter((id) => id !== step.id));
      }
      if (step.id === "area") {
        Object.assign(params, { area_source: areaSource, decided: areaMarket ?? "none", band: ctx?.region.band ?? "unknown", v: CONTEXT_VERSION });
        // The pick's outcome, only where the context chose the options (or the form asked).
        // "Somewhere else" names no market: "other" (after a decision, a correction).
        if (areaSource === "decision" || areaSource === "ask") {
          const market = (Object.hasOwn(AREA_CLUSTERS, value) && AREA_CLUSTERS[value as keyof typeof AREA_CLUSTERS]) || "other";
          Object.assign(params, { market, outcome: pickOutcome(market, areaSource === "decision" && areaMarket ? [areaMarket] : []) });
        }
        // How the answer was found, and the state (never the town) of the place picked.
        if (where) Object.assign(params, { pick: where.pick, position: where.position, guesses: where.guesses, home_state: (where.home && homeStateOf(where.home)) ?? "none" });
      }
      track("job_form_step", params);
      return;
    }
    // A reopened answer reports once, on Next (confirm), not per tap.
    if (confirmed.includes(step.id) && !reopened.includes(step.id)) track("job_form_step", { step: step.id, answer: value, changed: "yes" });
    setAnswers((a) => {
      const current = a[step.id] ?? [];
      let next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      // "Any work" stands alone: choosing it clears the rest, and the reverse.
      if (step.id === "work") next = value === "any" ? (next.includes("any") ? ["any"] : []) : next.filter((v) => v !== "any");
      return { ...a, [step.id]: next };
    });
  }

  function confirm(step: StepDef) {
    pendingStep.current = step.id;
    setConfirmed((c) => [...c.filter((id) => id !== step.id), step.id]);
    const answer = answers[step.id] ?? [];
    const params: PropsOf<"job_form_step"> = { step: step.id, answer: answer.join(",").slice(0, 200) };
    if (reopened.includes(step.id)) {
      const before = reopenedFrom.current[step.id] ?? [];
      params.changed = before.length === answer.length && before.every((v) => answer.includes(v)) ? "no" : "yes";
      setReopened((r) => r.filter((id) => id !== step.id));
    }
    track("job_form_step", params);
  }

  /**
   * "Answer this first" (owner, 2 Dec 2026): a second click on a waiting
   * question (NUDGE_WINDOW_MS), or Next with nothing picked, lights the
   * current question up in place: a gold underline under its text and gold
   * outlines on its answers for about two seconds, no box around it (owner:
   * a ring round the step read as a floating card). It is brought into view
   * when off screen or low; focus goes to it.
   */
  function nudgeCurrent() {
    if (firstOpen === -1) return;
    const section = root.current?.querySelector<HTMLElement>(`[data-step="${active[firstOpen].id}"]`);
    if (!section) return;
    const question = section.querySelector<HTMLElement>(".quick-question");
    const gold = "#DAA236"; // --gold-500
    const timing = { duration: 2_000, easing: "ease-out" };
    question?.animate([{ textDecorationColor: "transparent" }, { textDecorationColor: gold, offset: 0.12 }, { textDecorationColor: gold, offset: 0.7 }, { textDecorationColor: "transparent" }], timing);
    section.querySelectorAll<HTMLElement>(".quick-pill:not(.is-selected)").forEach((pill) => {
      const lit = { borderColor: gold, boxShadow: `0 0 0 3px ${gold}40` };
      pill.animate([{}, { ...lit, offset: 0.12 }, { ...lit, offset: 0.7 }, {}], timing);
    });
    const top = section.getBoundingClientRect().top;
    const bar = root.current?.querySelector(".quick-progress-row")?.getBoundingClientRect().bottom ?? 0;
    // Some room under the pinned bar, so the question is not tucked against it.
    if (top < bar + 16 || top > window.innerHeight * 0.6) revealFormTarget(section, { focus: question });
    else question?.focus({ preventScroll: true });
  }

  /** "change" on a given answer: its full list again, with the question focused. */
  function reopen(step: StepDef) {
    markStarted();
    reopenedFrom.current[step.id] = answers[step.id] ?? [];
    pendingFocus.current = step.id;
    setReopened((r) => [...r.filter((id) => id !== step.id), step.id]);
  }

  useEffect(() => {
    const id = pendingFocus.current;
    if (!id) return;
    pendingFocus.current = null;
    root.current?.querySelector<HTMLElement>(`#quick-q-${id}`)?.focus({ preventScroll: true });
  }, [reopened]);

  /**
   * A token for the start request. Send no longer fails while the check is
   * still running or renewing a token: it waits (CHECK_WAIT_MS), and longer
   * once the check asks for a tap (TAP_WAIT_MS, the box scrolled into view
   * above). When no token comes at all, the application goes unchecked
   * rather than failing (UNCHECKED).
   */
  async function verification(): Promise<{ token: string; checked: boolean }> {
    const now = freshToken();
    if (now) return { token: now, checked: true };
    setPhase({ name: "sending", message: form.sending, verifying: true });
    const token = (await waitForToken(CHECK_WAIT_MS)) ?? (isChallenged() ? await waitForToken(TAP_WAIT_MS) : null);
    return token ? { token, checked: true } : { token: UNCHECKED, checked: false };
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const failed: string[] = [];
    if (name.trim().length < 2) failed.push("name");
    if (!normaliseIndianMobile(phone)) failed.push("phone");
    setFailedChecks(failed);
    if (failed.length) {
      track("job_form_error", { reason: "validation", checks: failed.join(","), challenged });
      return;
    }

    const role = roleFor(answers);
    // Only the questions that applied: the intake stores them as data.
    const sent = cleanQuickAnswers({ ...Object.fromEntries(active.map((s) => [s.id, answers[s.id] ?? []])), home: answers.area?.length ? (answers.home ?? []) : [] });

    // A photo picked just before Send may still be shrinking: send the finished list.
    setPhase({ name: "sending", message: form.sending });
    const files = await filePicker.settled();
    const declared = declareFiles(files);
    // The page the form sits on, without its locale segment (/jobs/haridwar).
    const path = splitLocalePath(window.location.pathname).path;
    const pagePath = isPagePath(path) ? path : null;
    let uploadFailed = null as string | null;
    // Whether the browser check passed; "no" when the application went without it.
    let checked: "yes" | "no" = "yes";
    try {
      let ref: string | null = null;
      // A start the server refuses for the check (a token that expired on
      // the way) is tried once more with a new token; every start resets the
      // widget, since a token works once.
      for (let tries = 0; ; tries++) {
        const check = submission.attempt ? { token: "", checked: true } : await verification();
        const token = check.token;
        if (!check.checked) checked = "no";
        setPhase({ name: "sending", message: form.sending });
        try {
          ref = await submission.send({
            start: { source: WEB_SOURCE, locale: jobsLocale(locale), pageCluster: cluster, pagePath, role, hub, turnstileToken: token, files: declared },
            payload: { phone, adult: true, consent: true, text: null, form: "quick", name: name.trim().slice(0, MAX_APPLICANT_NAME_LENGTH), answers: sent, adClick: currentAdClick() },
            resetVerification: resetTurnstile,
            upload: async (uploads) => {
              try {
                await uploadAll(uploads, files.map((f) => f.body), declared.map((d) => d.kind), (n, total, percent) => setPhase({ name: "sending", message: form.sendingFile(n, total, percent) }));
              } catch (error) {
                // The hook reports any failure as "network"; keep which upload failed for the error event.
                if (error instanceof UploadFailed) uploadFailed = error.kind;
                throw error;
              }
              setPhase({ name: "sending", message: form.sending });
            },
          });
          break;
        } catch (error) {
          if (tries === 0 && error instanceof JobSubmissionFailure && error.reason === "verification") continue;
          throw error;
        }
      }
      if (!ref) return;
      draft.clear();
      setPhase({ name: "done", ref });
      track("job_form_submit", {
        work: (answers.work ?? []).join(",") || "none",
        experience: answers.experience?.[0] ?? "none",
        questions: active.length,
        files: files.length,
        files_resized: files.filter((f) => f.resized).length,
        // The market the application files under, and where the area answers came from.
        cluster: submissionCluster(cluster, answers as QuickAnswers),
        area_source: areaSource,
        band: ctx?.region.band ?? "unknown",
        // The state the person lives in goes to Umami and GA4 only, never to Meta (Meta gets no parameters).
        home_state: (answers.home?.[0] && homeStateOf(answers.home[0])) ?? "none",
        ...formTiming("quick"),
        challenged,
        checked,
      });
      trackConversion("jobApplication");
    } catch (error) {
      const key = error instanceof JobSubmissionFailure ? error.reason : "network";
      setFailedChecks([key]);
      setPhase({ name: "form" });
      if (uploadFailed) track("job_form_error", { reason: "upload_failed", file_kind: uploadFailed, challenged });
      else track("job_form_error", { reason: key, challenged });
    }
  }

  if (phase.name === "done") {
    return (
      <div role="status" className="jobs-done">
        <h2 ref={doneHeading} tabIndex={-1} className="form-scroll-target text-4xl font-medium sm:text-5xl">{form.done.title}</h2>
        <p className="mt-8 text-sm text-muted-foreground">{form.done.refLabel}</p>
        <p className="font-data text-3xl tracking-wide text-gold-700 sm:text-4xl">{phase.ref}</p>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{form.done.body}</p>
        <div className="mt-6 flex flex-col items-start">
          <button type="button" className="text-link mt-0" onClick={() => { clearDraft(); setPhase({ name: "form" }); }}>{form.done.again}</button>
        </div>
      </div>
    );
  }

  const sending = phase.name === "sending";
  const locked = sending || Boolean(submission.attempt);
  const fieldClass =
    "h-12 rounded-lg border-neutral-300 bg-background px-4 text-base shadow-none placeholder:text-neutral-400 focus-visible:border-gold-500 focus-visible:ring-gold-500/25 md:text-base";
  const total = active.length + 1;
  const doneCount = active.filter(isDone).length + (detailsUnlocked && name && phone ? 1 : 0);

  // The whole form is on the page: answered questions can be changed in
  // place, the current one is lit, the rest wait (disabled, fading out).
  return (
    // A click on a waiting question lands on its section (its controls take
    // no pointer events, so this works where disabled buttons swallow
    // clicks); the second within NUDGE_WINDOW_MS rings the current question.
    <div
      ref={root}
      className="quick-apply"
      onClick={(event) => {
        if (locked || !(event.target as HTMLElement).closest(".is-waiting")) return;
        const now = event.timeStamp;
        if (now - lastWaitingClick.current <= NUDGE_WINDOW_MS) {
          lastWaitingClick.current = Number.NEGATIVE_INFINITY;
          nudgeCurrent();
        } else lastWaitingClick.current = now;
      }}
    >
      {/* Restored silently; only files picked before need adding again. */}
      {hasDraft && draft.restored && !submission.attempt && <FormDraftNotice locale={locale} missingFiles={missingFiles && files.length === 0} />}
      {submission.attempt && phase.name === "form" && <p role="status" className="mb-6 text-sm leading-relaxed" data-retry-notice>{form.retryNotice} <strong className="font-data">{submission.attempt.started.ref}</strong></p>}
      <Script src={TURNSTILE_SCRIPT_URL} onReady={onVerificationReady} onError={onVerificationError} />
      {/* The current step is lit, with its number (owner, 1 Dec 2026: empty bars read as long). */}
      <div className="quick-progress-row" aria-hidden="true">
        <div className="quick-progress" style={{ gridTemplateColumns: `repeat(${total}, 1fr)` }}>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={cn(i < doneCount && "is-done", i === doneCount && "is-current")} />
          ))}
        </div>
        <span className="quick-progress-count font-data">
          {Math.min(doneCount + 1, total)}/{total}
        </span>
      </div>

      {active.map((step, i) => {
        const q = t.questions[step.id];
        const values = answers[step.id] ?? [];
        const waiting = isWaiting(i);
        const fade = fadeOf(i);
        if (fade === null) return null;
        if (isAnswered(step)) {
          return (
            <section key={step.id} className={cn("quick-section quick-answered", waiting && "is-waiting")} data-step={step.id} aria-label={q.question}>
              <p>
                <span className="quick-answered-q">{t.answered.short[step.id]}:</span>{" "}
                <span className="quick-answered-a is-selected">
                  <Check size={16} aria-hidden="true" />
                  {values.map((v) => t.labels[v] ?? v).join(", ")}
                </span>
                <span className="quick-answered-dot" aria-hidden="true">·</span>
                <button type="button" className="quick-answered-change" disabled={locked || waiting} aria-label={`${t.answered.change}: ${q.question}`} onClick={() => reopen(step)}>
                  {t.answered.change}
                </button>
              </p>
            </section>
          );
        }
        return (
          <section key={step.id} className={cn("quick-section", waiting && "is-waiting")} data-step={step.id}>
            <h2 id={`quick-q-${step.id}`} tabIndex={-1} className="quick-question form-scroll-target">{q.question}</h2>
            {q.hint && <p className="quick-hint">{q.hint}</p>}
            {step.id === "area" ? (
              <HomeStep
                locale={locale}
                intent={areaIntent}
                source={areaSource}
                market={areaMarket}
                first={areaFirst}
                // The place guess is asked once the visitor starts, not on every page view.
                guessing={Boolean(ctx && !ctx.holdout) && Object.keys(answers).length > 0}
                area={answers.area?.[0]}
                home={answers.home?.[0]}
                labels={t.labels}
                copy={t.home}
                labelledBy={`quick-q-${step.id}`}
                disabled={locked || waiting}
                onPick={(where) => pick(step, where.area, where)}
              />
            ) : (
              <Pills
                labelledBy={`quick-q-${step.id}`}
                options={step.options}
                labels={t.labels}
                multi={step.kind === "multi"}
                disabled={locked || waiting}
                selected={(v) => values.includes(v)}
                onPick={(v) => pick(step, v)}
              />
            )}
            {step.kind === "multi" && (
              <button
                type="button"
                className="jobs-submit quick-next mt-6"
                disabled={locked || waiting}
                // Not disabled when empty: a press says what is missing (the ring) instead of doing nothing.
                aria-disabled={values.length === 0 || undefined}
                onClick={() => (values.length === 0 ? nudgeCurrent() : confirm(step))}
              >
                {t.next}
              </button>
            )}
          </section>
        );
      })}

      {fadeOf(active.length) !== null && (
      <section className={cn("quick-section", !detailsUnlocked && "is-waiting")} data-step="details">
          <form
            data-analytics-form="quick"
            data-form-errors={failedChecks === null ? undefined : visibleChecks.join(",")}
            data-draft-files={files.length || undefined}
            onSubmit={submit}
            noValidate
            aria-busy={sending}
          >
            <h2 id="quick-q-details" tabIndex={-1} className="quick-question form-scroll-target">{t.details.question}</h2>
            {/* Waiting until the questions are answered: every field disabled at once. */}
            <fieldset disabled={!detailsUnlocked} className="min-w-0">
            <label htmlFor="quick-name" className="quick-label">{t.details.name}</label>
            <Input
              id="quick-name"
              aria-invalid={visibleChecks.includes("name") || undefined}
              aria-describedby={errorFor("name") ? "quick-name-error" : undefined}
              enterKeyHint="next"
              onKeyDown={(event) => {
                if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
                event.preventDefault();
                revealFormTarget(root.current?.querySelector<HTMLElement>("#quick-phone") ?? null);
              }}
              autoComplete="name"
              maxLength={MAX_APPLICANT_NAME_LENGTH}
              placeholder={t.details.namePlaceholder}
              value={name}
              onFocus={markStarted}
              onChange={(e) => setName(e.target.value)}
              disabled={locked}
              className={cn(fieldClass, "form-scroll-target mt-2 max-w-sm")}
            />
            {errorFor("name") && <p id="quick-name-error" className="jobs-error" role="alert">{errorFor("name")}</p>}
            <label htmlFor="quick-phone" className="quick-label">{t.details.phone}</label>
            <Input
              id="quick-phone"
              type="tel"
              aria-invalid={visibleChecks.includes("phone") || undefined}
              aria-describedby={errorFor("phone") ? "quick-phone-error" : undefined}
              enterKeyHint="done"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder={t.details.phonePlaceholder}
              value={phone}
              onFocus={markStarted}
              onChange={(e) => setPhone(e.target.value)}
              disabled={locked}
              className={cn(fieldClass, "form-scroll-target mt-2 max-w-xs font-data")}
            />
            {errorFor("phone") && <p id="quick-phone-error" className="jobs-error" role="alert">{errorFor("phone")}</p>}
            <JobFilePicker locale={locale} picker={filePicker} disabled={locked} compact optionalLabel={t.details.optional} />
            {summaryChecks.length > 0 && (
              <ul ref={errorSummary} id="quick-errors" tabIndex={-1} className="jobs-errors form-scroll-target" role="alert">
                {summaryChecks.map((key) => form.errors[key as keyof typeof form.errors]).map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            )}
            {/* Sending is the agreement (no checkbox, owner 10 Dec 2026), so the
                line sits straight above Send. The applicant notice opens in a
                new tab, so this form and its answers stay as they are. */}
            <p id="quick-consent" className="jobs-check-note mt-8">
              {form.steps.phone.consent}{" "}
              <a href={localePath("/jobs/privacy", locale)} target="_blank" rel="noopener" className="jobs-check-link underline underline-offset-4">
                {form.steps.phone.details}&nbsp;<span aria-hidden="true">→</span>
              </a>
            </p>
            <button type="submit" className="jobs-submit mt-4" aria-describedby="quick-consent" disabled={sending}>
              {sending && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
              {submission.attempt ? form.retry : t.details.send}
            </button>
            {phase.name === "sending" && (
              <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
                {phase.message}
              </p>
            )}
            </fieldset>
          </form>
        </section>
      )}
      {tailRoom > 0 && <div aria-hidden="true" style={{ height: tailRoom }} />}

      {/* One Turnstile box for the whole flow: it checks the browser while the
          questions are answered, and only shows if it needs an interaction. */}
      <div ref={turnstileBox} data-turnstile className="mt-5" />
      <p className="quick-note">{t.noFee}</p>
    </div>
  );
}
