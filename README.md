
# Connectiv Dialer (Next.js App Router)

Modern, dark/light UI for a two-number Twilio dialer with separate pages for Call Logs and Recordings.
Comes with **mock API routes** so you can run locally without Twilio credentials.

## Quickstart

```bash
pnpm i   # or npm install / yarn
pnpm dev # or npm run dev
```

Visit http://localhost:3000

## Structure

- `app/page.tsx` — Dialer
- `app/call-logs/page.tsx` — Call Logs
- `app/recordings/page.tsx` — Recordings
- `app/api/*` — Mock routes (`/api/token`, `/api/calls`, `/api/recordings`)
- `app/layout.tsx` — Global header + dark/light toggle
- `app/globals.css` — Tailwind styles

## Replace mocks with real endpoints

- `/app/api/token/route.ts` — Return a real Twilio Voice access token (JWT) based on `identity` query param.
- `/app/api/calls/route.ts` — Fetch call logs from Twilio REST API per company.
- `/app/api/recordings/route.ts` — Fetch recording media URLs per call.

## Build & Deploy

- Vercel is recommended. This repo works out-of-the-box on Vercel.
- Ensure `@twilio/voice-sdk` is installed (already in `package.json`).

## Notes

The Twilio Device init handles both `Device.create(token)` (older style) and `new Device(token)` (newer style) and calls `register()` when available.
