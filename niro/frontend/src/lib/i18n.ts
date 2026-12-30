/** Bangla numeral helper. ৫ instead of 5. */
const banglaDigits = "০১২৩৪৫৬৭৮৯";

export function toBangla(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => banglaDigits[+d]);
}

export function timeAgoBn(iso: string): string {
  const ts = new Date(iso).getTime();
  if (isNaN(ts)) return "";
  const diffSec = Math.floor((Date.now() - ts) / 1000);
  if (diffSec < 60) return "এইমাত্র";
  if (diffSec < 3600) return `${toBangla(Math.floor(diffSec / 60))} মিনিট আগে`;
  if (diffSec < 86400) return `${toBangla(Math.floor(diffSec / 3600))} ঘণ্টা আগে`;
  return `${toBangla(Math.floor(diffSec / 86400))} দিন আগে`;
}

export function accessScreenBn(screen: string): string {
  switch (screen) {
    case "case_summary": return "কেসের সারাংশ";
    case "timeline": return "টাইমলাইন";
    case "document_download": return "মূল নথি ডাউনলোড";
    default: return "নথি";
  }
}

export function reviewDispositionBn(disposition: string): string {
  switch (disposition) {
    case "agree": return "AI বিশ্লেষণের সঙ্গে একমত";
    case "concerns": return "কিছু বিষয়ে আপত্তি আছে";
    case "escalate": return "বিশেষজ্ঞের পর্যালোচনা প্রয়োজন";
    default: return "পর্যালোচনা সম্পন্ন";
  }
}
