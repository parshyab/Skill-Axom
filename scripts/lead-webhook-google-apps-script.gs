/**
 * Skill Axom — lead webhook → Google Sheet "Axom AI"
 * Sheet: https://docs.google.com/spreadsheets/d/15ge3zkDwDzIYWvqfOrtG_eGcfe7VqR3kAuEwMVFK9iQ/edit
 *
 * Setup (one time):
 * 1. Open that spreadsheet → Extensions → Apps Script
 * 2. Replace default Code.gs with this file → Save
 * 3. Run setupHeaders once (Run ▶ setupHeaders) and approve permissions
 * 4. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone
 * 5. Copy the …/exec URL into LEAD_WEBHOOK_URL (.env.local + Vercel)
 */

var SPREADSHEET_ID = "15ge3zkDwDzIYWvqfOrtG_eGcfe7VqR3kAuEwMVFK9iQ";
var LEADS_SHEET_NAME = "Sheet1";

var HEADERS = [
  "name",
  "whatsapp",
  "email",
  "interest",
  "locale",
  "source",
  "submittedAt",
];

function getLeadsSheet() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(LEADS_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(LEADS_SHEET_NAME);
  }
  return sheet;
}

/** Run once from the editor to add column headers on row 1. */
function setupHeaders() {
  var sheet = getLeadsSheet();
  var first = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  var empty = first.every(function (cell) {
    return cell === "" || cell === null;
  });
  if (empty) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
}

function doPost(e) {
  try {
    var sheet = getLeadsSheet();
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      data.name || "",
      data.whatsapp || "",
      data.email || "",
      data.interest || "",
      data.locale || "",
      data.source || "",
      data.submittedAt || new Date().toISOString(),
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/** Open the deployed web app URL in a browser to verify it is live. */
function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      service: "skillaxom-lead-webhook",
      spreadsheetId: SPREADSHEET_ID,
    }),
  ).setMimeType(ContentService.MimeType.JSON);
}