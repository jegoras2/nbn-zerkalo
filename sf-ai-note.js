// Пометка для страниц, где Иной Разум создаёт результат (Акт ЕС об ИР, ст. 50): человек должен знать, что это сделал ИР.
(() => {
  if (window.__sfAiNote || window.top !== window) return; window.__sfAiNote = 1;
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en");
  const p = document.createElement("p");
  p.className = "sf-ai-note";
  p.style.cssText = "margin:18px auto 28px;max-width:760px;padding:0 max(16px,env(safe-area-inset-right,0px)) 0 max(16px,env(safe-area-inset-left,0px));text-align:center;font:13px/1.5 system-ui,sans-serif;opacity:.8;color:inherit";
  p.innerHTML = EN
    ? "🤖 The result is prepared by artificial intelligence and may contain mistakes. <a href=\"/nbn-zerkalo/transparency/\" style=\"color:inherit;text-decoration:underline\">How we use AI</a>"
    : "🤖 Результат подготовлен Иным Разумом (ИИ) и может содержать ошибки. <a href=\"/nbn-zerkalo/transparency/\" style=\"color:inherit;text-decoration:underline\">Как мы используем ИР (ИИ)</a>";
  document.body.appendChild(p);
})();
