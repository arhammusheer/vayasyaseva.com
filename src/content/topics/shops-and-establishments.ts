import type { TopicPage } from "./types";

/**
 * /shops-and-establishments (10 Dec 2026): the hub. The table and the
 * threshold figure come from the state files (src/content/se/states); the
 * text here only states what those files settle, state by state, and the
 * OSH Code's sections (src/content/se/codes.ts). The lede, glance and
 * FAQs name the published states only (src/content/registry/pages.ts
 * SE_REVIEW): when a state is promoted, add it here too.
 */
export const seTopic: TopicPage = {
  path: "/shops-and-establishments",
  title: "Shop Act Licence by State 2026: Who Registers, Fee",
  description:
    "Shops and Establishments registration in each state: who registers, from how many workers, the fee and validity, with each state's working hours, leave and rules.",
  breadcrumb: "Shops and Establishments",
  heading: "Shops and Establishments by state.",
  lede: "Each state has its own Shops and Establishments Act and decides who registers. Telangana, Kerala and West Bengal register every shop and establishment; Tamil Nadu starts at 10 workers, and Uttar Pradesh, Uttarakhand, Haryana and Punjab at 20.",
  glance: [
    { label: "Every shop registers", note: "Telangana, Kerala, West Bengal", value: "Any size", key: true },
    { label: "Tamil Nadu", note: "workers and up", value: "10" },
    { label: "UP, Uttarakhand, Haryana, Punjab", note: "workers and up", value: "20" },
    { label: "No fee", note: "Uttarakhand and Punjab", value: "₹0" },
  ],
  updatedFrom: "each state's Shops and Establishments Act, rules and notifications",
  rules: [],
  faqs: [
    {
      question: "Is shop and establishment registration required for fewer than 10 employees?",
      answer: "It depends on the state. Telangana, Kerala and West Bengal register every shop and establishment, whatever its size. Tamil Nadu registers from 10 workers, Rajasthan from 11, and Uttar Pradesh, Uttarakhand, Haryana and Punjab from 20; Haryana and Punjab ask a smaller business for an online intimation instead.",
    },
    {
      question: "Does a shop act registration need renewal?",
      answer: "Not in Tamil Nadu, Uttar Pradesh, Uttarakhand, Rajasthan or Haryana, where it is issued once, and Punjab dropped its yearly renewal in 2025. Telangana's stays valid on an annual fee paid by 1 December, Kerala's runs for the calendar year and is renewed with the fee, and West Bengal's is deemed renewed with no renewal fee.",
    },
    {
      question: "Does the OSH Code replace the Shops and Establishments Act?",
      answer: "No. The Occupational Safety, Health and Working Conditions Code, in force since 21 November 2025, repeals central Acts only, so each state's Shops Act stays. A business with ten or more workers that opened after the Code came into force also registers under the Code, online, within 60 days.",
    },
    {
      question: "Which state's Act applies?",
      answer: "The Act of the state where the shop or office is. Each state sets its own threshold, fee, working hours and leave, so a business in two states follows two Acts.",
    },
  ],
  sources: ["se-osh-code-2020"],
  links: [
    { href: "/holidays", label: "Holidays and the factory and shop holidays law" },
    { href: "/minimum-wages", label: "Minimum wages by state" },
    { href: "/professional-tax", label: "Professional Tax by state" },
  ],
  checked: "2026-12-10",
};
