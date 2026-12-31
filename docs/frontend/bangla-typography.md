# Bangla typography

The [root layout](../../niro/frontend/src/app/layout.tsx) sets the document language to `bn` and imports `@fontsource-variable/noto-sans-bengali`. The font ships with the app; neither the build nor the browser needs to fetch it from Google Fonts.

[Global CSS](../../niro/frontend/src/app/globals.css) sets the font family, Tailwind 4 theme tokens, and OpenType options for Bangla conjuncts (যুক্তাক্ষর). Use the existing font and theme classes rather than adding a separate Tailwind configuration.

## Formatting values

Use [`toBangla()`](../../niro/frontend/src/lib/i18n.ts) for displayed measurements and `timeAgoBn()` for relative dates. Keep numeric values in their original form for calculations and convert them for display.

```tsx
import { toBangla } from "@/lib/i18n";

// Displays ২৪৫ mg/dL
const label = `${toBangla(245)} mg/dL`;
```

## Test matrix

Before any demo, verify these render correctly:

| Browser | Sample text |
|---|---|
| Chrome (Android) | "রোগী একজন ৫৪ বছর বয়সী মহিলা, ডায়াবেটিস ও উচ্চ রক্তচাপ আছে।" |
| Safari (iOS) | "হিমোগ্লোবিন কম — ১০.২ g/dL (স্বাভাবিক ১২-১৬)।" |
| Firefox (desktop) | "প্রেসক্রিপশনে ৫টি ওষুধ আছে: Metformin, Glimepiride, Losartan, Atorvastatin, Sergel।" |
| Chrome (desktop) | "ডাঃ বিজয় আপনার প্রোফাইল দেখেছেন ৩ মিনিট আগে।" |

Look for: missing glyphs, broken conjuncts (e.g., ক্ত should be a single
glyph, not two stacked), wrong directionality.
