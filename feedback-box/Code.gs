/**
 * Receives notes from the "Tell us what you think" page and adds each one to this spreadsheet.
 * It runs in Google Apps Script, not on the website. feedback-box/README.md says how to set it up.
 * @OnlyCurrentDoc
 */
const KINDS = ['I have an idea', 'Something is broken', 'I like this'];
const PLACES = ['', 'Front page', 'Books', 'Tribes', 'Dragon maker', 'Games', 'Quizzes'];
const MOST_LETTERS = 500, MOST_PER_DAY = 200;
// An email address, a web link, or digits that look like a phone number. Keep the same as in src/js/page-feedback.js.
const PERSONAL = /\S@\S+\.\S|https?:\/\/|www\.|\w\.(?:com|org|net|edu|gg|io|tv|uk|app)\b|youtu\.be|bit\.ly|\d{3}[\s().\/-]*\d{3}[\s().\/-]*\d{4}|\b\d{3}[\s.\/-]\d{4}\b|\+\d[\d\s().-]{7,}|\d{9,}/i;

function doPost(e) {
  let note;
  try { note = JSON.parse(e.postData.contents); } catch (err) { return answer(false); }
  const text = note && typeof note.text === 'string' ? note.text.trim() : '';
  if (!text || text.length > MOST_LETTERS || PERSONAL.test(text) || !KINDS.includes(note.kind) || !PLACES.includes(note.place)) return answer(false);
  if (note.website) return answer(true); // Only robots fill in the hidden box. Let them think it worked.

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return answer(false);
  try {
    const saved = PropertiesService.getScriptProperties(), today = new Date().toISOString().slice(0, 10);
    const [day, n] = (saved.getProperty('count') || '').split(' '), count = day === today ? Number(n) : 0;
    if (count >= MOST_PER_DAY) return answer(false, 'full');
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) { sheet.appendRow(['When', 'What is it', 'Part of the site', 'Note', 'Status']); sheet.setFrozenRows(1); }
    sheet.appendRow([new Date(), note.kind, note.place, plain(text), 'New']);
    saved.setProperty('count', today + ' ' + (count + 1));
    return answer(true);
  } finally { lock.releaseLock(); }
}

// A leading ' makes Sheets show the note as words, so a note can never run as a formula.
function plain(text) { return "'" + text; }
function answer(ok, why) { return ContentService.createTextOutput(JSON.stringify({ ok, why })).setMimeType(ContentService.MimeType.JSON); }
