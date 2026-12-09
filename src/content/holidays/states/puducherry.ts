import type { HolidayStateDetail } from "../types";

/**
 * Puducherry, read on 2 Dec 2026 against the Pondicherry Industrial
 * Establishments (National and Festival Holidays) Act, 1964 (Act 8 of 1964;
 * ss.2(e), 3, 4 and 5), in the Labour Department's scanned copy. That copy
 * is the 1964 text with later amendments entered by hand and a typed
 * proviso pasted in: 1 May added to the fixed days (26 January, 15 August,
 * 16 August and 2 October were printed), the festival holidays put at
 * three, and a national holiday on a weekly off paid as an extra day's
 * wages or another day off. The amending instruments are not named in it;
 * the counts (five fixed, three festival) match greytHR's text of s.3 and
 * Simpliance's matrix.
 *
 * The 2027 list is G.O. Ms. No. 109, Home Department, 5 Nov 2026 (Gazette
 * Extraordinary No. 192 of 6 Nov 2026), in the government's copy on
 * py.gov.in (text layer, checked against the page images on 10 Dec 2026):
 * Appendix I, 17 public holidays for each of three lists (Puducherry and
 * Karaikal, Mahe, Yanam), merged here into one list whose rows name the
 * regions where a day is not common to all; Appendix II, the same days for
 * banks with 1 April added (kept as the one bank row); Appendix III, 33
 * restricted holidays, with the regions as printed. Keka and ComplianceAge
 * now carry it date for date.
 *
 * Left out, for want of two other publishers agreeing date for date: the
 * 2026 list (G.O. Ms. No. 73, 11 Nov 2025), in the government's copy on
 * py.gov.in; the copies found elsewhere either give no dates or differ from
 * it (16 August 2026, which the G.O. dropped as a Sunday). Also left out: the Rules under the Act (no official copy found) and the
 * penalty sections, which the scan does not show clearly.
 */
export const holidayState: HolidayStateDetail = {
  slug: "puducherry",
  name: "Puducherry",
  lists: {
    2027: {
      sourceId: "py-hol-2027",
      notified: "Home Department G.O. Ms. No. 109, 5 November 2026 (Gazette of Puducherry Extraordinary No. 192, 6 November 2026)",
      restrictedNote: "Each region has its own list of 17 public holidays: the rows name a region where the day is not a holiday in all four (Puducherry, Karaikal, Mahe and Yanam). Employees may take any two of the 33 restricted holidays. No substitute holiday is given for any of them. Ramzan, Bakrid, Milad-un-Nabi, Muharram and several local festivals depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year", kind: "public" },
        { date: "2027-01-15", name: "Pongal (Puducherry, Karaikal and Yanam; Makara Sankranthi in Yanam)", kind: "public" },
        { date: "2027-01-16", name: "Thiruvalluvar Day / Mattu Pongal (Puducherry and Karaikal)", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-03-09", name: "Ramzan (Id-ul-Fitr) (Mahe)", kind: "public" },
        { date: "2027-03-10", name: "Ramzan (Id-ul-Fitr) (Puducherry, Karaikal and Yanam)", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-04-07", name: "Ugadi (Yanam)", kind: "public" },
        { date: "2027-04-14", name: "Dr Ambedkar's Birthday; Tamil New Year in Puducherry and Karaikal, Vishu (first day) in Mahe", kind: "public" },
        { date: "2027-04-15", name: "Vishu (second day) (Mahe)", kind: "public" },
        { date: "2027-05-01", name: "May Day", kind: "public" },
        { date: "2027-05-17", name: "Bakrid (Id-ul-Alha)", kind: "public" },
        { date: "2027-08-15", name: "Independence Day / Milad-un-Nabi (Birthday of Prophet Mohammad)", kind: "public" },
        { date: "2027-08-16", name: "De Jure Transfer Day", kind: "public" },
        { date: "2027-09-04", name: "Vinayagar Chathurthi (Puducherry, Karaikal and Yanam)", kind: "public" },
        { date: "2027-09-11", name: "Onam (first day) (Mahe)", kind: "public" },
        { date: "2027-10-02", name: "Gandhi Jayanthi", kind: "public" },
        { date: "2027-10-08", name: "Saraswathi Pooja / Ayudha Pooja (Puducherry and Karaikal); Mahanavami / Ayudha Pooja (Yanam)", kind: "public" },
        { date: "2027-10-09", name: "Mahanavami (Mahe)", kind: "public" },
        { date: "2027-10-15", name: "St Theresa Festival (Mahe)", kind: "public" },
        { date: "2027-10-28", name: "Deepavali (Puducherry, Karaikal and Mahe)", kind: "public" },
        { date: "2027-10-29", name: "Deepavali (Yanam)", kind: "public" },
        { date: "2027-11-01", name: "Puducherry Liberation Day", kind: "public" },
        { date: "2027-12-25", name: "Christmas", kind: "public" },
        { date: "2027-01-06", name: "Shab-e-Mihraj (Mahe)", kind: "restricted" },
        { date: "2027-01-14", name: "Bhogi", kind: "restricted" },
        { date: "2027-01-15", name: "Pongal (Mahe)", kind: "restricted" },
        { date: "2027-01-16", name: "Thiruvalluvar Day / Mattu Pongal / Kanuma (Mahe and Yanam)", kind: "restricted" },
        { date: "2027-01-18", name: "Kandhoori Festival (Karaikal)", kind: "restricted" },
        { date: "2027-01-23", name: "Shab-e-Barath (Mahe)", kind: "restricted" },
        { date: "2027-01-28", name: "Sandana Koodu (Karaikal)", kind: "restricted" },
        { date: "2027-03-06", name: "Mahasivarathri / Lailathul Qadr", kind: "restricted" },
        { date: "2027-03-19", name: "Feast of St Joseph", kind: "restricted" },
        { date: "2027-03-22", name: "Holi", kind: "restricted" },
        { date: "2027-03-29", name: "Easter Monday", kind: "restricted" },
        { date: "2027-04-07", name: "Telugu New Year Day (Puducherry, Karaikal and Mahe)", kind: "restricted" },
        { date: "2027-04-15", name: "Sri Rama Navami / Vishu (second day) (Puducherry, Karaikal and Yanam)", kind: "restricted" },
        { date: "2027-05-18", name: "Villianur Car Festival (Puducherry)", kind: "restricted" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "restricted" },
        { date: "2027-06-15", name: "Muharram", kind: "restricted" },
        { date: "2027-06-18", name: "Mangani Festival (Karaikal)", kind: "restricted" },
        { date: "2027-08-02", name: "Karkidaka Amavasi (Mahe)", kind: "restricted" },
        { date: "2027-08-20", name: "Veerampattinam Car Festival", kind: "restricted" },
        { date: "2027-08-25", name: "Janmashtami", kind: "restricted" },
        { date: "2027-09-04", name: "Vinayagar Chathurthi (Mahe)", kind: "restricted" },
        { date: "2027-09-11", name: "Onam (first day) (Puducherry, Karaikal and Yanam)", kind: "restricted" },
        { date: "2027-09-15", name: "Sree Narayana Guru Jayanthi (Mahe)", kind: "restricted" },
        { date: "2027-09-22", name: "Sree Narayana Guru Samadhi (Mahe)", kind: "restricted" },
        { date: "2027-10-07", name: "Durgashtami (Yanam)", kind: "restricted" },
        { date: "2027-10-09", name: "Dussehra (Yanam)", kind: "restricted" },
        { date: "2027-10-27", name: "Deepavali Eve (Puducherry, Karaikal and Mahe)", kind: "restricted" },
        { date: "2027-10-28", name: "Deepavali Eve (Yanam)", kind: "restricted" },
        { date: "2027-10-29", name: "Deepavali (Puducherry, Karaikal and Mahe)", kind: "restricted" },
        { date: "2027-11-02", name: "All Souls Day", kind: "restricted" },
        { date: "2027-12-06", name: "Sri Subramanya Sashti (Yanam)", kind: "restricted" },
        { date: "2027-12-08", name: "Immaculate Conception of the Blessed Virgin Mary", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-04-01", name: "Annual closing of bank accounts (banks only)", kind: "bank" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/puducherry", agrees: "all 17 public holidays of each of the three regional lists, the bank list with 1 April, all 33 restricted holidays and the G.O. number" },
        { publisher: "ComplianceAge", url: "https://updates.complianceage.com/library-document/2027-holiday-list-puducherry/", date: "2026-12-05", agrees: "every public, bank and restricted date in the notification" },
      ],
    },
  },
  factory: {
    act: "Pondicherry Industrial Establishments (National and Festival Holidays) Act, 1964",
    national: 5,
    festival: 3,
    total: 8,
    compulsory: ["26 January", "1 May", "15 August", "16 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Puducherry Holiday List 2027: Factory and Shop Rules",
  description:
    "Puducherry's 2027 list: 17 public holidays in each region. Factories and shops give 8 paid holidays: 26 Jan, 1 May, 15 Aug, 16 Aug, 2 Oct and 3 festivals.",
  heading: "Holidays in Puducherry, 2027.",
  lede: "Factories, shops, hotels and other establishments give eight paid holidays a year: five fixed days, De Jure Transfer Day on 16 August among them, and three festivals. A worker called in on one chooses twice the wages or another day off. Government offices close on 17 public holidays in 2027, on dates that differ a little between Puducherry and Karaikal, Mahe and Yanam.",
  glance: [
    { label: "Factory and shop holidays", note: "a year, with wages: 5 fixed, 3 festival", value: "8", key: true },
    { label: "Fixed days", note: "26 Jan, 1 May, 15 Aug, 16 Aug, 2 Oct", value: "5" },
    { label: "Public holidays in 2027", note: "government offices, in each region", value: "17" },
    { label: "Working one", note: "or wages and another day off", value: "Twice the wages" },
  ],
  updatedFrom: "Puducherry's 2027 notification and its Holidays Act, 1964",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a calendar year: 26 January, 1 May, 15 August, 16 August (De Jure Transfer Day) and 2 October, and three festival holidays." },
        { label: "Who picks the festivals", text: "The Inspector specifies the festivals for each establishment, in consultation with the employer and the employees." },
        { label: "Statement", text: "Send the Inspector a statement of the year's holidays and display it in the establishment." },
        { label: "On a weekly off", text: "If a fixed holiday falls on the weekly off, the worker chooses an extra day's wages or another day off." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Same Act", text: "The 1964 Act covers shops, commercial establishments, restaurants, eating houses, residential hotels, theatres and places of entertainment as well as factories, with no minimum number of workers. They give the same eight holidays." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Every one of the eight holidays is paid." },
        { label: "Calling workers in", text: "Serve the worker written notice at least 24 hours before the holiday, send a copy to the Inspector and display one in the establishment." },
        { label: "Working a holiday", text: "The worker chooses twice the wages, or the day's wages and a paid substitute holiday on another day." },
        { label: "Service needed", text: "Daily and piece-rated workers are paid for the festival holidays only after 30 days' service in the 90 days before. Weekly offs and leave count. The fixed days are paid from the first day." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Puducherry's 1964 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory or shop give in Puducherry?",
      answer: "Eight paid holidays a year: 26 January, 1 May, 15 August, 16 August (De Jure Transfer Day), 2 October and three festivals the Inspector specifies. Shops, hotels and restaurants give the same eight.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "The worker chooses: twice the wages, or the day's wages and a paid substitute holiday on another day. The employer serves written notice at least 24 hours before and sends a copy to the Inspector.",
    },
    {
      question: "Is Puducherry's 2027 holiday list out?",
      answer: "Yes. The Home Department notified it on 5 November 2026 (G.O. Ms. No. 109): 17 public holidays in each region, on lists that differ for Puducherry and Karaikal, Mahe and Yanam, and 33 restricted holidays, of which an employee may take two. It closes government offices and banks; factories and shops follow the eight holidays above.",
    },
  ],
  sourceIds: ["py-hol-2027", "py-hol-act-1964", "osh-code-2020"],
  sources: [
    {
      id: "py-hol-act-1964",
      title: "Pondicherry Industrial Establishments (National and Festival Holidays) Act, 1964, with amendments entered by hand (section 3: five fixed and three festival holidays; section 4: statement to the Inspector; section 5: wages, and twice the wages or a substitute holiday for working one)",
      number: "Act No. 8 of 1964",
      date: "1964-04-30",
      authority: "Labour Department, Government of Puducherry",
      url: "https://labour.py.gov.in/sites/default/files/puducherryindustrialestablishmentsnational-and-festival-holidaysact1964.pdf",
    },
    {
      id: "py-hol-2027",
      title: "Holidays for Government offices and banks in the Union territory of Puducherry for 2027, by region, and restricted holidays (Gazette of Puducherry Extraordinary, Part I, No. 192)",
      number: "G.O. Ms. No. 109",
      date: "2026-11-05",
      authority: "Home Department, Government of Puducherry",
      url: "https://py.gov.in/sites/default/files/homepholiday2027_0.pdf",
    },
  ],
  hub: { list: "17 holidays, notified 5 Nov 2026", factory: "8 a year: 5 fixed, 3 festival" },
  checked: "2026-12-10",
};
