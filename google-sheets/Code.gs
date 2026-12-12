// Paste into Extensions > Apps Script in a new, private Google Sheet.
// Run setup() once, then deploy as a web app (execute as Me; access Anyone).
function setup() {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  properties.setProperty('SPREADSHEET_ID', spreadsheet.getId());
  if (!properties.getProperty('REGISTRATION_SECRET')) {
    properties.setProperty('REGISTRATION_SECRET', Utilities.getUuid() + Utilities.getUuid());
  }
  let sheet = spreadsheet.getSheetByName('Registrations');
  if (!sheet) sheet = spreadsheet.insertSheet('Registrations');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Registered at', 'Full name', 'Phone number', 'Town / area', 'Submission ID']);
    sheet.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#ede0f2');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, 4, 200);
    sheet.hideColumns(5);
  }
}

function doPost(event) {
  const reply = (body) => ContentService.createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    const properties = PropertiesService.getScriptProperties();
    const data = JSON.parse(event.postData.contents);
    const secret = properties.getProperty('REGISTRATION_SECRET');
    if (!secret || data.secret !== secret) return reply({ ok: false });
    if (typeof data.submissionId !== 'string' || !/^[0-9a-f-]{36}$/i.test(data.submissionId)
      || typeof data.name !== 'string' || !data.name.trim() || data.name.length > 100
      || typeof data.location !== 'string' || !data.location.trim() || data.location.length > 100
      || typeof data.phone !== 'string' || data.phone.length > 25
      || !/^[+\d\s().-]+$/.test(data.phone)
      || data.phone.replace(/\D/g, '').length < 9
      || data.phone.replace(/\D/g, '').length > 15) return reply({ ok: false });
    lock.waitLock(10000);
    const sheet = SpreadsheetApp.openById(properties.getProperty('SPREADSHEET_ID'))
      .getSheetByName('Registrations');
    const lastRow = sheet.getLastRow();
    // Retrying after a network failure must not create an extra registration.
    if (lastRow > 1 && sheet.getRange(2, 5, lastRow - 1, 1).createTextFinder(data.submissionId)
      .matchEntireCell(true).findNext()) return reply({ ok: true });
    // Plain text preserves phone prefixes/leading zeros and prevents formula execution.
    const plain = (value) => "'" + value.trim();
    sheet.getRange(lastRow + 1, 1, 1, 5).setValues([[
      new Date(), plain(data.name), plain(data.phone), plain(data.location), data.submissionId,
    ]]);
    SpreadsheetApp.flush();
    return reply({ ok: true });
  } catch (_) {
    return reply({ ok: false });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}
