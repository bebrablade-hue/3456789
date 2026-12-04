// Deutsch Wort des Tages — Scriptable Widget
// У Scriptable створіть новий Script і вставте цей код.
const dataURL = "https://raw.githubusercontent.com/bebrablade-hue/3456789/main/german/words.json";
let words = [];
try {
  const request = new Request(dataURL);
  request.timeoutInterval = 15;
  words = await request.loadJSON();
} catch (error) {
  words = [];
}
const widget = new ListWidget();
widget.backgroundColor = new Color("#142d4e");
widget.setPadding(14, 16, 14, 16);
if (!Array.isArray(words) || words.length === 0) {
  const title = widget.addText("Deutsch 🇩🇪");
  title.textColor = Color.white();
  title.font = Font.boldSystemFont(16);
  widget.addSpacer(6);
  const msg = widget.addText("Не вдалося завантажити слова. Перевір інтернет.");
  msg.textColor = Color.white();
  msg.font = Font.systemFont(12);
} else {
  const day = Math.floor(Date.now() / 86400000);
  const item = words[((day % words.length) + words.length) % words.length];
  const heading = widget.addText("🇩🇪 DEUTSCH • СЛОВО ДНЯ");
  heading.font = Font.boldSystemFont(10);
  heading.textColor = new Color("#bfdbfe");
  widget.addSpacer(8);
  const german = widget.addText(item.de);
  german.font = Font.boldSystemFont(23);
  german.textColor = Color.white();
  german.minimumScaleFactor = 0.7;
  german.lineLimit = 2;
  widget.addSpacer(5);
  const ukrainian = widget.addText(item.uk);
  ukrainian.font = Font.systemFont(16);
  ukrainian.textColor = new Color("#dbeafe");
  ukrainian.minimumScaleFactor = 0.7;
  widget.addSpacer();
  const footer = widget.addText("Вивчай німецьку щодня");
  footer.font = Font.systemFont(9);
  footer.textColor = new Color("#93c5fd");
  widget.url = "https://bebrablade-hue.github.io/3456789/german/";
}
Script.setWidget(widget);
Script.complete();
