# Yieldmaxxer

B2B analytics landing page — stop counting tokens, start maximizing yield.

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Waitlist

Signups are saved via `POST /api/waitlist` to `data/waitlist.json` (local dev).

View signups:

```bash
type data\waitlist.json
```

For production (Vercel, etc.), set a webhook to capture signups permanently:

```bash
# .env.local
WAITLIST_WEBHOOK_URL=https://hooks.zapier.com/hooks/catch/xxxxx/xxxxx/
```

Works with Zapier, Make, Slack, Airtable, Google Sheets, or any JSON webhook.
