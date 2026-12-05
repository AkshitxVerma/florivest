/**
 * Florivest — callback requests → Google Sheet
 *
 * Paste this into Extensions → Apps Script of your Google Sheet,
 * optionally set SECRET to the same value as LEAD_WEBHOOK_SECRET on the website
 * (leave it empty to rely on the private Web app URL alone), then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 */
const SECRET = ''; // optional: same value as LEAD_WEBHOOK_SECRET in .env.local
const SHEET_ID = '1n8KNFV2p5504y1RqZ0f2AN3H4CnBLJlCBD1GLcCCYGw'; // the Florivest callbacks spreadsheet
const SHEET_NAME = 'Callback requests';
const NOTIFY_EMAIL = ''; // optional: your email, to get an alert for each new request

const HEADERS = ['Received (IST)', 'Name', 'Phone', 'Interested in', 'Consent', 'Status', 'Notes'];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (SECRET && data.secret !== SECRET) return reply({ ok: false, error: 'unauthorised' });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getSheet();
      const received = Utilities.formatDate(new Date(data.at || Date.now()), 'Asia/Kolkata', 'dd MMM yyyy, hh:mm a');
      sheet.appendRow([
        received,
        clean(data.name),
        "'+91 " + clean(data.phone),       // leading ' keeps it as text
        clean(data.interest),
        data.consent === true ? 'Yes' : 'No',
        'New',
        ''
      ]);
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'New callback request — ' + clean(data.name),
        clean(data.name) + ' (+91 ' + clean(data.phone) + ') wants help with: ' + clean(data.interest));
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function getSheet() {
  const ss = (SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet());
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#12322A').setFontColor('#F3EFE4');
    sheet.setColumnWidths(1, HEADERS.length, 170);
    const status = SpreadsheetApp.newDataValidation().requireValueInList(['New', 'Called', 'Account opened', 'Not interested'], true).build();
    sheet.getRange('F2:F').setDataValidation(status);
  }
  return sheet;
}

// Stops spreadsheet formula injection (values starting with = + - @)
function clean(v) {
  const s = String(v == null ? '' : v).slice(0, 120);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
