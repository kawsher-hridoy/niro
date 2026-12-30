import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-bengali";
import "./globals.css";

export const metadata: Metadata = {
  title: "Niro — আপনার স্বাস্থ্য, আপন হাতে",
  description:
    "নমুনা রিপোর্ট বাংলায় পড়ুন, বিভিন্ন তারিখের ফলাফল তুলনা করুন এবং রোগী ও চিকিৎসকের ভূমিকায় নিরোর ডেমো দেখুন।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="h-full antialiased">
      <body
        className="min-h-full flex flex-col font-bangla"
        suppressHydrationWarning
      >
        {process.env.NEXT_PUBLIC_NIRO_DEMO === "1" && (
          <aside className="sticky top-0 z-50 flex h-7 shrink-0 items-center justify-center bg-emerald-950 px-3 text-xs font-medium text-white">
            ডেমো · কৃত্রিম তথ্য ও পূর্বনির্ধারিত উত্তর
          </aside>
        )}
        {children}
      </body>
    </html>
  );
}
