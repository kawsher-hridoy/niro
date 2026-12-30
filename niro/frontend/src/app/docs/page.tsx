"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  BookOpen,
  CheckCircle,
  Clock,
  Code,
  Database,
  FileText,
  Sparkles,
  Users,
} from "lucide-react";
import { toBangla } from "@/lib/i18n";
import { API_BASE } from "@/lib/api";

interface DocsConfig {
  is_available: boolean;
  is_public: boolean;
  start_datetime: string | null;
  end_datetime: string | null;
  message: string | null;
}

interface DocsSection {
  section_key: string;
  title: string;
  content: string;
  order: number;
}

interface DocsTeamMember {
  id: string;
  full_name: string;
  role: string;
  email: string;
  photo_url: string | null;
  order: number;
}

interface DocsLiveStats {
  total_users: number;
  total_patients: number;
  total_doctors: number;
  total_documents: number;
  total_analyses: number;
  total_verifications: number;
  avg_confidence: number;
  total_health_metrics: number;
  total_conversations: number;
  total_chamber_sessions: number;
}

interface DocsFeature {
  name: string;
  description: string;
  status: "live" | "beta" | "planned";
  count: number | null;
}

interface DocsTechStack {
  category: string;
  items: Array<{ name: string; version: string; purpose: string }>;
}

async function readGuide<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE}/docs/${path}`, { signal });
  if (!response.ok) throw new Error("Guide unavailable");
  return response.json();
}

export default function DocsPage() {
  const [config, setConfig] = useState<DocsConfig | null>(null);
  const [sections, setSections] = useState<DocsSection[]>([]);
  const [team, setTeam] = useState<DocsTeamMember[]>([]);
  const [stats, setStats] = useState<DocsLiveStats | null>(null);
  const [features, setFeatures] = useState<DocsFeature[]>([]);
  const [techStack, setTechStack] = useState<DocsTechStack[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      try {
        const current = await readGuide<DocsConfig>("config", signal);
        if (current.is_available) {
          const [pages, people, counts, capabilities, stack] = await Promise.all([
            readGuide<DocsSection[]>("sections", signal),
            readGuide<DocsTeamMember[]>("team", signal),
            readGuide<DocsLiveStats>("live-stats", signal),
            readGuide<DocsFeature[]>("features", signal),
            readGuide<DocsTechStack[]>("tech-stack", signal),
          ]);
          if (signal.aborted) return;
          setSections(pages);
          setTeam(people);
          setStats(counts);
          setFeatures(capabilities);
          setTechStack(stack);
        }
        if (!signal.aborted) setConfig(current);
      } catch {
        if (!signal.aborted) setConfig(null);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    void load();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!config?.is_available) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-100px 0px -60% 0px" },
    );
    document.querySelectorAll("[data-section]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [config]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)] mx-auto"></div>
          <p className="mt-4 text-[var(--color-muted)]">নিরোর পরিচিতি লোড হচ্ছে…</p>
        </div>
      </div>
    );
  }

  if (!config?.is_available) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)] px-4">
        <div className="max-w-md w-full text-center">
          <div className="rounded-full bg-amber-50 w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-amber-600" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-foreground)] mb-2">
            প্রকল্পের পরিচিতি এখন দেখা যাচ্ছে না
          </h1>
          <p className="text-[var(--color-muted)] mb-6">
            {config ? "এই পাতাটি এখন প্রকাশিত নয়।" : "তথ্য লোড করা যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।"}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors"
          >
            হোমপেজে ফিরুন
          </Link>
        </div>
      </div>
    );
  }

  const navigation = [
    ...(stats ? [{ key: "counts", label: "স্থানীয় পরিসংখ্যান" }] : []),
    ...sections.map(({ section_key, title }) => ({ key: section_key, label: title })),
    ...(team.length ? [{ key: "team", label: "প্রকল্পের দল" }] : []),
    ...(features.length ? [{ key: "features", label: "সুবিধাসমূহ" }] : []),
    ...(techStack.length ? [{ key: "tech-stack", label: "প্রযুক্তি" }] : []),
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <header className={`sticky ${process.env.NEXT_PUBLIC_NIRO_DEMO === "1" ? "top-7" : "top-0"} z-40 bg-card border-b border-card-border`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-[var(--color-foreground)]">নিরো পরিচিতি</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
              >
                হোমপেজ
              </Link>
              <button
                onClick={() => window.print()}
                className="text-sm px-4 py-2 border border-[var(--color-card-border)] rounded-lg hover:bg-[var(--color-background)] transition-colors"
              >
                প্রিন্ট করুন
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block w-64 shrink-0">
            <nav aria-label="সূচিপত্র" className="sticky top-28 max-h-[75vh] space-y-1 overflow-auto">
              <NavSection title="সূচিপত্র" sections={navigation} activeSection={activeSection} />
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Hero */}
            <section className="mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-foreground)] mb-4">
                নিরো
              </h1>
              <p className="text-xl text-[var(--color-muted)] mb-6">
                নমুনা স্বাস্থ্য রেকর্ড, বাংলায় রিপোর্টের ব্যাখ্যা ও রোগীর সম্মতিতে পর্যালোচনা।
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                  🏆 ICADHI ২০২৬ · প্রথম রানার-আপ
                </span>
                <span className="rounded-full bg-accent-soft px-3 py-1.5 text-sm font-medium text-primary">
                  স্থানীয় প্রোটোটাইপ · শুধু নমুনা তথ্য
                </span>
              </div>
            </section>

            {/* Live Stats */}
            {stats && (
              <section className="mb-16 scroll-mt-28" id="counts" data-section="counts">
                <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-6">
                  স্থানীয় পরিসংখ্যান
                </h2>
                <p className="mb-4 text-sm text-muted">এখানে নমুনা ডেটাসহ স্থানীয় ডেটাবেসের হিসাব দেখানো হচ্ছে। এগুলো বাস্তব সেবাগ্রহীতার সংখ্যা নয়।</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <StatCard icon={<Users />} label="অ্যাকাউন্ট" value={stats.total_users} />
                  <StatCard icon={<FileText />} label="নথি" value={stats.total_documents} />
                  <StatCard icon={<Sparkles />} label="বিশ্লেষণ" value={stats.total_analyses} />
                  <StatCard icon={<CheckCircle />} label="পেমেন্টসহ নমুনা অনুরোধ" value={stats.total_verifications} />
                  <StatCard icon={<Activity />} label="পরিমাপ" value={stats.total_health_metrics} />
                  <StatCard icon={<Users />} label="কথোপকথন" value={stats.total_conversations} />
                  <StatCard icon={<Users />} label="চিকিৎসকের প্রোফাইল" value={stats.total_doctors} />
                  <StatCard icon={<Users />} label="চেম্বার সেশন" value={stats.total_chamber_sessions} />
                </div>
              </section>
            )}

            {sections.map((section) => (
              <ContentSection
                key={section.section_key}
                sectionKey={section.section_key}
                title={section.title}
                content={section.content}
              />
            ))}

            {/* Team Section */}
            {team.length > 0 && (
              <section className="mb-16 scroll-mt-28" id="team" data-section="team">
                <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-6">
                  প্রকল্পের দল
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {team.map((member) => (
                    <div
                      key={member.id}
                      className="rounded-xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-6 text-center"
                    >
                      <div className="w-24 h-24 rounded-full bg-[var(--color-accent-soft)] mx-auto mb-4 flex items-center justify-center overflow-hidden">
                        {member.photo_url ? (
                          <Image unoptimized width={96} height={96} src={member.photo_url} alt={member.full_name} className="w-full h-full object-cover" />
                        ) : (
                          <Users className="w-12 h-12 text-[var(--color-primary)]" />
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-[var(--color-foreground)] mb-1">
                        {member.full_name}
                      </h3>
                      <p className="text-sm text-[var(--color-muted)] mb-3">{member.role}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Features Matrix */}
            {features.length > 0 && (
              <section className="mb-16 scroll-mt-28" id="features" data-section="features">
                <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-6">
                  সুবিধাসমূহ
                </h2>
                <div className="space-y-4">
                  {features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-6"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-[var(--color-foreground)]">
                              {feature.name}
                            </h3>
                            <StatusBadge status={feature.status} />
                          </div>
                          <p className="text-sm text-[var(--color-muted)]">{feature.description}</p>
                        </div>
                        {feature.count !== null && (
                          <div className="text-right">
                            <div className="text-2xl font-bold text-[var(--color-primary)]">
                              {toBangla(feature.count)}
                            </div>
                            <div className="text-xs text-[var(--color-muted)]">মোট</div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Tech Stack */}
            {techStack.length > 0 && (
              <section className="mb-16 scroll-mt-28" id="tech-stack" data-section="tech-stack">
                <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-6">
                  প্রযুক্তি
                </h2>
                <div className="space-y-6">
                  {techStack.map((category, idx) => (
                    <div key={idx}>
                      <h3 className="text-lg font-semibold text-[var(--color-foreground)] mb-3 flex items-center gap-2">
                        <CategoryIcon category={category.category} />
                        {categoryTitles[category.category] ?? category.category}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {category.items.map((item, itemIdx) => (
                          <div
                            key={itemIdx}
                            className="rounded-lg border border-[var(--color-card-border)] bg-[var(--color-card)] p-4"
                          >
                            <div className="flex items-baseline gap-2 mb-1">
                              <span className="font-semibold text-[var(--color-foreground)]">{item.name}</span>
                              {item.version && <span className="text-sm text-[var(--color-muted)]">{toBangla(item.version)}</span>}
                            </div>
                            <p className="text-sm text-[var(--color-muted)]">{item.purpose}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Footer */}
            <footer className="mt-16 pt-8 border-t border-[var(--color-card-border)]">
              <div className="text-center text-sm text-[var(--color-muted)]">
                <p>© ২০২৬ নিরো · Kawsher Hridoy</p>
                <p className="mt-2">
                  <Link href="/" className="text-[var(--color-primary)] hover:underline">
                    নিরোর হোমপেজ
                  </Link>
                </p>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}

function NavSection({
  title,
  sections,
  activeSection,
}: {
  title: string;
  sections: Array<{ key: string; label: string }>;
  activeSection: string;
}) {
  return (
    <div className="mb-6">
      <h3 className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-2">
        {title}
      </h3>
      <div className="space-y-1">
        {sections.map((section) => (
          <a
            key={section.key}
            href={`#${section.key}`}
            aria-current={activeSection === section.key ? "location" : undefined}
            className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
              activeSection === section.key
                ? "bg-[var(--color-accent-soft)] text-[var(--color-primary)] font-medium"
                : "text-[var(--color-muted)] hover:text-[var(--color-foreground)] hover:bg-[var(--color-background)]"
            }`}
          >
            {section.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function ContentSection({
  sectionKey,
  title,
  content,
}: {
  sectionKey: string;
  title: string;
  content: string;
}) {
  return (
    <section id={sectionKey} data-section={sectionKey} className="mb-16 scroll-mt-28">
      <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-6">{title}</h2>
      <div className="prose prose-lg max-w-none">
        <div
          className="text-[var(--color-foreground)] leading-relaxed whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: formatMarkdown(content) }}
        />
      </div>
    </section>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number | string }) {
  return (
    <div className="rounded-xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-4">
      <div className="flex items-center gap-2 text-[var(--color-primary)] mb-2">
        {icon}
      </div>
      <div className="text-2xl font-bold text-[var(--color-foreground)] mb-1">
        {typeof value === "number" ? toBangla(value) : value}
      </div>
      <div className="text-xs text-[var(--color-muted)]">{label}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: "live" | "beta" | "planned" }) {
  const styles = {
    live: "bg-green-50 text-green-700",
    beta: "bg-blue-50 text-blue-700",
    planned: "bg-gray-100 text-gray-600",
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {status === "live" ? "ব্যবহারযোগ্য" : status === "beta" ? "পরীক্ষামূলক" : "পরিকল্পিত"}
    </span>
  );
}

const categoryTitles: Record<string, string> = {
  Frontend: "ওয়েব অ্যাপ",
  Backend: "সার্ভার",
  Database: "তথ্য সংরক্ষণ",
  "AI & ML": "রিপোর্ট বিশ্লেষণ",
};

function CategoryIcon({ category }: { category: string }) {
  const icons: Record<string, React.ReactNode> = {
    Frontend: <Code className="w-5 h-5" />,
    Backend: <Database className="w-5 h-5" />,
    Database: <Database className="w-5 h-5" />,
    "AI & ML": <Sparkles className="w-5 h-5" />,
    Infrastructure: <Activity className="w-5 h-5" />,
  };

  return icons[category] || <FileText className="w-5 h-5" />;
}

function formatMarkdown(content: string): string {
  // Simple markdown-to-HTML conversion
  let html = content;

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  // Lists - split into lines first to avoid regex issues
  const lines = html.split('\n');
  const processedLines = lines.map(line => {
    if (/^\d+\.\s+/.test(line)) {
      return line.replace(/^(\d+)\.\s+(.+)$/, "<li>$2</li>");
    } else if (/^-\s+/.test(line)) {
      return line.replace(/^-\s+(.+)$/, "<li>$1</li>");
    }
    return line;
  });
  html = processedLines.join('\n');

  // Wrap consecutive list items in ul tags
  const ulRegex = new RegExp('(<li>.*</li>)', 's');
  html = html.replace(ulRegex, "<ul>$1</ul>");

  // Paragraphs
  html = html.replace(/\n\n/g, "</p><p>");
  html = `<p>${html}</p>`;

  // Tables (basic support)
  html = html.replace(/\|(.+)\|/g, (match) => {
    const cells = match.split("|").filter((c) => c.trim());
    return `<tr>${cells.map((c) => `<td>${c.trim()}</td>`).join("")}</tr>`;
  });
  const tableRegex = new RegExp('(<tr>.*</tr>)', 's');
  html = html.replace(tableRegex, '<table class="w-full border-collapse my-4">$1</table>');

  return html;
}
