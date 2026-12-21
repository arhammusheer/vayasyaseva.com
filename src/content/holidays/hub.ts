import type { TopicPage } from "@/content/topics/types";

/**
 * /holidays (1 Dec 2026): which governments have notified their 2027 list,
 * and how many paid holidays each state's Holidays Act gives factory
 * workers. The rows come from the state files (src/content/holidays/states).
 *
 * 22 Dec 2026: all 27 published pages have their 2027 list; Madhya Pradesh
 * and Tripura, with none from a government, stay in review
 * (src/content/registry/pages.ts HOLIDAY_REVIEW). The table's counts are
 * worked out from the lists; the first glance figure is the central list's,
 * held to it by content:check C16.
 */
export const holidayHubTopic: TopicPage = {
  path: "/holidays",
  title: "Holiday List 2027 and 2026: Central and State Lists",
  description:
    "Holiday list 2027 for the central government and 26 states and UTs: public holidays with date and day, gazette notification PDFs, and paid holidays for factories.",
  breadcrumb: "Holidays",
  heading: "Holiday list 2027, state-wise.",
  lede: "Government holiday lists for 2027, central and state-wise, from the gazette notifications. Open your state for all the public holidays with date and day, restricted holidays and the notification PDF.",
  glance: [
    { label: "Central government", note: "gazetted holidays in 2027", value: "17", key: true },
    { label: "Republic Day", note: "Tuesday", value: "26 January" },
    { label: "Independence Day", note: "Sunday", value: "15 August" },
    { label: "Gandhi Jayanti", note: "Saturday", value: "2 October" },
  ],
  updatedFrom: "each government's notification and the states' Holidays Acts",
  rules: [],
  faqs: [
    {
      question: "How many gazetted holidays are there in 2027?",
      answer: "17 for central government offices in Delhi and New Delhi, and each employee can take any 2 of the 32 restricted holidays. State governments have their own lists: the number for each state is in the table above.",
    },
    {
      question: "Which are the three national holidays in 2027?",
      answer: "Republic Day on Tuesday, 26 January, Independence Day on Sunday, 15 August, and Gandhi Jayanti on Saturday, 2 October.",
    },
    {
      question: "Do private companies have to follow the government holiday list?",
      answer: "No. The list is for government offices. Private factories, shops and offices follow the Holidays Act or Shops Act of their state, which gives the number of paid national and festival holidays per year. A few states have no such law.",
    },
    {
      question: "Are bank holidays the same as government holidays?",
      answer: "Not fully. Bank holidays are declared under the Negotiable Instruments Act (NI Act). Most state lists give 1 April for yearly closing of accounts as a holiday for banks only, and some state holidays are not bank holidays.",
    },
    {
      question: "How do you check the lists?",
      answer: "Every date is from the government's own notification. We then tally each list, date for date, with at least two other publishers. If they differ, we go by the notification.",
    },
  ],
  sources: ["cg-hol-2027", "up-hol-2027", "tn-hol-2027", "od-hol-2027", "ap-hol-2027", "ga-hol-2027", "ka-hol-2027", "tg-hol-2027", "uk-hol-2027", "wb-hol-2027", "pb-hol-2027", "hr-hol-2027", "kl-hol-2027", "mn-hol-2027", "mh-hol-2027", "as-hol-2027", "dl-hol-2027", "jk-hol-2027", "br-hol-2027", "gj-hol-2027", "rj-hol-2027", "py-hol-2027", "jh-hol-2027", "ml-hol-2027", "hp-hol-2027", "sk-hol-2027", "nl-hol-2027", "osh-code-2020"],
  links: [
    { href: "/minimum-wages", label: "Minimum wages by state" },
    { href: "/professional-tax", label: "Professional Tax by state" },
  ],
  checked: "2026-12-22",
};
