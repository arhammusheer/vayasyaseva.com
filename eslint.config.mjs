import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * The business phone stays off the jobs pages and the privacy notice and
 * terms they link to. That code, and the shared header and footer (which get
 * the phone as a prop from the business, location and reference layouts),
 * must not import it or the business JSON-LD graph that carries it.
 * See src/content/business-contact.ts; `pnpm phone:check` checks the output.
 */
const businessOnly = {
  paths: [
    {
      name: "@/content/business-contact",
      message: "The business phone stays off the jobs pages, the privacy notice and the terms.",
    },
    {
      name: "@/lib/business-graph",
      message: "The business graph carries the phone. Use phoneFreeGraphSchema() from @/lib/structured-data.",
    },
  ],
  patterns: [
    {
      group: ["**/business-contact", "**/business-graph"],
      message: "The business phone stays off the jobs pages, the privacy notice and the terms.",
    },
  ],
};

/**
 * Measurement goes through src/lib/measurement (docs/marketing-stack.md):
 * call sites use the gateway (browser) or server.ts (server); only its
 * vendors/ files load a vendor's library or touch its globals.
 */
const MEASUREMENT = "Measurement goes through src/lib/measurement: the gateway in the browser, server.ts on the server.";
const measurementOnly = {
  paths: [
    { name: "@next/third-parties/google", message: MEASUREMENT },
    { name: "@vercel/analytics", message: MEASUREMENT },
    { name: "@/lib/server-events", message: `${MEASUREMENT} Use reportServerCount.` },
    { name: "@/lib/google-ads-conversions", message: `${MEASUREMENT} Use reportAdClickConversion.` },
  ],
  patterns: [{ group: ["@vercel/analytics/*"], message: MEASUREMENT }],
};
const measurementSyntax = [
  { selector: "MemberExpression[object.name='window'][property.name='umami']", message: `${MEASUREMENT} Umami is vendors/umami.ts.` },
  { selector: "MemberExpression[object.name='window'][property.name='fbq']", message: `${MEASUREMENT} Meta is vendors/meta.ts.` },
  { selector: "Identifier[name='dataLayer']", message: `${MEASUREMENT} The Google tag is vendors/ga4.ts and vendors/google-ads.ts.` },
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx,js,jsx,mjs}"],
    ignores: ["src/lib/measurement/**"],
    rules: {
      "no-restricted-imports": ["error", measurementOnly],
      "no-restricted-syntax": ["error", ...measurementSyntax],
    },
  },
  {
    files: [
      "src/app/\\[locale\\]/(jobs)/**",
      "src/app/\\[locale\\]/(legal)/**",
      "src/components/jobs/**",
      "src/components/layout/header.tsx",
      "src/components/layout/footer.tsx",
      "src/components/layout/nav-links.ts",
      "src/components/pages/{jobs,job-role,job-hub,job-cluster,quick-apply,jobs-privacy}.tsx",
      "src/components/sections/paused-notice.tsx",
      "src/content/pages/{jobs,job-roles,job-hubs,job-clusters,quick-apply,jobs-privacy}.ts",
      "src/app/(picker)/**",
    ],
    rules: {
      // Both lists: a later config's options replace an earlier one's for the same rule.
      "no-restricted-imports": [
        "error",
        { paths: [...businessOnly.paths, ...measurementOnly.paths], patterns: [...businessOnly.patterns, ...measurementOnly.patterns] },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generated Windmill scripts (integrations/windmill/build.mts): plain JS bundles.
    "integrations/windmill/f/**",
    // Claude Code session files and the worktrees other sessions check out inside the repo.
    ".claude/**",
  ]),
]);

export default eslintConfig;
