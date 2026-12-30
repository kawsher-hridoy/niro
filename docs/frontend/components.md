# Frontend — Components & Pages Inventory

Paths below are relative to [`niro/frontend/src/`](../../niro/frontend/src/). Parenthesized route groups select a layout without adding a URL segment.

## Routes

### Public

| Path | File |
|---|---|
| `/` | `app/page.tsx` (server) — product landing page with a sample report and links to sign in. |

### Accounts

| Path | File | Notes |
|---|---|---|
| `/signin` | `app/signin/page.tsx` | patient sign in/sign up + doctor application tabs |
| `/signin/otp` | `app/signin/otp/page.tsx` | phone OTP entry and the sample account buttons in demo mode |
| `/verify` | `app/verify/page.tsx` | OTP entry for signup/reset/legacy OTP, saves session to localStorage |
| `/forgot-password` | `app/forgot-password/page.tsx` | password reset request surface |
| `/settings` | `app/settings/page.tsx` | signed-in account details |

### Patient

| Path | File | Notes |
|---|---|---|
| `/home` | `app/(app)/home/page.tsx` | patient dashboard, latest reports, and health metrics |
| `/upload` | `app/(app)/upload/page.tsx` | file picker + kind selector → upload → analyze chain; supports `?document=<id>` re-analyze |
| `/analyses/[id]` | `app/(app)/analyses/[id]/page.tsx` | Bangla result + red flags + meds table + lab values + 🖨 PDF; uses `use(params)` for Next 16 async params |
| `/timeline` | `app/(app)/timeline/page.tsx` | chronological events |
| `/records` | `app/(app)/records/page.tsx` | records grouped by report type |
| `/records/[type]` | `app/(app)/records/[type]/page.tsx` | reports of a selected type |
| `/trends` | `app/(app)/trends/page.tsx` | latest measurements by metric |
| `/trends/[key]` | `app/(app)/trends/[key]/page.tsx` | history chart and source reports |
| `/doctors` | `app/(app)/doctors/page.tsx` | directory with specialty + tier + name filters |
| `/doctors/[id]` | `app/(app)/doctors/[id]/page.tsx` | profile + qualifications + chambers + reviews + "request verification" panel |
| `/verifications` | `app/(app)/verifications/page.tsx` | own list with status chips |
| `/verifications/[id]` | `app/(app)/verifications/[id]/page.tsx` | detail + mock-pay + auto-poll for review |
| `/access-log` | `app/(app)/access-log/page.tsx` | patient-visible doctor access log |

### Chamber (patient side)

| Path | File | Notes |
|---|---|---|
| `/chamber/scan` | `app/chamber/scan/page.tsx` | camera scanner via `html5-qrcode` + manual fallback |
| `/chamber/[token]` | `app/chamber/[token]/page.tsx` | consent dialog (scope picker + duration slider) → POST `/chamber/session/{token}/scan` |

### Doctor portal

| Path | File | Notes |
|---|---|---|
| `/doctor-portal/pending` | `app/doctor-portal/pending/page.tsx` | pending-review page for unverified doctors |
| `/doctor-portal` | `app/(doctor)/doctor-portal/page.tsx` | redirects to the dashboard |
| `/doctor-portal/dashboard` | `app/(doctor)/doctor-portal/dashboard/page.tsx` | verified doctor dashboard |
| `/doctor-portal/inbox` | `app/(doctor)/doctor-portal/inbox/page.tsx` | Pending / Done split |
| `/doctor-portal/cases/[id]` | `app/(doctor)/doctor-portal/cases/[id]/page.tsx` | AI case-summary + target analysis + history + review form |
| `/doctor-portal/chamber` | `app/(doctor)/doctor-portal/chamber/page.tsx` | 4-phase state machine: init → waiting (QR + 2s poll) → bound → closed |

### Product documentation

| Path | File | Notes |
|---|---|---|
| `/docs` | `app/docs/page.tsx` | in-app documentation with configurable visibility |
| `/docs/admin` | `app/docs/admin/page.tsx` | section, team, and visibility controls |

The optional guide starts private. In the configured development environment, run `python -m backend.seeds.docs_content` from `niro/` to populate an empty guide. The [seed](../../niro/backend/seeds/docs_content.py) does not overwrite existing sections, create personal profiles, or change publication settings. An administrator should review existing text and team entries before enabling publication.

## Components

The [shared components](../../niro/frontend/src/components/) include the app shell, `EmptyState`, and `AnalysisChat`. Display the medical disclaimer alongside AI results rather than in the global shell.

Landing-page subcomponents (`SiteNav`, `Hero`, `SampleReport`,
`FeatureCard`, `Step`, etc.) live as local functions inside
`app/page.tsx` — extract to `src/components/` only when reused on a
second page.

## Conventions

- One component per file. Name file = component name.
- Default export for pages (Next.js requirement). Named exports for components.
- Props typed at the top of the file.
- `"use client"` at the top for client components.
- Dynamic-route pages accept `{ params: Promise<{...}> }` and use `use()` hook.
- Bangla strings inline in JSX. No separate strings file in Phase 1.
- Prefer Tailwind utilities and the theme tokens in `app/globals.css`.

## Inline patterns reused across pages

These show up multiple times — Phase F candidates for component extraction:

- **Confidence badge** — `analyses/[id]/page.tsx`. Color-coded by `< 0.5 / 0.5..0.85 / ≥ 0.85`.
- **Red flag chip** — `analyses/[id]/page.tsx` + `doctor-portal/chamber/page.tsx`. Tone by `severity`.
- **Status chip** — `verifications/page.tsx`.
- **Card layout** — `rounded-2xl border border-foreground/10 p-5 bg-foreground/[0.02]` everywhere.

## State management

- No Redux / Zustand / Jotai.
- Session in `localStorage` via `lib/api.ts` (`saveSession`, `loadSession`, `clearSession`).
- Per-page `useState` + `useEffect`. `useRouter` for navigation.
- Use the typed helpers in `@/lib/api` for requests and file downloads.

## Type definitions

Selected response types from [`lib/api.ts`](../../niro/frontend/src/lib/api.ts):

| Type | Used by |
|---|---|
| `DocumentOut` | `home`, `upload`, `doctors/[id]` |
| `AnalysisOut` | `analyses/[id]`, `upload` |
| `ConversationOut`, `ChatMessageOut` | report chat |
| `RecordGroup`, `RecordItem` | `records`, `records/[type]` |
| `MetricSummary`, `MetricHistory` | `trends`, `trends/[key]` |
| `Medication`, `LabValue`, `RedFlag` | `analyses/[id]`, `doctor-portal/cases/[id]` |
| `TimelineEntry` | `timeline` |
| `AccessLogEntry` | `access-log` |
| `DoctorCard`, `DoctorProfileOut` | `doctors`, `doctors/[id]` |
| `VerificationOut` | `verifications`, `verifications/[id]` |
| `CaseView` | `doctor-portal/cases/[id]` |
| `ChamberSessionOut`, `ChamberProfileOut` | `doctor-portal/chamber`, `chamber/[token]` |
| `DashboardOut`, `DoctorDashboardOut`, `DoctorStatusOut`, `DoctorApplyOut` | shell/dashboard/auth flows |

## Print stylesheet (PDF export)

`globals.css` `@media print` block + `window.print()` button on
`analyses/[id]`. See **D-010** in `decisions.md`.

## Phase F polish targets

- Component extraction (`ConfidenceBadge`, `RedFlagChip`, `StatusChip`, `Card`).
- App-shell extraction remains in `src/components/app-shell/` and is now part of the baseline.
- shadcn/ui for `Dialog` / `Toast` / `DropdownMenu`.
- Skeleton loaders (currently raw "লোড হচ্ছে...").
- Better empty states with illustrations.
- English language toggle in `/settings`.
- PWA manifest + service worker (offline timeline cache).
- Accessibility audit.
- Mobile viewport tweaks.
