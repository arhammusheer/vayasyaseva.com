import type { StatutorySource } from "@/content/statutory";
import type { TopicRow } from "@/content/topics/types";

/**
 * The labour codes beside each state's Shops Act: one group shared by every
 * state page. Read on 10 Dec 2026 against the OSH Code as published in the
 * Gazette of India (Act 37 of 2020): s.2(1)(v) (an establishment is a place
 * of trade or business with ten or more workers), s.3 (registration within
 * sixty days, for establishments that come into existence after the Code's
 * commencement), ss.25 to 27 (eight hours a day, six days a week, overtime at
 * twice the rate of wages with the worker's consent), s.43 (women before
 * 6 a.m. and after 7 p.m. with consent, on the conditions the state
 * prescribes), s.120 (the Code has effect over inconsistent laws, but a more
 * favourable benefit continues) and s.143 (repeals: central Acts only, no
 * state Shops Act). In force from 21 November 2025 (the guide's commencement
 * notifications). How the Code's hours sit beside a state Act that allows
 * nine is left as the sections say: it is a reading for a lawyer, not us.
 */
export const SE_CODES_SOURCE_IDS = ["se-osh-code-2020"];

export const SE_CODES_SOURCES: StatutorySource[] = [
  {
    id: "se-osh-code-2020",
    title: "The Occupational Safety, Health and Working Conditions Code, 2020 (section 2(1)(v): establishment; section 3: registration; sections 25 to 27: hours, weekly holiday and overtime; section 43: women at night; section 120: more favourable benefits continue; section 143: repeals)",
    number: "Act No. 37 of 2020",
    date: "2020-09-28",
    authority: "Ministry of Law and Justice",
    url: "https://egazette.gov.in/WriteReadData/2020/222112.pdf",
  },
];

export const SE_CODES_RULES: { heading: string; rows: TopicRow[] } = {
  heading: "The labour codes",
  rows: [
    {
      label: "Both apply",
      text: "The Occupational Safety, Health and Working Conditions Code, in force since 21 November 2025, repeals central Acts only. The state's Shops Act stays in force beside it.",
    },
    {
      label: "Who the Code covers",
      text: "Any place where a trade, business or occupation is carried on with ten or more workers.",
    },
    {
      label: "Registration",
      text: "An establishment of that size that opened after the Code came into force also applies online for registration under the Code within 60 days, to the officer the state appoints.",
    },
    {
      label: "Hours",
      text: "The Code says no more than eight hours of work in a day and six days in a week, with overtime at twice the rate of wages and only with the worker's consent. Where a law, agreement or contract gives a worker something more favourable, the worker keeps it.",
    },
    {
      label: "Women at night",
      text: "Women may work before 6 a.m. and after 7 p.m. with their consent, on the conditions for safety, holidays and hours that the state prescribes.",
    },
  ],
};
