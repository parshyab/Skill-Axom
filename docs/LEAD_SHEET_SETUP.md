# Lead capture → [Axom AI sheet](https://docs.google.com/spreadsheets/d/15ge3zkDwDzIYWvqfOrtG_eGcfe7VqR3kAuEwMVFK9iQ/edit)

Spreadsheet ID: `15ge3zkDwDzIYWvqfOrtG_eGcfe7VqR3kAuEwMVFK9iQ`

## 1. Apps Script (≈5 min)

1. Open the [Axom AI spreadsheet](https://docs.google.com/spreadsheets/d/15ge3zkDwDzIYWvqfOrtG_eGcfe7VqR3kAuEwMVFK9iQ/edit).
2. **Extensions → Apps Script**.
3. Delete any default code. Paste all of `scripts/lead-webhook-google-apps-script.gs` from this repo → **Save** (name the project e.g. `Skill Axom leads`).
4. In the function dropdown, choose **`setupHeaders`** → **Run** → authorize when Google asks.
5. Refresh the sheet: row 1 should show  
   `name | whatsapp | email | interest | locale | source | submittedAt`.

## 2. Deploy web app

1. **Deploy → New deployment** → type **Web app**.
2. **Execute as:** Me (`your@gmail.com`).
3. **Who has access:** **Anyone** (not “Anyone with a Google account”). If callers see a Google sign-in page, edit the deployment and change access, then redeploy.
4. **Deploy** → copy the **Web app URL** (must end with `/exec`, not `/dev`).

## 3. Environment variables

**Local** — create `.env.local` (gitignored):

```env
LEAD_WEBHOOK_URL=https://script.google.com/macros/s/XXXXXXXX/exec
```

**Vercel** — Project → Settings → Environment Variables → `LEAD_WEBHOOK_URL` → same URL → Production (+ Preview optional) → **Redeploy**.

## 4. Verify

| Check | Expected |
|-------|----------|
| Open `/exec` URL in browser | `{"ok":true,"service":"skillaxom-lead-webhook",...}` |
| `curl` (see README) | `{"ok":true,"stored":true}` |
| Submit contact form on site | New row in the sheet |

```bash
curl -s -X POST http://localhost:3000/api/lead \
  -H "Content-Type: application/json" \
  -d '{"name":"Sheet Test","whatsapp":"9876543210","email":"","interest":"Workshop","locale":"en"}'
```

After changing Apps Script code, use **Deploy → Manage deployments → Edit → Version: New version → Deploy** so the `/exec` URL picks up changes.