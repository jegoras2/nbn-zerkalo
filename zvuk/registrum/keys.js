// Раскладка клавиш пульта Registrum: одна таблица на пульт и на печатные наклейки.
// code — физическая клавиша (работает при любой раскладке: русской, английской), cap — буква на клавише,
// w — слово на наклейке, n — крупный знак или номер, sub — что делает, cls — цвет, wd — ширина наклейки (1 = квадрат).
window.RKEYS = (() => {
  const K = [];
  const add = (code, cap, w, n, sub, cls, wd) => K.push({ code, cap, w, n, sub, cls, wd: wd || 1 });
  const rec = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8"];
  const mute = ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI"];
  const solo = ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK"];
  const eq = ["KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Comma"];
  const capOf = (c) => (c.startsWith("Key") ? c.slice(3) : c.startsWith("Digit") ? c.slice(5) : c === "Comma" ? "," : c);
  for (let i = 0; i < 8; i++) {
    add(rec[i], capOf(rec[i]), "REC", String(i + 1), "выбрать дорожку " + (i + 1) + " для записи", "rec");
    add(mute[i], capOf(mute[i]), "MUTE", String(i + 1), "выключить звук дорожки " + (i + 1), "mute");
    add(solo[i], capOf(solo[i]), "SOLO", String(i + 1), "слушать только дорожку " + (i + 1), "solo");
    add(eq[i], capOf(eq[i]), "EQ", String(i + 1), "срезать гул на дорожке " + (i + 1), "eq");
  }
  add("Enter", "Enter", "REC", "●", "начать и закончить запись", "rec", 1.7);
  add("Space", "Пробел", "PLAY · STOP", "▶ ■", "играть и пауза", "play", 4.3);
  add("Escape", "Esc", "STOP", "■", "остановить", "stop");
  add("Home", "Home", "НАЧАЛО", "⏮", "перейти в начало", "nav");
  add("ArrowLeft", "←", "−5 с", "⏪", "назад на 5 секунд (с Shift: дорожка влево)", "nav");
  add("ArrowRight", "→", "+5 с", "⏩", "вперёд на 5 секунд (с Shift: дорожка вправо)", "nav");
  add("ArrowUp", "↑", "ГРОМКО", "▲", "громче выбранная дорожка (с Shift: GAIN выше)", "nav");
  add("ArrowDown", "↓", "ТИШЕ", "▼", "тише выбранная дорожка (с Shift: GAIN ниже)", "nav");
  add("KeyO", "O", "MARK", "⚑", "поставить или убрать метку", "mk");
  add("KeyP", "P", "CUE", "▸", "к следующей метке", "mk");
  add("KeyL", "L", "LOOP", "⟲", "повтор", "mk");
  add("Semicolon", ";", "CLICK", "⏱", "метроном", "tool");
  add("Period", ".", "MIC", "🎤", "включить микрофон", "tool");
  add("Slash", "/", "MON", "🎧", "слышать себя", "tool");
  add("BracketLeft", "[", "MASTER", "−", "общий уровень тише", "tool");
  add("BracketRight", "]", "MASTER", "+", "общий уровень громче", "tool");
  add("Minus", "-", "TONE", "−", "звук глуше", "tool");
  add("Equal", "=", "TONE", "+", "звук ярче", "tool");
  add("Backslash", "\\", "WAV", "💾", "сохранить файл", "tool");
  add("Delete", "Del", "СТЕРЕТЬ", "✕", "стереть выбранную дорожку", "stop");
  add("ShiftLeft", "Shift", "SHIFT", "GAIN·PAN", "с ↑↓ меняет GAIN, с ←→ двигает дорожку", "nav", 2);
  add("ShiftRight", "Shift", "SHIFT", "GAIN·PAN", "с ↑↓ меняет GAIN, с ←→ двигает дорожку", "nav", 2);
  const by = {};
  K.forEach((k) => (by[k.code] = k));
  return { list: K, by, capOf };
})();
