/**
 * Identity, links and site-wide copy.
 * Everything a visitor reads on the site lives in `src/content/`; the
 * components only lay it out.
 */

/**
 * The address used for canonical links, the sitemap and social preview
 * images. It has to be one that resolves, or link previews come up empty.
 *
 * This is the custom domain. Search engines are told that every page lives
 * here, so the Vercel address (portfolio-five-mauve-38.vercel.app) should
 * redirect to it: Vercel, Settings, Domains. NEXT_PUBLIC_SITE_URL overrides
 * it, for a preview or if the domain ever changes.
 */
const fallbackUrl = "https://www.divyanshmaewal.com";

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl,
  name: "Divyansh Maewal",
  initials: "DM",
  role: "Lead AI Deployment Engineer",
  employer: "Super AI Polaris",
  employerLocation: "New Delhi",
  location: "New Delhi, India",
  timezone: "IST, UTC+5:30",
  /** The same zone by its IANA name and short name, for the live clock. */
  timezoneId: "Asia/Kolkata",
  timezoneShort: "IST",
  email: "maewal.divyansh@gmail.com",
  linkedin: "https://www.linkedin.com/in/divyansh-maewal-aa711b1a6",
  linkedinLabel: "linkedin.com/in/divyansh-maewal",
  github: "https://github.com/IndurasArrow",
  /** The PDF in /public. Replace the file to update the CV; keep the name. */
  cv: "/Divyansh_Maewal_CV.pdf",
  title: "Divyansh Maewal · Freelance AI and custom software engineer",
  description:
    "Freelance engineer in New Delhi for custom software and AI projects: web and mobile apps, LLM and agent features, MVPs, takeovers and cloud migrations.",
  focus: [
    "Forward-deployed engineering",
    "Agentic AI",
    "LLM applications",
    "Speech AI",
    "Production delivery",
  ],
  /**
   * The day the content of the site last changed, as YYYY-MM-DD. Set it by
   * hand, with the content. It is the "last modified" date search engines
   * are given (the sitemap and the structured data), the "Updated" line in
   * the footer, and where the "now" line sits on the year's timeline.
   */
  modified: "2026-12-29",
} as const;

export const nav = [
  { id: "services", label: "Services", mobile: false },
  { id: "work", label: "Work", mobile: true },
  { id: "domains", label: "Domains", mobile: false },
  { id: "method", label: "Method", mobile: false },
  { id: "about", label: "About", mobile: true },
  { id: "contact", label: "Contact", mobile: true },
] as const;

export const hero = {
  eyebrow: `${site.role} at ${site.employer}, ${site.employerLocation}`,
  headline: ["Forward Deployed", "Engineer"],
  body: "I take AI products from handover to production: the LLM, agent, speech and vision features, and the apps, backends and cloud around them.",
  /**
   * Cycled in the hero, one at a time. `shape` is the form the particle
   * swarm takes while the item shows (see `src/lib/shapes.ts`).
   */
  rotating: [
    { label: "agentic AI", shape: "agentic" },
    { label: "LLM apps and RAG", shape: "llm" },
    { label: "live speech translation", shape: "speech" },
    { label: "vision analytics", shape: "vision" },
    { label: "cloud cut-overs", shape: "cutover" },
    { label: "full-stack platforms", shape: "stack" },
  ],
};

export const about =
  "I am a tech lead and AI deployment engineer, forward-deployed on client projects. I take products from handover to production, and I stay hands-on while doing it: every feature goes through a written spec and plan, a fresh coding sub-agent per task, and review sub-agents that check each task before it is accepted. I trained as a UX and UI designer before I moved into engineering.";

/** The small graphic drawn under a headline figure. */
export type StatGraphic =
  | { kind: "dots"; count: number; columns: number }
  | { kind: "steps"; steps: string[]; note: string }
  | {
      kind: "bars";
      unit: string;
      max: number;
      before: { label: string; low: number; high: number };
      after: { label: string; value: number };
    }
  | { kind: "share"; part: number; whole: number; cells: number; columns: number };

export type Metric = {
  value: string;
  unit?: string;
  label: string;
  detail?: string;
  graphic?: StatGraphic;
  /** The case study the figure comes from, by project id. */
  project?: string;
};

/** The four numbers the page leads with. Each is repeated in its case study. */
export const ledger: Metric[] = [
  {
    value: "438",
    label: "Pull requests merged in ten weeks",
    detail: "One dot per pull request, on a food-delivery platform I took over before launch.",
    graphic: { kind: "dots", count: 438, columns: 30 },
    project: "food-delivery",
  },
  {
    value: "140k+",
    label: "Quotations cut over to Azure",
    detail: "A client's production finance CRM, moved in three steps.",
    graphic: {
      kind: "steps",
      steps: ["Staged restore", "Schema migration", "Database swap"],
      note: "Rollback kept",
    },
    project: "crm",
  },
  {
    value: "0.85",
    unit: "s",
    label: "Median speech-translation delay",
    detail: "Down from a client-reported 5 to 6 seconds.",
    graphic: {
      kind: "bars",
      unit: "s",
      max: 6,
      before: { label: "Before", low: 5, high: 6 },
      after: { label: "After", value: 0.85 },
    },
    project: "speech-translation",
  },
  {
    value: "352k",
    label: "Payment records verified by OCR",
    detail: "5,440 flagged for review: about 1.5%, the three lit dots in 200.",
    graphic: { kind: "share", part: 5440, whole: 352000, cells: 200, columns: 25 },
    project: "crm",
  },
];
