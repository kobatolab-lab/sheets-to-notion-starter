# Google Sheets → Notion Auto-Sync Starter (Google Apps Script)

![Sheets to Notion Auto-Sync Demo](demo.gif)

A free **Google Sheets to Notion sync** built with **Google Apps Script** — it automatically syncs rows from Google Sheets to a Notion page on a daily schedule, **without Zapier** and with zero AI cost.

A simple, no-code-friendly **Zapier alternative** (and Notion automation alternative) for spreadsheet → Notion workflows — no paid automation plan and no AI credits required.

If you are looking for how to **sync Google Sheets to Notion without Zapier**, this is a copy-paste **free Apps Script** starter: open Extensions → Apps Script, paste `Code.gs`, add your Notion token, and schedule it.

## Free vs $5 Full Kit vs $8 2-in-1 Bundle

| Option | Price | What you get | Get it |
| --- | --- | --- | --- |
| **Free Starter** | **$0** | Daily Google Sheets → Notion sync only | [Free Starter ($0)](https://kobatolab.gumroad.com/l/sheets-notion-free?utm_source=github&utm_medium=organic) |
| **$5 Full Kit** — Google Sheets × Notion Auto-Sync & Auto-Archive Kit | **$5** | 2h auto-archive + smart ID numbering + 10-min PDF guide | [Get the $5 Full Kit](https://kobatolab.gumroad.com/l/yxvqsz?utm_source=github&utm_medium=organic) |
| **$8 2-in-1 Bundle** | **$8 (Save $2)** | Both Auto-Sync & Duplicate Cleaner kits | [Get the $8 2-in-1 Bundle](https://kobatolab.gumroad.com/l/kobatolab-automation-bundle?utm_source=github&utm_medium=organic) |

Free = daily sync only. $5 Full Kit adds 2h auto-archive + smart ID numbering + a 10-min PDF guide. $8 2-in-1 Bundle includes both kits and saves $2.

## What this does

- Every morning, your Google Sheets rows are pushed straight to a Notion page via the Notion API.
- Each row becomes a bulleted item, and the page title is updated with the timestamp and item count.
- Runs entirely inside Google Apps Script, on Google's free infrastructure — a free Google Sheets → Notion sync with no Zapier subscription and no AI tokens.

```
Google Sheets (columns A + B)  →  Google Apps Script (daily)  →  Notion page
```

This repository contains the **free starter version** (one feature: daily Google Sheets → Notion auto-sync). Perfect for solo founders, Notion power users, and small teams tired of copy-pasting spreadsheets into Notion.

## Why use this free Google Sheets to Notion sync?

| | Zapier / paid connectors | This free Apps Script starter |
| --- | --- | --- |
| Cost | Monthly subscription (paid plans) | **$0** |
| AI credits | Sometimes billed per task | **None — plain Apps Script** |
| Setup | Connect accounts, build Zaps | Paste `Code.gs`, fill 3 placeholders, add a daily trigger |
| Where it runs | Third-party servers | Your own Google account (Google Apps Script) |
| License | Proprietary | **MIT (free to edit and reuse)** |

## What's included

| File | Description |
| --- | --- |
| `Code.gs` | Daily Google Sheets → Notion auto-sync script (Google Apps Script) |
| `README.md` | This setup guide |
| `demo.gif` | 15-second demo of the Sheets → Notion sync |

## Free Gist 3 — `onEdit` → installable trigger + 30s LockService wait

Need an `onEdit` script that can call external APIs such as `UrlFetchApp`? The full copy-paste version is on GitHub Gist: `handleSheetEdit`, `installEditTrigger()`, and a guard that waits up to 30 seconds with `LockService.getScriptLock().tryLock(30000)`.

👉 **[Open Gist 3 — full script](https://gist.github.com/kobatolab-lab/13b0fad6a4eec7697dcfe7a4505e22d6)**

## 3-Step Setup (about 5 minutes)

### Step 1 — Prepare your Notion integration and page

1. Open the [Notion integrations page](https://www.notion.so/my-integrations) in a desktop browser and create a **New integration**.
2. Copy the **Internal Integration Secret** (`ntn_...` or `secret_...`).
3. Open the Notion page you want to sync to, click **••• → Connections**, and add your new integration.
4. Copy the 32-character page ID from the end of the page URL.

> The Connections menu is available only on desktop browsers — not in the mobile app.

### Step 2 — Paste the script into Google Apps Script

1. Open your Google Sheet on desktop and go to **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with the script in this repository.
3. Replace the placeholders in `CONFIG` at the top of the file:
   - `NOTION_TOKEN` → your integration secret
   - `NOTION_PAGE_ID` → your Notion page ID
   - `SOURCE_SHEET` → the name of the sheet tab to sync
4. Save the project.

### Step 3 — Schedule it (time-driven trigger)

1. In the Apps Script editor, open the **Triggers** (clock) icon → **Add Trigger**.
2. Choose the function **`syncSheetToNotion`**, event source **Time-driven**, type **Day timer**, and pick a time window (for example 6–7 AM).
3. Save, then run `syncSheetToNotion` once from the editor and approve the Google permissions prompt.

Done — your Notion page now refreshes every morning automatically.

## Configuration

```javascript
const CONFIG = {
  NOTION_TOKEN: 'YOUR_NOTION_TOKEN',      // Notion integration secret (ntn_... or secret_...)
  NOTION_PAGE_ID: 'YOUR_NOTION_PAGE_ID',  // 32-character ID of the target Notion page
  SOURCE_SHEET: 'Sheet1'                  // Name of the sheet tab to sync
};
```

- Column A = optional label, Column B = value (rows are read from row 2 downward; the header row is skipped).
- Row with an empty Column B is skipped.

## FAQ

**How do I sync Google Sheets to Notion without Zapier?**
Use this free Google Apps Script. Paste `Code.gs` into Extensions → Apps Script, add your Notion integration token and page ID, then add a daily time-driven trigger for `syncSheetToNotion`.

**Is this Google Sheets to Notion sync really free?**
Yes. The starter script is MIT-licensed and runs on Google Apps Script's free quota. There is no Zapier plan and no AI cost.

**Can I sync Google Sheets to Notion automatically every day?**
Yes — add a Day timer trigger for `syncSheetToNotion`. The page title is updated with the sync timestamp and item count.

**Does this also clean up duplicate rows in Google Sheets?**
Not in this starter. For duplicates, see the free **[Google Sheets Duplicate Checker starter](https://github.com/kobatolab-lab/sheets-duplicate-checker-starter)** ([free starter PDF + script on Gumroad, $0](https://kobatolab.gumroad.com/l/sheets-duplicate-checker-free?utm_source=github&utm_medium=organic)) — or the $5 [Duplicate Checker & Auto-Archive Kit](https://kobatolab.gumroad.com/l/sheets-duplicate-cleaner?utm_source=github&utm_medium=organic).

## Get the free setup guide (PDF) — $0

Prefer a step-by-step guide? Download the **free starter PDF + script** on Gumroad:

👉 **[Download the free starter PDF + script on Gumroad](https://kobatolab.gumroad.com/l/sheets-notion-free?utm_source=github&utm_medium=organic)** — $0

## Want the full kit? — $5

The **Google Sheets × Notion Auto-Sync & Board Kit** adds two more ready-to-use automations:

1. **Daily Google Sheets → Notion Auto-Sync** (same as this starter)
2. **Auto-Archive Completed Rows** — rows marked "Done" move to an Archive tab every 2 hours
3. **Smart Manual Entry (onEdit)** — auto-fill timestamps, sequential `#ID` numbers, and default status when a new row is added

Includes the 10-minute setup PDF and the clean copy-paste script:

👉 **[Get the full Google Sheets × Notion Auto-Sync & Board Kit on Gumroad](https://kobatolab.gumroad.com/l/yxvqsz?utm_source=github&utm_medium=organic)** — $5

## Get both kits together — $8 (Save $2)

Want both the Sheets × Notion Auto-Sync & Board Kit ($5) and the Duplicate Checker & Auto-Archive Kit ($5)? Get them together in the **KobatoLab Automation Bundle: Sheets×Notion Sync + Duplicate Cleaner (2-in-1)** — $8 instead of $10 (save $2):

👉 **[Get the 2-in-1 KobatoLab Automation Bundle on Gumroad](https://kobatolab.gumroad.com/l/kobatolab-automation-bundle?utm_source=github&utm_medium=organic)** — $8 (Save $2)

## More from KobatoLab

- Medium: [KobatoLab on Medium](https://medium.com/@kobatolab)
- Free Gist 3 — `onEdit` → installable trigger + 30s LockService wait: [Open Gist 3](https://gist.github.com/kobatolab-lab/13b0fad6a4eec7697dcfe7a4505e22d6)
- Gumroad store: [KobatoLab on Gumroad](https://kobatolab.gumroad.com?utm_source=github&utm_medium=organic)
- Free Google Sheets Duplicate Checker starter: [kobatolab-lab/sheets-duplicate-checker-starter](https://github.com/kobatolab-lab/sheets-duplicate-checker-starter)
- Free Google Sheets Duplicate Checker starter PDF + script ($0 on Gumroad): [Download the free starter PDF + script on Gumroad](https://kobatolab.gumroad.com/l/sheets-duplicate-checker-free?utm_source=github&utm_medium=organic)
- KobatoLab Automation Bundle — both kits in one, $8 (Save $2): [Get the 2-in-1 KobatoLab Automation Bundle on Gumroad](https://kobatolab.gumroad.com/l/kobatolab-automation-bundle?utm_source=github&utm_medium=organic)
- More free & lightweight Google Apps Script kits for Notion and Google Sheets automation: [Browse more kits on Gumroad](https://kobatolab.gumroad.com?utm_source=github&utm_medium=organic)

## License

MIT License — see [LICENSE](LICENSE).
