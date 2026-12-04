# Callback requests → Google Sheet (about 5 minutes)

## 1. Create the Sheet
1. Go to https://sheets.new and name it **Florivest – Callback requests**.
2. Open **Extensions → Apps Script**.
3. Delete what's there, paste everything from `google-sheet/Code.local.gs` (on your computer only — it has your secret filled in; if it's missing, use `Code.gs` and paste the `LEAD_WEBHOOK_SECRET` value from `.env.local` into `SECRET`), and click **Save**.
   - The secret is never committed to GitHub. Keep the Sheet's `SECRET` and `LEAD_WEBHOOK_SECRET` identical.
   - Optional: put your email in `NOTIFY_EMAIL` to get an email for every new request.

## 2. Publish it as a web app
1. Click **Deploy → New deployment**, then the gear icon → **Web app**.
2. Execute as: **Me**. Who has access: **Anyone**.
3. Click **Deploy**, allow the permissions Google asks for (it's your own script).
4. Copy the **Web app URL** (ends in `/exec`).

"Anyone" only lets the website send rows in — nobody can read the Sheet, and requests without the secret are rejected.

## 3. Connect the website
- **On your Mac:** open `.env.local`, paste the URL after `LEAD_WEBHOOK_URL=`, save, and restart `npm run dev`.
- **On Vercel (live site):** Settings → Environment Variables → add `LEAD_WEBHOOK_URL` and `LEAD_WEBHOOK_SECRET` with the same two values from `.env.local`, then redeploy.

## 4. Test
Submit the form on the site. A tab called **Callback requests** appears in the Sheet with a row:

| Received (IST) | Name | Phone | Interested in | Consent | Status | Notes |
|---|---|---|---|---|---|---|

Use the **Status** dropdown (New / Called / Account opened / Not interested) and **Notes** to track follow-ups.

If you edit `Code.gs` later: **Deploy → Manage deployments → Edit → Version: New version → Deploy** (the URL stays the same).
