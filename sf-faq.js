(function(){ if (window.__sfFaq) return; window.__sfFaq = 1;
// «Частые вопросы» на странице: общие вопросы + вопросы именно этого раздела (sf-faq.json).
var p = location.pathname.replace(/index\.html$/, ""); if (p.slice(-1) !== "/") p += "/";
if (p === "/" || p === "/pult/") return;
function run(data){
  if (document.getElementById("sf-faq") || document.querySelector('meta[name="sf-faq"][content="off"]')) return;
  if (document.body.innerText.length < 400) return;
  var items = (data[p] || []).concat(data["default"] || []); if (!items.length) return;
  var css = document.createElement("style");
  css.textContent = "#sf-faq{box-sizing:border-box;max-width:860px;margin:32px auto 8px;padding:0 16px;font:15px/1.55 system-ui,-apple-system,sans-serif;color:inherit}#sf-faq h2{margin:0 0 10px;font-size:20px}#sf-faq details{border:1px solid rgba(128,128,128,.4);background:rgba(128,128,128,.1);border-radius:12px;margin:8px 0;padding:0}#sf-faq summary{cursor:pointer;list-style:none;padding:12px 14px 12px 38px;font-weight:700;position:relative}#sf-faq summary::-webkit-details-marker{display:none}#sf-faq summary::before{content:'▸';position:absolute;left:14px;top:12px;color:#d9b25a;transition:transform .15s}#sf-faq details[open] summary::before{transform:rotate(90deg)}#sf-faq details[open]{border-color:#d9b25a}#sf-faq p{margin:0;padding:0 14px 14px 38px;opacity:.9}";
  var box = document.createElement("section"); box.id = "sf-faq"; box.setAttribute("aria-label", "Частые вопросы");
  var h = document.createElement("h2"); h.textContent = "Частые вопросы"; box.appendChild(h);
  items.forEach(function(q){
    var d = document.createElement("details"), s = document.createElement("summary"), a = document.createElement("p");
    s.textContent = q[0]; a.textContent = q[1]; d.appendChild(s); d.appendChild(a); box.appendChild(d);
  });
  var ld = document.createElement("script"); ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":items.map(function(q){return {"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}})});
  document.head.appendChild(css); document.head.appendChild(ld);
  var req = document.querySelector(".sf-req"); req ? req.parentNode.insertBefore(box, req) : document.body.appendChild(box);
}
function go(){ fetch("/nbn-zerkalo/sf-faq.json?v=1").then(function(r){return r.json()}).then(run).catch(function(){}); }
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", go) : go();
})();
