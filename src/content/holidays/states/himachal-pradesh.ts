import type { HolidayStateDetail } from "../types";

/**
 * Himachal Pradesh, read on 2 Dec 2026. Factories: the Himachal Pradesh
 * Industrial Establishments (National and Festival Holidays and Casual and
 * Sick Leave) Act, 1969 (Act 7 of 1970; ss.2(d), 3, 4, 5, 13, 16 and the
 * Schedule), in PRS Legislative Research's copy of the H.P. Code. Section 3
 * as printed there gives three national and four festival holidays; the
 * page follows s.3(1)(b) as substituted by the Amendment Act, 2010 (H.P.
 * Act No. 13 of 2010, assent 25 May 2010; Law Department notification No.
 * LLR-D(6)-13/2010-Leg of 26 May 2010, Rajpatra (Extraordinary) of 2 June
 * 2010, pp. 1049 to 1056, read on 22 Dec 2026): five festival holidays, one
 * of them Himachal Day and another Statehood Day, and a new Schedule of 40
 * festivals, word for word as the Bill (No. 10 of 2010, PRS copy). India
 * Code's 2019 consolidation (indiacode.gov.in) prints the same text and
 * lists no later amendment. The State's consolidated copy on himachal.nic.in
 * (Internet Archive capture of 15 Mar 2025), which still prints four
 * festival holidays, is out of date.
 * The Act repealed the Punjab Act of 1965 in the areas added to Himachal in
 * 1966 (s.16). The 1970 Rules (manner of allowing holidays, the account of
 * holidays) were not read: the Labour Department's copy is no longer online.
 * Shops: the Himachal Pradesh Shops and Commercial Establishments Act, 1969,
 * s.1(4) and s.12, in the Law Department's copy.
 *
 * Lists (re-read 9 Dec 2026): the General Administration Department's
 * notifications as printed in the Rajpatra (rajpatra.hp.gov.in): 2027,
 * No. GAD-A(F)10-8/2025 of 26 Nov 2026 (Rajpatra of 3 Dec 2026, pp. 13251
 * to 13254); 2026, the same number of 23 Oct 2025 (Rajpatra of 26 Nov 2025,
 * pp. 8400 to 8402), with its amendment of 25 May 2026 moving Id-ul-Zuha
 * from 27 to 28 May (Rajpatra of 25 May 2026, p. 3366), applied to the row.
 * Every row matches the State Portal's tables. Maha Ashtami and Govardhan
 * Puja 2026 are plain restricted holidays in Annexure III; the portal's
 * mark on them stands for the two local holidays the State declares for
 * offices within Shimla's municipal limits (para 4(ii); Keekli, 19 Feb
 * 2026), whose order was not found. Women's gazetted holidays (Annexure
 * II) are shown as restricted, named "women employees only". Left out: the
 * Negotiable Instruments Act days (Annexure IV, 16 each year, all office
 * holidays too) and the Deputy Commissioners' local holidays.
 */
export const holidayState: HolidayStateDetail = {
  slug: "himachal-pradesh",
  name: "Himachal Pradesh",
  lists: {
    2027: {
      sourceId: "hp-hol-2027",
      notified: "General Administration Department notification No. GAD-A(F)10-8/2025, 26 November 2026 (Rajpatra, 3 December 2026)",
      restrictedNote:
        "Each employee may take 2 of the 12 restricted holidays. Karva Chauth and Bhai Duj are gazetted holidays for women employees only, shown here as restricted, and each Deputy Commissioner may declare two local holidays. Dates of Islamic festivals depend on the moon.",
      holidays: [
        { date: "2027-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2027-01-14", name: "Makar Sankranti", kind: "restricted" },
        { date: "2027-01-25", name: "Statehood Day", kind: "public" },
        { date: "2027-01-26", name: "Republic Day", kind: "public" },
        { date: "2027-02-11", name: "Basant Panchami", kind: "restricted" },
        { date: "2027-02-20", name: "Guru Ravidas's Birthday", kind: "public" },
        { date: "2027-03-02", name: "Swami Dayanand Saraswati Jayanti", kind: "restricted" },
        { date: "2027-03-06", name: "Maha Shivratri", kind: "public" },
        { date: "2027-03-10", name: "Id-ul-Fitr", kind: "public" },
        { date: "2027-03-23", name: "Holi", kind: "public" },
        { date: "2027-03-26", name: "Good Friday", kind: "public" },
        { date: "2027-03-28", name: "Easter Sunday", kind: "restricted" },
        { date: "2027-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "public" },
        { date: "2027-04-15", name: "Himachal Day / Ram Navami", kind: "public" },
        { date: "2027-04-19", name: "Mahavir Jayanti", kind: "restricted" },
        { date: "2027-05-08", name: "Parshu Ram Jayanti", kind: "public" },
        { date: "2027-05-09", name: "Guru Rabindranath's Birthday", kind: "restricted" },
        { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2027-05-20", name: "Buddha Purnima", kind: "public" },
        { date: "2027-06-07", name: "Maharana Pratap Jayanti", kind: "public" },
        { date: "2027-06-16", name: "Muharram", kind: "public" },
        { date: "2027-06-18", name: "Sant Guru Kabir Jayanti (Prakat Diwas)", kind: "public" },
        { date: "2027-08-15", name: "Independence Day", kind: "public" },
        { date: "2027-08-17", name: "Raksha Bandhan", kind: "public" },
        { date: "2027-08-25", name: "Janmashtami", kind: "public" },
        { date: "2027-09-04", name: "Ganesh Chaturthi", kind: "restricted" },
        { date: "2027-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2027-10-07", name: "Maha Ashtami", kind: "restricted" },
        { date: "2027-10-09", name: "Dussehra", kind: "public" },
        { date: "2027-10-15", name: "Maharishi Valmiki's Birthday", kind: "public" },
        { date: "2027-10-18", name: "Karva Chauth (women employees only)", kind: "restricted" },
        { date: "2027-10-29", name: "Diwali", kind: "public" },
        { date: "2027-10-30", name: "Govardhan Puja", kind: "restricted" },
        { date: "2027-10-31", name: "Bhai Duj (women employees only)", kind: "restricted" },
        { date: "2027-11-14", name: "Guru Nanak's Birthday", kind: "public" },
        { date: "2027-11-24", name: "Guru Teg Bahadur Martyrdom Day", kind: "restricted" },
        { date: "2027-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2027-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "Amar Ujala", url: "https://www.amarujala.com/himachal-pradesh/himachal-list-of-public-holidays-for-2027-released-special-concessions-for-women-2026-11-26", date: "2026-11-26", agrees: "all 24 gazetted and 12 restricted dates and the women's holidays" },
        { publisher: "InstaPDF", url: "https://instapdf.in/himachal-govt-holidays-2027/", agrees: "all 24 gazetted dates, the two women's holidays and the seven restricted dates it shows" },
      ],
    },
    2026: {
      sourceId: "hp-hol-2026",
      notified: "General Administration Department notification No. GAD-A(F)10-8/2025, 23 October 2025 (Rajpatra, 26 November 2025), with Id-ul-Zuha moved to 28 May on 25 May 2026",
      restrictedNote:
        "Each employee may take 2 of the 12 restricted holidays. Raksha Bandhan, Karva Chauth and Bhai Duj are gazetted holidays for women employees only. The State also declared Maha Ashtami and Govardhan Puja local holidays for offices within Shimla's municipal limits. Each Deputy Commissioner may declare two local holidays.",
      holidays: [
        { date: "2026-01-01", name: "New Year's Day", kind: "restricted" },
        { date: "2026-01-14", name: "Makar Sankranti", kind: "restricted" },
        { date: "2026-01-23", name: "Basant Panchami", kind: "restricted" },
        { date: "2026-01-25", name: "Statehood Day", kind: "public" },
        { date: "2026-01-26", name: "Republic Day", kind: "public" },
        { date: "2026-02-01", name: "Guru Ravidas's Birthday", kind: "public" },
        { date: "2026-02-12", name: "Swami Dayanand Saraswati Jayanti", kind: "restricted" },
        { date: "2026-02-15", name: "Maha Shivratri", kind: "public" },
        { date: "2026-03-04", name: "Holi", kind: "public" },
        { date: "2026-03-21", name: "Id-ul-Fitr", kind: "public" },
        { date: "2026-03-26", name: "Ram Navami", kind: "public" },
        { date: "2026-03-31", name: "Mahavir Jayanti", kind: "restricted" },
        { date: "2026-04-03", name: "Good Friday", kind: "public" },
        { date: "2026-04-05", name: "Easter Sunday", kind: "restricted" },
        { date: "2026-04-14", name: "Dr B.R. Ambedkar's Birthday", kind: "public" },
        { date: "2026-04-15", name: "Himachal Day", kind: "public" },
        { date: "2026-04-19", name: "Parshu Ram Jayanti", kind: "public" },
        { date: "2026-05-01", name: "Buddha Purnima", kind: "public" },
        { date: "2026-05-09", name: "Guru Rabindranath's Birthday", kind: "restricted" },
        { date: "2026-05-28", name: "Id-ul-Zuha (Bakrid)", kind: "public" },
        { date: "2026-06-17", name: "Maharana Pratap Jayanti", kind: "public" },
        { date: "2026-06-26", name: "Muharram", kind: "public" },
        { date: "2026-06-29", name: "Sant Guru Kabir Jayanti (Prakat Diwas)", kind: "public" },
        { date: "2026-08-15", name: "Independence Day", kind: "public" },
        { date: "2026-08-28", name: "Raksha Bandhan (women employees only)", kind: "restricted" },
        { date: "2026-09-04", name: "Janmashtami", kind: "public" },
        { date: "2026-09-14", name: "Ganesh Chaturthi", kind: "restricted" },
        { date: "2026-10-02", name: "Mahatma Gandhi's Birthday", kind: "public" },
        { date: "2026-10-19", name: "Maha Ashtami (local holiday within Shimla municipal limits)", kind: "restricted" },
        { date: "2026-10-20", name: "Dussehra", kind: "public" },
        { date: "2026-10-26", name: "Maharishi Valmiki's Birthday", kind: "public" },
        { date: "2026-10-29", name: "Karva Chauth (women employees only)", kind: "restricted" },
        { date: "2026-11-08", name: "Diwali", kind: "public" },
        { date: "2026-11-09", name: "Govardhan Puja (local holiday within Shimla municipal limits)", kind: "restricted" },
        { date: "2026-11-11", name: "Bhai Duj (women employees only)", kind: "restricted" },
        { date: "2026-11-24", name: "Guru Nanak's Birthday", kind: "public" },
        { date: "2026-11-24", name: "Guru Teg Bahadur Martyrdom Day", kind: "restricted" },
        { date: "2026-12-24", name: "Christmas Eve", kind: "restricted" },
        { date: "2026-12-25", name: "Christmas Day", kind: "public" },
      ],
      secondary: [
        { publisher: "Keka", url: "https://www.keka.com/compliance/public-holiday/himachal-pradesh", agrees: "all 24 gazetted and 12 restricted dates, the women's holidays and Id-ul-Zuha on 28 May" },
        { publisher: "Keekli", url: "https://keekli.in/himachal-govt-revises-bakrid-holiday-date-moves-it-to-may-28/", date: "2026-05-26", agrees: "the move of Id-ul-Zuha from 27 to 28 May and the notification of 23 October 2025 it modifies" },
      ],
    },
  },
  factory: {
    act: "Himachal Pradesh Industrial Establishments Act, 1969",
    national: 5,
    festival: 3,
    total: 8,
    compulsory: ["25 January", "26 January", "15 April", "15 August", "2 October"],
    workRule: "double-or-substitute",
  },
  title: "Himachal Holiday List 2027: 24 Holidays, Factory Rules",
  description:
    "Himachal Pradesh's 2027 list: 24 gazetted and 12 restricted holidays. Factories give 8 paid holidays, Statehood Day and Himachal Day among them; shops give 6.",
  heading: "Holidays in Himachal Pradesh, 2027.",
  lede: "The state's 2027 list closes its offices on 24 days and has 12 restricted holidays. Factories give eight paid holidays a year: 26 January, 15 August, 2 October, Statehood Day, Himachal Day and three festivals; shops give six.",
  glance: [
    { label: "Gazetted holidays in 2027", note: "state offices", value: "24", key: true },
    { label: "Factory holidays", note: "a year, with wages", value: "8" },
    { label: "Fixed days", note: "and 3 festivals", value: "25 Jan, 26 Jan, 15 Apr, 15 Aug, 2 Oct" },
    { label: "Shop holidays", note: "3 national, 3 festival", value: "6" },
  ],
  updatedFrom: "the State Portal's 2027 and 2026 holiday lists, Himachal Pradesh's Holidays Act and its Shops Act",
  rules: [
    {
      heading: "Factories",
      rows: [
        { label: "How many", text: "Eight paid holidays a year: three national holidays on 26 January, 15 August and 2 October, and five festival holidays, of which one is Himachal Day (15 April) and one Statehood Day (25 January). The other three come from the festivals in the Act's Schedule." },
        { label: "Who it covers", text: "Every worker in a factory or a plantation, apprentices included. It leaves out managerial and supervisory staff above the Act's wage limit, workers under civil service rules in government establishments, and mines and oil fields." },
        { label: "Half days", text: "If at least 10% of the workers want it, they can take two half-day holidays on festivals of their choice in place of one festival holiday, settled between the employer and the workers' representatives." },
        { label: "Record", text: "Keep an account of each worker's festival holidays, casual leave and sick leave, open to the worker." },
      ],
    },
    {
      heading: "Shops and establishments",
      rows: [
        { label: "Six holidays", text: "The Himachal Pradesh Shops and Commercial Establishments Act, 1969 gives every employee paid holidays on Independence Day, Republic Day and Gandhi Jayanti, and on three festivals the government notifies." },
        { label: "Where it applies", text: "Shimla's municipal limits, other municipal areas and cantonments, and any other area the government adds by notification." },
        { label: "Working one", text: "An employee who works on one of these holidays is paid twice the normal rate, by the hour." },
      ],
    },
    {
      heading: "Pay",
      rows: [
        { label: "Holiday wages", text: "Each factory holiday is paid at the worker's average daily wage: full-time wages over the three months before, without overtime. For workers paid by the day or by the piece, the wages for the days worked in the month before." },
        { label: "Service needed", text: "Festival holidays are paid only to workers on the rolls for the whole month before. National holidays are paid from the first day." },
        { label: "Working a holiday", text: "The worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days." },
        { label: "Leave", text: "The same Act gives seven days' casual leave and 14 days' sick leave at half pay a year. Workers who get sickness benefit under ESI are not paid for sick leave under it." },
      ],
    },
    {
      heading: "The labour codes",
      rows: [
        { label: "OSH Code", text: "The Occupational Safety, Health and Working Conditions Code, 2020, in force from 21 November 2025, repeals central Acts only and has no festival holiday rule. Himachal Pradesh's 1969 Act still applies." },
      ],
    },
  ],
  faqs: [
    {
      question: "How many holidays must a factory give in Himachal Pradesh?",
      answer: "Eight paid holidays a year: 26 January, 15 August and 2 October, and five festival holidays, two of which are Statehood Day (25 January) and Himachal Day (15 April). Shops give six.",
    },
    {
      question: "What if a worker works on a national or festival holiday?",
      answer: "In a factory the worker chooses twice the average daily wage, or that wage and a paid substitute holiday within 90 days. In a shop the employee is paid twice the normal hourly rate.",
    },
    {
      question: "How many public holidays are there in Himachal Pradesh in 2027?",
      answer: "24 gazetted holidays, with 12 restricted holidays of which each employee may take two, and Karva Chauth and Bhai Duj for women employees. The list closes state government offices; factories and shops follow the holidays above.",
    },
  ],
  sourceIds: ["hp-hol-2027", "hp-hol-2026", "hp-hol-2026-bakrid", "hp-hol-portal", "hp-hol-act-1969", "hp-hol-amendment-2010", "hp-hol-shops-act-1969", "osh-code-2020"],
  sources: [
    {
      id: "hp-hol-2027",
      title: "Gazetted holidays (Annexure I), women employees' gazetted holidays (Annexure II), restricted holidays (Annexure III) and Negotiable Instruments Act holidays (Annexure IV) for 2027, in the Rajpatra, Himachal Pradesh, of 3 December 2026, pp. 13251 to 13254",
      number: "No. GAD-A(F)10-8/2025",
      date: "2026-11-26",
      authority: "General Administration (A) Department, Government of Himachal Pradesh",
      url: "https://rajpatra.hp.gov.in/OPENFILE1.aspx?ID=185/GAZETTE/2026-03/12/2026%20&etype=SPECIAL",
    },
    {
      id: "hp-hol-2026",
      title: "Gazetted holidays (Annexure I), women employees' gazetted holidays (Annexure II), restricted holidays (Annexure III) and Negotiable Instruments Act holidays (Annexure IV) for 2026, in the Rajpatra, Himachal Pradesh, of 26 November 2025, pp. 8400 to 8402",
      number: "No. GAD-A(F)10-8/2025",
      date: "2025-10-23",
      authority: "General Administration (A) Department, Government of Himachal Pradesh",
      url: "https://rajpatra.hp.gov.in/OPENFILE1.aspx?ID=184/GAZETTE/2025-26/11/2025%20&etype=SPECIAL",
    },
    {
      id: "hp-hol-2026-bakrid",
      title: "Amendment: Id-ul-Zuha 2026 a gazetted holiday on 28 May in place of 27 May, in the Rajpatra, Himachal Pradesh, of 25 May 2026, p. 3366",
      number: "No. GAD-A(F)10-8/2025",
      date: "2026-05-25",
      authority: "General Administration (A) Department, Government of Himachal Pradesh",
      url: "https://rajpatra.hp.gov.in/OPENFILE1.aspx?ID=41/GAZETTE/2026-25/05/2026%20&etype=SPECIAL",
    },
    {
      id: "hp-hol-portal",
      title: "HP Government holidays: the General Administration Department's gazetted, restricted and women employees' holidays for 2027 and 2026, on the State Portal",
      number: "Holiday's List of 2027 and 2026",
      date: "2026-11-25",
      authority: "Government of Himachal Pradesh",
      url: "https://himachal.gov.in/Content/HtmlPage?qs=LdEF%2BAuYkB4aag6pMJcXvw%3D%3D",
    },
    {
      id: "hp-hol-act-1969",
      title: "Himachal Pradesh Industrial Establishments (National and Festival Holidays and Casual and Sick Leave) Act, 1969 (section 3: national and festival holidays; section 5: wages, and twice the wage or a substitute holiday for working one; Schedule: festivals)",
      number: "H.P. Act No. 7 of 1970",
      date: "1970-01-28",
      authority: "Government of Himachal Pradesh (PRS Legislative Research's copy)",
      url: "https://prsindia.org/files/bills_acts/acts_states/himachal-pradesh/1970/1970HP7.pdf",
    },
    {
      id: "hp-hol-amendment-2010",
      title: "Himachal Pradesh Industrial Establishments (National and Festival Holidays and Casual and Sick Leave) Amendment Act, 2010 (section 2: section 3(1)(b) substituted, five festival holidays, one Himachal Day and another Statehood Day; section 8: new Schedule of 40 festivals), in the Rajpatra, Himachal Pradesh (Extraordinary), of 2 June 2010, pp. 1049 to 1056",
      number: "H.P. Act No. 13 of 2010",
      date: "2010-05-25",
      authority: "Law Department, Government of Himachal Pradesh",
      url: "https://rajpatra.hp.gov.in/OPENFILE1.aspx?ID=42/GAZETTE/2010-02/06/2010%20&etype=SPECIAL",
    },
    {
      id: "hp-hol-shops-act-1969",
      title: "Himachal Pradesh Shops and Commercial Establishments Act, 1969 (section 1(4): where it applies; section 12: three national and three festival holidays, twice the hourly wage for working one)",
      number: "H.P. Act No. 10 of 1970",
      date: "1970-03-03",
      authority: "Law Department, Government of Himachal Pradesh",
      url: "https://himachal.nic.in/law/ControlsAsync/ViewFTPFile?qs=KI3gZ53zz1xcHARKd%2FYiMZcuH4f4%2Fj6vN0mnDImosqHRH6iml7oZt2PKZg77UXXRuP94ZmS6I44rzmZhrCtjzDrawDa8QUjh",
    },
  ],
  hub: { list: "24 holidays, notified 26 Nov 2026", factory: "8 a year: 5 fixed, 3 festival" },
  checked: "2026-12-22",
};
