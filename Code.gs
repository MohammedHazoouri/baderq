// الصق هذا الكود بمحرر Apps Script المفتوح من داخل ملف غوغل شيت
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const file = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = file.getSheetByName("الأجوبة") || file.insertSheet("الأجوبة");
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["التاريخ", "مهتم بالروابط؟", "رسالة لأخوه"]);
    }
    sheet.appendRow([new Date(), clean(e.parameter.q1), clean(e.parameter.q2)]);
    return reply({ ok: true });
  } catch (error) {
    return reply({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

// بيمنع إن النص المكتوب يتنفذ كمعادلة داخل الشيت
function clean(value) {
  const text = String(value || "").slice(0, 2000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
