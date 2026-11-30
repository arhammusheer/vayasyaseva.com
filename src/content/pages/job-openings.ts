import type { JobsLocale } from "@/lib/i18n";
import type { JobRole } from "@/lib/talent-intake/rules";
import type { Education, EmploymentType, Experience, Gender, PayBasis, PayPer, Shift, StayAndFood } from "@vspl/contracts/openings";

/**
 * Job openings (/jobs/open/<slug>-<code>, docs/job-postings.md): the words
 * around what staff wrote in Twenty. Every line of an opening's page except
 * staff's own Details is built from these, so the page reads whole in each
 * jobs language without staff writing Hindi.
 *
 * Job-page voice (PLAN §6.2): short sentences, words a class-10 reader
 * knows. Claims discipline: the pay is the client's figure for this job and
 * always shows its basis; no promised call, no guarantee of work, no client
 * name, no phone. hi-IN, hi-Latn-IN, pa-IN and kn-IN are drafts pending
 * native review; spellings follow docs/hindi-glossary.md and its siblings.
 */
export interface OpeningCopy {
  /** The job title on pages in this language (English pages use staff's own title). */
  roleTitle: Record<JobRole, string>;
  facts: {
    pay: string;
    shift: string;
    start: string;
    openings: string;
    education: string;
    experience: string;
    stay: string;
    workType: string;
    gender: string;
    applyBy: string;
    employer: string;
  };
  per: Record<PayPer, string>;
  basis: Record<PayBasis, string>;
  shift: Record<Shift, string>;
  hours: (n: number) => string;
  education: Record<Education, string>;
  noEducation: string;
  experience: Record<Experience, string>;
  stay: Record<StayAndFood, string>;
  workType: Record<EmploymentType, string>;
  gender: Record<Gender, string>;
  people: (n: number) => string;
  /** Immediately, when the start date is today or past. */
  startNow: string;
  employer: string;
  /** One sentence under the title: where, and how many. */
  lede: (o: { title: string; place: string; openings: number | null }) => string;
  detailsHeading: string;
  /** Phones: the one folded row below the form that holds the facts, duties and employer. */
  detailsFold: string;
  workHeading: string;
  /** "Apply with the form": over the form, so the page reads in order. */
  applyHeading: string;
  related: string;
  roleLink: (role: string) => string;
  allJobs: string;
  /** <title> and meta description. */
  metaTitle: (title: string, place: string) => string;
  metaDescription: (o: { title: string; place: string; pay: string | null; applyBy: string }) => string;
  /** The hubs' list of openings. */
  openNow: string;
  openNowApplyBy: (date: string) => string;
  closed: { title: string; heading: string; body: string; others: string; none: string; hub: string };
  /** Dates read in this language ("20 December"). Latin-script locales use en-IN. */
  dateLocale: string;
}

const ROLE_EN: Record<JobRole, string> = {
  "factory-helper": "Production helper",
  packing: "Packing helper",
  "machine-operator": "Machine operator",
  warehouse: "Loading and unloading helper",
  "forklift-operator": "Forklift operator",
  "data-entry-operator": "Data entry operator",
  housekeeping: "Housekeeping staff",
  "iti-trades": "ITI technician",
  electrician: "Electrician",
  welder: "Welder",
  fitter: "Fitter",
};

export const openingCopy: Record<JobsLocale, OpeningCopy> = {
  "en-IN": {
    roleTitle: ROLE_EN,
    facts: {
      pay: "Pay",
      shift: "Shift",
      start: "Start",
      openings: "Openings",
      education: "Education",
      experience: "Experience",
      stay: "Stay and food",
      workType: "Work",
      gender: "Open to",
      applyBy: "Apply by",
      employer: "Employer",
    },
    per: { day: "a day", month: "a month" },
    basis: { "in-hand": "in hand", gross: "gross, before PF and ESI", "with-employer-pf-esi": "including the employer's PF and ESI" },
    shift: { day: "Day shift", night: "Night shift", rotating: "Rotating shifts" },
    hours: (n) => `${n} hours`,
    education: { "below-10th": "Any", "10th": "10th pass", "12th": "12th pass", "iti-diploma": "ITI or diploma", graduate: "Graduate" },
    noEducation: "No minimum",
    experience: { fresher: "Freshers welcome", "under-1": "Some experience", "1-3": "1 year or more", "3-plus": "3 years or more" },
    stay: { room: "Room given", food: "Food given", "room-and-food": "Room and food given" },
    workType: { "full-time": "Full time, in shifts", temporary: "Temporary, in shifts" },
    gender: { women: "Women only", men: "Men only" },
    people: (n) => (n === 1 ? "1 person" : `${n} people`),
    startNow: "Immediately",
    employer: "Vayasya Seva. You are on our payroll; we pay you, with EPF and ESIC where they apply.",
    lede: ({ place, openings }) => (openings ? `${openings === 1 ? "One opening" : `${openings} openings`} in ${place}.` : `Open now in ${place}.`),
    detailsHeading: "About this job.",
    detailsFold: "Job details",
    workHeading: "The work.",
    applyHeading: "Apply for this job",
    related: "More work",
    roleLink: (role) => `About ${role.toLowerCase()} work`,
    allJobs: "All jobs",
    metaTitle: (title, place) => `${title} job in ${place}`,
    metaDescription: ({ title, place, pay, applyBy }) => `${title} in ${place}${pay ? `, ${pay}` : ""}. Apply by ${applyBy}. No fee to apply.`,
    openNow: "Open now",
    openNowApplyBy: (date) => `Apply by ${date}`,
    closed: {
      title: "This job has closed",
      heading: "This job has closed.",
      body: "It has been filled, or its last day to apply has passed.",
      others: "Open now",
      none: "Send one application and we keep it for the next work near you.",
      hub: "See all jobs",
    },
    dateLocale: "en-IN",
  },
  "hi-IN": {
    roleTitle: {
      "factory-helper": "प्रोडक्शन हेल्पर",
      packing: "पैकिंग हेल्पर",
      "machine-operator": "मशीन ऑपरेटर",
      warehouse: "लोडिंग-अनलोडिंग हेल्पर",
      "forklift-operator": "फ़ोर्कलिफ़्ट ऑपरेटर",
      "data-entry-operator": "डेटा एंट्री ऑपरेटर",
      housekeeping: "हाउसकीपिंग स्टाफ़",
      "iti-trades": "आईटीआई टेक्नीशियन",
      electrician: "इलेक्ट्रीशियन",
      welder: "वेल्डर",
      fitter: "फ़िटर",
    },
    facts: {
      pay: "वेतन",
      shift: "शिफ्ट",
      start: "शुरुआत",
      openings: "जगहें",
      education: "पढ़ाई",
      experience: "अनुभव",
      stay: "रहना और खाना",
      workType: "काम",
      gender: "किसके लिए",
      applyBy: "अप्लाई करने की आख़िरी तारीख़",
      employer: "नियोक्ता",
    },
    per: { day: "रोज़", month: "महीना" },
    basis: { "in-hand": "हाथ में", gross: "कुल, पीएफ़ और ईएसआई कटने से पहले", "with-employer-pf-esi": "कंपनी के पीएफ़ और ईएसआई मिलाकर" },
    shift: { day: "दिन की शिफ्ट", night: "रात की शिफ्ट", rotating: "बदलती शिफ्ट" },
    hours: (n) => `${n} घंटे`,
    education: { "below-10th": "कोई भी", "10th": "10वीं पास", "12th": "12वीं पास", "iti-diploma": "आईटीआई या डिप्लोमा", graduate: "ग्रेजुएट" },
    noEducation: "कोई शर्त नहीं",
    experience: { fresher: "फ्रेशर भी अप्लाई करें", "under-1": "थोड़ा अनुभव", "1-3": "1 साल या ज़्यादा", "3-plus": "3 साल या ज़्यादा" },
    stay: { room: "कमरा मिलेगा", food: "खाना मिलेगा", "room-and-food": "कमरा और खाना मिलेगा" },
    workType: { "full-time": "फ़ुल टाइम, शिफ्ट में", temporary: "कुछ समय का, शिफ्ट में" },
    gender: { women: "सिर्फ़ महिलाएँ", men: "सिर्फ़ पुरुष" },
    people: (n) => `${n} लोग`,
    startNow: "तुरंत",
    employer: "Vayasya Seva। आप हमारे पेरोल पर रहेंगे; वेतन हम देते हैं, जहाँ लागू हो वहाँ ईपीएफ़ और ईएसआईसी के साथ।",
    lede: ({ place, openings }) => (openings ? `${place} में ${openings} लोगों की ज़रूरत है।` : `${place} में अभी भर्ती चल रही है।`),
    detailsHeading: "इस नौकरी के बारे में।",
    detailsFold: "नौकरी की पूरी जानकारी",
    workHeading: "काम।",
    applyHeading: "इस नौकरी के लिए अप्लाई करें",
    related: "और काम",
    roleLink: (role) => `${role} के काम के बारे में`,
    allJobs: "सभी नौकरियाँ",
    metaTitle: (title, place) => `${place} में ${title} की नौकरी`,
    metaDescription: ({ title, place, pay, applyBy }) => `${place} में ${title}${pay ? `, ${pay}` : ""}। ${applyBy} तक अप्लाई करें। अप्लाई करने की कोई फ़ीस नहीं।`,
    openNow: "अभी की नौकरियाँ",
    openNowApplyBy: (date) => `${date} तक अप्लाई करें`,
    closed: {
      title: "यह नौकरी बंद हो गई है",
      heading: "यह नौकरी बंद हो गई है।",
      body: "जगहें भर गई हैं, या अप्लाई करने की आख़िरी तारीख़ निकल गई है।",
      others: "अभी की नौकरियाँ",
      none: "एक बार अप्लाई करें, हम आपकी अर्ज़ी आपके पास के अगले काम के लिए रखते हैं।",
      hub: "सभी नौकरियाँ देखें",
    },
    dateLocale: "hi-IN",
  },
  "hi-Latn-IN": {
    roleTitle: {
      "factory-helper": "Production helper",
      packing: "Packing helper",
      "machine-operator": "Machine operator",
      warehouse: "Loading-unloading helper",
      "forklift-operator": "Forklift operator",
      "data-entry-operator": "Data entry operator",
      housekeeping: "Housekeeping staff",
      "iti-trades": "ITI technician",
      electrician: "Electrician",
      welder: "Welder",
      fitter: "Fitter",
    },
    facts: {
      pay: "Salary",
      shift: "Shift",
      start: "Shuru",
      openings: "Jagah",
      education: "Padhai",
      experience: "Experience",
      stay: "Rehna aur khana",
      workType: "Kaam",
      gender: "Kiske liye",
      applyBy: "Apply ki aakhri tareekh",
      employer: "Employer",
    },
    per: { day: "rozana", month: "mahina" },
    basis: { "in-hand": "haath mein", gross: "total, PF aur ESI katne se pehle", "with-employer-pf-esi": "company ka PF aur ESI milakar" },
    shift: { day: "Din ki shift", night: "Raat ki shift", rotating: "Badalti shift" },
    hours: (n) => `${n} ghante`,
    education: { "below-10th": "Koi bhi", "10th": "10th pass", "12th": "12th pass", "iti-diploma": "ITI ya diploma", graduate: "Graduate" },
    noEducation: "Koi shart nahi",
    experience: { fresher: "Fresher bhi apply karein", "under-1": "Thoda experience", "1-3": "1 saal ya zyada", "3-plus": "3 saal ya zyada" },
    stay: { room: "Kamra milega", food: "Khana milega", "room-and-food": "Kamra aur khana milega" },
    workType: { "full-time": "Full time, shift mein", temporary: "Kuch samay ka, shift mein" },
    gender: { women: "Sirf mahilayein", men: "Sirf purush" },
    people: (n) => `${n} log`,
    startNow: "Turant",
    employer: "Vayasya Seva. Aap hamare payroll par rahenge; salary hum dete hain, jahan lagu ho wahan EPF aur ESIC ke saath.",
    lede: ({ place, openings }) => (openings ? `${place} mein ${openings} logon ki zaroorat hai.` : `${place} mein abhi bharti chal rahi hai.`),
    detailsHeading: "Is naukri ke baare mein.",
    detailsFold: "Naukri ki poori jaankari",
    workHeading: "Kaam.",
    applyHeading: "Is naukri ke liye apply karein",
    related: "Aur kaam",
    roleLink: (role) => `${role} ke kaam ke baare mein`,
    allJobs: "Saari naukriyan",
    metaTitle: (title, place) => `${place} mein ${title} ki naukri`,
    metaDescription: ({ title, place, pay, applyBy }) => `${place} mein ${title}${pay ? `, ${pay}` : ""}. ${applyBy} tak apply karein. Apply karne ki koi fee nahi.`,
    openNow: "Abhi ki naukriyan",
    openNowApplyBy: (date) => `${date} tak apply karein`,
    closed: {
      title: "Yeh naukri band ho gayi hai",
      heading: "Yeh naukri band ho gayi hai.",
      body: "Jagah bhar gayi hai, ya apply ki aakhri tareekh nikal gayi hai.",
      others: "Abhi ki naukriyan",
      none: "Ek baar apply karein, hum aapki application aapke paas ke agle kaam ke liye rakhte hain.",
      hub: "Saari naukriyan dekhein",
    },
    dateLocale: "en-IN",
  },
  "pa-IN": {
    roleTitle: {
      "factory-helper": "ਪ੍ਰੋਡਕਸ਼ਨ ਹੈਲਪਰ",
      packing: "ਪੈਕਿੰਗ ਹੈਲਪਰ",
      "machine-operator": "ਮਸ਼ੀਨ ਆਪਰੇਟਰ",
      warehouse: "ਲੋਡਿੰਗ-ਅਨਲੋਡਿੰਗ ਹੈਲਪਰ",
      "forklift-operator": "ਫੋਰਕਲਿਫਟ ਆਪਰੇਟਰ",
      "data-entry-operator": "ਡਾਟਾ ਐਂਟਰੀ ਆਪਰੇਟਰ",
      housekeeping: "ਹਾਊਸਕੀਪਿੰਗ ਸਟਾਫ਼",
      "iti-trades": "ਆਈਟੀਆਈ ਟੈਕਨੀਸ਼ੀਅਨ",
      electrician: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ",
      welder: "ਵੈਲਡਰ",
      fitter: "ਫਿਟਰ",
    },
    facts: {
      pay: "ਤਨਖ਼ਾਹ",
      shift: "ਸ਼ਿਫ਼ਟ",
      start: "ਸ਼ੁਰੂ",
      openings: "ਥਾਵਾਂ",
      education: "ਪੜ੍ਹਾਈ",
      experience: "ਤਜਰਬਾ",
      stay: "ਰਹਿਣਾ ਅਤੇ ਖਾਣਾ",
      workType: "ਕੰਮ",
      gender: "ਕਿਸ ਲਈ",
      applyBy: "ਅਪਲਾਈ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼",
      employer: "ਮਾਲਕ",
    },
    per: { day: "ਰੋਜ਼", month: "ਮਹੀਨਾ" },
    basis: { "in-hand": "ਹੱਥ ਵਿੱਚ", gross: "ਕੁੱਲ, ਪੀਐਫ਼ ਅਤੇ ਈਐਸਆਈ ਕੱਟਣ ਤੋਂ ਪਹਿਲਾਂ", "with-employer-pf-esi": "ਕੰਪਨੀ ਦਾ ਪੀਐਫ਼ ਅਤੇ ਈਐਸਆਈ ਮਿਲਾ ਕੇ" },
    shift: { day: "ਦਿਨ ਦੀ ਸ਼ਿਫ਼ਟ", night: "ਰਾਤ ਦੀ ਸ਼ਿਫ਼ਟ", rotating: "ਬਦਲਦੀ ਸ਼ਿਫ਼ਟ" },
    hours: (n) => `${n} ਘੰਟੇ`,
    education: { "below-10th": "ਕੋਈ ਵੀ", "10th": "10ਵੀਂ ਪਾਸ", "12th": "12ਵੀਂ ਪਾਸ", "iti-diploma": "ਆਈਟੀਆਈ ਜਾਂ ਡਿਪਲੋਮਾ", graduate: "ਗ੍ਰੈਜੂਏਟ" },
    noEducation: "ਕੋਈ ਸ਼ਰਤ ਨਹੀਂ",
    experience: { fresher: "ਫਰੈਸ਼ਰ ਵੀ ਅਪਲਾਈ ਕਰੋ", "under-1": "ਥੋੜ੍ਹਾ ਤਜਰਬਾ", "1-3": "1 ਸਾਲ ਜਾਂ ਵੱਧ", "3-plus": "3 ਸਾਲ ਜਾਂ ਵੱਧ" },
    stay: { room: "ਕਮਰਾ ਮਿਲੇਗਾ", food: "ਖਾਣਾ ਮਿਲੇਗਾ", "room-and-food": "ਕਮਰਾ ਅਤੇ ਖਾਣਾ ਮਿਲੇਗਾ" },
    workType: { "full-time": "ਫੁੱਲ ਟਾਈਮ, ਸ਼ਿਫ਼ਟ ਵਿੱਚ", temporary: "ਕੁਝ ਸਮੇਂ ਲਈ, ਸ਼ਿਫ਼ਟ ਵਿੱਚ" },
    gender: { women: "ਸਿਰਫ਼ ਔਰਤਾਂ", men: "ਸਿਰਫ਼ ਮਰਦ" },
    people: (n) => `${n} ਲੋਕ`,
    startNow: "ਤੁਰੰਤ",
    employer: "Vayasya Seva। ਤੁਸੀਂ ਸਾਡੇ ਪੇਰੋਲ 'ਤੇ ਹੋਵੋਗੇ; ਤਨਖ਼ਾਹ ਅਸੀਂ ਦਿੰਦੇ ਹਾਂ, ਜਿੱਥੇ ਲਾਗੂ ਹੋਵੇ ਉੱਥੇ ਈਪੀਐਫ਼ ਅਤੇ ਈਐਸਆਈਸੀ ਨਾਲ।",
    lede: ({ place, openings }) => (openings ? `${place} ਵਿੱਚ ${openings} ਲੋਕਾਂ ਦੀ ਲੋੜ ਹੈ।` : `${place} ਵਿੱਚ ਹੁਣ ਭਰਤੀ ਚੱਲ ਰਹੀ ਹੈ।`),
    detailsHeading: "ਇਸ ਨੌਕਰੀ ਬਾਰੇ।",
    detailsFold: "ਨੌਕਰੀ ਦੀ ਪੂਰੀ ਜਾਣਕਾਰੀ",
    workHeading: "ਕੰਮ।",
    applyHeading: "ਇਸ ਨੌਕਰੀ ਲਈ ਅਪਲਾਈ ਕਰੋ",
    related: "ਹੋਰ ਕੰਮ",
    roleLink: (role) => `${role} ਦੇ ਕੰਮ ਬਾਰੇ`,
    allJobs: "ਸਾਰੀਆਂ ਨੌਕਰੀਆਂ",
    metaTitle: (title, place) => `${place} ਵਿੱਚ ${title} ਦੀ ਨੌਕਰੀ`,
    metaDescription: ({ title, place, pay, applyBy }) => `${place} ਵਿੱਚ ${title}${pay ? `, ${pay}` : ""}। ${applyBy} ਤੱਕ ਅਪਲਾਈ ਕਰੋ। ਅਪਲਾਈ ਕਰਨ ਦੀ ਕੋਈ ਫ਼ੀਸ ਨਹੀਂ।`,
    openNow: "ਹੁਣ ਦੀਆਂ ਨੌਕਰੀਆਂ",
    openNowApplyBy: (date) => `${date} ਤੱਕ ਅਪਲਾਈ ਕਰੋ`,
    closed: {
      title: "ਇਹ ਨੌਕਰੀ ਬੰਦ ਹੋ ਗਈ ਹੈ",
      heading: "ਇਹ ਨੌਕਰੀ ਬੰਦ ਹੋ ਗਈ ਹੈ।",
      body: "ਥਾਵਾਂ ਭਰ ਗਈਆਂ ਹਨ, ਜਾਂ ਅਪਲਾਈ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਲੰਘ ਗਈ ਹੈ।",
      others: "ਹੁਣ ਦੀਆਂ ਨੌਕਰੀਆਂ",
      none: "ਇੱਕ ਵਾਰ ਅਪਲਾਈ ਕਰੋ, ਅਸੀਂ ਤੁਹਾਡੀ ਅਰਜ਼ੀ ਤੁਹਾਡੇ ਨੇੜੇ ਦੇ ਅਗਲੇ ਕੰਮ ਲਈ ਰੱਖਦੇ ਹਾਂ।",
      hub: "ਸਾਰੀਆਂ ਨੌਕਰੀਆਂ ਵੇਖੋ",
    },
    dateLocale: "pa-IN",
  },
  "kn-IN": {
    roleTitle: {
      "factory-helper": "ಪ್ರೊಡಕ್ಷನ್ ಹೆಲ್ಪರ್",
      packing: "ಪ್ಯಾಕಿಂಗ್ ಹೆಲ್ಪರ್",
      "machine-operator": "ಮೆಷಿನ್ ಆಪರೇಟರ್",
      warehouse: "ಲೋಡಿಂಗ್-ಅನ್‌ಲೋಡಿಂಗ್ ಹೆಲ್ಪರ್",
      "forklift-operator": "ಫೋರ್ಕ್‌ಲಿಫ್ಟ್ ಆಪರೇಟರ್",
      "data-entry-operator": "ಡೇಟಾ ಎಂಟ್ರಿ ಆಪರೇಟರ್",
      housekeeping: "ಹೌಸ್‌ಕೀಪಿಂಗ್ ಸಿಬ್ಬಂದಿ",
      "iti-trades": "ಐಟಿಐ ಟೆಕ್ನಿಷಿಯನ್",
      electrician: "ಎಲೆಕ್ಟ್ರಿಷಿಯನ್",
      welder: "ವೆಲ್ಡರ್",
      fitter: "ಫಿಟ್ಟರ್",
    },
    facts: {
      pay: "ಸಂಬಳ",
      shift: "ಶಿಫ್ಟ್",
      start: "ಆರಂಭ",
      openings: "ಹುದ್ದೆಗಳು",
      education: "ಓದು",
      experience: "ಅನುಭವ",
      stay: "ವಸತಿ ಮತ್ತು ಊಟ",
      workType: "ಕೆಲಸ",
      gender: "ಯಾರಿಗೆ",
      applyBy: "ಅರ್ಜಿಗೆ ಕೊನೆಯ ದಿನ",
      employer: "ಉದ್ಯೋಗದಾತ",
    },
    per: { day: "ದಿನಕ್ಕೆ", month: "ತಿಂಗಳಿಗೆ" },
    basis: { "in-hand": "ಕೈಗೆ", gross: "ಒಟ್ಟು, ಪಿಎಫ್ ಮತ್ತು ಇಎಸ್ಐ ಕಡಿತದ ಮೊದಲು", "with-employer-pf-esi": "ಕಂಪನಿಯ ಪಿಎಫ್ ಮತ್ತು ಇಎಸ್ಐ ಸೇರಿ" },
    shift: { day: "ಹಗಲು ಶಿಫ್ಟ್", night: "ರಾತ್ರಿ ಶಿಫ್ಟ್", rotating: "ಬದಲಾಗುವ ಶಿಫ್ಟ್" },
    hours: (n) => `${n} ಗಂಟೆ`,
    education: { "below-10th": "ಯಾವುದಾದರೂ", "10th": "10ನೇ ಪಾಸ್", "12th": "12ನೇ ಪಾಸ್", "iti-diploma": "ಐಟಿಐ ಅಥವಾ ಡಿಪ್ಲೊಮಾ", graduate: "ಪದವೀಧರ" },
    noEducation: "ಯಾವುದೇ ಷರತ್ತು ಇಲ್ಲ",
    experience: { fresher: "ಫ್ರೆಶರ್‌ಗಳೂ ಅರ್ಜಿ ಹಾಕಿ", "under-1": "ಸ್ವಲ್ಪ ಅನುಭವ", "1-3": "1 ವರ್ಷ ಅಥವಾ ಹೆಚ್ಚು", "3-plus": "3 ವರ್ಷ ಅಥವಾ ಹೆಚ್ಚು" },
    stay: { room: "ರೂಮ್ ಸಿಗುತ್ತದೆ", food: "ಊಟ ಸಿಗುತ್ತದೆ", "room-and-food": "ರೂಮ್ ಮತ್ತು ಊಟ ಸಿಗುತ್ತದೆ" },
    workType: { "full-time": "ಫುಲ್ ಟೈಮ್, ಶಿಫ್ಟ್‌ನಲ್ಲಿ", temporary: "ಕೆಲವು ಸಮಯಕ್ಕೆ, ಶಿಫ್ಟ್‌ನಲ್ಲಿ" },
    gender: { women: "ಮಹಿಳೆಯರಿಗೆ ಮಾತ್ರ", men: "ಪುರುಷರಿಗೆ ಮಾತ್ರ" },
    people: (n) => `${n} ಜನ`,
    startNow: "ತಕ್ಷಣ",
    employer: "Vayasya Seva. ನೀವು ನಮ್ಮ ಪೇರೋಲ್‌ನಲ್ಲಿ ಇರುತ್ತೀರಿ; ಸಂಬಳ ನಾವು ಕೊಡುತ್ತೇವೆ, ಅನ್ವಯವಾಗುವಲ್ಲಿ ಇಪಿಎಫ್ ಮತ್ತು ಇಎಸ್ಐಸಿ ಜೊತೆ.",
    lede: ({ place, openings }) => (openings ? `${place}ನಲ್ಲಿ ${openings} ಹುದ್ದೆಗಳು ಖಾಲಿ ಇವೆ.` : `${place}ನಲ್ಲಿ ಈಗ ಹುದ್ದೆ ಖಾಲಿ ಇದೆ.`),
    detailsHeading: "ಈ ಕೆಲಸದ ಬಗ್ಗೆ.",
    detailsFold: "ಕೆಲಸದ ಪೂರ್ಣ ವಿವರ",
    workHeading: "ಕೆಲಸ.",
    applyHeading: "ಈ ಕೆಲಸಕ್ಕೆ ಅರ್ಜಿ ಹಾಕಿ",
    related: "ಇನ್ನಷ್ಟು ಕೆಲಸ",
    roleLink: (role) => `${role} ಕೆಲಸದ ಬಗ್ಗೆ`,
    allJobs: "ಎಲ್ಲಾ ಕೆಲಸಗಳು",
    metaTitle: (title, place) => `${place}ನಲ್ಲಿ ${title} ಕೆಲಸ`,
    metaDescription: ({ title, place, pay, applyBy }) => `${place}ನಲ್ಲಿ ${title}${pay ? `, ${pay}` : ""}. ${applyBy} ಒಳಗೆ ಅರ್ಜಿ ಹಾಕಿ. ಅರ್ಜಿ ಹಾಕಲು ಯಾವುದೇ ಫೀಸ್ ಇಲ್ಲ.`,
    openNow: "ಈಗ ಖಾಲಿ ಇರುವ ಹುದ್ದೆಗಳು",
    openNowApplyBy: (date) => `${date} ಒಳಗೆ ಅರ್ಜಿ ಹಾಕಿ`,
    closed: {
      title: "ಈ ಕೆಲಸ ಮುಗಿದಿದೆ",
      heading: "ಈ ಕೆಲಸ ಮುಗಿದಿದೆ.",
      body: "ಹುದ್ದೆಗಳು ತುಂಬಿವೆ, ಅಥವಾ ಅರ್ಜಿಯ ಕೊನೆಯ ದಿನ ಕಳೆದಿದೆ.",
      others: "ಈಗ ಖಾಲಿ ಇರುವ ಹುದ್ದೆಗಳು",
      none: "ಒಮ್ಮೆ ಅರ್ಜಿ ಹಾಕಿ, ನಿಮ್ಮ ಹತ್ತಿರದ ಮುಂದಿನ ಕೆಲಸಕ್ಕಾಗಿ ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಇಟ್ಟುಕೊಳ್ಳುತ್ತೇವೆ.",
      hub: "ಎಲ್ಲಾ ಕೆಲಸಗಳನ್ನು ನೋಡಿ",
    },
    dateLocale: "kn-IN",
  },
};

/** Google's education categories (JobPosting educationRequirements, beta) and minimum months of experience. */
export const EDUCATION_CATEGORY: Record<Education, string | null> = {
  "below-10th": null,
  "10th": "high school",
  "12th": "high school",
  "iti-diploma": "professional certificate",
  graduate: "bachelor degree",
};
export const EXPERIENCE_MONTHS: Record<Experience, number | null> = { fresher: null, "under-1": null, "1-3": 12, "3-plus": 36 };
