import type { TopicPage } from "@/content/topics/types";

/**
 * /holidays (1 Dec 2026): which governments have notified their 2027 list,
 * and how many paid holidays each state's Holidays Act gives factory
 * workers. The rows come from the state files (src/content/holidays/states).
 *
 * 2 Dec 2026: every state and UT researched; 17 governments published (the
 * rest in review, src/content/registry/pages.ts HOLIDAY_REVIEW), each with
 * its 2026 list where the government hosts one. The counts below are of the
 * published pages: update them when a page is published or a list added.
 * The "2027 lists here" figure is recounted from the state files when the
 * hub renders (src/components/pages/holidays.tsx), so the value below is
 * only its fallback (22 Dec 2026: all 27; Madhya Pradesh and Tripura,
 * with no 2027 list from a government, stay in review).
 */
export const holidayHubTopic: TopicPage = {
  path: "/holidays",
  title: "Holiday List 2027 and 2026: Central and State Lists",
  description:
    "Holiday lists for 2027 and 2026 from 27 governments, each checked against two other publishers, and each state's factory and shop holidays law: the paid days.",
  breadcrumb: "Holidays",
  heading: "Holidays in 2027.",
  lede: "Each government notifies its own list of holidays for its offices, and each list here is read from the government's copy for 2027 and 2026. Factories and shops follow a different rule: the state's Holidays Act or Shops Act gives every worker a fixed number of paid holidays.",
  glance: [
    { label: "Central government offices", note: "public holidays in 2027", value: "17", key: true },
    { label: "2027 lists here", note: "of the 27 governments here", value: "27" },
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
      answer: "Republic Day (26 January), Independence Day (15 August) and Gandhi Jayanti (2 October) are national holidays under most states' Acts. Several states add May Day (1 May), and Karnataka adds Rajyotsava (1 November). West Bengal's Shops Act fixes no day: each state's page says what its law requires.",
    },
    {
      question: "When will my state's 2027 list come out?",
      answer: "Most states notify the next year's list between October and December. Each state's page here shows its 2026 list in full and when it came out, and the 2027 list goes up when the government publishes it.",
    },
    {
      question: "How do you check the lists?",
      answer: "Every date comes from the government's own notification. Each list is then compared, date for date, with at least two other publishers, such as payroll and compliance sites or newspapers, and each page names them under the list. Where they disagree, the notification decides.",
    },
  ],
  sources: ["cg-hol-2027", "up-hol-2027", "tn-hol-2027", "od-hol-2027", "ap-hol-2027", "ga-hol-2027", "ka-hol-2027", "tg-hol-2027", "uk-hol-2027", "wb-hol-2027", "pb-hol-2027", "hr-hol-2027", "kl-hol-2027", "mn-hol-2027", "mh-hol-2027", "as-hol-2027", "dl-hol-2027", "jk-hol-2027", "br-hol-2027", "gj-hol-2027", "rj-hol-2027", "py-hol-2027", "jh-hol-2027", "ml-hol-2027", "hp-hol-2027", "sk-hol-2027", "nl-hol-2027", "osh-code-2020"],
  links: [
    { href: "/minimum-wages", label: "Minimum wages by state" },
    { href: "/professional-tax", label: "Professional Tax by state" },
  ],
  checked: "2026-12-22",
};
