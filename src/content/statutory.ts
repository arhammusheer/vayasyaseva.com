import type { WageStateSlug } from "@/content/registry/identifiers";
import { holidaySources } from "@/content/holidays";
import { lwfSources } from "@/content/lwf";
import { ptSources } from "@/content/pt";
import { seSources } from "@/content/se";

/**
 * What an employer owes beyond the wage itself, by state, for the "Employer
 * dues" table on each wage state page (owner direction, 16 Oct 2026). Every
 * row cites primary sources (`sources`, listed under "Documents used").
 *
 * Checked against the documents on `checked`. Re-check by `reviewBy`: the
 * Uttarakhand and Delhi OSH rules were still drafts on 1 Dec 2026 (each state
 * finalised its other code rules within weeks of the drafts). The ESIC due
 * date rests on the ESI (General) Regulations, 2026 since 21 Nov 2026.
 * content:check warns once the date passes.
 */
export const STATUTORY_CHECKED = "2026-12-01";
export const STATUTORY_REVIEW_BY = "2027-02-01";

/** Topics with a reference page of their own. */
export type ReferenceTopic = "epf" | "esic" | "pt" | "lwf" | "bonus" | "gratuity";

export type StatutorySource = {
  id: string;
  title: string;
  number: string;
  date: string;
  authority: string;
  /** The government's copy: what the monitor watches. */
  url: string;
  /**
   * Our hosted copy (cdn.vayasyaseva.com/sources/, keyed by the file's hash),
   * linked first where the government reuses one file name each year, as
   * Karnataka's holiday list does (2 Dec 2026).
   */
  copy?: string;
};

/** One due date in the strip: when, then what is due. */
export type Deadline = { when: string; detail: string; what: string; sources: string[] };

/** One row of "Who pays what": the worker's and the employer's share. */
export type DueRow = {
  name: string;
  /**
   * The reference page this row's topic has (src/content/reference-links.ts),
   * so the dues table links each name to where it is explained in full.
   */
  topic?: ReferenceTopic;
  /** Who it covers, one short line. */
  applies: string;
  worker: string;
  employer: string;
  /** A row that is not a rate (the UP-law welfare fund): what is paid and when, as labelled lines under the row. */
  explain?: [label: string, text: string][];
  sources: string[];
};

export type StateDues = {
  deadlines: Deadline[];
  rows: DueRow[];
  /** "Professional Tax is not levied in Uttarakhand." Absent where it is levied (Karnataka). */
  notLevied?: string;
};

const baseSources: StatutorySource[] = [
  {
    id: "cow-2019",
    title: "The Code on Wages, 2019 (section 17: time limit for payment of wages)",
    number: "Act No. 29 of 2019",
    date: "2019-08-08",
    authority: "Ministry of Law and Justice",
    url: "https://egazette.gov.in/WriteReadData/2019/210356.pdf",
  },
  {
    id: "cow-2019-bonus",
    title: "The Code on Wages, 2019 (Chapter IV, sections 26 to 43: bonus; section 54: penalties)",
    number: "Act No. 29 of 2019",
    date: "2019-08-08",
    authority: "Ministry of Law and Justice",
    url: "https://egazette.gov.in/WriteReadData/2019/210356.pdf",
  },
  {
    id: "bonus-eligibility-2026",
    title: "Bonus eligibility: wages up to ₹21,000 a month (Central sphere), in force from 21 November 2025",
    number: "S.O. 4711(E)",
    date: "2026-08-25",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/275747.pdf",
  },
  {
    id: "bonus-ceiling-2026",
    title: "Bonus calculation: on ₹7,000 a month or the minimum wage, whichever is higher (Central sphere), in force from 21 November 2025",
    number: "S.O. 4710(E)",
    date: "2026-08-25",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/275741.pdf",
  },
  {
    id: "cow-central-rules-2026",
    title: "Code on Wages (Central) Rules, 2026 (rule 21: the principal pays minimum bonus where a contractor fails to)",
    number: "G.S.R. 343(E)",
    date: "2026-05-08",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/272365.pdf",
  },
  {
    id: "uk-wages-rules-2026",
    title: "Uttarakhand Code on Wages Rules, 2026 (rule 52: the principal pays minimum bonus where a contractor fails to)",
    number: "No. 1115/VII/2026",
    date: "2026-08-25",
    authority: "Government of Uttarakhand",
    url: "https://cdnbbsr.s3waas.gov.in/s36547884cea64550284728eb26b0947ef/uploads/2026/09/202609241754770724.pdf",
  },
  {
    id: "css-2020-gratuity",
    title: "The Code on Social Security, 2020 (Chapter V, sections 53 to 58: gratuity; section 54: continuous service; sections 133 and 134: penalties)",
    number: "Act No. 36 of 2020",
    date: "2020-09-29",
    authority: "Ministry of Law and Justice",
    url: "https://egazette.gov.in/WriteReadData/2020/222111.pdf",
  },
  {
    id: "gratuity-ceiling-2018",
    title: "Gratuity of up to ₹20 lakh (notified under the Payment of Gratuity Act, 1972; kept by section 164(2)(a) of the Code)",
    number: "S.O. 1420(E)",
    date: "2018-03-29",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2018/184299.pdf",
  },
  {
    id: "ss-central-rules-gratuity",
    title: "Social Security (Central) Rules, 2026 (rules 31 to 34: nomination, application, payment of gratuity)",
    number: "G.S.R. 344(E)",
    date: "2026-05-08",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/272366.pdf",
  },
  {
    id: "css-2020",
    title: "The Code on Social Security, 2020 (First Schedule: EPF and ESIC coverage)",
    number: "Act No. 36 of 2020",
    date: "2020-09-29",
    authority: "Ministry of Law and Justice",
    url: "https://egazette.gov.in/WriteReadData/2020/222111.pdf",
  },
  {
    id: "epf-ceiling-2026",
    title: "EPF wage ceiling of ₹25,000 a month from 17 September 2026 (Gazette notification, as hosted by EPFO)",
    number: "S.O. 5109(E)",
    date: "2026-09-17",
    authority: "Ministry of Labour and Employment",
    url: "https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2026/09/Wage-Ceiling-Circular-28.09.2026.pdf",
  },
  {
    id: "epf-faq-2026",
    title: "EPFO: frequently asked questions on the wage ceiling (contribution rates, EDLI and admin charges)",
    number: "EPFO FAQs",
    date: "2026-09-28",
    authority: "Employees' Provident Fund Organisation",
    url: "https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2026/09/EPFO_Wage_Ceiling_FAQs.pdf",
  },
  {
    id: "esic-ceiling-2026",
    title: "ESIC wage ceiling under the Code: ₹21,000 a month, and ₹25,000 for a person with a disability, from 21 November 2026",
    number: "S.O. 6339(E)",
    date: "2026-11-20",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/278112.pdf",
  },
  {
    id: "esic-exempt-2026",
    title: "ESIC exempted employee under the Code: wages as in rule 52 of the ESI (Central) Rules, 1950, from 21 November 2026",
    number: "S.O. 6338(E)",
    date: "2026-11-20",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/278111.pdf",
  },
  {
    id: "epf-ceiling-2026-may",
    title: "EPF wage ceiling of ₹15,000 a month under the Code (superseded by S.O. 5109(E))",
    number: "S.O. 2702(E)",
    date: "2026-05-29",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/273002.pdf",
  },
  {
    id: "epf-scheme-2026",
    title: "Employees' Provident Fund Scheme, 2026 (paras 2, 9, 18 to 20, 23, 24, 27 to 29: contributions, due date, damages, contractors)",
    number: "G.S.R. 525(E)",
    date: "2026-06-29",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/273957.pdf",
  },
  {
    id: "edli-scheme-2026",
    title: "Employees' Deposit Linked Insurance Scheme, 2026 (paras 5 to 7)",
    number: "G.S.R. 526(E)",
    date: "2026-06-29",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/273942.pdf",
  },
  {
    id: "eps-2026",
    title: "Employees' Pension Scheme, 2026 (paras 4 to 7: 8.33% to the pension fund, membership)",
    number: "G.S.R. 527(E)",
    date: "2026-06-29",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/273951.pdf",
  },
  {
    id: "esi-period-2026",
    title: "A worker whose wages pass the ESI limit during a contribution period stays covered to its end",
    number: "S.O. 2351(E)",
    date: "2026-05-08",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/272387.pdf",
  },
  {
    id: "mole-faq-2026",
    title: "Labour Codes: additional FAQs (Q12: the ₹21,000 ESI wage limit continues under the Code)",
    number: "Ministry of Labour FAQs",
    date: "2026-03-16",
    authority: "Ministry of Labour and Employment",
    url: "https://www.labour.gov.in/static/uploads/2026/03/a4ccf4c6d97c4f1f36a6d83f8c64213d.pdf",
  },
  {
    id: "esic-wages-circular-2025",
    title: "ESIC circular on the new definition of wages under section 2(88) of the Code",
    number: "P-11/12/2024-Rev.II",
    date: "2025-12-11",
    authority: "Employees' State Insurance Corporation",
    url: "https://esic.gov.in/attachments/circularfile/New_wage_definition_u_s_2_88_of_The_Code_on_Social_Security_2020_1765902209.pdf",
  },
  {
    id: "esi-regs-2026",
    title: "Employees' State Insurance (General) Regulations, 2026 (regulation 19: contributions within 15 days of the month's end; regulation 22: damages of 1% of the arrears a month, up to the arrears), in force from publication on 21 November 2026, replacing the 1950 regulations",
    number: "ESIC Notification No. N-12011/1/2026-P&D, Gazette of India Extraordinary Part III Section 4 No. 690",
    date: "2026-11-21",
    authority: "Employees' State Insurance Corporation",
    url: "https://egazette.gov.in/WriteReadData/2026/278125.pdf",
  },

  {
    id: "ss-central-rules-2026",
    title: "Code on Social Security (Central) Rules, 2026 (rule 19: ESIC contribution rates)",
    number: "G.S.R. 344(E)",
    date: "2026-05-08",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/272366.pdf",
  },
  {
    id: "esic-contribution",
    title: "ESIC: rates of contribution and due date",
    number: "esic.gov.in",
    date: "2026-10-16",
    authority: "Employees' State Insurance Corporation",
    url: "https://www.esic.gov.in/contribution",
  },
  {
    id: "interest-2026",
    title: "Interest at 12% a year on amounts due under the Code on Social Security",
    number: "S.O. 2698(E)",
    date: "2026-05-29",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/272998.pdf",
  },
  {
    id: "dl-lwf-2004",
    title: "Constitution of the Labour Welfare Fund for Delhi (Bombay Labour Welfare Fund Act, 1953 as extended to Delhi)",
    number: "F.9(1)/89/DLC(W)/100",
    date: "2004-07-13",
    authority: "Delhi Labour Welfare Board",
    url: "https://dlwb.delhi.gov.in/dlwb/constitution-labour-welfare-fund-national-capital-territory-delhi-notification-ii",
  },
  {
    id: "up-lwf-rules-1972",
    title: "U.P. Labour Welfare Fund Rules, 1972 (also listed by Uttarakhand's Labour Department)",
    number: "153(V)/XXXV-15-529(V)-71",
    date: "1972-01-12",
    authority: "Government of Uttar Pradesh",
    url: "https://cdnbbsr.s3waas.gov.in/s36547884cea64550284728eb26b0947ef/uploads/2025/04/2025041461612759.pdf",
  },
  {
    id: "ka-pt-act",
    title: "Karnataka Tax on Professions, Trades, Callings and Employments Act, 1976, with its amending Acts to 2026 (sections 2 to 12 and the Schedule; PRS copy)",
    number: "Karnataka Act 35 of 1976",
    date: "1976-04-01",
    authority: "Government of Karnataka",
    url: "https://prsindia.org/files/bills_acts/acts_states/karnataka/1976/1976KR35.pdf",
  },
  {
    id: "ka-pt-2025",
    title: "Karnataka Tax on Professions, Trades, Callings and Employments (Amendment) Act, 2025: ₹200 a month on ₹25,000 or more, ₹300 in February, from 1 April 2025",
    number: "Karnataka Act No. 33 of 2025",
    date: "2025-04-15",
    authority: "Karnataka Gazette Extraordinary, Part IVA No. 232 (Commercial Taxes Department copy)",
    url: "https://gst.karnataka.gov.in/Documents/General/ptnotificationact29323.pdf",
  },
  {
    id: "ka-pt-rules",
    title: "Karnataka Tax on Professions, Trades, Callings and Employments Rules, 1976 (rules 3, 11, 11-A, 18: registration, returns, Form 5-A, registers)",
    number: "Rules as on 31 March 2019 (Commercial Taxes Department copy)",
    date: "2019-03-31",
    authority: "Commercial Taxes Department, Karnataka",
    url: "https://gst.karnataka.gov.in/Othertaxlaws/PTRULES27012020ason31032019.pdf",
  },
  {
    id: "ka-pt-exempt-2023",
    title: "Karnataka professional tax exemptions: persons with a 40% or more disability, the armed forces and central armed police, and other notified classes (TeamLease RegTech summary of the notification)",
    number: "FD 09 CPT 2023",
    date: "2023-07-13",
    authority: "Finance Department, Government of Karnataka (via TeamLease RegTech)",
    url: "https://www.teamleaseregtech.com/updates/article/24991/karnataka-govt-exempted-certain-taxes-payable-under-the-karnataka-tax/",
  },
  {
    id: "constitution-276",
    title: "Constitution of India, Article 276(2): professional tax of at most ₹2,500 a person a year",
    number: "Constitution of India, as on 1 May 2024",
    date: "2024-05-01",
    authority: "Legislative Department, Ministry of Law and Justice",
    url: "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf",
  },
  {
    id: "ka-lwf-2025",
    title: "Karnataka Labour Welfare Fund (Amendment) Act, 2024: ₹50 worker, ₹100 employer, ₹50 government a year",
    number: "Karnataka Act No. 5 of 2025",
    date: "2025-01-10",
    authority: "Karnataka Gazette, Part IVA No. 19",
    url: "https://klwb.karnataka.gov.in/uploads/Govt%20Gazette%20copy%20Lwf%2050&100_1766057899.pdf",
  },
  {
    id: "ka-osh-draft-2026",
    title: "Occupational Safety, Health and Working Conditions (Karnataka) Rules, 2026: draft",
    number: "LD 245 LET 2021",
    date: "2026-01-23",
    authority: "Labour Department, Government of Karnataka",
    url: "https://karmikaspandana.karnataka.gov.in/uploads/media_to_upload1769512711.pdf",
  },
  {
    id: "hr-lwf-act",
    title: "Punjab Labour Welfare Fund Act, 1965, as amended by Haryana (section 9A: contributions; sections 20 and 26A: recovery and penalty)",
    number: "Punjab Act 17 of 1965, Labour Department copy with changes to 7 March 2025",
    date: "2025-03-07",
    authority: "Labour Department, Haryana",
    url: "https://www.hrylabour.gov.in/staticdocs/labourActpdfdocs/Punjab_Labour_Welfar_Fund_Act.pdf",
  },
  {
    id: "hr-lwf-2026",
    title: "Haryana Labour Welfare Board: contribution ceiling from 1 January 2026 (copy of the signed notice, hosted by SGCMS)",
    number: "HLWB/REV/2026/3436",
    date: "2026-05-08",
    authority: "Haryana Labour Welfare Board",
    url: "https://www.sgcms.com/regulatory-updates/wp-content/uploads/2026/05/Haryana-LWF-Revised-Rates.pdf",
  },
  {
    id: "hr-osh-draft-2026",
    title: "Haryana Occupational Safety, Health and Working Conditions Rules, 2026: draft",
    number: "Pre-publication draft",
    date: "2026-05-04",
    authority: "Labour Department, Haryana",
    url: "https://storage.hrylabour.gov.in/uploads/labour_laws/Y2026/May/W1/D07/1778145221.pdf",
  },
  {
    id: "pb-psdt-act",
    title: "Punjab State Development Tax Act, 2018 (₹200 a month; section 5: the employer deducts it)",
    number: "Punjab Act 11 of 2018",
    date: "2018-04-19",
    authority: "Government of Punjab",
    url: "https://psdt.punjab.gov.in/docs/Punjab_State_Development_Tax_2018.pdf",
  },
  {
    id: "pb-psdt-rules-2021",
    title: "Punjab State Development Tax (Amendment) Rules, 2021 (rules 12 and 14: monthly deposit)",
    number: "G.S.R. 16/P.A.11/2018/S.23/Amd.(1)/2021",
    date: "2021-02-26",
    authority: "Department of Taxation, Punjab",
    url: "https://psdt.punjab.gov.in/docs/Amendment_in_PSDT_Rules_2018.pdf",
  },
  {
    id: "pb-lwf-act",
    title: "Punjab Labour Welfare Fund Act, 1965 (unamended text, as hosted by the Labour Department)",
    number: "Punjab Act 17 of 1965",
    date: "1965-07-01",
    authority: "Labour Department, Punjab",
    url: "https://pblabour.gov.in/pbLabourStaticSiteAdmin/uploads/5c6efb8f-d1d8-465a-b017-0064a1b1b5ad_the_punjab_labour_welfare_fund_act_1965.pdf",
  },
  {
    id: "pb-lwf-2014",
    title: "Punjab Labour Welfare Fund (Amendment) Act, 2014: ₹5 worker, ₹20 employer a month (PRS copy)",
    number: "Punjab Act 32 of 2014",
    date: "2014-12-15",
    authority: "Government of Punjab",
    url: "https://prsindia.org/files/bills_acts/acts_states/punjab/1965/1965PB17.pdf",
  },
  {
    id: "ap-pt-act",
    title: "Andhra Pradesh Tax on Professions, Trades, Callings and Employments Act, 1987 (section 5: the employer deducts and pays; section 6: registration; section 7: returns) (PRS copy)",
    number: "A.P. Act 22 of 1987",
    date: "1987-04-18",
    authority: "Government of Andhra Pradesh",
    url: "https://prsindia.org/files/bills_acts/acts_states/andhra-pradesh/1987/1987AP22.pdf",
  },
  {
    id: "ap-pt-schedule",
    title: "Professional Tax First Schedule, as amended up to date: salaries up to ₹15,000 nil, ₹15,001 to ₹20,000 ₹150 a month, above ₹20,000 ₹200 a month (Commercial Taxes Department page, Internet Archive copy of June 2022)",
    number: "APPT Act, First Schedule, entry 1",
    date: "2022-06-23",
    authority: "Commercial Taxes Department, Andhra Pradesh",
    url: "https://web.archive.org/web/20220623183430id_/https://apct.gov.in/apportal/AllActs/APPT/APPTSchedule.aspx",
  },
  {
    id: "ap-pt-2013",
    title: "Andhra Pradesh Tax on Professions, Trades, Callings and Employments (Amendment) Act, 2013: the salary slabs, in force from 6 February 2013 (LegitQuest copy)",
    number: "A.P. Act 12 of 2013",
    date: "2013-07-09",
    authority: "Government of Andhra Pradesh",
    url: "https://www.legitquest.com/act/andhra-pradesh-tax-on-professions-trades-callings-and-employments-amendment-act-2013/5529",
  },
  {
    id: "ap-lwf-act",
    title: "Andhra Pradesh Labour Welfare Fund Act, 1987 (section 2: who it covers; section 10: contributions), as hosted by the Labour Department",
    number: "A.P. Act 34 of 1987",
    date: "1987-08-14",
    authority: "Labour Department, Andhra Pradesh",
    url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755841991986_LABOUR_WELFAREFUNDACT1987.pdf",
  },
  {
    id: "ap-lwf-rules",
    title: "Andhra Pradesh Labour Welfare Fund Rules, 1988 (rule 6: both contributions by 31 January, with Form F)",
    number: "G.O.Ms. No. 131, Labour (Labour-III)",
    date: "1988-06-25",
    authority: "Labour Department, Andhra Pradesh",
    url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755842059305_THEANDHRAPRADESHLABOURWELFAREFUNDRULES1988.pdf",
  },
  {
    id: "ap-lwf-2020",
    title: "Labour Welfare Fund: ₹30 from the worker and ₹70 from the employer a year (as amended in 2015), paid online only",
    number: "G.O.Ms. No. 9, LFB&IMS (Lab-II)",
    date: "2020-12-07",
    authority: "Government of Andhra Pradesh",
    url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1755842286840_GO.Ms.No9OnlinepaymentfacilityforAPLWFFund.pdf",
  },
  {
    id: "ap-osh-rules-2026",
    title: "Occupational Safety, Health and Working Conditions (Andhra Pradesh) Rules, 2026: final (rules 43 to 46: contract labour licence, fee, deposit and validity; rule 52: one licence for several districts)",
    number: "G.O.Rt. No. 146, LFB&IMS (Lab.II)",
    date: "2026-08-06",
    authority: "Government of Andhra Pradesh",
    url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1788951638393_2026LFBI_43333_RT146_E(1).pdf",
  },
  {
    id: "ap-wages-rules-2026",
    title: "Code on Wages (Andhra Pradesh) Rules, 2026: final (rule 4: VDA revised before 1 April and 1 October)",
    number: "G.O.Rt. No. 124, LFB&IMS (Lab.II)",
    date: "2026-06-29",
    authority: "Government of Andhra Pradesh",
    url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1785390770144_2026LFBI_42412_RT124_E.pdf",
  },
  {
    id: "ap-ir-rules-2026",
    title: "Industrial Relations (Andhra Pradesh) Rules, 2026: final",
    number: "G.O.Rt. No. 111, LFB&IMS (Lab.II)",
    date: "2026-06-12",
    authority: "Government of Andhra Pradesh",
    url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1785390673551_2026LFBI_42175_RT111_E.pdf",
  },
  {
    id: "ap-ss-rules-2026",
    title: "Code on Social Security (Andhra Pradesh) Rules, 2026: final",
    number: "G.O.Rt. No. 126, LFB&IMS (Lab.II)",
    date: "2026-07-07",
    authority: "Government of Andhra Pradesh",
    url: "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/labour/1785390829133_2026LFBI_42556_RT126_E.pdf",
  },
  {
    id: "esic-ap-2026",
    title: "ESIC: districts notified as on 31 March 2026 (Andhra Pradesh: all 26 districts)",
    number: "Annexure A to N-15015/1/2023-P&D",
    date: "2026-04-09",
    authority: "Employees' State Insurance Corporation",
    url: "https://esic.gov.in/attachments/circularfile/Annexure_A_1776236669.pdf",
  },

  {
    id: "tg-pt-employer",
    title: "Telangana Tax on Professions, Trades, Callings and Employments Act, 1987, section 5: the employer deducts the tax from salary and pays it",
    number: "A.P. Act 22 of 1987, as adapted by Telangana",
    date: "1987-04-18",
    authority: "Commercial Taxes Department, Telangana",
    url: "https://tgct.gov.in/tgportal/AllActs/APPT/APPTAct/05Employer.html",
  },
  {
    id: "tg-pt-returns",
    title: "Telangana Tax on Professions Act, 1987, section 7 and rule 12: a return in Form V with the challan for the tax",
    number: "A.P. Act 22 of 1987, as adapted by Telangana, section 7",
    date: "1987-04-18",
    authority: "Commercial Taxes Department, Telangana",
    url: "https://tgct.gov.in/tgportal/AllActs/APPT/APPTAct/07Returns.html",
  },
  {
    id: "tg-pt-schedule",
    title: "Professional Tax First Schedule, as substituted in 2013: salaries up to ₹15,000 nil, ₹15,001 to ₹20,000 ₹150 a month, above ₹20,000 ₹200 a month",
    number: "First Schedule, entry 1, as substituted by G.O.Ms. No. 82, Revenue (CT-IV)",
    date: "2013-02-04",
    authority: "Commercial Taxes Department, Telangana",
    url: "https://tgct.gov.in/tgportal/AllActs/APPT/APPTSchedule.aspx",
  },
  {
    id: "tg-pt-due-date",
    title: "Professional Tax Rules, rule 12(1) as amended: the Form V return, with the tax, on or before the 10th of the following month (listed on the Commercial Taxes Department's Professional Tax orders page, which serves the file through the page)",
    number: "G.O.Ms. No. 1629, Revenue (CT-IV)",
    date: "2011-08-17",
    authority: "Commercial Taxes Department, Telangana",
    url: "https://tgct.gov.in/tgportal/AllActs/APPT/Gos_Notifications.aspx",
  },
  {
    id: "tg-lwf-rules",
    title: "Telangana Labour Welfare Fund Rules, 1988 (rule 6: both contributions for the year to 31 December by 31 January, with Form F) (LegitQuest copy)",
    number: "Labour Welfare Fund Rules, 1988, as adapted by Telangana, rule 6",
    date: "1988-06-25",
    authority: "Government of Telangana",
    url: "https://www.legitquest.com/act/telangana-labour-welfare-fund-rules-1988/D55A",
  },
  {
    id: "tg-labour-procedures",
    title: "Labour Department, Telangana: procedures and fees, including the contractor's licence and its security deposit on the Contract Labour Act, 1970 forms",
    number: "Procedure checklist",
    date: "2026-11-24",
    authority: "Labour Department, Telangana",
    url: "https://labour.telangana.gov.in/ProcedureChecklist.do",
  },
  {
    id: "tg-lwf-act",
    title: "Telangana Labour Welfare Fund Act, 1987 (section 2(4): who it covers; section 10: ₹2 from the worker and ₹5 from the employer a year), as hosted by the Labour Department",
    number: "Act 34 of 1987, adapted by G.O.Ms. No. 6 of 1 February 2016",
    date: "2016-02-01",
    authority: "Labour Department, Telangana",
    url: "https://labour.telangana.gov.in/content/ActsRules/TELANGANA%20LABOUR%20WELFARE%20FUND%20ACT,%201987.htm",
  },
  {
    id: "esic-tg-2026",
    title: "ESIC: districts notified as on 31 March 2026 (Telangana: all 33 districts)",
    number: "Annexure A to N-15015/1/2023-P&D",
    date: "2026-04-09",
    authority: "Employees' State Insurance Corporation",
    url: "https://esic.gov.in/attachments/circularfile/Annexure_A_1776236669.pdf",
  },

  {
    id: "wb-pt-act-1979",
    title: "West Bengal State Tax on Professions, Trades, Callings and Employments Act, 1979 (section 4: the employer deducts; section 5: registration within 90 days; section 9: interest; section 10: penalty; section 26: armed forces exempt)",
    number: "West Ben. Act VI of 1979",
    date: "1979-04-01",
    authority: "Directorate of Commercial Taxes, West Bengal",
    url: "https://comtax.wb.gov.in/Act_Rule_Schedule_Form/PT_Act.pdf",
  },
  {
    id: "wb-pt-rules-1979",
    title: "West Bengal State Tax on Professions, Trades, Callings and Employments Rules, 1979, as amended up to 2007 (rule 3: Form I; rule 12: Form III returns, each month's tax within 21 days)",
    number: "West Bengal Profession Tax Rules, 1979",
    date: "2007-08-03",
    authority: "Directorate of Commercial Taxes, West Bengal",
    url: "https://comtax.wb.gov.in/Act_Rule_Schedule_Form/PT_Rule.pdf",
  },
  {
    id: "wb-pt-finance-act-2026",
    title: "West Bengal Finance Act, 2026 (section 2: employees of employers based outside the State covered; returns to show manpower hired or supplied; a new Schedule under section 3(2A))",
    number: "West Ben. Act XIII of 2026 (Notification 756-L)",
    date: "2026-08-07",
    authority: "Law Department, Government of West Bengal",
    url: "https://comtax.wb.gov.in/GST/GST_Acts_Rules/756L_20260820.pdf",
  },
  {
    id: "wb-pt-commencement-2026",
    title: "Commencement of the West Bengal Finance Act, 2026: section 2(1), 2(2)(a) and 2(4) from 1 October 2026",
    number: "1406-F.T.",
    date: "2026-08-18",
    authority: "Finance Department (Revenue), Government of West Bengal",
    url: "https://comtax.wb.gov.in/GST/GST_Acts_Rules/1406-FT_20260820.pdf",
  },
  {
    id: "wb-pt-schedule-2026",
    title: "New Schedule under section 3(2A): salary slabs from ₹20,000 (nil) to above ₹1,00,000 (₹208 a month) from 1 October 2026, as published in the Kolkata Gazette for objections",
    number: "1407-F.T.",
    date: "2026-08-18",
    authority: "Finance Department (Revenue), Government of West Bengal",
    url: "https://comtax.wb.gov.in/pdf/SAR-470_Finance%20Dept(Rev)_1407-FT.pdf",
  },
  {
    id: "wb-pt-schedule-2014",
    title: "Schedule from 1 April 2014: salaries up to ₹10,000 nil, ₹110 to ₹200 a month above (the slabs before 1 October 2026)",
    number: "440-L read with 848-F.T.",
    date: "2014-05-28",
    authority: "Directorate of Commercial Taxes, West Bengal",
    url: "https://comtax.wb.gov.in/Ptax-Schedule-New_(w.e.f._1-4-2014).pdf",
  },
  {
    id: "wb-lwf-act",
    title: "West Bengal Labour Welfare Fund Act, 1974 (section 2: who it covers; section 9: contributions; section 10: interest), with the 2017 and 2023 amending Acts (PRS copy)",
    number: "West Bengal Act XXXVIII of 1974",
    date: "1974-01-01",
    authority: "Government of West Bengal",
    url: "https://prsindia.org/files/bills_acts/acts_states/west-bengal/1974/ActNo.38of1974WB.pdf",
  },
  {
    id: "wb-lwf-2024",
    title: "Labour Welfare Fund: ₹30 from the employer and ₹3 from the worker every six months, from 1 January 2024 (Kolkata Gazette Extraordinary, 2 December 2024)",
    number: "Labr/576641/2024/(LC-LW/MW)",
    date: "2024-11-19",
    authority: "Labour Department, Government of West Bengal",
    url: "https://labour.wb.gov.in/labour_main_api/storage/CMS/Notice/Labr-576641%20Dated-19-11-2024.pdf",
  },

  {
    id: "osh-handbook-2026",
    title: "Labour codes compliance handbook (OSH Code, sections 45 to 48: contract labour licence)",
    number: "Ministry of Labour handbook",
    date: "2026-02-01",
    authority: "Ministry of Labour and Employment",
    url: "https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf",
  },
  // The central sphere (29 Nov 2026): contract labour under the OSH Code and the Centre's rules.
  {
    id: "osh-code-2020",
    title: "The Occupational Safety, Health and Working Conditions Code, 2020 (section 45: who needs a contract labour licence)",
    number: "Act No. 37 of 2020",
    date: "2020-09-29",
    authority: "Ministry of Law and Justice",
    url: "https://egazette.gov.in/WriteReadData/2020/222112.pdf",
  },
  // The worker cost calculator (/ctc-calculator, 10 Dec 2026): which pay counts as wages, and leave with wages.
  {
    id: "cow-2019-wages",
    title: "The Code on Wages, 2019 (section 2(y): wages, the payments left out, and the half-of-pay rule)",
    number: "Act No. 29 of 2019",
    date: "2019-08-08",
    authority: "Ministry of Law and Justice",
    url: "https://egazette.gov.in/WriteReadData/2019/210356.pdf",
  },
  {
    id: "css-2020-wages",
    title: "The Code on Social Security, 2020 (section 2(88): wages for EPF, ESIC and gratuity, with the same half-of-pay rule)",
    number: "Act No. 36 of 2020",
    date: "2020-09-29",
    authority: "Ministry of Law and Justice",
    url: "https://egazette.gov.in/WriteReadData/2020/222111.pdf",
  },
  {
    id: "osh-code-2020-leave",
    title: "The Occupational Safety, Health and Working Conditions Code, 2020 (section 27: overtime at twice the rate of wages; section 32: annual leave with wages, one day for every 20 days worked)",
    number: "Act No. 37 of 2020",
    date: "2020-09-29",
    authority: "Ministry of Law and Justice",
    url: "https://egazette.gov.in/WriteReadData/2020/222112.pdf",
  },
  {
    id: "osh-central-rules-2026",
    title: "Occupational Safety, Health and Working Conditions (Central) Rules, 2026 (rules 86 to 99: contractor licences, wages of contract labour and returns)",
    number: "G.S.R. 345(E)",
    date: "2026-05-08",
    authority: "Ministry of Labour and Employment",
    url: "https://egazette.gov.in/WriteReadData/2026/272379.pdf",
  },
  // Gujarat (29 Nov 2026): Professional Tax, the Labour Welfare Fund, shops, contract labour and bonus.
  {
    id: "gj-pt-2022",
    title: "Profession tax on salaries and wages: nil up to ₹12,000 a month, ₹200 a month above, from 1 April 2022 (Surat Municipal Corporation's copy)",
    number: "GHN-35-PFT-2022-S.3(2)(10)-Th",
    date: "2022-04-08",
    authority: "Finance Department, Government of Gujarat",
    url: "https://www.suratmunicipal.gov.in/Content/Documents/Departments/ProfessionalTax/ghpt35.pdf",
  },
  {
    id: "gj-pt-schedule",
    title: "Rate of profession tax where the State Government is the designated authority (Schedule I, updated 27 June 2024)",
    number: "Gujarat State Tax on Professions, Trades, Callings and Employments Act, 1976, Schedule I",
    date: "2024-06-27",
    authority: "Commercial Tax Department, Gujarat",
    url: "https://commercialtax.gujarat.gov.in/vatwebsite/download/schedule/Rate_of_Profession_Tax.pdf",
  },
  {
    id: "gj-pt-authorities",
    title: "Designated authorities for profession tax: district panchayats, municipalities and municipal corporations in their areas, and the State elsewhere and for government salaries (Surat Municipal Corporation's copy)",
    number: "(GHN-9) PFT-2008-S.2(aa)(1)-TH",
    date: "2008-04-01",
    authority: "Finance Department, Government of Gujarat",
    url: "https://www.suratmunicipal.gov.in/Content/Documents/Departments/ProfessionalTax/ghpt9.pdf",
  },
  {
    id: "gj-pt-flow",
    title: "Guideline for professional tax registration and returns: registration in Forms 1 and 2, a monthly return in Form 5 by the 15th of the next month",
    number: "Professional Tax flow",
    date: "2017-07-24",
    authority: "Commercial Tax Department, Gujarat",
    url: "https://commercialtax.gujarat.gov.in/vatwebsite/download/Professional%20Tax%20Flow_24072017.pdf",
  },
  {
    id: "gj-pt-interest",
    title: "Interest on unpaid profession tax: 1% a month, from 1 October 2023 (Surat Municipal Corporation's copy)",
    number: "(GHN-77)-PFT-2023-S.9(1)(2)-TH",
    date: "2023-10-01",
    authority: "Finance Department, Government of Gujarat",
    url: "https://www.suratmunicipal.gov.in/Content/Documents/Departments/ProfessionalTax/ghpt77.pdf",
  },
  {
    id: "gj-lwf-act",
    title: "Bombay Labour Welfare Fund Act, 1953 as amended in Gujarat, with its rules (section 2(4): who it covers; section 6-B: half-yearly contributions before 15 July and 15 January; rule 3-B: Form A-1)",
    number: "Bom. XL of 1953, as amended up to Gujarat Act No. 5 of 2005",
    date: "2004-12-31",
    authority: "Gujarat Labour Welfare Board",
    url: "https://glwb.gujarat.gov.in/images/glwb/pdf/Bombay-labour-welfare-fund-act-1953.pdf",
  },
  {
    id: "gj-lwf-form",
    title: "Form A-1: employee ₹6 and employer ₹12 for each employee on the register on 30 June or 31 December",
    number: "Form A-1 (rule 3-B)",
    date: "2026-11-29",
    authority: "Gujarat Labour Welfare Board",
    url: "https://glwb.gujarat.gov.in/images/glwb/pdf/labour-welfare-fund-form-a-1.pdf",
  },
  {
    id: "gj-lwf-online",
    title: "Labour Welfare Fund contributions online only, from 1 July 2022 (Board resolution 67, in Gujarati)",
    number: "Resolution No. 67, 17th Board",
    date: "2022-11-12",
    authority: "Gujarat Labour Welfare Board",
    url: "https://glwb.gujarat.gov.in/images/glwb/pdf/online.pdf",
  },
  {
    id: "gj-se-act-2019",
    title: "Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2019 (sections 6 and 7: registration or intimation within 60 days; sections 12, 13 and 15: hours, women at night, overtime)",
    number: "Guj. 4 of 2019",
    date: "2019-03-07",
    authority: "Government of Gujarat",
    url: "https://col.gujarat.gov.in/images/lc/17-The-guja-shops-and-Act-2019.pdf",
  },
  {
    id: "gj-se-amendment-2026",
    title: "Gujarat Shops and Establishments (Amendment) Act, 2026: the Act for 20 or more workers, a 10-hour day, overtime up to 144 hours a quarter, in force from 16 December 2025",
    number: "Gujarat Act 1 of 2026",
    date: "2026-02-27",
    authority: "Government of Gujarat",
    url: "https://col.gujarat.gov.in/Portal/Document/3_3276_1_actrules25092026.pdf",
  },
  {
    id: "gj-osh-rules-2025",
    title: "Gujarat Occupational Safety, Health and Working Conditions Rules, 2025 (rules 46 to 52: contractor licences, fees, security and renewal) (Lakshmikumaran and Sridharan's copy of the Gazette)",
    number: "GR/2025/76/FAC/142021/68396/M3",
    date: "2025-06-06",
    authority: "Labour, Skill Development and Employment Department, Government of Gujarat",
    url: "https://employmentlaw.lkslaw.com/file/updates/gujarat-osh-rules.pdf",
  },
  {
    id: "gj-bonus-2026",
    title: "Bonus eligibility in Gujarat: wages up to ₹21,000 a month (Code on Wages, section 26(1)), one of ten notifications of 20 May 2026 (Simpliance's copy of the Gazette)",
    number: "GR/2026/57/LED/MWA/e-file/11/2026/0040/M2",
    date: "2026-05-20",
    authority: "Labour, Skill Development and Employment Department, Government of Gujarat",
    url: "https://simpliance.in/download/file/dXBsb2Fkcy9nb3Z0bm90aWZpY2F0aW9uL011bHRpcGxlIG5vdGlmaWNhdGlvbnMgdW5kZXIgQ29kZSBvbiBXYWdlcywgMjAxOSBpbiBHdWphcmF0LnBkZg==",
  },

];

/** The documents every reference page cites, the Professional Tax state pages' (src/content/pt) and the holiday pages' (src/content/holidays) included. */
export const statutorySources: StatutorySource[] = [...baseSources, ...ptSources, ...holidaySources, ...lwfSources, ...seSources];

const wages: Deadline = { when: "7th", detail: "of the next month", what: "Wages, in full", sources: ["cow-2019"] };
const epfEsic: Deadline = {
  when: "15th",
  detail: "of the next month",
  what: "EPF (with the ECR) and ESIC",
  sources: ["epf-faq-2026", "esic-contribution", "esi-regs-2026"],
};
const licence = (rules: string): Deadline => ({
  when: "Upfront",
  detail: "before work starts",
  what: `Contract labour licence, for contractors with 50+ workers. ${rules}`,
  sources: ["osh-handbook-2026"],
});
const upLwfDeadline: Deadline = {
  when: "Quarterly",
  detail: "by 15 Jan, Apr, Jul, Oct",
  what: "Labour Welfare Fund: fines and long-unpaid wages, for units with 50+ persons",
  sources: ["up-lwf-rules-1972"],
};

const epf: DueRow = {
  name: "EPF",
  topic: "epf",
  applies: "20+ employees; wages up to ₹25,000 a month",
  worker: "12%",
  employer: "12% + 0.5% EDLI + 0.5% admin",
  sources: ["css-2020", "epf-ceiling-2026", "epf-faq-2026"],
};
const esic: DueRow = {
  name: "ESIC",
  topic: "esic",
  applies: "10+ employees; wages up to ₹21,000 a month",
  worker: "0.75%",
  employer: "3.25%",
  sources: ["css-2020", "esic-ceiling-2026", "ss-central-rules-2026", "esic-contribution", "esi-regs-2026"],
};
/**
 * The U.P. Labour Welfare Fund Act, 1965 (in force in Uttarakhand as
 * inherited in 2000) has no contribution. Section 3(2)(a): the Fund takes
 * "all fines realised from or payable by the employees"; section 2(12)
 * (U.P. Act 17 of 1978): "unpaid accumulations" are sums due to employees,
 * including wages, gratuity and house allowance, not paid within two years
 * of falling due, excluding PF contributions; section 6: the Board invites
 * claims, which must arrive within one year of the first notice. Rule 3(iii)
 * of the 1972 Rules: both are paid quarterly, by the 15th of the month after
 * the quarter. U.P. Act 23 of 2024 changed only the "employee" definition and
 * section 8(3). The Act's text is on India Code (not reachable by the
 * compliance monitor, so the page cites it by section; docs/claims-register.md).
 */
/** Statutory bonus, the same in every state we cover until a state notifies its own limits (Code on Wages s.26, 39, 41). */
const bonusRow: DueRow = {
  name: "Bonus",
  topic: "bonus",
  applies: "20+ persons; wages up to ₹21,000 a month (the Central figure)",
  worker: "Nothing",
  employer: "8.33% to 20% of the year's wages, by 30 November",
  sources: ["cow-2019-bonus", "bonus-eligibility-2026", "bonus-ceiling-2026"],
};

/** Gratuity, the same in every state under the Code on Social Security (s.53, 56; ₹20 lakh kept by s.164(2)(a)). */
const gratuityRow: DueRow = {
  name: "Gratuity",
  topic: "gratuity",
  applies: "10+ employees; on leaving after 5 years (1 year on a fixed term)",
  worker: "Nothing",
  employer: "15 days' wages for each year, up to ₹20 lakh, within 30 days",
  sources: ["css-2020-gratuity", "gratuity-ceiling-2018"],
};

const upLwf: DueRow = {
  name: "Labour Welfare Fund",
  topic: "lwf",
  applies: "Units with 50+ persons",
  worker: "Nothing",
  employer: "No set rate",
  explain: [
    ["Fines", "Every fine you deducted from a worker's wages, paid for the quarter it was deducted."],
    ["Unpaid wages", "Wages, gratuity or house allowance owed to a worker and still unpaid two years after it fell due. PF is not included."],
    ["When", "Each quarter, by 15 January, April, July and October, with the statement in Annexure I."],
    ["After", "The Labour Welfare Board publishes notices. The worker has one year from the first notice to claim the money; unclaimed money stays in the Fund."],
    ["Law", "U.P. Labour Welfare Fund Act, 1965, sections 2, 3 and 6, and its 1972 Rules, rule 3. There is no regular contribution."],
  ],
  sources: ["up-lwf-rules-1972"],
};

export const employerDues: Partial<Record<WageStateSlug, StateDues>> = {
  "andhra-pradesh": {
    deadlines: [
      wages,
      epfEsic,
      { when: "Monthly", detail: "with a Form V return for the month", what: "Professional Tax deducted from salaries", sources: ["ap-pt-act", "ap-pt-schedule"] },
      { when: "Yearly", detail: "by 31 January", what: "Labour Welfare Fund, both shares, for the year to 31 December", sources: ["ap-lwf-rules", "ap-lwf-2020"] },
      { ...licence("Andhra Pradesh's OSH rules are final (August 2026): apply online in Form XIII."), sources: ["ap-osh-rules-2026"] },
    ],
    rows: [
      epf,
      { ...esic, applies: "10+ employees; wages up to ₹21,000 a month. All 26 districts, Visakhapatnam and Anakapalli among them", sources: [...esic.sources, "esic-ap-2026"] },
      { name: "Professional Tax", topic: "pt", applies: "Salaries above ₹15,000 a month", worker: "₹150 a month (₹15,001 to ₹20,000), ₹200 above ₹20,000", employer: "Deducts and pays it", sources: ["ap-pt-act", "ap-pt-schedule", "ap-pt-2013"] },
      {
        name: "Labour Welfare Fund",
        topic: "lwf",
        applies: "Factories, motor transport undertakings, and other establishments with 20+ persons",
        worker: "₹30 a year",
        employer: "₹70 a year",
        sources: ["ap-lwf-act", "ap-lwf-rules", "ap-lwf-2020"],
      },
      {
        name: "Contract labour licence",
        applies: "Contractors with 50 or more workers",
        worker: "Nothing",
        employer: "Fee from ₹5,000, and ₹1,000 deposit a worker",
        explain: [
          ["Fee", "₹5,000 for 50 to 100 workers, rising by band to ₹50,000 above 1,000 (rule 45)."],
          ["Deposit", "₹1,000 for each worker, as security."],
          ["Validity", "One or three financial years. One licence can cover several districts or the whole state (rule 52)."],
          ["Apply", "Form XIII online, with the principal employer's certificate in Form XV. Renew 30 to 90 days before it ends."],
          ["Labour codes", "Andhra Pradesh has final rules under all four codes: Industrial Relations (G.O.Rt. 111, 12 June 2026), Wages (G.O.Rt. 124, 29 June 2026), Social Security (G.O.Rt. 126, 7 July 2026) and OSH (G.O.Rt. 146, 6 August 2026)."],
        ],
        sources: ["ap-osh-rules-2026", "ap-ir-rules-2026", "ap-wages-rules-2026", "ap-ss-rules-2026"],
      },
      bonusRow,
      gratuityRow,
    ],
  },
  karnataka: {
    deadlines: [
      wages,
      epfEsic,
      { when: "20th", detail: "of the next month", what: "Professional Tax, with the Form 5-A statement", sources: ["ka-pt-act", "ka-pt-rules"] },
      { when: "Yearly", detail: "1 to 15 January", what: "Labour Welfare Fund, for the year before", sources: ["ka-lwf-2025"] },
      { ...licence("Karnataka's rules are still in draft; ask the Labour Department how to apply."), sources: ["osh-handbook-2026", "ka-osh-draft-2026"] },
    ],
    rows: [
      epf,
      esic,
      { name: "Professional Tax", topic: "pt", applies: "Wages of ₹25,000 a month or more", worker: "₹200 a month, ₹300 in February", employer: "Deducts and pays it", sources: ["ka-pt-act", "ka-pt-2025"] },
      { name: "Labour Welfare Fund", topic: "lwf", applies: "Factories, 20+ contract workers, shops with 10 or more", worker: "₹50 a year", employer: "₹100 a year", sources: ["ka-lwf-2025", "ka-lwf-amendment-2026"] },
      bonusRow,
      gratuityRow,
    ],
  },
  uttarakhand: {
    deadlines: [wages, epfEsic, upLwfDeadline, licence("Uttarakhand has not yet fixed the forms and fees; ask the Labour Department how to apply.")],
    rows: [epf, esic, upLwf, bonusRow, gratuityRow],
    notLevied: "Professional Tax is not levied in Uttarakhand.",
  },
  haryana: {
    deadlines: [
      wages,
      epfEsic,
      { when: "Yearly", detail: "by 31 December", what: "Labour Welfare Fund, both shares, for units with 10+ employees", sources: ["hr-lwf-act", "hr-lwf-2026"] },
      { ...licence("Haryana's rules are still in draft; ask the Labour Department how to apply."), sources: ["osh-handbook-2026", "hr-osh-draft-2026"] },
    ],
    rows: [
      epf,
      esic,
      { name: "Labour Welfare Fund", topic: "lwf", applies: "Units with 10+ employees", worker: "0.2% of wages, up to ₹35 a month (2026 limit)", employer: "Twice the worker's share, up to ₹70", sources: ["hr-lwf-act", "hr-lwf-2026"] },
      bonusRow,
      gratuityRow,
    ],
    notLevied: "Professional Tax is not levied in Haryana.",
  },
  punjab: {
    deadlines: [
      wages,
      epfEsic,
      { when: "Month end", detail: "of the next month", what: "Development tax, deducted the month before", sources: ["pb-psdt-act", "pb-psdt-rules-2021"] },
      { when: "Half-yearly", detail: "before 15 Oct and 15 Apr", what: "Labour Welfare Fund, for every factory, and other establishments with more than 20 persons", sources: ["pb-lwf-act", "pb-lwf-2014"] },
      licence("Punjab's rules are still in draft; ask the Labour Department how to apply."),
    ],
    rows: [
      epf,
      esic,
      { name: "Development tax", topic: "pt", applies: "Income above the income-tax threshold", worker: "₹200 a month", employer: "Deducts and pays it", sources: ["pb-psdt-act", "pb-psdt-rules-2021"] },
      {
        name: "Labour Welfare Fund",
        topic: "lwf",
        applies: "Factories, bus services and other units with more than 20 persons",
        worker: "₹5 a month",
        employer: "₹20 a month",
        explain: [
          ["Pending rise", "Punjab's Assembly passed a bill on 11 July 2025 to raise these to ₹10 and ₹40. We have not found it notified, so these are the 2014 amounts; confirm with the Punjab Labour Welfare Board before you pay."],
        ],
        sources: ["pb-lwf-act", "pb-lwf-2014"],
      },
      bonusRow,
      gratuityRow,
    ],
  },
  telangana: {
    deadlines: [
      wages,
      epfEsic,
      { when: "Monthly", detail: "by the 10th, with a Form V return", what: "Professional Tax deducted from salaries", sources: ["tg-pt-employer", "tg-pt-returns", "tg-pt-due-date"] },
      { when: "Yearly", detail: "by 31 January", what: "Labour Welfare Fund, both shares, for the year to 31 December", sources: ["tg-lwf-rules"] },
      {
        ...licence("Telangana's rules under the labour codes are still in draft, and the Labour Department still lists the licence on the 1970 Contract Labour Act forms; ask it how to apply."),
        sources: ["osh-handbook-2026", "tg-labour-procedures"],
      },
    ],
    rows: [
      epf,
      { ...esic, applies: "10+ employees; wages up to ₹21,000 a month. All 33 districts, Hyderabad, Rangareddy, Medchal-Malkajgiri and Sangareddy among them", sources: [...esic.sources, "esic-tg-2026"] },
      { name: "Professional Tax", topic: "pt", applies: "Salaries above ₹15,000 a month", worker: "₹150 a month (₹15,001 to ₹20,000), ₹200 above ₹20,000", employer: "Deducts and pays it", sources: ["tg-pt-employer", "tg-pt-schedule"] },
      {
        name: "Labour Welfare Fund",
        topic: "lwf",
        applies: "Factories, motor transport undertakings, and other establishments with 20+ persons",
        worker: "₹2 a year",
        employer: "₹5 a year",
        sources: ["tg-lwf-act", "tg-lwf-rules"],
      },
      bonusRow,
      gratuityRow,
    ],
  },
  "uttar-pradesh": {
    deadlines: [wages, epfEsic, upLwfDeadline, licence("Apply on the UP Labour Department portal.")],
    rows: [epf, esic, upLwf, bonusRow, gratuityRow],
    notLevied: "Professional Tax is not levied in Uttar Pradesh.",
  },
  // The central sphere: the Centre's own rules for contract labour. Professional Tax and the Labour
  // Welfare Fund are state levies, so there are no rows for them (notLevied says so).
  central: {
    deadlines: [
      wages,
      epfEsic,
      { ...licence("Apply on the Shram Suvidha portal in Form XXI."), sources: ["osh-code-2020", "osh-central-rules-2026"] },
      { when: "Half-yearly", detail: "within 30 days of 30 Jun and 31 Dec", what: "Contractor's return in Form XVIII", sources: ["osh-central-rules-2026"] },
      { when: "Yearly", detail: "by the end of February", what: "Principal employer's annual return in Form XVII", sources: ["osh-central-rules-2026"] },
    ],
    rows: [
      epf,
      esic,
      {
        name: "Contract labour licence",
        applies: "Contractors with 50 or more workers",
        worker: "Nothing",
        employer: "Fee from ₹1,000, and ₹1,000 security a worker",
        explain: [
          ["Who", "Establishments with 50 or more contract labour, and contractors who employed 50 or more, on any day of the last 12 months; not work of an intermittent or casual nature (OSH Code, section 45)."],
          ["Apply", "Form XXI on the Shram Suvidha portal (rule 87). One licence can cover several states or all of India, valid for five years (rule 88)."],
          ["Security", "₹1,000 for each contract worker, deposited with the licensing authority; ₹10 crore to ₹20 crore above one lakh workers (rule 90)."],
          ["Fee", "Nil up to 49 workers, ₹1,000 for 50 to 100, rising by band to ₹40,000 above 20,000 (rule 90)."],
          ["Renewal", "Apply 30 to 90 days before the licence ends; a late application pays 25% more (rule 91)."],
          ["Work orders", "Report each work order on the portal within 15 days of receiving it (rule 94)."],
        ],
        sources: ["osh-code-2020", "osh-central-rules-2026"],
      },
      bonusRow,
      gratuityRow,
    ],
    notLevied: "Professional Tax and the Labour Welfare Fund are state levies, not central ones: what is due follows the law of the state where the work is done.",
  },
  // Gujarat (29 Nov 2026): PT through the local body where the unit is; LWF half-yearly; the final OSH rules for the licence.
  gujarat: {
    deadlines: [
      wages,
      epfEsic,
      { when: "15th", detail: "of the next month, with the Form 5 return", what: "Professional Tax deducted from salaries", sources: ["gj-pt-flow", "gj-pt-authorities"] },
      { when: "Half-yearly", detail: "before 15 Jul and 15 Jan", what: "Labour Welfare Fund, both shares, for units with 10+ persons", sources: ["gj-lwf-act", "gj-lwf-form", "gj-lwf-online"] },
      { when: "60 days", detail: "from starting", what: "Shops registration (20+ workers) or online intimation", sources: ["gj-se-act-2019", "gj-se-amendment-2026"] },
      { ...licence("Gujarat's OSH rules are final: apply online to the Commissioner of Labour in Form 25."), sources: ["gj-osh-rules-2025"] },
    ],
    rows: [
      epf,
      esic,
      {
        name: "Professional Tax",
        topic: "pt",
        applies: "Salaries above ₹12,000 a month",
        worker: "₹200 a month",
        employer: "Deducts and pays it",
        explain: [
          ["Who collects", "For private employers, the municipal corporation, municipality or district panchayat where the unit is, as notified in 2008; the State elsewhere and for government salaries."],
          ["Returns", "Registration certificate in Forms 1 and 2; a monthly return in Form 5 by the 15th of the next month, filed online above 20 employees."],
          ["Interest", "1% a month on tax paid late, from 1 October 2023."],
          ["Employer's own tax", "The State's schedule lists ₹1,000 a year for companies, firms, factory occupiers and shops with more than five employees on average; a local body that collects the tax may list another amount."],
        ],
        sources: ["gj-pt-2022", "gj-pt-schedule", "gj-pt-authorities", "gj-pt-flow", "gj-pt-interest"],
      },
      {
        name: "Labour Welfare Fund",
        topic: "lwf",
        applies: "Factories, bus and tramway services, and shops and establishments with 10+ persons",
        worker: "₹6 a half-year",
        employer: "₹12 a half-year",
        explain: [
          ["Who", "Each employee on the register in June and in December; managers and supervisors drawing more than ₹3,500 a month are left out."],
          ["When", "Both shares before 15 July and 15 January, with Form A-1 by 31 July and 31 January. The worker's share is deducted from wages."],
          ["How", "Online only, on the Gujarat Labour Welfare Board's portal, from 1 July 2022."],
          ["Rates", "The Act says ₹3 and ₹6 and lets the State raise the worker's share to ₹6, the employer paying twice it; the Board's Form A-1 asks for ₹6 and ₹12. We have not found the notification that raised them."],
        ],
        sources: ["gj-lwf-act", "gj-lwf-form", "gj-lwf-online"],
      },
      {
        name: "Contract labour licence",
        applies: "Contractors with 50 or more contract workers",
        worker: "Nothing",
        employer: "Fee from ₹1,000, and ₹1,000 security a worker",
        explain: [
          ["Fee", "₹1,000 for 50 to 100 workers, rising by band to ₹40,000 above 20,000 (rule 49)."],
          ["Security", "₹1,000 for each contract worker, deposited through a bank before the licence is issued (rule 49)."],
          ["Apply", "Online to the Commissioner of Labour in Form 25; the licence is in Form 26 (rules 47 and 48)."],
          ["Renewal", "Apply 30 to 90 days before it ends; 25% more if late (rule 50)."],
          ["Wages", "Not less than the rates under the Code on Wages. Contract workers doing the same or similar work as the principal employer's own get the same wages, holidays, hours and conditions (rules 48 and 52)."],
        ],
        sources: ["gj-osh-rules-2025"],
      },
      { ...bonusRow, applies: "20+ persons; wages up to ₹21,000 a month (Gujarat's notification of 20 May 2026)", sources: ["cow-2019-bonus", "gj-bonus-2026"] },
      gratuityRow,
    ],
  },
  "west-bengal": {
    deadlines: [
      wages,
      epfEsic,
      { when: "21 days", detail: "from the month's end", what: "Professional Tax deducted from salaries", sources: ["wb-pt-act-1979", "wb-pt-rules-1979"] },
      { when: "Half-yearly", detail: "before 15 Jul and 15 Jan", what: "Labour Welfare Fund, both shares", sources: ["wb-lwf-act", "wb-lwf-2024"] },
      licence("West Bengal's OSH rules are still in draft; ask the Labour Commissionerate how to apply."),
    ],
    rows: [
      epf,
      esic,
      {
        name: "Professional Tax",
        topic: "pt",
        applies: "Salaries above ₹20,000 a month, from 1 October 2026",
        worker: "₹100 to ₹208 a month, as per slab",
        employer: "Deducts and pays it",
        explain: [
          ["Slabs", "₹100 from ₹20,001 to ₹30,000; ₹140 to ₹50,000; ₹170 to ₹1,00,000; ₹208 above."],
          ["Returns", "Form III, which from 1 October 2026 also gives the details of manpower hired or supplied."],
          ["Employers based elsewhere", "The Act covers anyone employed in the State from 1 October 2026, wherever the salary is paid from."],
        ],
        sources: ["wb-pt-act-1979", "wb-pt-rules-1979", "wb-pt-finance-act-2026", "wb-pt-commencement-2026", "wb-pt-schedule-2026"],
      },
      {
        name: "Labour Welfare Fund",
        topic: "lwf",
        applies: "Factories and motor transport undertakings, and commercial establishments with 10+ persons",
        worker: "₹3 a half-year",
        employer: "₹30 a half-year",
        explain: [["When", "The worker's share is deducted from June and December wages only; both shares are paid before 15 July and 15 January."]],
        sources: ["wb-lwf-act", "wb-lwf-2024"],
      },
      bonusRow,
      gratuityRow,
    ],
  },
  delhi: {
    deadlines: [
      wages,
      epfEsic,
      { when: "Half-yearly", detail: "by 15 Jul and 15 Jan", what: "Labour Welfare Fund, for units with 5+ persons", sources: ["dl-lwf-2004"] },
      licence("Delhi has not yet fixed the forms and fees; ask the Labour Department how to apply."),
    ],
    rows: [
      epf,
      esic,
      { name: "Labour Welfare Fund", topic: "lwf", applies: "5+ persons", worker: "₹0.75 a half-year", employer: "₹2.25 a half-year", sources: ["dl-lwf-2004"] },
      bonusRow,
      gratuityRow,
    ],
    notLevied: "Professional Tax is not levied in Delhi.",
  },
};

/** The one line under the table. */
export const duesNote =
  "Late EPF and ESIC carry 12% a year interest and damages. If your contractor does not pay them, you must, and recover it from them.";

export function duesSources(slug: WageStateSlug) {
  const dues = employerDues[slug];
  const ids = new Set([...(dues?.deadlines ?? []), ...(dues?.rows ?? [])].flatMap((r) => r.sources).concat("interest-2026"));
  return statutorySources.filter((s) => ids.has(s.id));
}
