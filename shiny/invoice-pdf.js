// Фактура в PDF прямо на телефоне (jsPDF + шрифт DejaVu Sans с литовскими, польскими и русскими буквами).
// Сумма прописью — по-литовски («Suma žodžiais»). Маржинальная схема: «Maržos apmokestinimo schema. Naudotos prekės»
// (VMI, PVM įstatymo 106–110 str.) — PVM в такой фактуре отдельно не выделяется.
window.ShinyInvoice = (() => {
  const DOC = {
    lt: { pvm: "PVM SĄSKAITA FAKTŪRA", simple: "SĄSKAITA FAKTŪRA", margin: "SĄSKAITA FAKTŪRA", no: "Serija ir Nr.", date: "Data", due: "Apmokėti iki",
      seller: "Pardavėjas", buyer: "Pirkėjas", code: "Įmonės kodas", vat: "PVM mokėtojo kodas", addr: "Adresas", tel: "Tel.", email: "El. paštas", bank: "Bankas", iban: "Sąskaita (IBAN)",
      n: "Nr.", name: "Pavadinimas", qty: "Kiekis", unit: "Mato vnt.", price: "Kaina", priceNet: "Kaina be PVM", sum: "Suma", sumNet: "Suma be PVM",
      net: "Suma be PVM", vatSum: "PVM", total: "Iš viso mokėti", words: "Suma žodžiais", pay: "Apmokėjimo būdas", cash: "grynaisiais", card: "kortele", transfer: "pavedimu",
      issued: "Sąskaitą išrašė", received: "Sąskaitą gavo", sign: "(vardas, pavardė, parašas)", note: "Pastaba", cancelled: "ANULIUOTA", person: "Fizinis asmuo",
      margin: "Maržos apmokestinimo schema. Naudotos prekės" },
    ru: { pvm: "СЧЁТ-ФАКТУРА (PVM)", simple: "СЧЁТ-ФАКТУРА", margin: "СЧЁТ-ФАКТУРА", no: "Серия и №", date: "Дата", due: "Оплатить до",
      seller: "Продавец", buyer: "Покупатель", code: "Код предприятия", vat: "Код плательщика НДС", addr: "Адрес", tel: "Тел.", email: "E-mail", bank: "Банк", iban: "Счёт (IBAN)",
      n: "№", name: "Наименование", qty: "Кол-во", unit: "Ед.", price: "Цена", priceNet: "Цена без НДС", sum: "Сумма", sumNet: "Сумма без НДС",
      net: "Сумма без НДС", vatSum: "НДС", total: "Итого к оплате", words: "Сумма прописью", pay: "Способ оплаты", cash: "наличными", card: "картой", transfer: "переводом",
      issued: "Выписал(а)", received: "Получил(а)", sign: "(имя, фамилия, подпись)", note: "Примечание", cancelled: "АННУЛИРОВАНА", person: "Физическое лицо",
      margin: "Маржинальная схема налогообложения. Б/у товары" },
    pl: { pvm: "FAKTURA VAT", simple: "FAKTURA", margin: "FAKTURA", no: "Seria i nr", date: "Data", due: "Termin płatności",
      seller: "Sprzedawca", buyer: "Nabywca", code: "Kod firmy", vat: "Nr VAT (PVM)", addr: "Adres", tel: "Tel.", email: "E-mail", bank: "Bank", iban: "Konto (IBAN)",
      n: "Lp.", name: "Nazwa", qty: "Ilość", unit: "J.m.", price: "Cena", priceNet: "Cena netto", sum: "Wartość", sumNet: "Wartość netto",
      net: "Razem netto", vatSum: "VAT", total: "Do zapłaty", words: "Słownie (LT)", pay: "Sposób płatności", cash: "gotówka", card: "karta", transfer: "przelew",
      issued: "Wystawił(a)", received: "Odebrał(a)", sign: "(imię, nazwisko, podpis)", note: "Uwagi", cancelled: "ANULOWANA", person: "Osoba fizyczna",
      margin: "Procedura marży — towary używane" },
    en: { pvm: "VAT INVOICE", simple: "INVOICE", margin: "INVOICE", no: "Series and No.", date: "Date", due: "Due date",
      seller: "Seller", buyer: "Buyer", code: "Company code", vat: "VAT number", addr: "Address", tel: "Phone", email: "E-mail", bank: "Bank", iban: "Account (IBAN)",
      n: "No.", name: "Description", qty: "Qty", unit: "Unit", price: "Price", priceNet: "Price excl. VAT", sum: "Amount", sumNet: "Amount excl. VAT",
      net: "Total excl. VAT", vatSum: "VAT", total: "Total due", words: "Amount in words (LT)", pay: "Payment method", cash: "cash", card: "card", transfer: "bank transfer",
      issued: "Issued by", received: "Received by", sign: "(name, surname, signature)", note: "Note", cancelled: "CANCELLED", person: "Private person",
      margin: "Margin scheme — second-hand goods" },
  };

  // ---------- сумма прописью по-литовски ----------
  const ONES = ["", "vienas", "du", "trys", "keturi", "penki", "šeši", "septyni", "aštuoni", "devyni"];
  const TEENS = ["dešimt", "vienuolika", "dvylika", "trylika", "keturiolika", "penkiolika", "šešiolika", "septyniolika", "aštuoniolika", "devyniolika"];
  const TENS = ["", "", "dvidešimt", "trisdešimt", "keturiasdešimt", "penkiasdešimt", "šešiasdešimt", "septyniasdešimt", "aštuoniasdešimt", "devyniasdešimt"];
  function under1000(n) {
    const w = [], h = Math.floor(n / 100), r = n % 100;
    if (h) w.push(h === 1 ? "šimtas" : ONES[h] + " šimtai");
    if (r >= 10 && r < 20) w.push(TEENS[r - 10]);
    else { if (r >= 20) w.push(TENS[Math.floor(r / 10)]); if (r % 10) w.push(ONES[r % 10]); }
    return w.join(" ");
  }
  // форма слова: 1 (кроме 11) — ед., 2–9 (кроме 12–19) — мн., 0 и 10–20 — родит. мн.
  function form(n, one, few, many) { const t = n % 100, u = n % 10; if (t >= 10 && t < 20) return many; if (u === 1) return one; if (u === 0) return many; return few; }
  function ltWords(amount) {
    const cents = Math.round(amount * 100) % 100, e = Math.floor(Math.round(amount * 100) / 100);
    const parts = [];
    const mil = Math.floor(e / 1e6), th = Math.floor((e % 1e6) / 1000), rest = e % 1000;
    if (mil) parts.push(under1000(mil) + " " + form(mil, "milijonas", "milijonai", "milijonų"));
    if (th) parts.push((th === 1 ? "" : under1000(th) + " ") + form(th, "tūkstantis", "tūkstančiai", "tūkstančių"));
    if (rest) parts.push(under1000(rest));
    let s = parts.join(" ").trim() || "nulis";
    s = s.charAt(0).toUpperCase() + s.slice(1) + " " + form(e, "euras", "eurai", "eurų");
    return s + " " + String(cents).padStart(2, "0") + " ct";
  }

  let fontsReady = null;
  async function b64(url) {
    const buf = await (await fetch(url)).arrayBuffer(); let s = ""; const u = new Uint8Array(buf);
    for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return btoa(s);
  }
  async function loadAssets() {
    if (!fontsReady) fontsReady = Promise.all([b64("/nbn-zerkalo/shiny/lib/DejaVuSans.ttf"), b64("/nbn-zerkalo/shiny/lib/DejaVuSans-Bold.ttf"),
      fetch("/nbn-zerkalo/shiny/rimal-invoice.png").then((r) => r.blob()).then((bl) => new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(bl); })).catch(() => null)]);
    return fontsReady;
  }

  const money = (n) => (Math.round(n * 100) / 100).toFixed(2).replace(".", ",") + " €";
  const fmtD = (ms) => { if (!ms) return ""; const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  /** inv — запись фактуры с сервера (buyer/seller/lines — JSON-строки или объекты). Возвращает jsPDF. */
  async function build(inv, shopName) {
    const [reg, bold, logo] = await loadAssets();
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    doc.addFileToVFS("DejaVu.ttf", reg); doc.addFont("DejaVu.ttf", "DejaVu", "normal");
    doc.addFileToVFS("DejaVuB.ttf", bold); doc.addFont("DejaVuB.ttf", "DejaVu", "bold");
    const J = (x) => (typeof x === "string" ? JSON.parse(x || "{}") : x || {});
    const buyer = J(inv.buyer), seller = J(inv.seller), lines = typeof inv.lines === "string" ? JSON.parse(inv.lines) : inv.lines;
    const lang = inv.lang || "lt", two = !!inv.bilingual && lang !== "lt";
    const L = (k) => (two ? `${DOC.lt[k]} / ${DOC[lang][k]}` : DOC[lang][k]);
    const pvm = inv.mode === "pvm", rate = Number(inv.vat_rate) || 0;
    const W = 210, M = 14; let y = 14;
    doc.setFont("DejaVu", "normal");
    if (logo) doc.addImage(logo, "PNG", M, y, 22, 22);
    doc.setFont("DejaVu", "bold"); doc.setFontSize(16);
    const tk = inv.mode === "pvm" ? "pvm" : "simple"; // маржинальная фактура — обычная «Sąskaita faktūra» с пометкой внизу
    doc.text(two ? `${DOC.lt[tk]} / ${DOC[lang][tk]}` : DOC[lang][tk], W - M, y + 7, { align: "right", maxWidth: 140 });
    doc.setFont("DejaVu", "normal"); doc.setFontSize(10);
    doc.text(`${L("no")}: ${inv.number}`, W - M, y + 15, { align: "right" });
    doc.text(`${L("date")}: ${fmtD(inv.date)}${inv.due ? `    ${L("due")}: ${fmtD(inv.due)}` : ""}`, W - M, y + 21, { align: "right" });
    if (inv.cancelled_at) { doc.setTextColor(200, 0, 0); doc.setFont("DejaVu", "bold"); doc.setFontSize(28); doc.text(DOC.lt.cancelled + (two ? " / " + DOC[lang].cancelled : ""), W / 2, 150, { align: "center", angle: 20 }); doc.setTextColor(0); doc.setFont("DejaVu", "normal"); doc.setFontSize(10); }
    y += 32;
    // стороны
    const col = (x, title, rows) => {
      let yy = y; doc.setFont("DejaVu", "bold"); doc.setFontSize(10); doc.text(title, x, yy); yy += 5; doc.setFont("DejaVu", "normal"); doc.setFontSize(9);
      for (const r of rows.filter(Boolean)) { const t = doc.splitTextToSize(r, 86); doc.text(t, x, yy); yy += 4.4 * t.length; }
      return yy;
    };
    const sRows = [seller.firm, seller.code && `${L("code")}: ${seller.code}`, seller.vat_code && `${L("vat")}: ${seller.vat_code}`, seller.address && `${L("addr")}: ${seller.address}`,
      seller.phone && `${L("tel")}: ${seller.phone}`, seller.email && `${L("email")}: ${seller.email}`, seller.bank && `${L("bank")}: ${seller.bank}`, seller.iban && `${L("iban")}: ${seller.iban}`];
    const bName = buyer.type === "company" ? buyer.company : [buyer.first, buyer.last].filter(Boolean).join(" ");
    const bRows = [bName, buyer.type === "company" ? buyer.code && `${L("code")}: ${buyer.code}` : L("person"), buyer.vat_code && `${L("vat")}: ${buyer.vat_code}`,
      buyer.type === "company" && (buyer.first || buyer.last) ? [buyer.first, buyer.last].filter(Boolean).join(" ") : "",
      buyer.address && `${L("addr")}: ${buyer.address}`, buyer.phone && `${L("tel")}: ${buyer.phone}`, buyer.email && `${L("email")}: ${buyer.email}`];
    y = Math.max(col(M, L("seller"), sRows), col(W / 2 + 2, L("buyer"), bRows)) + 6;
    // строки
    const cols = pvm ? [["n", 9], ["name", 79], ["qty", 15], ["unit", 15], ["priceNet", 26], ["sumNet", 38]] : [["n", 9], ["name", 91], ["qty", 15], ["unit", 15], ["price", 25], ["sum", 27]];
    const xs = []; let x = M; for (const [, w] of cols) { xs.push(x); x += w; }
    doc.setFont("DejaVu", "bold"); doc.setFontSize(7.5);
    const heads = cols.map(([k, w]) => (two ? [DOC.lt[k], DOC[lang][k]] : [DOC[lang][k] || DOC.lt[k]]).flatMap((h) => doc.splitTextToSize(h, w - 2)));
    const hh = Math.max(...heads.map((h) => h.length)) * 3.4 + 3;
    doc.setFillColor(232, 220, 200); doc.rect(M, y - 4.5, W - 2 * M, hh, "F");
    heads.forEach((h, i) => doc.text(h, i >= 2 ? xs[i] + cols[i][1] - 1.5 : xs[i] + 1, y, { align: i >= 2 ? "right" : "left" }));
    y += hh + 1; doc.setFont("DejaVu", "normal"); doc.setFontSize(9);
    const k = pvm ? 1 + rate / 100 : 1;
    lines.forEach((l, i) => {
      const name = doc.splitTextToSize(l.name, cols[1][1] - 2), pNet = l.price / k, sNet = (l.qty * l.price) / k;
      const vals = [String(i + 1), name, String(l.qty).replace(".", ","), l.unit, money(pNet), money(sNet)];
      vals.forEach((v, j) => doc.text(v, j >= 2 ? xs[j] + cols[j][1] - 1.5 : xs[j] + 1, y, { align: j >= 2 ? "right" : "left" }));
      y += Math.max(1, name.length) * 4.4 + 1.5;
      doc.setDrawColor(210); doc.line(M, y - 3, W - M, y - 3);
      if (y > 250) { doc.addPage(); y = 20; }
    });
    // итоги
    y += 3; const tx = W - M, lx = W - M - (two ? 110 : 80);
    const tot = (label, val, b) => { doc.setFont("DejaVu", b ? "bold" : "normal"); doc.setFontSize(b ? 11 : 10); doc.text(label, lx, y); doc.text(val, tx, y, { align: "right" }); y += 6; };
    if (pvm) { tot(L("net"), money(inv.net)); tot(`${L("vatSum")} ${String(rate).replace(".", ",")} %`, money(inv.vat)); }
    tot(L("total"), money(inv.total), true);
    doc.setFont("DejaVu", "normal"); doc.setFontSize(9);
    y += 2; doc.text(doc.splitTextToSize(`${DOC.lt.words}${two ? " / " + DOC[lang].words.replace(" (LT)", "") : ""}: ${ltWords(inv.total)}`, W - 2 * M), M, y); y += 9;
    doc.text(`${L("pay")}: ${two ? `${DOC.lt[inv.pay]} / ${DOC[lang][inv.pay]}` : DOC[lang][inv.pay] || inv.pay}`, M, y); y += 7;
    if (inv.mode === "margin") { doc.setFont("DejaVu", "bold"); doc.text(DOC.lt.margin + (lang !== "lt" ? ` (${DOC[lang].margin})` : ""), M, y, { maxWidth: W - 2 * M }); doc.setFont("DejaVu", "normal"); y += 8; }
    if (inv.note) { const t = doc.splitTextToSize(`${L("note")}: ${inv.note}`, W - 2 * M); doc.text(t, M, y); y += t.length * 4.4 + 3; }
    // подписи
    y = Math.max(y + 10, 245);
    doc.line(M, y, M + 75, y); doc.line(W - M - 75, y, W - M, y);
    doc.setFontSize(8);
    doc.text(`${L("issued")}${inv.issuer ? ": " + inv.issuer : ""}`, M, y + 4); doc.text(DOC[lang].sign, M, y + 8);
    doc.text(L("received"), W - M - 75, y + 4); doc.text(DOC[lang].sign, W - M - 75, y + 8);
    doc.setTextColor(120); doc.text(`${shopName || seller.firm || ""} · ${inv.number}`, W / 2, 290, { align: "center" }); doc.setTextColor(0);
    return doc;
  }

  return { build, ltWords, DOC, fmtD };
})();
