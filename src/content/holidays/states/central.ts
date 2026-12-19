import type { HolidayStateDetail } from "../types";

/**
 * Central government, read on 1 Dec 2026 against DoPT O.M. F.No.12/2/2023-JCA
 * of 16 Jul 2026 (paras 1 to 11, Annexure I: 17 holidays, Annexure II: 32
 * restricted holidays), in the copy the Department of Posts forwarded on
 * 8 Sep 2026 (India Post's site; the dopt.gov.in original was not fetched).
 * The list binds central government offices only: no central Act gives
 * private factories or shops national or festival holidays, and the OSH
 * Code 2020 adds none.
 *
 * 2026, read on 2 Dec 2026 against DoPT O.M. F.No.12/2/2023-JCA of 3 Jul
 * 2025 (paras 1 to 11, Annexure I: 17 holidays, Annexure II: 34 restricted
 * holidays), a scan of the signed O.M. in the copy the CAG's office in Tamil
 * Nadu posts (cag.gov.in, served from its CDN; dopt.gov.in renders its
 * documents with script only). Later changes: Id-ul-Zuha in Delhi moved
 * to 28 May (DoPT O.M. of 22 May 2026, read in ICMR's circular of 25 May
 * 2026), applied to its row (19 Dec 2026); and 14 Apr 2026 declared a
 * holiday for Dr B.R. Ambedkar's birthday (O.M. No. 12/4/2020-JCA of 9 Apr
 * 2026, India Post's copy), for all central offices, named in the note.
 *
 * Left out: the state-wise lists of the Central Government Employees Welfare
 * Coordination Committees (the 3 variable holidays outside Delhi), found
 * only on unofficial sites.
 */
export const holidayState: HolidayStateDetail = {
  slug: "central",
  name: "Central government",
  lists: {
    2027: {
      sourceId: "cg-hol-2027",
      notified: "DoPT O.M. No. 12/2/2023-JCA, 16 July 2026",
      holidays: [
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-15", name: "Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "public" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "public" },
        { date: "2027-06-16", name: "Muharram", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-15", name: "Milad-un-Nabi or Id-e-Milad (Prophet Mohammad's Birthday)", kind: "public" },
        { date: "2027-08-25", name: "Janmashtami (Vaishnav)", kind: "public" },
        { date: "2027-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2027-10-09", name: "Dussehra (Vijaya Dashmi)", kind: "public" },
        { date: "2027-10-29", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2027-11-14", name: "Guru Nanak's Birthday", kind: "public" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
        { date: "2027-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2027-01-14", name: "Makar Sankranti / Magha Bihu", kind: "restricted" },
        { date: "2027-01-15", name: "Pongal, Guru Gobind Singh's Birthday", kind: "restricted" },
        { date: "2027-02-11", name: "Sri Panchami, Basant Panchami", kind: "restricted" },
        { date: "2027-02-19", name: "Shivaji Jayanti", kind: "restricted" },
        { date: "2027-02-20", name: "Guru Ravi Das's Birthday", kind: "restricted" },
        { date: "2027-03-02", name: "Swami Dayananda Saraswati's Birthday", kind: "restricted" },
        { date: "2027-03-05", name: "Jamat-ul-Vida", kind: "restricted" },
        { date: "2027-03-06", name: "Maha Shivratri", kind: "restricted" },
        { date: "2027-03-22", name: "Holika Dahan, Dolyatra", kind: "restricted" },
        { date: "2027-03-28", name: "Easter Sunday", kind: "restricted" },
        { date: "2027-04-07", name: "Chaitra Sukladi / Gudi Padava / Ugadi / Cheti Chand / 1st Navratra", kind: "restricted" },
        { date: "2027-04-14", name: "Vaisakhi / Vishu / Meshadi (Tamil New Year's Day)", kind: "restricted" },
        { date: "2027-04-15", name: "Vaisakhadi (Bengal) / Bahag Bihu (Assam)", kind: "restricted" },
        { date: "2027-05-09", name: "Guru Rabindranath Tagore's Birthday", kind: "restricted" },
        { date: "2027-07-05", name: "Rath Yatra", kind: "restricted" },
        { date: "2027-08-15", name: "Parsi New Year's Day / Navroz", kind: "restricted" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2027-09-04", name: "Ganesh Chaturthi / Vinayak Chaturthi", kind: "restricted" },
        { date: "2027-09-12", name: "Onam or Thiru Onam Day", kind: "restricted" },
        { date: "2027-10-06", name: "Dussehra (Saptami)", kind: "restricted" },
        { date: "2027-10-07", name: "Dussehra (Mahashtami)", kind: "restricted" },
        { date: "2027-10-08", name: "Dussehra (Mahanavmi)", kind: "restricted" },
        { date: "2027-10-15", name: "Maharishi Valmiki's Birthday", kind: "restricted" },
        { date: "2027-10-18", name: "Karaka Chaturthi (Karwa Chauth)", kind: "restricted" },
        { date: "2027-10-28", name: "Naraka Chaturdasi", kind: "restricted" },
        { date: "2027-10-30", name: "Govardhan Puja", kind: "restricted" },
        { date: "2027-10-31", name: "Bhai Duj", kind: "restricted" },
        { date: "2027-11-04", name: "Pratihar Shashthi or Surya Shashthi (Chhath Puja)", kind: "restricted" },
        { date: "2027-11-24", name: "Guru Teg Bahadur's Martyrdom Day", kind: "restricted" },
        { date: "2027-12-12", name: "Hazarat Ali's Birthday", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
      ],
      restrictedNote: "Each employee can take any two of the 32 restricted holidays, which are listed for offices in Delhi and New Delhi.",
      secondary: [
        { publisher: "StaffNews", url: "https://www.staffnews.in/2026/07/list-of-holidays-for-the-year-2027-gazetted.html", date: "2026-07-18", agrees: "all 17 holidays and the O.M. number" },
        { publisher: "StaffNews", url: "https://www.staffnews.in/2026/07/list-of-restricted-holidays-for-the-year-2027.html", date: "2026-07-18", agrees: "all 32 restricted holidays" },
        { publisher: "People Matters", url: "https://www.peoplematters.in/article/business/central-government-holiday-list-2027-key-dates-for-business-operations-and-employee-leave-52957", date: "2026-10-26", agrees: "all 17 holidays and the 20 restricted holidays it lists" },
      ],
    },
    2026: {
      sourceId: "cg-hol-2026",
      notified: "DoPT O.M. No. 12/2/2023-JCA, 3 July 2025",
      holidays: [
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-03-04", name: "Holi", kind: "public" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "public" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "public" },
        { date: "2026-05-28", name: "Id-ul-Zuha (Bakrid) (moved from 27 May)", kind: "public" },
        { date: "2026-06-26", name: "Muharram", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-26", name: "Milad-un-Nabi or Id-e-Milad (Birthday of Prophet Mohammad)", kind: "public" },
        { date: "2026-09-04", name: "Janmashtami (Vaishnav)", kind: "public" },
        { date: "2026-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2026-10-20", name: "Dussehra", kind: "public" },
        { date: "2026-11-08", name: "Diwali (Deepavali)", kind: "public" },
        { date: "2026-11-24", name: "Guru Nanak's Birthday", kind: "public" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
        { date: "2026-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2026-01-03", name: "Hazarat Ali's Birthday", kind: "restricted" },
        { date: "2026-01-14", name: "Makar Sankranti", kind: "restricted" },
        { date: "2026-01-14", name: "Magha Bihu / Pongal", kind: "restricted" },
        { date: "2026-01-23", name: "Sri Panchami, Basant Panchami", kind: "restricted" },
        { date: "2026-02-01", name: "Guru Ravi Das's Birthday", kind: "restricted" },
        { date: "2026-02-12", name: "Birthday of Swami Dayananda Saraswati", kind: "restricted" },
        { date: "2026-02-15", name: "Maha Shivratri", kind: "restricted" },
        { date: "2026-02-19", name: "Shivaji Jayanti", kind: "restricted" },
        { date: "2026-03-03", name: "Holika Dahan", kind: "restricted" },
        { date: "2026-03-03", name: "Dolyatra", kind: "restricted" },
        { date: "2026-03-19", name: "Chaitra Sukladi / Gudi Padava / Ugadi / Cheti Chand", kind: "restricted" },
        { date: "2026-03-20", name: "Jamat-ul-Vida", kind: "restricted" },
        { date: "2026-04-05", name: "Easter Sunday", kind: "restricted" },
        { date: "2026-04-14", name: "Vaisakhi / Visu / Meshadi (Tamil New Year's Day)", kind: "restricted" },
        { date: "2026-04-15", name: "Vaisakhadi (Bengal) / Bahag Bihu (Assam)", kind: "restricted" },
        { date: "2026-05-09", name: "Birthday of Guru Rabindranath Tagore", kind: "restricted" },
        { date: "2026-07-16", name: "Rath Yatra", kind: "restricted" },
        { date: "2026-08-15", name: "Parsi New Year's Day / Nauraj", kind: "restricted" },
        { date: "2026-08-26", name: "Onam or Thiru Onam Day", kind: "restricted" },
        { date: "2026-08-28", name: "Raksha Bandhan", kind: "restricted" },
        { date: "2026-09-14", name: "Ganesh Chaturthi / Vinayak Chaturthi", kind: "restricted" },
        { date: "2026-10-18", name: "Dussehra (Saptami)", kind: "restricted" },
        { date: "2026-10-19", name: "Dussehra (Mahashtami)", kind: "restricted" },
        { date: "2026-10-20", name: "Dussehra (Mahanavmi)", kind: "restricted" },
        { date: "2026-10-26", name: "Maharishi Valmiki's Birthday", kind: "restricted" },
        { date: "2026-10-29", name: "Karaka Chaturthi (Karwa Chauth)", kind: "restricted" },
        { date: "2026-11-08", name: "Naraka Chaturdasi", kind: "restricted" },
        { date: "2026-11-09", name: "Govardhan Puja", kind: "restricted" },
        { date: "2026-11-11", name: "Bhai Duj", kind: "restricted" },
        { date: "2026-11-15", name: "Pratihar Shashthi or Surya Shashthi (Chhath Puja)", kind: "restricted" },
        { date: "2026-11-24", name: "Guru Teg Bahadur's Martyrdom Day", kind: "restricted" },
        { date: "2026-12-23", name: "Hazarat Ali's Birthday", kind: "restricted" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
      ],
      restrictedNote:
        "Each employee can take any two of the 34 restricted holidays, which are listed for offices in Delhi and New Delhi. Later O.M.s declared 14 April (Dr B.R. Ambedkar's birthday) a holiday for all central government offices, and moved Id-ul-Zuha in Delhi and New Delhi from 27 to 28 May, the date shown.",
      secondary: [
        { publisher: "StaffNews", url: "https://www.staffnews.in/2025/07/list-of-holidays-2026-closed-holidays.html", date: "2025-07-06", agrees: "all 17 holidays as first notified (Id-ul-Zuha on 27 May)" },
        { publisher: "StaffNews", url: "https://www.staffnews.in/2025/07/list-of-holidays-2026-restricted-holidays.html", date: "2025-07-06", agrees: "all 34 restricted holidays" },
        { publisher: "GConnect", url: "https://www.gconnect.in/news/holidays-to-be-observed-in-central-government-offices-during-the-year-2026.html", date: "2025-07-07", agrees: "all 17 holidays as first notified (Id-ul-Zuha on 27 May), all 34 restricted holidays and the O.M.'s date" },
      ],
    },
  },
  factory: { act: "No central Act; each state's", national: 0, festival: 0, total: 0, compulsory: [], workRule: "none" },
  title: "Central Government Holiday List 2027: 17 Holidays",
  description:
    "The central government's 2027 holiday list: 17 holidays for its offices in Delhi, plus any 2 of 32 restricted holidays. Offices elsewhere keep 14 and pick 3.",
  heading: "Central government holidays, 2027.",
  lede: "Central government offices in Delhi and New Delhi close on 17 days in 2027, and each employee can take two restricted holidays as well. The list binds government offices only: private factories and shops follow their state's law.",
  glance: [
    { label: "Holidays in 2027", note: "offices in Delhi and New Delhi", value: "17", key: true },
    { label: "Restricted holidays", note: "each employee picks two", value: "2 of 32" },
    { label: "Offices outside Delhi", note: "compulsory, plus 3 chosen in the state", value: "14 + 3" },
    { label: "Central industrial units", note: "including 26 Jan, 15 Aug, 2 Oct", value: "Up to 16" },
  ],
  updatedFrom: "the Department of Personnel and Training's office memorandums for 2026 and 2027",
  rules: [
    {
      heading: "Central government offices",
      rows: [
        { label: "Delhi and New Delhi", text: "The 17 holidays in the list, and any two of the 32 restricted holidays, which each employee chooses." },
        { label: "Outside Delhi", text: "Fourteen compulsory holidays, from Republic Day to Id-e-Milad, and three more chosen from a list of 12 by the Central Government Employees Welfare Coordination Committee in the state capital. The nine left over go into that state's restricted holidays." },
        { label: "Weekly offs", text: "No substitute holiday is given when a holiday falls on a weekly off or another non-working day, or when two festivals fall on the same day." },
        { label: "Moon dates", text: "The dates of Id-ul-Fitr, Id-ul-Zuha, Muharram and Id-e-Milad can change with the sighting of the moon. A change at short notice can be announced through PIB, television, radio or newspapers." },
        { label: "Central undertakings", text: "Central government organisations that run industrial, commercial or trading establishments observe up to 16 holidays a year, including 26 January, 15 August and 2 October, and choose the rest themselves." },
      ],
    },
    {
      heading: "Private employers",
      rows: [
        { label: "Factories and shops", text: "This list does not bind them. A private factory follows its state's Holidays Act, and a shop its state's Shops Act: these fix how many paid national and festival holidays workers get and how the festival days are chosen." },
        { label: "Banks", text: "Bank holidays follow the instructions of the Department of Financial Services, not this list." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Each state's Holidays Act and Shops Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many gazetted holidays are there in 2027?",
      answer: "Seventeen, for central government offices in Delhi and New Delhi. Independence Day and Id-e-Milad both fall on Sunday, 15 August. Each employee can also take any two of the 32 restricted holidays.",
    },
    {
      question: "Do private companies have to follow the central government's list?",
      answer: "No. It closes central government offices. A private factory or shop gives the paid holidays its state's Holidays Act and Shops Act require, usually 26 January, 15 August and 2 October and a few festivals.",
    },
    {
      question: "Which holidays do central offices outside Delhi observe?",
      answer: "Fourteen compulsory holidays, including the three national days, Diwali, Dussehra, Christmas and both Ids, and three more chosen by the coordination committee in the state capital from a list of 12.",
    },
  ],
  sourceIds: ["cg-hol-2027", "cg-hol-2026", "cg-hol-2026-ambedkar", "cg-hol-2026-bakrid", "osh-code-2020"],
  sources: [
    {
      id: "cg-hol-2027",
      title: "Holidays to be observed in Central Government Offices during the year 2027 (Annexure I: 17 holidays; Annexure II: restricted holidays), in the copy the Department of Posts forwarded on 8 September 2026",
      number: "O.M. No. 12/2/2023-JCA",
      date: "2026-07-16",
      authority: "Department of Personnel and Training, Government of India",
      url: "https://utilities.cept.gov.in/dop/pdfbind.ashx?id=15435",
    },
    {
      id: "cg-hol-2026",
      title: "Holidays to be observed in Central Government Offices during the year 2026 (Annexure I: 17 holidays; Annexure II: 34 restricted holidays), in the copy the Comptroller and Auditor General's office in Tamil Nadu posts",
      number: "O.M. No. 12/2/2023-JCA",
      date: "2025-07-03",
      authority: "Department of Personnel and Training, Government of India",
      url: "https://cag.gov.in/uploads/media/List-of-Holiday-2026-DoPT-0693911b85f7cc3-00668785.pdf",
    },
    {
      id: "cg-hol-2026-ambedkar",
      title: "Declaration of holiday on 14 April 2026, birthday of Dr B.R. Ambedkar, for all central government offices including industrial establishments, in the copy the Department of Posts forwarded on 10 April 2026",
      number: "O.M. No. 12/4/2020-JCA",
      date: "2026-04-09",
      authority: "Department of Personnel and Training, Government of India",
      url: "https://utilities.cept.gov.in/dop/pdfbind.ashx?id=14760",
    },
    {
      id: "cg-hol-2026-bakrid",
      title: "Change of date of holiday on account of Id-ul-Zuha (Bakrid) to 28 May 2026 in place of 27 May 2026 for central government administrative offices in Delhi and New Delhi (the Indian Council of Medical Research's circular forwarding DoPT's O.M. of 22 May 2026)",
      number: "ICMR No. 16/20/2024-Admn.",
      date: "2026-05-25",
      authority: "Department of Personnel and Training, Government of India",
      url: "https://www.icmr.gov.in/icmrobject/uploads/Circular/1779704410_changeofdateofholidayonaccountofid-u-zuha.pdf",
    },
  ],
  hub: { list: "17 holidays, notified 16 Jul 2026", factory: "None: each state's Act applies" },
  checked: "2026-12-19",
};
