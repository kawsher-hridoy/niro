import Link from "next/link";
import { toBangla } from "@/lib/i18n";

const demo = process.env.NEXT_PUBLIC_NIRO_DEMO === "1";
const signInPath = demo ? "/signin/otp" : "/signin";
const startLabel = demo ? "নমুনা অ্যাকাউন্ট বেছে নিন" : "সাইন ইন করুন";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:p-3">মূল অংশে যান</a>
      <SiteNav />
      <main id="main" className="flex-1">
        <Hero />
        <TourFacts />
        <Features />
        <HowItWorks />
        <FinalCTA />
      </main>
      <SiteFooter />
    </>
  );
}

function SiteNav() {
  return (
    <nav className={`sticky ${demo ? "top-7" : "top-0"} z-30 border-b border-[var(--color-card-border)] bg-[var(--color-background)]/85 backdrop-blur`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-[var(--color-primary)]"
        >
          নিরো
        </Link>
        <Link
          href={signInPath}
          className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)] transition-colors duration-300 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
        >
          সাইন ইন
        </Link>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 w-[640px] h-[640px] rounded-full bg-[var(--color-accent-soft)] blur-3xl opacity-70"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -left-40 w-[480px] h-[480px] rounded-full bg-[var(--color-accent-soft)] blur-3xl opacity-50"
      />
      <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <span className="inline-flex w-fit mx-auto lg:mx-0 items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-primary)] text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
            {demo ? "স্থানীয় ডেমো" : "পরীক্ষামূলক সংস্করণ"} · শুধু নমুনা তথ্য
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-balance text-[var(--color-foreground)]">
            আপনার স্বাস্থ্য,
            <br />
            <span className="text-[var(--color-primary)]">আপন হাতে।</span>
          </h1>
          <p className="text-lg text-pretty text-[var(--color-muted)] leading-relaxed max-w-xl mx-auto lg:mx-0">
            নমুনা রিপোর্টের ব্যাখ্যা বাংলায় পড়ুন। আগের ফলাফলের সঙ্গে তুলনা করুন।
            রোগীর অনুমতি পেলে চিকিৎসক কী দেখতে পান, সেটাও দেখুন।
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mt-2">
            <Link
              href={signInPath}
              className="inline-flex items-center justify-center px-4 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-[var(--color-primary-hover)] hover:shadow-md transition-colors duration-300 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
            >
              {startLabel}
              <svg
                aria-hidden
                viewBox="0 0 20 20"
                className="ml-2 w-4 h-4"
                fill="currentColor"
              >
                <path d="M10.293 4.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 11H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z" />
              </svg>
            </Link>
            <span className="text-sm text-[var(--color-muted)]">
              {demo ? "কোনো এসএমএস বা পেমেন্ট লাগবে না" : "আসল রোগীর তথ্য ব্যবহার করবেন না"}
            </span>
          </div>
        </div>
        <SampleReport />
      </div>
    </section>
  );
}

// The ten HbA1c values from the bundled lab reports, in report-date order.
const hba1c = [9.8, 9.3, 8.7, 8.0, 7.4, 6.9, 6.6, 6.4, 6.2, 6.1];

function SampleReport() {
  const latest = toBangla(hba1c[hba1c.length - 1]);
  const points = hba1c.map((value, index) => ({ x: 10 + index * 40, y: 12 + (10 - value) * 30 }));
  return (
    <figure className="mx-auto w-full max-w-lg rounded-3xl border border-card-border bg-card p-6 shadow-sm sm:p-8">
      <figcaption className="flex items-center justify-between gap-4 text-sm text-muted">
        <span className="font-semibold text-primary">নমুনা ল্যাব রিপোর্ট</span>
        <span>২ এপ্রিল ২০২৬</span>
      </figcaption>
      <div className="mt-6 flex items-baseline justify-between gap-3">
        <p className="text-xl font-semibold">HbA1c</p>
        <p className="text-3xl font-bold text-primary">{latest}%</p>
      </div>
      <svg
        viewBox="0 0 380 145"
        role="img"
        aria-label={`নমুনা রিপোর্টে HbA1c ${toBangla(hba1c[0])}% থেকে ${latest}%`}
        className="mt-4 w-full text-primary"
      >
        {[18, 54, 90, 126].map((y) => (
          <line key={y} x1="0" x2="380" y1={y} y2={y} stroke="var(--color-card-border)" />
        ))}
        <polyline points={points.map(({ x, y }) => `${x},${y}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="3" />
        {points.map(({ x, y }) => (
          <circle key={x} cx={x} cy={y} r="4.5" fill="currentColor" stroke="var(--color-card)" strokeWidth="2" />
        ))}
      </svg>
      <div className="flex justify-between text-sm text-muted">
        <span>মার্চ ২০২৫</span>
        <span>এপ্রিল ২০২৬</span>
      </div>
      <p className="mt-6 rounded-xl bg-accent-soft p-4 text-sm leading-relaxed">
        এই সময়ে HbA1c {toBangla(hba1c[0])}% থেকে {latest}% হয়েছে।
        একই সময়ে ক্রিয়েটিনিন {toBangla("0.90")} থেকে {toBangla("1.42")} mg/dL হয়েছে।
      </p>
      <p className="mt-4 text-xs text-muted">তথ্যগুলো কাল্পনিক। এটি চিকিৎসা পরামর্শ নয়।</p>
    </figure>
  );
}

function TourFacts() {
  return (
    <section className="border-y border-[var(--color-card-border)] bg-[var(--color-card)]">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <Stat number={toBangla(hba1c.length)} label="নমুনা রিপোর্ট" />
        <Stat number="১৩ মাস" label="নমুনা রেকর্ডের সময়কাল" />
        <Stat number="৬" label="নমুনা চিকিৎসকের প্রোফাইল" />
        <Stat number="২৪ ঘণ্টা" label="প্রথমবার তথ্য দেখার অনুমতি" />
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <p className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-primary)]">
        {number}
      </p>
      <p className="mt-1 text-sm text-[var(--color-muted)]">{label}</p>
    </div>
  );
}

function Features() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-24">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
          কেন নিরো
        </p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-foreground)]">
          আপনার মেডিকেল রেকর্ড, আপনার নিয়ন্ত্রণে
        </h2>
        <p className="mt-4 text-base text-[var(--color-muted)]">
          নমুনা রোগী রহিমার একটি রিপোর্ট থেকে শুরু করে দেখুন, কোন তথ্য কখন কার সঙ্গে ভাগ করা হচ্ছে।
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 mt-14">
        <FeatureCard
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
              <path
                d="M9 2v6a3 3 0 003 3 3 3 0 003-3V2M9 2H7M9 2h6M15 2h2M6 11a6 6 0 1012 0M9 17v3a2 2 0 002 2h2a2 2 0 002-2v-3"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          title="বাংলায় রিপোর্ট পড়ুন"
          body="পরীক্ষার ফলাফল ও রেফারেন্স সীমা মূল নথির সঙ্গে মিলিয়ে দেখুন। ব্যাখ্যায় ভুল থাকতে পারে।"
        />
        <FeatureCard
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
              <path
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9h6m-6 4h4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          title="আগের ফলাফলের সঙ্গে তুলনা করুন"
          body="রিপোর্টের তারিখ ধরে একই পরীক্ষার মান কীভাবে বদলেছে তা গ্রাফে দেখুন। প্রতিটি ফলাফল থেকে মূল রিপোর্টে ফিরতে পারবেন।"
        />
        <FeatureCard
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
              <path
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          title="কে দেখেছেন জানুন"
          body="নমুনা চিকিৎসকের অ্যাকাউন্ট থেকে কেসটি খুলুন। এরপর রোগীর অ্যাক্সেস লগে দেখুন কখন কেসটি দেখা হয়েছে।"
        />
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-6">
      <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-primary)]">
        {icon}
      </div>
      <h3 className="mt-5 text-lg font-semibold text-[var(--color-foreground)]">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
        {body}
      </p>
    </div>
  );
}

function HowItWorks() {
  return (
    <section className="bg-[var(--color-card)] border-y border-[var(--color-card-border)]">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            কীভাবে কাজ করে
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-foreground)]">
            ডেমোর তিনটি ধাপ
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-10 mt-14">
          <Step
            number="১"
            title="রোগীর অ্যাকাউন্ট খুলুন"
            body="ডেমোতে রোগী বেছে নিয়ে সর্বশেষ ল্যাব রিপোর্টটি খুলুন। ব্যক্তিগত কোনো নথি ব্যবহার করবেন না।"
          />
          <Step
            number="২"
            title="রিপোর্ট নিয়ে প্রশ্ন করুন"
            body="‘এই রিপোর্টে HbA1c কত?’ লিখুন। ডেমোর উত্তরটি পূর্বনির্ধারিত। মূল রিপোর্টে মানটি মিলিয়ে দেখুন।"
          />
          <Step
            number="৩"
            title="চিকিৎসকের ভূমিকায় দেখুন"
            body="অন্য ব্রাউজার প্রোফাইলে নমুনা চিকিৎসক হিসেবে সাইন ইন করুন। ইনবক্স থেকে পর্যালোচনার অনুরোধটি খুলুন।"
          />
        </div>
      </div>
    </section>
  );
}

function Step({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <div className="text-center lg:text-left">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-primary)] text-white text-xl font-bold">
        {number}
      </div>
      <h3 className="mt-5 text-lg font-semibold text-[var(--color-foreground)]">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
        {body}
      </p>
    </div>
  );
}

function FinalCTA() {
  return (
    <section className="bg-[var(--color-accent-soft)]">
      <div className="max-w-4xl mx-auto px-6 py-20 md:py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-foreground)]">
          একই কেস, দুটি ভূমিকা
        </h2>
        <p className="mt-4 text-base md:text-lg text-[var(--color-muted)] max-w-xl mx-auto">
          নিরো একটি প্রোটোটাইপ। এখানে বাস্তব চিকিৎসাসেবা দেওয়া হয় না। নিবন্ধন যাচাই ও পেমেন্টের ধাপগুলো পরীক্ষামূলক।
        </p>
        <div className="mt-8">
          <Link
            href={signInPath}
            className="inline-flex items-center justify-center px-4 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-[var(--color-primary-hover)] hover:shadow-md transition-colors duration-300 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
          >
            {startLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-card-border)]">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[var(--color-muted)]">
        <p>© নিরো</p>
        <p>বাংলাদেশের জন্য, বাংলায়।</p>
      </div>
    </footer>
  );
}
