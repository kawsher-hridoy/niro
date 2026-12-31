"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authApi, parseAuthError } from "@/lib/api";

const demo = process.env.NEXT_PUBLIC_NIRO_DEMO === "1";

export default function OtpSignInPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await authApi.loginOtpRequest(phone);
      router.push(`/verify?phone=${encodeURIComponent(phone)}`);
    } catch (err) {
      setError(parseAuthError(err).detail);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-[var(--color-primary)]"
          >
            নিরো
          </Link>
        </div>
        <form
          onSubmit={submit}
          className="bg-[var(--color-card)] border border-[var(--color-card-border)] rounded-xl shadow-sm p-8 flex flex-col gap-4"
        >
          <div>
            <h1 className="text-xl font-bold text-[var(--color-foreground)]">
              OTP দিয়ে সাইন ইন
            </h1>
            <p className="text-sm text-[var(--color-muted)] mt-1">
              {demo ? "নিচের বোতাম থেকে একটি ভূমিকা বেছে নিন। কোনো এসএমএস পাঠানো হবে না।" : "শুধু পরীক্ষার জন্য নির্ধারিত নম্বর ব্যবহার করুন।"}
            </p>
          </div>

          {demo && (
            <div className="space-y-3 rounded-xl bg-[var(--color-accent-soft)] p-4 text-sm">
              <p>ডেমো কোড <strong>123456</strong></p>
              <div className="flex gap-3">
                <button type="button" className="rounded-lg border bg-white px-3 py-2" onClick={() => setPhone("+88017000DEMO01")}>রোগী</button>
                <button type="button" className="rounded-lg border bg-white px-3 py-2" onClick={() => setPhone("+88017000DOCTR1")}>ডাক্তার</button>
              </div>
            </div>
          )}

          {error && (
            <div className="text-sm bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-[var(--color-foreground)]">{demo ? "নমুনা অ্যাকাউন্ট" : "ফোন নম্বর"}</span>
            <input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={demo ? "রোগী বা ডাক্তার বেছে নিন" : "01XXXXXXXXX বা +8801XXXXXXXXX"}
              autoComplete="tel"
              required
              className="border border-[var(--color-card-border)] rounded-lg px-4 py-2.5 bg-[var(--color-background)] text-[var(--color-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 px-6 py-3 rounded-lg bg-[var(--color-primary)] text-white font-medium hover:bg-[var(--color-primary-hover)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "অপেক্ষা করুন…" : demo ? "কোড দিয়ে এগিয়ে যান" : "কোড নিন"}
          </button>

          <Link
            href="/signin"
            className="text-center text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)]"
          >
            ← পাসওয়ার্ড দিয়ে সাইন ইন
          </Link>
        </form>
      </div>
    </main>
  );
}
