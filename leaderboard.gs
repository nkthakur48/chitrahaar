// लीडरबोर्ड: Google Sheet → Extensions → Apps Script में यह कोड चिपकाएँ,
// फिर Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone)
// शीट के कॉलम: नाम, स्कोर, सेकंड। हर नाम की सिर्फ़ पहली कोशिश गिनी जाती है।
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  const sheet = SpreadsheetApp.getActive().getSheets()[0];
  const d = JSON.parse(e.postData.contents);
  const name = String(d.name || "").trim().slice(0, 20), score = d.score, time = d.time;
  const rows = sheet.getDataRange().getValues().filter(r => r[0] !== "");
  const valid = Number.isInteger(score) && score >= 0 && score <= 10 && Number.isInteger(time) && time >= 0;
  if (name && valid && !rows.some(r => String(r[0]).toLowerCase() === name.toLowerCase())) {
    sheet.appendRow(["'" + name, score, time]); // ' से नाम formula नहीं बनता
    SpreadsheetApp.flush();
    rows.push([name, score, time]);
  }
  const top = rows.sort((a, b) => b[1] - a[1] || a[2] - b[2]).slice(0, 10);
  return ContentService.createTextOutput(JSON.stringify(top)).setMimeType(ContentService.MimeType.JSON);
}
