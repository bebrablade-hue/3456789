// Немецкое слово дня A2–B1 — виджет Scriptable
const dataURL = "https://raw.githubusercontent.com/bebrablade-hue/3456789/main/german/words.json";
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
  const selectedIndex = ((day % words.length) + words.length) % words.length;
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
