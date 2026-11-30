import type { Locale } from "@/lib/i18n";

const COPY = {
  "en-IN": { saved: "Saved in this tab.", restored: "Your unfinished form has been restored.", resume: "Resume", clear: "Clear draft", files: "Please add your files again." },
  "hi-IN": { saved: "इस टैब में सेव है।", restored: "आपका अधूरा फ़ॉर्म वापस आ गया है।", resume: "जारी रखें", clear: "ड्राफ़्ट हटाएँ", files: "फ़ाइलें फिर से जोड़ें।" },
  "hi-Latn-IN": { saved: "Is tab mein save hai.", restored: "Aapka adhoora form wapas aa gaya hai.", resume: "Jaari rakhein", clear: "Draft hataayein", files: "Files phir se jodein." },
  "kn-IN": { saved: "ಈ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಸೇವ್ ಆಗಿದೆ.", restored: "ನೀವು ಅರ್ಧ ತುಂಬಿದ್ದ ಫಾರ್ಮ್ ಮತ್ತೆ ಬಂದಿದೆ.", resume: "ಮುಂದುವರಿಸಿ", clear: "ಡ್ರಾಫ್ಟ್ ಅಳಿಸಿ", files: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಫೈಲ್‌ಗಳನ್ನು ಮತ್ತೆ ಸೇರಿಸಿ." },
  "te-IN": { saved: "ఈ ట్యాబ్‌లో సేవ్ అయింది.", restored: "మీరు పూర్తి చేయని ఫారం తిరిగి వచ్చింది.", resume: "కొనసాగించండి", clear: "డ్రాఫ్ట్ తీసివేయండి", files: "దయచేసి మీ ఫైళ్లను మళ్లీ జోడించండి." },
  "pa-IN": { saved: "ਇਸ ਟੈਬ ਵਿੱਚ ਸੇਵ ਹੈ।", restored: "ਤੁਹਾਡਾ ਅਧੂਰਾ ਫ਼ਾਰਮ ਵਾਪਸ ਆ ਗਿਆ ਹੈ।", resume: "ਜਾਰੀ ਰੱਖੋ", clear: "ਸਾਰਾ ਮਿਟਾਓ", files: "ਫ਼ਾਈਲਾਂ ਦੁਬਾਰਾ ਜੋੜੋ।" },
};

/**
 * Restoring a form is silent (owner, 1 Dec 2026: an unfinished form simply
 * comes back where it was, a built-in "magic", never a notice to read or a
 * choice to make). The one thing said is what the browser could not keep:
 * files picked before, which must be added again.
 */
export function FormDraftNotice({ locale = "en-IN", missingFiles = false }: { locale?: Locale; missingFiles?: boolean }) {
  if (!missingFiles) return null;
  return (
    <p role="status" className="mb-6 text-sm text-muted-foreground" data-draft-notice>
      {COPY[locale].files}
    </p>
  );
}
