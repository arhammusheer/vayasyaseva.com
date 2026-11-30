import type { JobsLocale } from "@/lib/i18n";

/**
 * /jobs, rebuilt for real openings and many markets (1 Dec 2026, owner's
 * pick of the "quiet" hero): one headline, one line saying where work is
 * open now, one button; then the open jobs, ordered by the visitor context
 * (their place, then their work) with place and work filters; then every
 * market under its state; then the kinds of work. No counts anywhere (owner,
 * 1 Dec 2026: "pure clutter").
 *
 * Claims discipline: no promised call, no guarantee of work. hi-IN,
 * hi-Latn-IN, pa-IN and kn-IN are drafts pending native review.
 */
export interface JobsIndexCopy {
  /** "Open now in Haridwar, Kapurthala and Bengaluru." The places come in alphabetically. */
  openIn: (places: string) => string;
  /** The last item of the place list when more are open: "4 more places". */
  morePlaces: (n: number) => string;
  /** The word joining the last two places. */
  and: string;
  seeOpen: string;
  /** The hero when the visitor's place has no opening (a market we are building a list for): apply once. */
  applyLead: string;
  openHeading: string;
  openIntro: string;
  where: string;
  allPlaces: string;
  showAll: string;
  showFewer: string;
  noMatch: string;
  /** The way on when no opening fits: a line and the link to the jobs form. */
  nothingFits: string;
  applyOnce: string;
  whereHeading: string;
  whereIntro: string;
  /** A state's own market (its jobs outside the cities): "Across Uttarakhand". */
  across: (state: string) => string;
  workHeading: string;
}

export const jobsIndexCopy: Record<JobsLocale, JobsIndexCopy> = {
  "en-IN": {
    openIn: (places) => `Open now in ${places}.`,
    morePlaces: (n) => `${n} more places`,
    and: "and",
    seeOpen: "See open jobs",
    applyLead: "Nothing open near you today. Apply once and we keep your application for work near you.",
    openHeading: "Open now.",
    openIntro: "Jobs our recruiters are filling now, with the pay and the last day to apply.",
    where: "Where",
    allPlaces: "All places",
    showAll: "Show all open jobs",
    showFewer: "Show fewer",
    noMatch: "No open job here right now. Try another place.",
    nothingFits: "Nothing here for you?",
    applyOnce: "Apply once for work near you",
    whereHeading: "Where we hire.",
    whereIntro: "Every place we take applications for.",
    across: (state) => `Across ${state}`,
    workHeading: "Kinds of work.",
  },
  "hi-IN": {
    openIn: (places) => `अभी ${places} में नौकरियाँ हैं।`,
    morePlaces: (n) => `${n} और जगहों`,
    and: "और",
    seeOpen: "नौकरियाँ देखें",
    applyLead: "आज आपके पास कोई नौकरी खाली नहीं है। एक बार अप्लाई करें, हम आपकी अर्ज़ी आपके पास के काम के लिए रखते हैं।",
    openHeading: "अभी की नौकरियाँ।",
    openIntro: "हमारे रिक्रूटर अभी इन नौकरियों के लिए भर्ती कर रहे हैं, वेतन और अप्लाई की आख़िरी तारीख़ के साथ।",
    where: "कहाँ",
    allPlaces: "सभी जगह",
    showAll: "सभी नौकरियाँ देखें",
    showFewer: "कम दिखाएँ",
    noMatch: "यहाँ अभी कोई नौकरी नहीं है। दूसरी जगह चुनें।",
    nothingFits: "आपके लिए कुछ नहीं मिला?",
    applyOnce: "अपने पास के काम के लिए एक बार अप्लाई करें",
    whereHeading: "हम कहाँ भर्ती करते हैं।",
    whereIntro: "हर वह जगह जहाँ के लिए हम अर्ज़ियाँ लेते हैं।",
    across: (state) => `पूरे ${state} में`,
    workHeading: "काम के प्रकार।",
  },
  "hi-Latn-IN": {
    openIn: (places) => `Abhi ${places} mein naukriyan hain.`,
    morePlaces: (n) => `${n} aur jagahon`,
    and: "aur",
    seeOpen: "Naukriyan dekhein",
    applyLead: "Aaj aapke paas koi naukri nahi hai. Ek baar apply karein, hum aapki application aapke paas ke kaam ke liye rakhte hain.",
    openHeading: "Abhi ki naukriyan.",
    openIntro: "Hamare recruiter abhi in naukriyon ke liye bharti kar rahe hain, salary aur apply ki aakhri tareekh ke saath.",
    where: "Kahan",
    allPlaces: "Saari jagah",
    showAll: "Saari naukriyan dekhein",
    showFewer: "Kam dikhayein",
    noMatch: "Yahan abhi koi naukri nahi hai. Doosri jagah chunein.",
    nothingFits: "Aapke liye kuch nahi mila?",
    applyOnce: "Apne paas ke kaam ke liye ek baar apply karein",
    whereHeading: "Hum kahan bharti karte hain.",
    whereIntro: "Har woh jagah jahan ke liye hum application lete hain.",
    across: (state) => `Poore ${state} mein`,
    workHeading: "Kaam ke prakaar.",
  },
  "pa-IN": {
    openIn: (places) => `ਹੁਣ ${places} ਵਿੱਚ ਨੌਕਰੀਆਂ ਹਨ।`,
    morePlaces: (n) => `${n} ਹੋਰ ਥਾਵਾਂ`,
    and: "ਅਤੇ",
    seeOpen: "ਨੌਕਰੀਆਂ ਵੇਖੋ",
    applyLead: "ਅੱਜ ਤੁਹਾਡੇ ਨੇੜੇ ਕੋਈ ਨੌਕਰੀ ਨਹੀਂ। ਇੱਕ ਵਾਰ ਅਪਲਾਈ ਕਰੋ, ਅਸੀਂ ਤੁਹਾਡੀ ਅਰਜ਼ੀ ਤੁਹਾਡੇ ਨੇੜੇ ਦੇ ਕੰਮ ਲਈ ਰੱਖਦੇ ਹਾਂ।",
    openHeading: "ਹੁਣ ਦੀਆਂ ਨੌਕਰੀਆਂ।",
    openIntro: "ਸਾਡੇ ਰਿਕਰੂਟਰ ਹੁਣ ਇਨ੍ਹਾਂ ਨੌਕਰੀਆਂ ਲਈ ਭਰਤੀ ਕਰ ਰਹੇ ਹਨ, ਤਨਖ਼ਾਹ ਅਤੇ ਅਪਲਾਈ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਨਾਲ।",
    where: "ਕਿੱਥੇ",
    allPlaces: "ਸਾਰੀਆਂ ਥਾਵਾਂ",
    showAll: "ਸਾਰੀਆਂ ਨੌਕਰੀਆਂ ਵੇਖੋ",
    showFewer: "ਘੱਟ ਵਿਖਾਓ",
    noMatch: "ਇੱਥੇ ਹੁਣ ਕੋਈ ਨੌਕਰੀ ਨਹੀਂ। ਕੋਈ ਹੋਰ ਥਾਂ ਚੁਣੋ।",
    nothingFits: "ਤੁਹਾਡੇ ਲਈ ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ?",
    applyOnce: "ਆਪਣੇ ਨੇੜੇ ਦੇ ਕੰਮ ਲਈ ਇੱਕ ਵਾਰ ਅਪਲਾਈ ਕਰੋ",
    whereHeading: "ਅਸੀਂ ਕਿੱਥੇ ਭਰਤੀ ਕਰਦੇ ਹਾਂ।",
    whereIntro: "ਹਰ ਉਹ ਥਾਂ ਜਿੱਥੇ ਲਈ ਅਸੀਂ ਅਰਜ਼ੀਆਂ ਲੈਂਦੇ ਹਾਂ।",
    across: (state) => `ਪੂਰੇ ${state} ਵਿੱਚ`,
    workHeading: "ਕੰਮ ਦੀਆਂ ਕਿਸਮਾਂ।",
  },
  "kn-IN": {
    openIn: (places) => `ಈಗ ${places}ನಲ್ಲಿ ಹುದ್ದೆಗಳು ಖಾಲಿ ಇವೆ.`,
    morePlaces: (n) => `ಇನ್ನೂ ${n} ಸ್ಥಳಗಳು`,
    and: "ಮತ್ತು",
    seeOpen: "ಖಾಲಿ ಹುದ್ದೆಗಳನ್ನು ನೋಡಿ",
    applyLead: "ಇಂದು ನಿಮ್ಮ ಹತ್ತಿರ ಯಾವುದೇ ಹುದ್ದೆ ಖಾಲಿ ಇಲ್ಲ. ಒಮ್ಮೆ ಅರ್ಜಿ ಹಾಕಿ, ನಿಮ್ಮ ಹತ್ತಿರದ ಕೆಲಸಕ್ಕಾಗಿ ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಇಟ್ಟುಕೊಳ್ಳುತ್ತೇವೆ.",
    openHeading: "ಈಗ ಖಾಲಿ ಇರುವ ಹುದ್ದೆಗಳು.",
    openIntro: "ನಮ್ಮ ರಿಕ್ರೂಟರ್‌ಗಳು ಈಗ ತುಂಬುತ್ತಿರುವ ಹುದ್ದೆಗಳು, ಸಂಬಳ ಮತ್ತು ಅರ್ಜಿಯ ಕೊನೆಯ ದಿನದೊಂದಿಗೆ.",
    where: "ಎಲ್ಲಿ",
    allPlaces: "ಎಲ್ಲಾ ಸ್ಥಳಗಳು",
    showAll: "ಎಲ್ಲಾ ಖಾಲಿ ಹುದ್ದೆಗಳನ್ನು ನೋಡಿ",
    showFewer: "ಕಡಿಮೆ ತೋರಿಸಿ",
    noMatch: "ಇಲ್ಲಿ ಈಗ ಯಾವುದೇ ಹುದ್ದೆ ಖಾಲಿ ಇಲ್ಲ. ಬೇರೆ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ.",
    nothingFits: "ನಿಮಗೆ ಸರಿಹೊಂದುವುದು ಸಿಗಲಿಲ್ಲವೇ?",
    applyOnce: "ನಿಮ್ಮ ಹತ್ತಿರದ ಕೆಲಸಕ್ಕೆ ಒಮ್ಮೆ ಅರ್ಜಿ ಹಾಕಿ",
    whereHeading: "ನಾವು ಎಲ್ಲಿ ನೇಮಕ ಮಾಡುತ್ತೇವೆ.",
    whereIntro: "ನಾವು ಅರ್ಜಿ ತೆಗೆದುಕೊಳ್ಳುವ ಪ್ರತಿಯೊಂದು ಸ್ಥಳ.",
    across: (state) => `${state}ದಾದ್ಯಂತ`,
    workHeading: "ಕೆಲಸದ ಬಗೆಗಳು.",
  },
};

/** The states our markets are in, by wage-state slug, in each jobs language. */
export const STATE_NAMES: Record<string, Record<JobsLocale, string>> = {
  "andhra-pradesh": { "en-IN": "Andhra Pradesh", "hi-IN": "आंध्र प्रदेश", "hi-Latn-IN": "Andhra Pradesh", "pa-IN": "ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼", "kn-IN": "ಆಂಧ್ರ ಪ್ರದೇಶ" },
  karnataka: { "en-IN": "Karnataka", "hi-IN": "कर्नाटक", "hi-Latn-IN": "Karnataka", "pa-IN": "ਕਰਨਾਟਕ", "kn-IN": "ಕರ್ನಾಟಕ" },
  punjab: { "en-IN": "Punjab", "hi-IN": "पंजाब", "hi-Latn-IN": "Punjab", "pa-IN": "ਪੰਜਾਬ", "kn-IN": "ಪಂಜಾಬ್" },
  telangana: { "en-IN": "Telangana", "hi-IN": "तेलंगाना", "hi-Latn-IN": "Telangana", "pa-IN": "ਤੇਲੰਗਾਨਾ", "kn-IN": "ತೆಲಂಗಾಣ" },
  uttarakhand: { "en-IN": "Uttarakhand", "hi-IN": "उत्तराखंड", "hi-Latn-IN": "Uttarakhand", "pa-IN": "ਉੱਤਰਾਖੰਡ", "kn-IN": "ಉತ್ತರಾಖಂಡ" },
  "uttar-pradesh": { "en-IN": "Uttar Pradesh", "hi-IN": "उत्तर प्रदेश", "hi-Latn-IN": "Uttar Pradesh", "pa-IN": "ਉੱਤਰ ਪ੍ਰਦੇਸ਼", "kn-IN": "ಉತ್ತರ ಪ್ರದೇಶ" },
  delhi: { "en-IN": "Delhi", "hi-IN": "दिल्ली", "hi-Latn-IN": "Delhi", "pa-IN": "ਦਿੱਲੀ", "kn-IN": "ದೆಹಲಿ" },
};
