# Skill Axom website (skillaxom.in)

Marketing and learning site for **Skill Axom** — AI education in Assamese for beginners in Northeast India.

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/en` or `/as` by browser language).

## Edit content (no code)

| What | Where |
| --- | --- |
| Course & yearly prices | `content/plans.json` |
| Prompt categories & text | `content/prompts/*.json` |
| AI tools list | `content/tools.json` |
| Demos | `content/demos.json` |
| PDF downloads metadata | `content/downloads.json` |
| FAQ | `content/faqs.json` |
| SEO titles | `content/seo.json` |
| UI labels (en/as) | `messages/en.json`, `messages/as.json` |
| News posts | `content/news/*.mdx` |

### Add a news post

1. Create `content/news/your-slug.mdx` with frontmatter:

```yaml
---
title:
  en: "English headline"
  as: "Assamese headline"
slug: your-slug
draft: false
date: "YYYY-MM-DD"
---
```

2. Use sections: what happened, what it means, try it (see sample file).

### Add prompts

1. Add or edit `content/prompts/<category-slug>.json`.
2. Register the category in `content/prompts/categories.json` if new.

### Change prices

Edit `content/plans.json` only. UI and JSON-LD read from there.

## Environment variables

Copy `.env.example` to **`.env.local`** for local dev (gitignored). Required for production:

- `NEXT_PUBLIC_SITE_URL` — `https://skillaxom.in`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — digits only, no `+` (required for client links; `WHATSAPP_NUMBER` is optional alias)
- `LEAD_WEBHOOK_URL` — inbound webhook URL for leads (see below)
- `RZP_LINK_*` — Razorpay Payment Links (falls back to lead form if empty)
- Social URLs, `NEXT_PUBLIC_GA_ID` (optional)

### Lead capture (`POST /api/lead`)

Contact forms, plan CTAs, and download gates submit to **`/api/lead`**. The route validates input, rate-limits by IP, then **POSTs JSON** to `LEAD_WEBHOOK_URL` when set.

Outbound payload:

```json
{
  "name": "...",
  "whatsapp": "...",
  "email": "",
  "interest": "AI Basics | Workshop | Download | ...",
  "locale": "en",
  "source": "skillaxom.in",
  "submittedAt": "2026-12-02T12:00:00.000Z"
}
```

- If `LEAD_WEBHOOK_URL` is **empty**: API returns `{ "ok": true, "stored": false }` (nothing persisted; warning in server logs).
- If the webhook **fails**: API returns **502** so the form can show an error; details are in Vercel/runtime logs.

#### Google Sheet (recommended)

Production sheet: **[Axom AI](https://docs.google.com/spreadsheets/d/15ge3zkDwDzIYWvqfOrtG_eGcfe7VqR3kAuEwMVFK9iQ/edit)** — full checklist in **`docs/LEAD_SHEET_SETUP.md`**.

1. Open that spreadsheet → **Extensions → Apps Script**.
2. Paste `scripts/lead-webhook-google-apps-script.gs` → run **`setupHeaders`** once.
3. **Deploy → New deployment → Web app** — Execute as **Me**, access **Anyone**.
4. Paste the **`/exec`** URL into `LEAD_WEBHOOK_URL` (local + Vercel).
5. Health check: open the same URL in a browser (`doGet` returns `{ "ok": true, "service": "skillaxom-lead-webhook" }`).

#### Make / Zapier

Add an **HTTP / Webhooks → Custom webhook** module; POST the same JSON fields as above into your scenario.

#### Test locally

```bash
npm run dev
curl -s -X POST http://localhost:3000/api/lead \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","whatsapp":"9876543210","email":"","interest":"Workshop","locale":"en"}'
```

Expect `{"ok":true,"stored":true}` when the webhook is configured and healthy.

## Deploy on Vercel

1. Push repo and import in Vercel.
2. Set env vars from `.env.example`.
3. Add domain `skillaxom.in` in Vercel → Domains (DNS per Vercel instructions).
4. Deploy; confirm `/sitemap.xml`, `/robots.txt`, `/llms.txt`.

## Placeholder checklist

Fill or replace before launch:

- `[WHATSAPP_NUMBER]` / `WHATSAPP_NUMBER` env
- `[links]` — `INSTAGRAM_URL`, `YOUTUBE_URL`, `FACEBOOK_URL`
- `[DEMO_VIDEO_URL_1]` … `[DEMO_VIDEO_URL_6]` in `content/demos.json`
- `[x]` live session counts on course cards (editorial placeholders in copy)
- `[date]` / `[reason]` in sample prompts (intentional user fill-in brackets)
- PDF files in `/public/downloads` (currently placeholders)
- `content/prompts/homework-help.json`, `small-business.json` — TODO prompts
- `content/tools.json` — TODO setup guides and starter prompts
- Legal pages — **Draft – pending legal review**
- Assamese strings marked `// TODO: translate` in messages (where English remains)
- `LEAD_WEBHOOK_URL` for production lead capture
- Razorpay payment link env vars

## Tech

Next.js App Router, TypeScript, Tailwind, `next-intl` (`/en`, `/as`), MDX news, Vercel Analytics, optional GA4.