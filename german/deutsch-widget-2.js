// Независимый второй виджет немецкого слова — Scriptable
// Работает отдельно от скрипта Deutsch, но синхронизируется с тем же сайтом через Supabase.

const WORDS_URL = "https://raw.githubusercontent.com/bebrablade-hue/3456789/main/german/words.json";
const SUPABASE_URL = "https://tonjbvggmxrqvsmtffrz.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvbmpidmdnbXhycXZzbXRmZnJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MTY4MzksImV4cCI6MjExMTk5MjgzOX0.IfAm_lCAwaTD0K1-vIVFYaph50JZwyUOdCHH1kvApt0";

const widget = new ListWidget();
widget.backgroundColor = new Color("#142d4e");
widget.setPadding(14, 16, 14, 16);

// Просим iOS обновить виджет не раньше чем через 30 минут.
// Точное время обновления всё равно выбирает iOS.
widget.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);

let words = [];
let selectedIndex = 0;
let syncStatus = "Синхронизация";

try {
  const wordsRequest = new Request(WORDS_URL);
  wordsRequest.timeoutInterval = 20;
  words = await wordsRequest.loadJSON();

  if (!Array.isArray(words) || words.length === 0) {
    throw new Error("Словарь пуст");
  }

  // Запасной вариант — слово дня, если облако временно недоступно.
  const today = Math.floor(Date.now() / 86400000);
  selectedIndex = ((today % words.length) + words.length) % words.length;

  try {
    const syncRequest = new Request(
      SUPABASE_URL + "/rest/v1/deutsch_sync_2?id=eq.1&select=word_index"
    );
    syncRequest.headers = {
      "apikey": SUPABASE_KEY,
      "Authorization": "Bearer " + SUPABASE_KEY
    };
    syncRequest.timeoutInterval = 15;

    const shared = await syncRequest.loadJSON();

    if (
      Array.isArray(shared) &&
      shared.length > 0 &&
      Number.isInteger(shared[0].word_index) &&
      shared[0].word_index >= 0 &&
      shared[0].word_index < words.length
    ) {
      selectedIndex = shared[0].word_index;
      syncStatus = "Синхронизировано";
    } else {
      syncStatus = "Слово дня";
    }
  } catch (error) {
    syncStatus = "Нет связи с облаком";
    console.log("Supabase: " + error);
  }

  const item = words[selectedIndex];

  const heading = widget.addText("🇩🇪 НЕМЕЦКОЕ СЛОВО");
  heading.font = Font.boldSystemFont(10);
  heading.textColor = new Color("#bfdbfe");

  widget.addSpacer(8);

  const german = widget.addText(item.de);
  german.font = Font.boldSystemFont(22);
  german.textColor = Color.white();
  german.minimumScaleFactor = 0.7;
  german.lineLimit = 2;

  widget.addSpacer(5);

  const russian = widget.addText(item.ru);
  russian.font = Font.systemFont(16);
  russian.textColor = new Color("#dbeafe");
  russian.minimumScaleFactor = 0.7;
  russian.lineLimit = 2;

  widget.addSpacer(7);

  const level = widget.addText("Уровень " + item.level);
  level.font = Font.systemFont(10);
  level.textColor = new Color("#93c5fd");

  widget.addSpacer();

  const status = widget.addText(syncStatus);
  status.font = Font.systemFont(9);
  status.textColor = new Color("#93c5fd");

  widget.url = "https://bebrablade-hue.github.io/3456789/german/#word=" + selectedIndex;

} catch (error) {
  const title = widget.addText("Немецкий 🇩🇪");
  title.font = Font.boldSystemFont(16);
  title.textColor = Color.white();

  widget.addSpacer(8);

  const message = widget.addText("Не удалось загрузить словарь. Проверь интернет и запусти скрипт ещё раз.");
  message.font = Font.systemFont(12);
  message.textColor = Color.white();
  message.lineLimit = 4;

  console.log("Widget error: " + error);
}

Script.setWidget(widget);
Script.complete();
