# Web app architecture

The [web app](../../niro/frontend/README.md) uses Next.js 16 App Router, React 19, strict TypeScript, and Tailwind CSS 4. See the [package manifest](../../niro/frontend/package.json) for versions and scripts.

## Routes and rendering

The [route tree](../../niro/frontend/src/app/) separates patient and doctor layouts without changing URLs. For example, `src/app/(app)/trends/page.tsx` serves `/trends`. The `(doctor)` group holds the verified doctor portal. Public sign-in and the pending-review page sit outside these groups.

The root layout and landing page are server components. Interactive pages use client components for form state, browser sessions, camera access, and polling. In Next.js 16, dynamic route parameters are promises: use `use(params)` in a client component or `await props.params` on the server.

- [Pages and components](components.md) maps workflows to routes and shared UI.
- [App shell](../../niro/frontend/src/components/app-shell/) contains the navigation, top bar, and session gate. The backend owns [consent and access checks](../ai-safety/security-compliance.md).
- [API client](../../niro/frontend/src/lib/api.ts) provides typed requests, session helpers, and original-document downloads. See the [API guide](../architecture/api-surface.md).

## Bangla and print

The [layout](../../niro/frontend/src/app/layout.tsx) sets `lang="bn"` and bundles Noto Sans Bengali locally. Use the [Bangla helpers](../../niro/frontend/src/lib/i18n.ts) for numbers and relative time. [Global styles](../../niro/frontend/src/app/globals.css) define the light theme, Tailwind tokens, OpenType features, focus treatment, and print styles. The PDF action on a result uses the browser's print dialog.

## Verification

Follow the [frontend checks](../testing.md#web-app-and-docs) and [synthetic walkthrough](../dev-setup.md#7-smoke-test). Review Bangla numerals and conjuncts on narrow screens, check keyboard focus, and inspect print preview. A successful build alone does not establish accessibility compliance or offline support.
