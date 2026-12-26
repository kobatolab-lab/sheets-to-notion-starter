# Google Sheets → Notion Auto-Sync Starter (Google Apps Script)

![Sheets to Notion Auto-Sync Demo](demo.gif)

A free, lightweight **Google Apps Script** that automatically syncs rows from **Google Sheets** to a **Notion** page on a daily schedule.

A simple, no-code-friendly **Zapier alternative** (and Notion automation alternative) for spreadsheet → Notion workflows — no paid automation plan and no AI credits required.

## What this does

- Every morning, your Google Sheet rows are pushed straight to a Notion page via the Notion API.
- Each row becomes a bulleted item, and the page title is updated with the timestamp and item count.
- Runs entirely inside Google Apps Script, on Google's free infrastructure.

```
Google Sheets (columns A + B)  →  Google Apps Script (daily)  →  Notion page
```

This repository contains the **free starter version** (one feature: daily Google Sheets → Notion auto-sync). Perfect for solo founders, Notion power users, and small teams tired of copy-pasting spreadsheets into Notion.

## What's included

| File | Description |
| --- | --- |
| `Code.gs` | Daily Google Sheets → Notion auto-sync script (Google Apps Script) |
| `README.md` | This setup guide |

## 3-Step Setup (about 5 minutes)

### Step 1 — Prepare your Notion integration and page

1. Open the Notion integrations page (<https://www.notion.so/profile/integrations>) in a desktop browser and create a **New integration**.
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

## Get the free setup guide (PDF) — $0

Prefer a step-by-step guide? Download the **free starter PDF + script** on Gumroad:

👉 **<https://kobatolab.gumroad.com/l/sheets-notion-free>** — $0

## Want the full kit? — $5

The **Google Sheets × Notion Auto-Sync & Board Kit** adds two more ready-to-use automations:

1. **Daily Google Sheets → Notion Auto-Sync** (same as this starter)
2. **Auto-Archive Completed Rows** — rows marked "Done" move to an Archive tab every 2 hours
3. **Smart Manual Entry (onEdit)** — auto-fill timestamps, sequential `#ID` numbers, and default status when a new row is added

Includes the 10-minute setup PDF and the clean copy-paste script:

👉 **<https://kobatolab.gumroad.com/l/yxvqsz>** — $5

## More from KobatoLab

- Medium: <https://medium.com/@kobatolab>
- Gumroad store: <https://kobatolab.gumroad.com>
- More free & lightweight Google Apps Script kits for Notion and Google Sheets automation: <https://kobatolab.gumroad.com>

## License

MIT License — see [LICENSE](LICENSE).
