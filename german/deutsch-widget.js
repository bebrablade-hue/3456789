// Немецкое слово дня A2–B1 — виджет Scriptable
const dataURL = "https://raw.githubusercontent.com/bebrablade-hue/3456789/main/german/words.json";
const SUPABASE_URL = "https://tonjbvggmxrqvsmtffrz.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvbmpidmdnbXhycXZzbXRmZnJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MTY4MzksImV4cCI6MjExMTk5MjgzOX0.IfAm_lCAwaTD0K1-vIVFYaph50JZwyUOdCHH1kvApt0";
let words = [];
try {
  const req = new Request(dataURL);
  req.timeoutInterval = 15;
  words = await req.loadJSON();
} catch (e) {}
const w = new ListWidget();
w.backgroundColor = new Color("#142d4e");
w.setPadding(14, 16, 14, 16);
if (!Array.isArray(words) || words.length === 0) {
  const t = w.addText("Немецкий 🇩🇪");
  t.textColor = Color.white();
  t.font = Font.boldSystemFont(16);
  w.addSpacer(6);
  const m = w.addText("Нет соединения со словарём");
  m.textColor = Color.white();
  m.font = Font.systemFont(12);
} else {
  const day = Math.floor(Date.now() / 86400000);
  let selectedIndex = ((day % words.length) + words.length) % words.length;
  try {
    const syncReq = new Request(SUPABASE_URL + "/rest/v1/deutsch_sync?id=eq.1&select=word_index");
    syncReq.headers = {"apikey": SUPABASE_KEY, "Authorization": "Bearer " + SUPABASE_KEY};
    syncReq.timeoutInterval = 12;
    const shared = await syncReq.loadJSON();
    if (shared.length && Number.isInteger(shared[0].word_index) && shared[0].word_index >= 0 && shared[0].word_index < words.length) selectedIndex = shared[0].word_index;
  } catch (e) { console.log("Supabase sync unavailable: " + e); }
  const item = words[selectedIndex];
  const h = w.addText("🇩🇪 НЕМЕЦКОЕ СЛОВО ДНЯ");
  h.font = Font.boldSystemFont(10);
  h.textColor = new Color("#bfdbfe");
  w.addSpacer(8);
  const word = w.addText(item.de);
  word.font = Font.boldSystemFont(22);
  word.textColor = Color.white();
  word.minimumScaleFactor = 0.7;
  word.lineLimit = 2;
  w.addSpacer(5);
  const meaning = w.addText(item.ru);
  meaning.font = Font.systemFont(16);
  meaning.textColor = new Color("#dbeafe");
  meaning.minimumScaleFactor = 0.7;
  const level = w.addText("Уровень " + item.level);
  level.font = Font.systemFont(10);
  level.textColor = new Color("#93c5fd");
  w.addSpacer();
  const foot = w.addText("Немецкий каждый день");
  foot.font = Font.systemFont(9);
  foot.textColor = new Color("#93c5fd");
  w.url = "https://bebrablade-hue.github.io/3456789/german/#word=" + selectedIndex;
}
Script.setWidget(w);
Script.complete();
