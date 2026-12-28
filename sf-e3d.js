// Studio Factura: наши объёмные 3D-значки вместо системных эмодзи (набор растёт: img/e3d).
(() => {
  const MAP = {"🗣":"1f5e3","🔊":"1f50a","🎧":"1f3a7","🎼":"1f3bc","🎻":"1f3bb","🎶":"1f3b6","🎤":"1f3a4","🎵":"1f3b5","🎙":"1f399-fe0f","🎬":"1f3ac","📺":"1f4fa","📻":"1f4fb","💡":"1f4a1","🌐":"1f310","🛡":"1f6e1-fe0f","✍":"270d-fe0f","🏛":"1f3db-fe0f","🏡":"1f3e1","🛠":"1f6e0-fe0f","👨":"1f468","👩":"1f469","🤖":"1f916","🌙":"1f319","⚙":"2699-fe0f","🗑":"1f5d1-fe0f","🖼":"1f5bc-fe0f","🕯":"1f56f-fe0f","🎨":"1f3a8","✂":"2702-fe0f","🧠":"1f9e0","🚀":"1f680","📍":"1f4cd","😊":"1f60a","🏠":"1f3e0","🖨":"1f5a8-fe0f","✈":"2708-fe0f","☀":"2600-fe0f","🪨":"1faa8","⏳":"23f3","⌛":"231b","📜":"1f4dc","📤":"1f4e4","⚖":"2696-fe0f","🤝":"1f91d","🙏":"1f64f","🔗":"1f517","🐾":"1f43e","👫":"1f46b","💾":"1f4be","💧":"1f4a7","📦":"1f4e6","👧":"1f467","⚽":"26bd","📋":"1f4cb","♟":"265f-fe0f","🧊":"1f9ca","💃":"1f483","📅":"1f4c5","🌿":"1f33f","🌱":"1f331","🚕":"1f695","📱":"1f4f1","🍎":"1f34e","🌳":"1f333","🕊":"1f54a-fe0f","🔑":"1f511","🤲":"1f932","❓":"2753","📞":"1f4de"};
  const re = new RegExp("(?<!\\u200D)(" + Object.keys(MAP).join("|") + ")\\uFE0F?(?!\\u200D)", "g");
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT|TITLE|NOSCRIPT|SVG|CANVAS|CODE|PRE)$/;
  const css = document.createElement("style");
  css.textContent = ".e3d{display:inline-block;width:1.2em;height:1.2em;overflow:hidden;text-indent:-9em;white-space:nowrap;color:transparent!important;text-shadow:none!important;background-repeat:no-repeat;background-position:center;background-size:contain;vertical-align:-.22em;line-height:1;font-style:normal}";
  (document.head || document.documentElement).appendChild(css);
  function walk(root) {
    if (!root || !document.body) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue || !re.test(n.nodeValue)) { re.lastIndex = 0; return NodeFilter.FILTER_REJECT; }
        re.lastIndex = 0;
        for (let p = n.parentNode; p && p !== document.body; p = p.parentNode) {
          if (p.nodeType !== 1) continue;
          if (SKIP.test(p.nodeName.toUpperCase()) || p.isContentEditable || (p.classList && p.classList.contains("e3d"))) return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const list = []; while (w.nextNode()) list.push(w.currentNode);
    for (const n of list) {
      const s = n.nodeValue, frag = document.createDocumentFragment(); let last = 0, m;
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        const sp = document.createElement("span"); sp.className = "e3d"; sp.textContent = m[0];
        sp.style.backgroundImage = "url(/nbn-zerkalo/img/e3d/" + MAP[m[1]] + ".webp)"; sp.setAttribute("aria-hidden", "true");
        frag.appendChild(sp); last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      n.parentNode.replaceChild(frag, n);
    }
  }
  let t = 0;
  const run = () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => walk(document.body)); };
  const start = () => { walk(document.body); new MutationObserver(run).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
