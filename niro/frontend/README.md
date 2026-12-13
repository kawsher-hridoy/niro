# Niro web app

The Bangla patient and doctor interfaces use Next.js 16, React 19, TypeScript, and Tailwind CSS 4. Run `./niro.sh demo` from the repository root for a complete [local tour](../../docs/demo/local-tour.md).

With the [live development API](../../docs/dev-setup.md) already running on port 8000, start just the frontend from this directory using Node.js 22 or newer.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The browser uses `NEXT_PUBLIC_API_BASE` or defaults to `http://localhost:8000/api/v1`. Never put private credentials in a `NEXT_PUBLIC_` variable.

- [Route tree](src/app/) separates patient and doctor layouts using App Router route groups.
- [App shell](src/components/app-shell/) provides navigation, session checks, and responsive layouts.
- [API client](src/lib/api.ts) contains typed requests and response types.
- [Bangla helpers](src/lib/i18n.ts) format numbers and relative time. Noto Sans Bengali ships with the app.

Run `npm run typecheck`, `npm run lint`, and `npm run build` before submitting changes.
