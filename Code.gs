/**
 * Google Sheets → Notion Auto-Sync (Free Starter Script)
 *
 * Automatically syncs rows from a Google Sheet to a Notion page on a daily
 * schedule — a free, lightweight alternative to paid automation tools.
 *
 * Free starter guide (PDF): https://kobatolab.gumroad.com/l/sheets-notion-free
 * Full Board Kit ($5, adds auto-archive + smart #ID auto-numbering):
 *   https://kobatolab.gumroad.com/l/yxvqsz
 *
 * HOW TO USE
 *   1. Replace the placeholder values in CONFIG below.
 *   2. Run syncSheetToNotion() once from the Apps Script editor and approve
 *      the Google permissions.
 *   3. Add a time-driven trigger for syncSheetToNotion() (daily, e.g. 6–7 AM).
 */

// ── Replace these values ─────────────────────────────────────────────────────
const CONFIG = {
  NOTION_TOKEN: 'YOUR_NOTION_TOKEN',      // Notion integration secret (ntn_... or secret_...)
  NOTION_PAGE_ID: 'YOUR_NOTION_PAGE_ID',  // 32-character ID of the target Notion page
  SOURCE_SHEET: 'Sheet1'                  // Name of the sheet tab to sync
};

/**
 * Sync the sheet rows to the target Notion page.
 * Column A (optional label) and column B (value), row 2 downward, are turned
 * into a bulleted list, and the page title is updated with the timestamp.
 */
function syncSheetToNotion() {
  if (!CONFIG.NOTION_TOKEN || CONFIG.NOTION_TOKEN === 'YOUR_NOTION_TOKEN') return;
  if (!CONFIG.NOTION_PAGE_ID || CONFIG.NOTION_PAGE_ID === 'YOUR_NOTION_PAGE_ID') return;

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SOURCE_SHEET);
  if (!sheet) return;

  const lastRow = sheet.getLastRow();
  const values = lastRow >= 2 ? sheet.getRange(2, 1, lastRow - 1, 2).getValues() : [];
  const items = [];
  for (let i = 0; i < values.length; i++) {
    const colA = String(values[i][0] || '').trim();
    const colB = String(values[i][1] || '').trim();
    if (colB) items.push(colA ? colA + ' | ' + colB : colB);
  }

  const nowStr = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm');
  const titleText = CONFIG.SOURCE_SHEET + ' (' + nowStr + ' / ' + items.length + ' items)';

  // 1) Update the page title
  notionFetch_('https://api.notion.com/v1/pages/' + CONFIG.NOTION_PAGE_ID, 'patch', {
    properties: {
      title: { title: [{ text: { content: titleText } }] }
    }
  });

  // 2) Clear the existing blocks on the page
  const childrenRes = notionFetch_(
    'https://api.notion.com/v1/blocks/' + CONFIG.NOTION_PAGE_ID + '/children?page_size=100',
    'get'
  );
  if (childrenRes && childrenRes.results) {
    for (let i = 0; i < childrenRes.results.length; i++) {
      notionFetch_('https://api.notion.com/v1/blocks/' + childrenRes.results[i].id, 'delete');
    }
  }

  // 3) Append the fresh list (100 blocks per request)
  const chunkSize = 100;
  for (let start = 0; start < items.length; start += chunkSize) {
    const chunk = items.slice(start, start + chunkSize);
    const children = chunk.map(function (line) {
      return {
        object: 'block',
        type: 'bulleted_list_item',
        bulleted_list_item: {
          rich_text: [{ type: 'text', text: { content: line.slice(0, 1900) } }]
        }
      };
    });
    notionFetch_(
      'https://api.notion.com/v1/blocks/' + CONFIG.NOTION_PAGE_ID + '/children',
      'patch',
      { children: children }
    );
  }
}

/**
 * Minimal Notion API helper (uses the token from CONFIG).
 */
function notionFetch_(url, method, payload) {
  const options = {
    method: method,
    headers: {
      'Authorization': 'Bearer ' + CONFIG.NOTION_TOKEN,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json'
    },
    muteHttpExceptions: true
  };
  if (payload) options.payload = JSON.stringify(payload);
  const res = UrlFetchApp.fetch(url, options);
  const code = res.getResponseCode();
  if (code >= 400) {
    throw new Error('Notion API Error (' + code + '): ' + res.getContentText());
  }
  return JSON.parse(res.getContentText() || '{}');
}
