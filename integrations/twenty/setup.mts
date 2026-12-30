/**
 * Twenty CRM (crm.vayasyaseva.com) set up for VSPL, as code. Idempotent:
 * creates what is missing, updates select options, never deletes data
 * except the demo records with --remove-demo.
 *
 *   node integrations/twenty/setup.mts [--dry-run] [--remove-demo] [--reset-layout] [--reset-view="<object>/<view name>"]...
 *
 * Reaches Twenty through `kubectl port-forward svc/twenty` (it has no public
 * API route; the UI is behind Access) with the workspace API key in
 * Secret growth/twenty-api (vayasya-infra apps/twenty). Never prints it.
 *
 * The model (README.md):
 *   person         workers and client contacts, one per phone number
 *                  (+ personType, workerStatus, clusters, roles, language,
 *                  consent and contact dates)
 *   application    a job application, linked to its person (VS-J-XXXXXX)
 *   communication  every SMS, WhatsApp, call or email, linked to a person and
 *                  optionally an application or opportunity, with delivery status
 *   company + opportunity  leads: the client and its crew request pipeline
 *                  (+ what workers are told: offer and reporting fields)
 *   crewMember     a worker offered a place on a crew request; its status
 *                  drives the WhatsApp messages (Windmill f/talent/crew)
 *   phoneCall      a call to the company number, answered by the phone
 *                  assistant, with both sides of the talk in writing
 *   jobPosting     a real opening on a crew request, published on the website
 *                  while Open (Windmill f/jobs/publish, docs/job-postings.md)
 */
import { ANSWER_OPTIONS } from "../windmill/talent/lib/crm.ts";
import { CALL_KINDS, CALL_LANGUAGES, CALL_WHATSAPP } from "../windmill/leads/lib/call.ts";
import { applyLayout } from "./layout.mts";
import { client, loadObjects, portForward, secret, type Gql, type MetaField, type Option } from "./lib.mts";

const DRY_RUN = process.argv.includes("--dry-run");
const REMOVE_DEMO = process.argv.includes("--remove-demo");
const RESET_LAYOUT = process.argv.includes("--reset-layout");
/** --reset-view="crewMember/All Crew members" (repeatable): lay out that view again, and no other. */
const RESET_VIEWS = process.argv.filter((a) => a.startsWith("--reset-view=")).map((a) => a.slice("--reset-view=".length));

// --- the model ----------------------------------------------------------------

const COLORS = ["blue", "green", "orange", "purple", "turquoise", "sky", "yellow", "pink", "red", "gray"];
const options = (pairs: [string, string][], colors?: string[]): Option[] =>
  pairs.map(([value, label], i) => ({ value, label, color: colors?.[i] ?? COLORS[i % COLORS.length] }));

const CLUSTERS = options([
  ["HARIDWAR", "Haridwar"],
  ["UTTARAKHAND", "Uttarakhand"],
  ["DELHI_NCR", "Delhi NCR"],
  ["BENGALURU", "Bengaluru"],
  ["JALANDHAR", "Jalandhar"],
  ["SAHARANPUR", "Saharanpur"],
  ["OTHER", "Other"],
  ["PUNJAB", "Punjab (outside Jalandhar and Kapurthala)"],
  ["DEHRADUN", "Dehradun"],
  ["KAPURTHALA", "Kapurthala"],
  ["VISAKHAPATNAM", "Visakhapatnam"],
  ["ANDHRA_PRADESH", "Andhra Pradesh (outside Visakhapatnam)"],
  ["HYDERABAD", "Hyderabad"],
  ["TELANGANA", "Telangana (outside Hyderabad)"],
]);
// src/lib/talent-intake/rules.ts JOB_ROLES, plus the work answers' "any".
const ROLES = options([
  ["FACTORY_HELPER", "Factory helper"],
  ["PACKING", "Packing"],
  ["MACHINE_OPERATOR", "Machine operator"],
  ["WAREHOUSE", "Warehouse / loading"],
  ["FORKLIFT_OPERATOR", "Forklift operator"],
  ["DATA_ENTRY_OPERATOR", "Data entry"],
  ["HOUSEKEEPING", "Housekeeping"],
  ["ITI_TRADES", "ITI trades"],
  ["ELECTRICIAN", "Electrician"],
  ["WELDER", "Welder"],
  ["FITTER", "Fitter"],
  ["ANY", "Any work"],
]);

/** A select built from the quick form's answers (ANSWER_OPTIONS in the sync's crm.ts), in the form's order. */
function answerOptions(question: keyof typeof ANSWER_OPTIONS, colors?: string[]): Option[] {
  return options(Object.values(ANSWER_OPTIONS[question] as Record<string, readonly [string, string]>).map(([v, l]) => [v, l]), colors);
}

type Field = {
  name: string;
  label: string;
  type: "TEXT" | "SELECT" | "MULTI_SELECT" | "DATE_TIME" | "DATE" | "NUMBER" | "RAW_JSON" | "BOOLEAN" | "PHONES";
  icon?: string;
  description?: string;
  options?: Option[];
  isUnique?: boolean;
  /** Twenty's own settings of the field type (TEXT: how many lines a record page shows). */
  settings?: Record<string, unknown>;
};
type Relation = { name: string; label: string; target: string; inverseName: string; inverseLabel: string; icon?: string; inverseIcon?: string };
type ObjectSpec = {
  nameSingular: string;
  namePlural: string;
  labelSingular: string;
  labelPlural: string;
  icon: string;
  description: string;
  custom: boolean;
  fields: Field[];
  relations?: Relation[];
};

const MODEL: ObjectSpec[] = [
  {
    nameSingular: "person",
    namePlural: "people",
    labelSingular: "Person",
    labelPlural: "People",
    icon: "IconUser",
    description: "",
    custom: false,
    fields: [
      { name: "personType", label: "Type", type: "SELECT", icon: "IconTag", options: options([["WORKER", "Worker"], ["CLIENT_CONTACT", "Client contact"]], ["green", "blue"]) },
      {
        name: "workerStatus",
        label: "Worker status",
        type: "SELECT",
        icon: "IconProgressCheck",
        description: "Where this worker is: new, callable, placed. Do not contact = never call or message.",
        options: options(
          [["NEW", "New"], ["CALLABLE", "Callable"], ["PLACED", "Placed"], ["NOT_AVAILABLE", "Not available"], ["DO_NOT_CONTACT", "Do not contact"]],
          ["sky", "green", "purple", "gray", "red"],
        ),
      },
      { name: "clusters", label: "Clusters", type: "MULTI_SELECT", icon: "IconMapPin", options: CLUSTERS },
      { name: "workRoles", label: "Roles", type: "MULTI_SELECT", icon: "IconTool", options: ROLES },
      { name: "homeArea", label: "Home area", type: "TEXT", icon: "IconHome" },
      { name: "language", label: "Language", type: "SELECT", icon: "IconLanguage", options: options([["EN", "English"], ["HI", "Hindi"], ["HI_LATN", "Hinglish"], ["PA", "Punjabi"], ["KN", "Kannada"]]) },
      { name: "consentVersion", label: "Consent version", type: "TEXT", icon: "IconShieldCheck" },
      { name: "consentedAt", label: "Consented at", type: "DATE_TIME", icon: "IconShieldCheck" },
      { name: "lastAppliedAt", label: "Last applied", type: "DATE_TIME", icon: "IconCalendar" },
      {
        name: "lastContactAt",
        label: "Last contact",
        type: "DATE_TIME",
        icon: "IconCalendar",
        description: "The retention clock: only something the person does renews it (an application, a reply, a confirmation on a call).",
      },
    ],
  },
  {
    nameSingular: "application",
    namePlural: "applications",
    labelSingular: "Application",
    labelPlural: "Applications",
    icon: "IconFileText",
    description: "A job application from the website, an agent or a call. Name = the reference (VS-J-XXXXXX).",
    custom: true,
    fields: [
      { name: "phone", label: "Phone", type: "PHONES", icon: "IconPhone", description: "The applicant's mobile, to call from the list or board." },
      { name: "workWanted", label: "Work wanted", type: "MULTI_SELECT", icon: "IconTool", options: ROLES, description: "Every kind of work the quick form ticked." },
      { name: "area", label: "Area", type: "SELECT", icon: "IconMapPin", options: answerOptions("area") },
      { name: "experience", label: "Experience", type: "SELECT", icon: "IconBriefcase", options: answerOptions("experience", ["gray", "sky", "blue", "green"]) },
      { name: "education", label: "Education", type: "SELECT", icon: "IconSchool", options: answerOptions("education", ["gray", "sky", "blue", "purple", "green"]) },
      { name: "canStart", label: "Can start", type: "SELECT", icon: "IconCalendarEvent", options: answerOptions("start", ["green", "yellow", "orange"]) },
      { name: "shifts", label: "Shifts", type: "MULTI_SELECT", icon: "IconClock", options: answerOptions("shift", ["yellow", "purple", "sky"]) },
      { name: "skills", label: "Skills", type: "TEXT", icon: "IconCertificate", description: "ITI, trade, machines, forklift and computer answers, in words." },
      { name: "source", label: "Source", type: "SELECT", icon: "IconWorld", options: options([["WEBSITE", "Website"], ["AGENT", "AI agent"], ["WHATSAPP", "WhatsApp"], ["PHONE", "Phone"], ["WALK_IN", "Walk-in"], ["OTHER", "Other"]]) },
      { name: "jobRole", label: "Role", type: "SELECT", icon: "IconTool", options: ROLES },
      { name: "cluster", label: "Cluster", type: "SELECT", icon: "IconMapPin", options: CLUSTERS },
      { name: "message", label: "Message", type: "TEXT", icon: "IconMessage", description: "What the person wrote." },
      { name: "answers", label: "Answers", type: "RAW_JSON", icon: "IconList", description: "The quick-form answers (work, experience, area...)." },
      { name: "submittedAt", label: "Submitted", type: "DATE_TIME", icon: "IconCalendar" },
      { name: "consentVersion", label: "Consent version", type: "TEXT", icon: "IconShieldCheck" },
      { name: "pagePath", label: "Page", type: "TEXT", icon: "IconLink" },
      { name: "talentSubmissionId", label: "Talent DB id", type: "TEXT", icon: "IconDatabase", isUnique: true, description: "submissions.id in the talent database (the sync key)." },
    ],
    relations: [
      { name: "person", label: "Person", target: "person", inverseName: "applications", inverseLabel: "Applications", icon: "IconUser", inverseIcon: "IconFileText" },
      // Set by f/talent/sync_crm when the application came from a job posting's page (/jobs/open/<slug>-<code>).
      { name: "jobPosting", label: "Job posting", target: "jobPosting", inverseName: "applications", inverseLabel: "Applications", icon: "IconSpeakerphone", inverseIcon: "IconFileText" },
    ],
  },
  {
    nameSingular: "communication",
    namePlural: "communications",
    labelSingular: "Communication",
    labelPlural: "Communications",
    icon: "IconMessages",
    description: "Every SMS, WhatsApp, call or email with a person, and whether it was delivered.",
    custom: true,
    fields: [
      { name: "channel", label: "Channel", type: "SELECT", icon: "IconBroadcast", options: options([["SMS", "SMS"], ["WHATSAPP", "WhatsApp"], ["CALL", "Call"], ["EMAIL", "Email"]], ["blue", "green", "orange", "purple"]) },
      { name: "direction", label: "Direction", type: "SELECT", icon: "IconArrowsExchange", options: options([["OUTBOUND", "Outbound"], ["INBOUND", "Inbound"]], ["sky", "turquoise"]) },
      {
        name: "deliveryStatus",
        label: "Delivery",
        type: "SELECT",
        icon: "IconChecks",
        options: options(
          [["QUEUED", "Queued"], ["SENT", "Sent"], ["DELIVERED", "Delivered"], ["READ", "Read"], ["FAILED", "Failed"], ["UNKNOWN", "Unknown"]],
          ["gray", "sky", "green", "turquoise", "red", "yellow"],
        ),
      },
      { name: "template", label: "Template", type: "TEXT", icon: "IconTemplate" },
      { name: "body", label: "Message", type: "TEXT", icon: "IconMessage" },
      { name: "provider", label: "Provider", type: "TEXT", icon: "IconBuilding", description: "Fast2SMS, Resend..." },
      { name: "providerId", label: "Provider ID", type: "TEXT", icon: "IconHash" },
      { name: "statusAt", label: "Status at", type: "DATE_TIME", icon: "IconClock" },
      { name: "error", label: "Error", type: "TEXT", icon: "IconAlertTriangle" },
      { name: "externalKey", label: "Sync key", type: "TEXT", icon: "IconKey", isUnique: true, description: "Where it came from, e.g. sms-ack:<submission id>." },
    ],
    relations: [
      { name: "person", label: "Person", target: "person", inverseName: "communications", inverseLabel: "Communications", icon: "IconUser", inverseIcon: "IconMessages" },
      { name: "application", label: "Application", target: "application", inverseName: "communications", inverseLabel: "Communications", icon: "IconFileText", inverseIcon: "IconMessages" },
      { name: "opportunity", label: "Crew request", target: "opportunity", inverseName: "communications", inverseLabel: "Communications", icon: "IconTargetArrow", inverseIcon: "IconMessages" },
    ],
  },
  {
    nameSingular: "opportunity",
    namePlural: "opportunities",
    labelSingular: "Opportunity",
    labelPlural: "Opportunities",
    icon: "IconTargetArrow",
    description: "",
    custom: false,
    fields: [
      { name: "crewSize", label: "Crew size", type: "NUMBER", icon: "IconUsers" },
      { name: "services", label: "Services", type: "MULTI_SELECT", icon: "IconBriefcase", options: options([["FACTORY_LABOUR", "Factory labour"], ["LOADING_UNLOADING", "Loading and unloading"], ["HOUSEKEEPING", "Housekeeping and grounds"], ["OTHER", "Other"]]) },
      { name: "siteLocation", label: "Site", type: "TEXT", icon: "IconMapPin" },
      { name: "cluster", label: "Cluster", type: "SELECT", icon: "IconMapPin", options: CLUSTERS },
      { name: "startDate", label: "Start", type: "DATE", icon: "IconCalendar" },
      { name: "leadSource", label: "Lead source", type: "SELECT", icon: "IconWorld", options: options([["WEBSITE_FORM", "Website form"], ["PHONE", "Phone"], ["EMAIL", "Email"], ["WHATSAPP", "WhatsApp"], ["REFERRAL", "Referral"], ["OTHER", "Other"]]) },
      { name: "enquiry", label: "Enquiry", type: "TEXT", icon: "IconMessage", description: "What the client asked for, as sent." },
      { name: "caseId", label: "Case ID", type: "TEXT", icon: "IconHash", isUnique: true, description: "The contact form's case ID (the sync key)." },
      // What workers are told on WhatsApp (docs/crew-offers.md): the interview invitation, then where and when to come.
      { name: "offerJob", label: "Job (for workers)", type: "TEXT", icon: "IconTool", description: "The work, as workers read it in the interview invitation: \"Packing helper\"." },
      { name: "offerPlace", label: "Place (for workers)", type: "TEXT", icon: "IconMapPin", description: "Town or estate, as workers know it: \"SIDCUL, Haridwar\"." },
      {
        name: "stayAndFood",
        label: "Stay and food",
        type: "SELECT",
        icon: "IconHome",
        description: "What is given. Empty when nothing is: the invitation then has no stay and food line.",
        options: options([["ROOM", "Room given"], ["FOOD", "Food given"], ["ROOM_AND_FOOD", "Room and food given"]], ["sky", "yellow", "green"]),
      },
      { name: "reportAddress", label: "Interview at", type: "TEXT", icon: "IconMapPin", description: "Where an invited worker comes for the interview: gate, plot, estate." },
      { name: "reportAt", label: "Interview time", type: "DATE_TIME", icon: "IconCalendarTime", description: "Date and time of the interview. The reminder goes at 6 pm the evening before." },
      { name: "siteContact", label: "Ask for", type: "TEXT", icon: "IconUser", description: "Whom to ask for at the gate, with a phone: \"Ramesh, 98765 43210\"." },
      { name: "mapLink", label: "Map link", type: "TEXT", icon: "IconMap", description: "A Google Maps link to the gate (optional)." },
    ],
  },
  {
    nameSingular: "crewMember",
    namePlural: "crewMembers",
    labelSingular: "Crew member",
    labelPlural: "Crew members",
    icon: "IconUserCheck",
    description: "A worker invited to interview for a crew request. Its status drives the WhatsApp messages (docs/crew-offers.md).",
    custom: true,
    fields: [
      {
        name: "status",
        label: "Status",
        type: "SELECT",
        icon: "IconProgressCheck",
        description: "Invited sends the interview invitation; Interview fixed sends where and when; Not needed tells those who said yes the interviews are full. Said yes, Said no, No reply and Can't come are set from replies.",
        options: options(
          [
            ["OFFERED", "Invited"], ["SAID_YES", "Said yes"], ["SAID_NO", "Said no"], ["NO_REPLY", "No reply"], ["CONFIRMED", "Interview fixed"],
            ["CANT_COME", "Can't come"], ["REPORTED", "Came"], ["DIDNT_COME", "Didn't come"], ["NOT_NEEDED", "Not needed"],
          ],
          ["sky", "turquoise", "gray", "gray", "green", "orange", "purple", "red", "gray"],
        ),
      },
      { name: "messageNote", label: "Message note", type: "TEXT", icon: "IconAlertTriangle", description: "Why a message has not gone, or what to do (set by the automation)." },
      { name: "lastReply", label: "Last reply", type: "TEXT", icon: "IconMessageReply", description: "What the worker last sent on WhatsApp." },
      { name: "repliedAt", label: "Replied", type: "DATE_TIME", icon: "IconMessageReply" },
      { name: "offerSentAt", label: "Invite sent", type: "DATE_TIME", icon: "IconSend" },
      { name: "confirmationSentAt", label: "Interview details sent", type: "DATE_TIME", icon: "IconSend" },
      { name: "reminderSentAt", label: "Reminder sent", type: "DATE_TIME", icon: "IconBell" },
    ],
    relations: [
      { name: "person", label: "Worker", target: "person", inverseName: "crewMembers", inverseLabel: "Interview invites", icon: "IconUser", inverseIcon: "IconUserCheck" },
      { name: "opportunity", label: "Crew request", target: "opportunity", inverseName: "crewMembers", inverseLabel: "Crew members", icon: "IconUsersGroup", inverseIcon: "IconUserCheck" },
    ],
  },
];

// A job posting: one real opening on a crew request, published on the website (docs/job-postings.md).
// Staff fill the first group (the "Post job" form, or the record itself); f/jobs/publish fills the rest.
MODEL.push({
  nameSingular: "jobPosting",
  namePlural: "jobPostings",
  labelSingular: "Job posting",
  labelPlural: "Job postings",
  icon: "IconSpeakerphone",
  description: "A real opening on a crew request, published on vayasyaseva.com/jobs/open while Open. Name = the job title workers read (docs/job-postings.md).",
  custom: true,
  fields: [
    {
      name: "status",
      label: "Status",
      type: "SELECT",
      icon: "IconProgressCheck",
      description: "Open puts it on the website. Filled or Closed takes it down at once and tells Google. Expired is set when Apply by has passed.",
      options: options([["OPEN", "Open"], ["FILLED", "Filled"], ["CLOSED", "Closed"], ["EXPIRED", "Expired"]], ["green", "purple", "gray", "orange"]),
    },
    { name: "jobRole", label: "Role", type: "SELECT", icon: "IconTool", options: ROLES.filter((o) => o.value !== "ANY"), description: "Which kind of work: the page links the role's own page and its duties." },
    { name: "cluster", label: "Cluster", type: "SELECT", icon: "IconMapPin", options: CLUSTERS, description: "Empty: the crew request's." },
    { name: "locality", label: "Place (for workers)", type: "TEXT", icon: "IconMapPin", description: "Town or industrial area as workers know it: \"SIDCUL, Haridwar\". Never the client's name. Empty: the crew request's Place (for workers)." },
    { name: "pincode", label: "Pincode", type: "TEXT", icon: "IconMailbox", description: "Six digits, for Google's job search (optional)." },
    { name: "openings", label: "Openings", type: "NUMBER", icon: "IconUsers", description: "How many people. Empty: the crew request's crew size." },
    { name: "payFrom", label: "Pay from (₹)", type: "NUMBER", icon: "IconCurrencyRupee", description: "Rupees per day or month, as Pay per says. Empty: no pay shown." },
    { name: "payTo", label: "Pay up to (₹)", type: "NUMBER", icon: "IconCurrencyRupee", description: "Only for a range. Empty: \"from\" pay." },
    { name: "payPer", label: "Pay per", type: "SELECT", icon: "IconCalendar", options: options([["DAY", "Day"], ["MONTH", "Month"]], ["sky", "blue"]) },
    {
      name: "payBasis",
      label: "Pay basis",
      type: "SELECT",
      icon: "IconReceipt",
      description: "What the figure counts. Needed whenever pay is given.",
      options: options([["IN_HAND", "In hand (after PF and ESI)"], ["GROSS", "Gross (before PF and ESI)"], ["WITH_EMPLOYER_PF_ESI", "Including employer's PF and ESI"]], ["green", "blue", "yellow"]),
    },
    { name: "shift", label: "Shift", type: "SELECT", icon: "IconClock", options: options([["DAY", "Day"], ["NIGHT", "Night"], ["ROTATING", "Rotating"]], ["yellow", "purple", "sky"]) },
    { name: "hoursPerDay", label: "Hours a day", type: "NUMBER", icon: "IconClockHour8" },
    { name: "education", label: "Qualification", type: "SELECT", icon: "IconSchool", options: answerOptions("education", ["gray", "sky", "blue", "purple", "green"]), description: "The least needed. Empty: none." },
    { name: "experience", label: "Experience", type: "SELECT", icon: "IconBriefcase", options: answerOptions("experience", ["gray", "sky", "blue", "green"]), description: "The least needed. Empty or Fresher: freshers welcome." },
    {
      name: "gender",
      label: "Gender",
      type: "SELECT",
      icon: "IconGenderBigender",
      description: "Leave empty. Set only when the law allows it for this work and the client has said why (docs/job-postings.md).",
      options: options([["WOMEN", "Women only"], ["MEN", "Men only"]], ["pink", "blue"]),
    },
    {
      name: "stayAndFood",
      label: "Stay and food",
      type: "SELECT",
      icon: "IconHome",
      description: "What is given. Empty: the crew request's.",
      options: options([["ROOM", "Room given"], ["FOOD", "Food given"], ["ROOM_AND_FOOD", "Room and food given"]], ["sky", "yellow", "green"]),
    },
    { name: "employmentType", label: "Work type", type: "SELECT", icon: "IconBriefcase", options: options([["FULL_TIME", "Full time"], ["TEMPORARY", "Temporary"]], ["green", "orange"]), description: "Empty: full time." },
    { name: "startDate", label: "Start", type: "DATE", icon: "IconCalendarEvent", description: "Empty: the crew request's." },
    { name: "applyBy", label: "Apply by", type: "DATE", icon: "IconCalendarDue", description: "Last day to apply (Google's validThrough). Empty: 30 days after it goes up. It comes down after this day." },
    { name: "detailsEn", label: "Details (English)", type: "TEXT", icon: "IconAlignLeft", description: "Anything else workers should know, in plain words. Never the client's name or a phone number." },
    { name: "detailsHi", label: "Details (Hindi)", type: "TEXT", icon: "IconAlignLeft", description: "The same in Hindi (optional)." },
    { name: "detailsHiLatn", label: "Details (Hinglish)", type: "TEXT", icon: "IconAlignLeft", description: "The same in Hinglish (optional)." },
    // Set by f/jobs/publish.
    { name: "code", label: "Reference", type: "TEXT", icon: "IconHash", isUnique: true, description: "VS-O-XXXXXX, set when it first goes up; the last six characters are in its web address." },
    {
      name: "siteStatus",
      label: "On the website",
      type: "SELECT",
      icon: "IconWorld",
      description: "Set by the automation: Live, Not published (see Publish note) or Taken down.",
      options: options([["PENDING", "Going up"], ["LIVE", "Live"], ["HELD", "Not published"], ["REMOVED", "Taken down"]], ["sky", "green", "red", "gray"]),
    },
    { name: "publishNote", label: "Publish note", type: "TEXT", icon: "IconAlertTriangle", description: "What to fix before it can go up, or what went wrong (set by the automation)." },
    { name: "pageUrl", label: "Page", type: "TEXT", icon: "IconLink", description: "The English page on the website." },
    { name: "publishedAt", label: "Went up", type: "DATE_TIME", icon: "IconSend" },
    { name: "removedAt", label: "Taken down", type: "DATE_TIME", icon: "IconSendOff" },
    { name: "googleNotifiedAt", label: "Google told", type: "DATE_TIME", icon: "IconBrandGoogle", description: "When Google's Indexing API last accepted every page of it." },
  ],
  relations: [
    { name: "opportunity", label: "Crew request", target: "opportunity", inverseName: "jobPostings", inverseLabel: "Job postings", icon: "IconUsersGroup", inverseIcon: "IconSpeakerphone" },
  ],
});

// A call to the company number (Windmill f/leads/call_intake). Everything here is filled by the automation.
MODEL.push({
  nameSingular: "phoneCall",
  namePlural: "phoneCalls",
  labelSingular: "Phone call",
  labelPlural: "Phone calls",
  icon: "IconPhoneIncoming",
  description: "Every call the phone assistant answered, with what was said. Name = who called and what for.",
  custom: true,
  fields: [
    { name: "startedAt", label: "Called at", type: "DATE_TIME", icon: "IconCalendar" },
    { name: "kind", label: "About", type: "SELECT", icon: "IconTag", options: Object.values(CALL_KINDS).map(([value, label, color]) => ({ value, label, color })) },
    { name: "phone", label: "Phone", type: "PHONES", icon: "IconPhone", description: "The number they called from. Empty: hidden." },
    { name: "callBackPhone", label: "Call back on", type: "PHONES", icon: "IconPhoneOutgoing", description: "Only when they gave another number to call back on." },
    { name: "callerName", label: "Caller", type: "TEXT", icon: "IconUser", description: "As heard on the call." },
    { name: "callerCompany", label: "Company", type: "TEXT", icon: "IconBuilding", description: "As heard on the call." },
    { name: "requirement", label: "Requirement", type: "TEXT", icon: "IconUsers", description: "How many people and for what work, as heard on the call." },
    { name: "city", label: "City", type: "TEXT", icon: "IconMapPin" },
    { name: "language", label: "Language", type: "SELECT", icon: "IconLanguage", options: options(CALL_LANGUAGES.map((l) => [l.toUpperCase(), l])) },
    { name: "seconds", label: "Seconds", type: "NUMBER", icon: "IconClock", description: "How long the call lasted." },
    { name: "transcript", label: "What was said", type: "TEXT", icon: "IconMessages", settings: { displayedMaxRows: 99 }, description: "Both sides, written down by the phone assistant. It can mishear names and numbers." },
    { name: "whatsapp", label: "WhatsApp", type: "SELECT", icon: "IconBrandWhatsapp", options: Object.entries(CALL_WHATSAPP).map(([value, [label, color]]) => ({ value, label, color })), description: "The message sent after the call, if they agreed to one. Files they send back are in the WhatsApp Business app." },
    { name: "technicalProblem", label: "Technical problem", type: "BOOLEAN", icon: "IconAlertTriangle", description: "The assistant failed during this call: call them back." },
    { name: "caseId", label: "Case ID", type: "TEXT", icon: "IconHash", description: "The crew request it became, if any." },
    { name: "callId", label: "Call ID", type: "TEXT", icon: "IconKey", isUnique: true, description: "The phone company's ID for the call (the sync key)." },
  ],
  relations: [
    { name: "person", label: "Person", target: "person", inverseName: "phoneCalls", inverseLabel: "Phone calls", icon: "IconUser", inverseIcon: "IconPhoneIncoming" },
    { name: "opportunity", label: "Crew request", target: "opportunity", inverseName: "phoneCalls", inverseLabel: "Phone calls", icon: "IconUsersGroup", inverseIcon: "IconPhoneIncoming" },
  ],
});

/**
 * Fields taken out of the model: deactivated, then deleted with their data.
 * opportunity.offerStay (free text) became the stayAndFood select on 19 Nov 2026.
 */
const RETIRED_FIELDS: [string, string][] = [
  ["opportunity", "offerStay"],
  // The owner, 19 Nov 2026: Twenty shows only what the automation fills, plus what inviting workers needs.
  ["opportunity", "offerPay"],
  ["opportunity", "offerShift"],
  ["application", "status"],
];

/**
 * Twenty's own fields nobody fills (the owner, 19 Nov 2026: only fields the
 * automation fills, plus what inviting workers needs). Deactivated, not
 * deleted: their data stays and they can be turned back on in Settings.
 * The crew request's sales Stage goes too; leads no longer set it.
 */
const DEACTIVATED_FIELDS: [string, string][] = [
  ["opportunity", "stage"],
  ["opportunity", "amount"],
  ["opportunity", "closeDate"],
  ["opportunity", "owner"],
  ["company", "domainName"],
  ["company", "address"],
  ["company", "annualRevenue"],
  ["company", "accountOwner"],
  ["company", "linkedinLink"],
  ["person", "linkedinLink"],
];

const step = (s: string) => console.log(`${DRY_RUN ? "[dry run] " : ""}- ${s}`);

async function main() {
  const { base, stop } = await portForward();
  try {
    const gql = client(base, secret());
    const load = () => loadObjects(gql);
    let objects = await load();
    const byName = (n: string) => objects.find((o) => o.nameSingular === n);

    // 1. Custom objects
    for (const spec of MODEL.filter((m) => m.custom)) {
      if (byName(spec.nameSingular)) continue;
      step(`creating object ${spec.nameSingular}`);
      if (!DRY_RUN) {
        await gql("/metadata", `mutation($input: CreateOneObjectInput!) { createOneObject(input: $input) { id } }`, {
          input: {
            object: {
              nameSingular: spec.nameSingular,
              namePlural: spec.namePlural,
              labelSingular: spec.labelSingular,
              labelPlural: spec.labelPlural,
              icon: spec.icon,
              description: spec.description,
              isLabelSyncedWithName: false,
            },
          },
        });
      }
    }
    if (!DRY_RUN) objects = await load();

    // 2. Fields and select options
    for (const spec of MODEL) {
      const obj = byName(spec.nameSingular);
      if (!obj) {
        step(`(${spec.nameSingular} would exist: skipping its fields in the dry run)`);
        continue;
      }
      const existing = new Map(obj.fields.edges.map((e) => [e.node.name, e.node]));
      for (const f of spec.fields) {
        const have = existing.get(f.name);
        if (!have) {
          step(`creating field ${spec.nameSingular}.${f.name} (${f.type})`);
          if (!DRY_RUN) {
            await gql("/metadata", `mutation($input: CreateOneFieldMetadataInput!) { createOneField(input: $input) { id } }`, {
              input: {
                field: {
                  objectMetadataId: obj.id,
                  type: f.type,
                  name: f.name,
                  label: f.label,
                  icon: f.icon,
                  description: f.description,
                  isNullable: true,
                  ...(f.options ? { options: f.options.map((o, position) => ({ ...o, position })) } : {}),
                  ...(f.isUnique ? { isUnique: true } : {}),
                  ...(f.settings ? { settings: f.settings } : {}),
                  isLabelSyncedWithName: false,
                },
              },
            });
          }
        } else {
          const optionKey = (os: Option[] | null | undefined) => JSON.stringify((os ?? []).map((o) => [o.value, o.label]));
          if (f.options && optionKey(have.options) !== optionKey(f.options)) {
            step(`updating options of ${spec.nameSingular}.${f.name}`);
            if (!DRY_RUN) await updateOptions(gql, have, f.options);
          }
          // Labels and descriptions follow the model (staff read them in Twenty).
          // Twenty keeps a missing description as "": the same as none.
          if (have.label !== f.label || (f.description || null) !== (have.description || null)) {
            step(`relabelling ${spec.nameSingular}.${f.name} as "${f.label}"`);
            if (!DRY_RUN) {
              await gql("/metadata", `mutation($input: UpdateOneFieldMetadataInput!) { updateOneField(input: $input) { id } }`, {
                input: { id: have.id, update: { label: f.label, description: f.description ?? null } },
              });
            }
          }
        }
      }
      for (const r of spec.relations ?? []) {
        if (existing.has(r.name)) continue;
        const target = byName(r.target);
        step(`creating relation ${spec.nameSingular}.${r.name} -> ${r.target}.${r.inverseName}`);
        if (DRY_RUN || !target) continue;
        await gql("/metadata", `mutation($input: CreateOneFieldMetadataInput!) { createOneField(input: $input) { id } }`, {
          input: {
            field: {
              objectMetadataId: obj.id,
              type: "RELATION",
              name: r.name,
              label: r.label,
              icon: r.icon,
              isNullable: true,
              isLabelSyncedWithName: false,
              relationCreationPayload: { type: "MANY_TO_ONE", targetObjectMetadataId: target.id, targetFieldLabel: r.inverseLabel, targetFieldIcon: r.inverseIcon ?? spec.icon },
            },
          },
        });
      }
    }

    // 2b. Retired fields: deactivated, then deleted
    for (const [objectName, fieldName] of RETIRED_FIELDS) {
      const field = byName(objectName)?.fields.edges.map((e) => e.node).find((f) => f.name === fieldName);
      if (!field) continue;
      step(`removing retired field ${objectName}.${fieldName}`);
      if (DRY_RUN) continue;
      if (field.isActive) {
        await gql("/metadata", `mutation($input: UpdateOneFieldMetadataInput!) { updateOneField(input: $input) { id } }`, {
          input: { id: field.id, update: { isActive: false } },
        });
      }
      await gql("/metadata", `mutation($input: DeleteOneFieldInput!) { deleteOneField(input: $input) { id } }`, { input: { id: field.id } });
    }

    // 4. Views, record pages, the Jobs dashboard and the sidebar (layout.mts)
    if (!DRY_RUN) objects = await load();
    await applyLayout(gql, objects, { dryRun: DRY_RUN, reset: RESET_LAYOUT, resetViews: RESET_VIEWS, step });

    // 4b. Twenty's own fields nobody fills: deactivated, after the views that used them are gone
    if (!DRY_RUN) objects = await load();
    for (const [objectName, fieldName] of DEACTIVATED_FIELDS) {
      const field = byName(objectName)?.fields.edges.map((e) => e.node).find((f) => f.name === fieldName);
      if (!field?.isActive) continue;
      step(`deactivating ${objectName}.${fieldName}`);
      if (DRY_RUN) continue;
      await gql("/metadata", `mutation($input: UpdateOneFieldMetadataInput!) { updateOneField(input: $input) { id } }`, {
        input: { id: field.id, update: { isActive: false } },
      });
    }

    // 5. Demo records (Twenty's seed for a new workspace)
    if (REMOVE_DEMO) await removeDemo(gql);
    console.log(DRY_RUN ? "dry run: nothing changed" : "done");
  } finally {
    stop();
  }
}


/** Replaces a select's options. Records holding a dropped value are moved to `fallback` first. */
async function updateOptions(gql: Gql, field: MetaField, wanted: Option[], fallback?: string) {
  const kept = new Set(wanted.map((o) => o.value));
  const dropped = (field.options ?? []).map((o) => o.value).filter((v) => !kept.has(v));
  if (dropped.length && fallback) {
    // Opportunities are the only select we narrow; move their records first.
    await gql("/graphql", `mutation($filter: OpportunityFilterInput!, $data: OpportunityUpdateInput!) { updateOpportunities(filter: $filter, data: $data) { id } }`, {
      filter: { stage: { in: dropped } },
      data: { stage: fallback },
    });
  }
  // An option keeps its id: without it Twenty takes it for a new option, drops the old one and clears
  // every record that held it (crewMember.status lost its values that way on 20 Nov 2026).
  const idOf = (value: string) => (field.options ?? []).find((o) => o.value === value)?.id;
  const options = wanted.map((o, position) => ({ ...o, position, ...(idOf(o.value) ? { id: idOf(o.value) } : {}) }));
  await gql("/metadata", `mutation($input: UpdateOneFieldMetadataInput!) { updateOneField(input: $input) { id } }`, {
    input: { id: field.id, update: { options, ...(fallback ? { defaultValue: `'${fallback}'` } : {}) } },
  });
}

/** Twenty's sample data: the seeded people, companies, opportunities, dashboard and workflows. */
async function removeDemo(gql: Gql) {
  const demoCompanies = ["Notion", "Stripe", "Figma", "Airbnb", "Anthropic"];
  const demoPeople = ["Brian", "Dario", "Patrick", "Dylan", "Ivan"];
  const demoDeals = ["Platform Migration", "AI Model Training", "Workspace Expansion", "API Integration Deal", "Enterprise Plan Upgrade", "Design Partnership"];
  const demoWorkflows = ["Quick Lead", "Create company when adding a new person"];
  const demoDashboards = ["My First Dashboard"];
  const targets: [string, string, string, Record<string, unknown>][] = [
    ["opportunities", "Opportunity", "name", { name: { in: demoDeals } }],
    ["people", "Person", "name", { name: { firstName: { in: demoPeople } } }],
    ["companies", "Company", "name", { name: { in: demoCompanies } }],
  ];
  for (const [plural, type, , filter] of targets) {
    const Plural = plural[0].toUpperCase() + plural.slice(1);
    step(`removing demo ${plural}`);
    if (DRY_RUN) continue;
    // Soft delete, then destroy: the records leave the trash too.
    await gql("/graphql", `mutation($filter: ${type}FilterInput!) { delete${Plural}(filter: $filter) { id } }`, { filter });
    await gql("/graphql", `mutation($filter: ${type}FilterInput!) { destroy${Plural}(filter: { and: [$filter, { deletedAt: { is: NOT_NULL } }] }) { id } }`, { filter });
  }
  // Workflows and dashboards don't take a name filter in mutations: find their ids first.
  for (const [plural, label, names] of [
    ["workflows", "name", demoWorkflows],
    ["dashboards", "title", demoDashboards],
  ] as const) {
    const Plural = plural[0].toUpperCase() + plural.slice(1);
    const found = await gql<Record<string, { edges: { node: { id: string } & Record<string, string> }[] }>>(
      "/graphql",
      `{ ${plural}(first: 100) { edges { node { id ${label} } } } }`,
    );
    const ids = found[plural].edges.map((e) => e.node).filter((n) => (names as readonly string[]).includes(n[label])).map((n) => n.id);
    if (!ids.length) continue;
    step(`removing demo ${plural} (${ids.length})`);
    if (DRY_RUN) continue;
    await gql("/graphql", `mutation($ids: [UUID!]!) { delete${Plural}(filter: { id: { in: $ids } }) { id } }`, { ids });
    await gql("/graphql", `mutation($ids: [UUID!]!) { destroy${Plural}(filter: { id: { in: $ids }, deletedAt: { is: NOT_NULL } }) { id } }`, { ids });
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
