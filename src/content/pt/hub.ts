import type { StatutorySource } from "@/content/statutory";
import type { PtHubOnly, PtNotLevied } from "./types";

/**
 * The /professional-tax hub's rows for states without a page of their own
 * (1 Dec 2026). Read against the documents below; where a state's Act
 * leaves the rate to a notification we could not find online, the row says
 * so ("Rates not online"), as the wage pages do.
 *
 * Not listed: Rajasthan (its 2000 Act is on the books; whether a rate is in
 * force was not settled from a primary document).
 */

export const ptHubOnly: PtHubOnly[] = [
  { name: "Bihar", amount: "₹1,000 to ₹2,500 a year", who: "Income above ₹3 lakh a year", sourceIds: ["br-pt-act-2011"] },
  { name: "Puducherry", amount: "Up to ₹1,250 a half-year, as each council fixes", who: "Half-yearly income of ₹1 lakh or more", sourceIds: ["py-pt-2017"] },
  { name: "Meghalaya", amount: "Rates not online", who: "At rates the government notifies, since 2022", sourceIds: ["ml-pt-2022"] },
  { name: "Nagaland", amount: "Rates not online", who: "Levied under the 1968 Act", sourceIds: ["nl-pt-act"] },
  { name: "Sikkim", amount: "Rates not online", who: "Levied under the 2006 Act", sourceIds: ["sk-pt-act"] },
];

export const ptNotLevied: PtNotLevied[] = [
  { name: "Delhi", note: "None", sourceIds: [] },
  { name: "Haryana", note: "None", sourceIds: [] },
  { name: "Uttar Pradesh", note: "None", sourceIds: [] },
  { name: "Uttarakhand", note: "None", sourceIds: [] },
  { name: "Himachal Pradesh", note: "None", sourceIds: [] },
  { name: "Jammu and Kashmir", note: "None, as the Commissioner of State Taxes certified in 2021", sourceIds: ["jk-pt-2021"] },
  { name: "Odisha", note: "Repealed from 1 April 2026", sourceIds: ["od-pt-repeal-2026"] },
  { name: "Chhattisgarh", note: "Exempted in full since 1 April 2011", sourceIds: ["cg-pt-2011"] },
  { name: "Goa", note: "None", sourceIds: [] },
  { name: "Chandigarh", note: "None, except Punjab Government offices there, which pay Punjab's development tax", sourceIds: ["pb-psdt-act"] },
];

export const ptHubSources: StatutorySource[] = [
  {
      id: "sk-pt-act",
      title: "Sikkim Tax on Professions, Trades, Callings and Employments Act, 2006 (section 6: the employer deducts and pays; section 7: registration; section 9: quarterly returns; sections 14 and 15: interest and penalty; section 32: clearance certificate; the Schedule), Sikkim Government Gazette Extraordinary No. 95 (PRS copy)",
      number: "Sikkim Act No. 5 of 2006; 25/LD/2006",
      date: "2006-03-31",
      authority: "Law Department, Government of Sikkim",
      url: "https://prsindia.org/files/bills_acts/acts_states/sikkim/2006/2006SK5.pdf",
    },
  {
    id: "br-pt-act-2011",
    title: "Bihar Tax on Professions, Trades, Callings and Employments Act, 2011, with its Schedule (PRS copy of the Bihar Gazette)",
    number: "Bihar Act 10 of 2011",
    date: "2011-05-27",
    authority: "Government of Bihar",
    url: "https://prsindia.org/files/bills_acts/acts_states/bihar/2011/2011Bihar10.pdf",
  },
  {
    id: "py-pt-2017",
    title: "Puducherry Municipalities (Amendment) Act, 2017, substituting Schedule IV: the profession tax classes and their half-yearly limits",
    number: "Act No. 5 of 2017",
    date: "2017-05-17",
    authority: "Law Department, Government of Puducherry",
    url: "https://www.kklmun.in/images/act-and-rules/Puducherry%20Municipality%20(Amendment)%20Act%202017.pdf",
  },
  {
    id: "ml-pt-2022",
    title: "Meghalaya Professions, Trades, Callings and Employments Taxation (Amendment) Act, 2022: the tax at rates the government notifies, the Schedule omitted",
    number: "Meghalaya Act No. 15 of 2022",
    date: "2022-09-27",
    authority: "Law (B) Department, Government of Meghalaya",
    url: "https://meggst.gov.in/ActsRules/Meghalaya%20professional%20amendment%20act%202022.pdf",
  },
  {
    id: "nl-pt-act",
    title: "Nagaland Professions, Trades, Callings and Employments Taxation Act, 1968, with its amending Acts to 2001",
    number: "Nagaland Act 4 of 1968",
    date: "1968-09-27",
    authority: "Government of Nagaland",
    url: "https://nagaland.gov.in/storage/PostFiles/The-Nagaland-Professions,-Trades,-Callings-and-Employments-Taxation-Act,-1968.pdf",
  },
  {
    id: "jk-pt-2021",
    title: "Certificate that no taxes on professions, trades, callings and employments are charged in the Union Territory of Jammu and Kashmir",
    number: "No. GST/Rate/II/838/057",
    date: "2021-10-18",
    authority: "Commissioner of State Taxes, Jammu and Kashmir",
    url: "https://jkcomtax.gov.in/pdf/propertytax.pdf",
  },
  {
    id: "od-pt-repeal-2026",
    title: "Odisha State Tax on Professions, Trades, Callings and Employments (Repeal) Act, 2026: the 2000 Act repealed from 1 April 2026, tax due for earlier periods still recoverable",
    number: "Law Department 14298-Legis-39/2026/L, Odisha Gazette Extraordinary No. 4793",
    date: "2026-10-23",
    authority: "Law Department, Government of Odisha",
    url: "https://finance.odisha.gov.in/sites/default/files/2026-11/PT%20Repeal%20Act%202026.pdf",
  },
  {
    id: "cg-pt-2011",
    title: "Notification exempting everyone from all provisions of the Chhattisgarh Vritti Kar Adhiniyam, 1995 (professional tax), from 1 April 2011",
    number: "F-10/22/2011/CT/V(22)",
    date: "2011-03-31",
    authority: "Commercial Tax Department, Government of Chhattisgarh",
    url: "https://comtax.cg.nic.in/pages/74.pdf",
  },
];
