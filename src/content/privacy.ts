import { noticeRows } from "@/lib/measurement/notice";

/**
 * §3 at a glance (/privacy#analytics), rendered as a table where the notice
 * has its [[insert:analytics-table]] line; §2 keeps the full detail. The rows come
 * from the purpose registry (src/lib/measurement/purposes.ts, notice.row);
 * each purpose's notice.lead names its §2 paragraph below, and
 * tests/measurement-policy.spec.mjs checks every lead is still here.
 */
export const analyticsSummary = noticeRows();

export const privacyContent = `
# Privacy Policy

*Last updated: 30 December 2026*

## 1. Who this notice covers

This notice explains how Vayasya Seva Private Limited ("we", "us") handles information on the public website at www.vayasyaseva.com (the "Site") and when you contact us through it. Other Vayasya Seva applications and subdomains may have their own notices, which take precedence for those services.

Our contact details are in Section 11. The Site is intended for businesses and for adults, including adults looking for work; it is not intended for children. This notice is given under the Information Technology Act, 2000 and the rules made under it.

## 2. Information we handle

**Enquiries you send us.** The business enquiry form (www.vayasyaseva.com/contact) asks for your requirement (the work, headcount, site, start and duration and, optionally, shifts and other details) and your contact details (name, company and phone number and, optionally, designation and email address). It also records the page you came from, any area that page is about, the technical information needed to deliver and protect the enquiry, and the version of this notice in force. Please do not put sensitive personal information in the free-text field.

**Calls to our business line.** An automated assistant answers calls to our business phone line and takes your request. Calls are recorded, and you are told so at the start of the call. We keep the audio recording, a written record of the conversation, your phone number and the details you give, such as your name, company, requirement and city, and our team uses them to call you back. If you call again within two weeks, the assistant may mention the work and the city you asked about last time. If you agree during the call, we send you one WhatsApp message with a summary or the page you asked about, and we keep any reply with your enquiry.

**Minimum wage alerts.** On a state's minimum wage page you can ask for an email when that state's rates change. We keep the email address you give, the states you follow, the page you signed up on and the version of this notice in force. We first send one email with a link to confirm the address; if the link is not opened, nothing else is sent and the address is deleted after 7 days. We use the address only to send these alerts: we do not add it to our enquiry records, use it for other messages or share it. Every alert has a link that stops them, and stopping deletes the address.

**Job applications.** Details you send through the jobs pages are described in Section 10.

**Submissions sent by AI agents.** An AI agent acting for you may send an enquiry or job application through our agent routes (\`/api/agent/\`). We record what it sends and the name it gives, mark it as sent by an agent and confirm the details with you; if it acted without your agreement, contact us (Section 11) and we will delete them.

**Prefilled links.** A link that fills in our contact or jobs form carries the details after a \`#\`, so your browser does not send them to us and our usage events do not record them; the recordings described below show the filled-in form.

**Site delivery and security.** When your browser requests a page or submits a form, our hosting and security providers may process the request URL, IP address, browser and device information, referring page, time and related logs, to deliver the Site, prevent abuse and fix failures. The contact and jobs forms use Cloudflare Turnstile, which checks browser and device signals to keep automated abuse off them. These records are separate from the measurement described below.

**Site counts.** On every visit, two tools count how the Site is used without cookies of their own. Vercel Web Analytics reports aggregate page views, referrals, approximate location and device and browser categories, using a visitor hash that changes each day; the Site strips query strings and groups unknown paths as \`/other\`. Umami, an open-source tool on our own servers, receives the page path, any campaign tags (\`utm_\` parameters), the referring site, browser, device, screen size, language and approximate location from your IP address, and groups a visit by an identifier that is not stored in your browser and resets periodically. Umami also records page speed and, only when you act, events with fixed labels: a phone, email or WhatsApp link, a file download or a link to another site; a place or language you pick; and the steps of a form, how long it took, which checks failed and whether it was sent or left, by field name and count, never what you type. With your visit it keeps your page language and which places and languages the Site put first (see "Where you want to work or hire"). Our servers also count each enquiry and application in Umami, with fixed labels and, for an enquiry, the answers chosen from its lists (area, number of workers, duration and start) and whether it meets our minimum size, never your name, company, phone number, email address or details. That count also says how your visit began: the campaign source and campaign name in the first page's link, if any, and that page's path, which your browser keeps in session storage for the visit and sends only with an enquiry or application you send. Umami data stays on our infrastructure. Neither of these two tools follows you across websites.

**Google Analytics.** On every visit, Google Analytics loads and sets cookies. It measures pages viewed, traffic sources, approximate location, device and browser details and the same fixed-label events, and Google receives your IP address and the page URL. Google signals is on, so Google may link this to your Google account, if you are signed in to one, for reports across devices and for advertising. Google Analytics does not receive your name, phone number, email address, company, message or files.

**Recordings and heatmaps.** On every visit, Umami also records replayable sessions and heatmaps of clicks, taps and scrolling. Recordings are not masked: they show the page as you saw it, including the contact and job forms, what you type into them and the names of files you add, but not file contents. We use them to see how the Site is used, to fix problems and to improve our forms; they stay on our infrastructure, and we keep them for one year (Section 6). Microsoft Clarity was used for recordings until 3 October 2026 and no longer loads.

**Unfinished forms.** If you leave the contact or job form without sending it, Umami records what you had typed so far and whether you added files (never the files). We use these records to fix the forms and, where you left a phone number or email address, to contact you about the enquiry or job you started. They are deleted after 30 days, unless you then send us an enquiry or application.

**Google Ads.** On every visit, the Google tag tells Google Ads which pages you viewed and when a visit ends in a job application or business enquiry. Google Ads sets cookies and receives technical data such as your IP address and page URL. We use this to measure our ads, to show our ads again to people who visited the Site (remarketing) and to let Google personalise the ads it shows you. With enhanced conversions, the Google tag may also send Google a scrambled (hashed) copy of the email address or phone number you type into our forms, so Google can match the visit to your Google account. You can control the ads Google shows you at myadcenter.google.com.

**Job applications from our ads.** When you click one of our Google ads, Google adds a click identifier to the link (\`gclid\`, \`gbraid\` or \`wbraid\`), which your browser keeps for that visit only, in session storage. If you then send a job application, our server tells Google Ads that the click led to an application, with the identifier, the time and our reference.

**Meta (Facebook and Instagram).** When it is switched on, the Meta Pixel loads on every visit and sets cookies. It tells Meta which pages you viewed and whether you sent a job application or business enquiry or tapped to call or message us, together with your IP address, browser details and the page URL. We use this to measure our ads on Facebook and Instagram, to build audiences and to show our ads again to people who visited the Site. Meta may link this to your Facebook or Instagram account. You can control the ads Meta shows you in your account's ad preferences.

**Language choice.** If you pick a language on a page that asks which language you read (such as www.vayasyaseva.com/jobs), the Site sets a cookie named \`vspl_lang\` that holds only that language, for one year, so that page lists it first next time. It is not used for measurement or advertising and does not change the language of any page by itself. To order the choices, the Site also reads your browser's language setting, which is not stored, and uses the places described in the next paragraph. You can delete the cookie in your browser settings.

**Where you want to work or hire.** The Site lists first the places and languages most likely to suit you, such as jobs near where you live or the area your business is hiring in. To do this it uses what you choose on the Site (a place you tap, where you live on the job form, your site's location on the crew form, and whether you open the jobs or the business pages), the pages you view and any campaign tags in the link during a visit, your browser's language setting, and the approximate country, state and region of your connection. Your choices are kept in a cookie named \`vs_ctx\` for up to 90 days (30 days for where you live), the approximate location in a cookie named \`vs_geo\` until you close your browser, and the rest in your browser's session storage for that visit. This changes only which places and languages are offered first and which links lead to them, never what a page says or the language it is in; our server reads the cookies only to order the choices on a page that asks which language you read. One visit in ten is shown the standard order, so we can check that the ordering helps. How the Site decided (which places and languages it put first, and on what basis) is kept with your visit in Umami, as described above, without the cookies' contents. You can delete the cookies in your browser settings.

## 3. Measurement at a glance {#analytics}

[[insert:analytics-table]]

All of these run on every visit, together with the hosting and security processing described in Section 2. You can block or delete cookies, and block scripts, in your browser settings; the Site still works without them.

## 4. Why we use information

Job applications are used as described in Section 10. We use enquiries to respond, discuss your requirements, prepare proposals, follow up and maintain business records. We use the details of a requirement (the number of workers, the site, how long the work lasts, when it starts and the shifts) to judge whether and how we can staff it and to decide the order in which we follow up; we may use automated tools, including AI, to sort and prioritise enquiries. We use operational request data to deliver and secure the Site, investigate abuse and meet legal obligations. Measurement helps us understand which pages are useful, where visitors come from, whether they reach or complete an enquiry or application, and how to advertise to them.

## 5. Who receives information

Our authorised team and service providers access information as needed for the purposes above. Providers include our website host and security services (including Cloudflare Turnstile on the forms), Vercel Web Analytics, Google (Google Analytics and Google Ads), Meta (the Meta Pixel), the email delivery provider used to send your enquiry to our team and a copy to you, Resend, which delivers the minimum wage alerts, Plivo and Sarvam AI, which carry calls to our business line and turn speech into text and replies, and Fast2SMS and Meta, which deliver the WhatsApp message after a call. If you ask for compliance help, we may share your enquiry with members of the Vayasya Network (chartered accountants, labour lawyers and compliance consultants) so that they can help you. We do not sell enquiry details. We may also disclose information when required by law, to professional advisers under appropriate duties, or as part of a business transfer.

The providers that handle job applications are listed in Section 10. These providers may process data outside India. Their own privacy documentation describes their infrastructure and practices: [Vercel Web Analytics](https://vercel.com/docs/analytics/privacy-policy), [Google Analytics](https://support.google.com/analytics/answer/6004245), [Google Ads](https://policies.google.com/technologies/ads), [Meta](https://www.facebook.com/privacy/policy) and, for recordings made until 3 October 2026, [Microsoft Clarity](https://learn.microsoft.com/en-us/clarity/setup-and-installation/privacy-disclosure). A link to another website is governed by that site's own notice.

## 6. How long we keep it

Job applications are kept as described in Section 10. We keep enquiries, including the recording and written record of a call, and the correspondence about them for up to 24 months after our last contact with you, and then delete them. If an enquiry leads to a contract, the records needed for that contract are kept for as long as the contract, any dispute and our legal duties require. An address signed up for minimum wage alerts is kept until you stop the alerts, and is then deleted. Operational logs are retained according to our hosting and security configurations. Vercel says the visitor hash used by Web Analytics is discarded after 24 hours; aggregate reports remain subject to the project's retention settings. Google Analytics data is retained according to the property's configured retention settings. Google Ads and Meta keep advertising data for the periods they set for their advertising products. Microsoft Clarity recordings made until 3 October 2026 are kept for the periods Microsoft sets (about 30 days, and up to 13 months for heatmaps and saved recordings). Umami keeps recordings and heatmaps for one year, unless we save a recording to investigate a problem; a nightly job deletes older ones. Unfinished-form records are deleted after 30 days. We review these settings and delete or anonymise information when it is no longer needed, subject to legal requirements.

## 7. Your rights

You may ask us for access to, correction of or deletion of the personal data we hold about you, and withdraw any consent you gave us, such as your agreement to be contacted about work. Contact us using Section 11. We may need to verify your identity and may have to retain some records where the law requires it. Our aggregate Site reports may not let us identify an individual visitor in order to retrieve or delete a particular page view.

## 8. Security

We use technical and organisational measures intended to protect information, including access controls and measures against abuse of the contact form. No internet service is completely secure. Please do not submit information through the Site that is unnecessary for your enquiry.

## 9. Children and changes

The Site is intended for adults acting in a business or professional context or looking for work, and the jobs pages are for people aged 18 or older. We do not knowingly seek children's personal data. If you believe a child has sent us information, please contact us.

We may update this notice when our services or practices change. The date at the top shows the latest revision.

## 10. Job seekers

This section applies when you send us your details through the jobs pages of the Site (www.vayasyaseva.com/jobs, /jobs/apply and the other pages under /jobs, in English and in Hindi, in Devanagari and in Latin script) or when an AI agent applies for you. The jobs pages are for people aged 18 or older. The English version of this notice governs.

[[insert:jobs-privacy]]

**In short.** We keep your details for up to 12 months after you last reply to us. We call when a site in or near your area needs people. We share your details with the companies where we propose you for work. To have them removed, email help@vayasyaseva.com with your mobile number. The rest of this section is the full notice.

**What we collect.** Your mobile number and anything you choose to send us: photos, PDF or Word documents and a typed message, together with their file names and types. On the short application form (www.vayasyaseva.com/jobs/apply, and the same form on each market's jobs page) we also collect your name and your answers about the work you want, your experience, education, ITI trade or skills, the shifts you can do, when you can start and the area you live in. We also record:

- the jobs page you used, its address and its language;
- the area of that page, if it is about a particular area;
- the area or city we file your application under (from the area you chose, or else the page);
- that you confirmed you are 18 or older and agreed to us keeping your details and contacting you about work under this notice, with the version of this notice and the date and time.

**If an AI agent applies for you.** An AI agent or assistant can send your application through our agent route instead of the jobs page. It sends the same kind of details, plus the language you chose and, if it gives one, its own name. The agent confirms on your behalf that you are 18 or older and agreed to us keeping your details and contacting you about work under this notice; we record that it did so, and that the application came from an agent. Our team confirms your details and your agreement when we first contact you. The rest of this section applies in the same way.

**Your reference on WhatsApp, or by SMS.** After you apply, we send your reference to the mobile number you gave, on WhatsApp from our WhatsApp Business number. If WhatsApp does not reach you within about 10 minutes, or the number is not on WhatsApp, we send it by SMS from VAYSPL instead. If you reply on WhatsApp, our team can read your messages, voice notes, photos and files there and answer you; they are kept as described below. That number takes messages only, not calls.

**What not to send.** We do not ask for identity or bank documents at this stage; please do not send Aadhaar, PAN or bank details. Identity numbers that appear in typed text are masked in our records, but files are stored as you send them.

**Why we use it.** To consider you for work with Vayasya Seva, to contact you about suitable work, and to keep a record of your application. If no suitable work is open when you apply, we keep your details on our list of people looking for work and contact you when a site in or near your area needs people. We may contact you from time to time to check that you are still looking for work and that your details are correct. We rely on the consent you give when you submit your details. Sending details is voluntary, and it does not mean that work will be offered.

**Automated tools.** We may use automated tools, including AI, to read, sort, match and screen applications and the files you send. We no longer accept voice notes or other audio files. Voice notes sent before 16 October 2026 were converted to text by Sarvam AI so that our team could read them.

**Who handles it.** Our authorised team, and service providers acting on our instructions: Vercel (website hosting), Cloudflare (file storage, and Turnstile, which checks browser and device signals to keep automated abuse off the form), Fast2SMS (the WhatsApp message or SMS that confirms we received your application and gives your reference), Meta (WhatsApp) and the systems we operate to store submissions and manage conversations with applicants. Google and Meta receive the measurement described in Section 2, including that you sent an application. Some providers may process data outside India.

**Who else may receive it.** When we propose you for work, we share your name, mobile number, the work you want, your experience and the documents you sent with the client company where the work is, and with partner firms that may offer you work. Once you are placed, we share the details the site and the law need, such as for gate passes, attendance, EPF, ESIC and wage records. We do not sell your details.

**How long we keep it.** Files uploaded through the jobs pages are deleted from our upload storage 90 days after they are received. Your submission, including copies of your files in our applicant and conversation records, is kept for up to 12 months after our last contact with you and then deleted, unless you ask us to delete it sooner. Each time you speak with us, reply to us or confirm that you are still looking for work, the 12 months start again. A call or message from us that you do not answer does not count. If you are placed in work, the records needed for your engagement are kept for as long as employment and statutory obligations require.

**Your choices.** You may withdraw your consent, or ask us to correct or delete your details, at any time. Email help@vayasyaseva.com from any address with the mobile number you applied with and your reference, if you have it (it begins with VS-J- and is in the SMS we sent you). You can also tell the member of our team who calls you. When you withdraw or ask us to delete your details, we remove them from our applicant list, our conversation records and our file storage, except records we must keep by law. We may call or send an SMS to the mobile number you applied with to confirm the request is yours before we act on it. Withdrawal does not affect processing that took place before it.

## 11. Contact

For privacy questions, requests or grievances, contact:

**Vayasya Seva Private Limited**

- Registered office: P-2-230, Deep Ganga Apartments, Sector-5A, SIDCUL, Roshnabad, Haridwar, Uttarakhand 249403, India
- Email: help@vayasyaseva.com
- CIN: \`U01619UT2023PTC015814\`
- GSTIN: \`05AAJCV4562E1ZB\`
- MSME: \`UDYAM-UK-06-0029670\`
`;
