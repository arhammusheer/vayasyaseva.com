import type { TopicPage } from "@/content/topics/types";

/**
 * /holidays (1 Dec 2026): which governments have notified their 2027 list,
 * and how many paid holidays each state's Holidays Act gives factory
 * workers. The rows come from the state files (src/content/holidays/states).
 */
export const holidayHubTopic: TopicPage = {
  path: "/holidays",
  title: "Holiday List 2027: Central and State Lists, Factories",
  description:
    "The 2027 holiday lists of the central government, Uttar Pradesh, Tamil Nadu and Odisha, and each state's factory and shop holidays law: how many paid days.",
  breadcrumb: "Holidays",
  heading: "Holidays in 2027.",
  lede: "Each government notifies its own list of holidays for its offices. Factories and shops follow a different rule: the state's Holidays Act gives every worker a fixed number of paid national and festival holidays.",
  glance: [
    { label: "Central government offices", note: "public holidays in 2027", value: "17", key: true },
    { label: "Lists out for 2027", note: "of the governments here", value: "4" },
    { label: "Most states notify", note: "their list for the next year", value: "Dec" },
    { label: "Every state's factories", note: "the fixed national days", value: "26 Jan, 15 Aug, 2 Oct" },
  ],
  updatedFrom: "each government's notification and the states' Holidays Acts",
  rules: [],
  faqs: [
    {
      question: "Do private companies have to follow the government's holiday list?",
      answer: "No. The list closes government offices. A private factory or shop follows its state's Holidays Act and Shops Act, which fix how many paid national and festival holidays its workers get and how the festival days are chosen.",
    },
    {
      question: "Which holidays are fixed in every state?",
      answer: "Republic Day (26 January), Independence Day (15 August) and Gandhi Jayanti (2 October) are national holidays under every state's Act we cover. Several states add May Day (1 May), and Karnataka adds Rajyotsava (1 November).",
    },
    {
      question: "When will my state's 2027 list come out?",
      answer: "Most states notify the next year's list between October and December. Each state's page here shows when its 2026 list came out, and the 2027 list goes up when the government publishes it.",
    },
  ],
  sources: ["cg-hol-2027", "up-hol-2027", "tn-hol-2027", "od-hol-2027", "osh-code-2020"],
  links: [
    { href: "/minimum-wages", label: "Minimum wages by state" },
    { href: "/professional-tax", label: "Professional Tax by state" },
  ],
  checked: "2026-12-01",
};
