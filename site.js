/* Kur sūtīt pieteikumu. Tukšs = atveras apmeklētāja e-pasts ar gatavu vēstuli uz info@virte.lv.
   Ieliec formas adresi (piem., Formspree vai savs serveris), un pieteikumi nāks pa tiešo. */
const ENDPOINT = "";
const MAIL = "info@virte.lv", SHOP = "https://veikals.virte.lv/products/";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
/* teksti kalkulatoriem un formai katrā valodā; lapu teksti ir src/valodas.txt */
const T = {
  lv: { loc: "lv-LV", ppl: n => n % 10 === 1 && n % 100 !== 11 ? "cilvēks" : "cilvēki", pc: "gab.", big: "Vairāk nekā 20 cilvēkiem", bigP: "Tādu iekārtu izgatavojam pēc aprēķina. Piezvani vai atsūti pieteikumu.", bigB: "Pieprasīt aprēķinu", bio: "Bioloģiskā iekārta", sep: "Septiķis", req: "Pēc pieprasījuma", cap: (n, q) => `Līdz ${n} cilvēkiem, ${q} litri dienā`, hgt: "augstums", len: "garums", wgt: "svars", kit: "Komplekts ar infiltrācijas lauka daļām:", inc: ", piegāde iekļauta", ask: "Pieprasīt šo", buy: "Pirkt e-veikalā", see: "Skatīt e-veikalā", max: "Tas ir šī modeļa maksimums. Ja būs viesi, jautā par nākamo izmēru. ", n1: "Cena ar PVN. Pirms pirkuma izvēli pārbauda VIRTE konsultants.",
    cel: { slipa: "Pagrabs ar slīpu ieeju", taisna: "Pagrabs ar taisnu ieeju", vertikala: "Pagrabs ar vertikālu ieeju" }, one: "viensienu", two: "dubultsienu", plus: "papildus", abt: "orientējoši", n2: "Orientējoša cena ar PVN, bez piegādes. Gala cenu un termiņu saskaņo VIRTE konsultants.",
    pon: "Pontons", st: "taisni gali", sl: "slīps gals", each: (n, p) => `${n} gab. pa ${p}`, single: "Cena par vienu pontonu", n3: "Cena ar PVN, bez klāja un piegādes. Cik pontonu vajag laipai vai mājai, aprēķina VIRTE konsultants.",
    f: ["Vārds", "Tālrunis", "Interesē", "Pieteikums"], ok: "Paldies, pieteikums saņemts", okP: "Piezvanīsim uz norādīto numuru.", no: "Neizdevās nosūtīt", noP: "Lūdzu, piezvani", rdy: "Vēstule ir gatava", rdyP: `Nospied "Sūtīt" savā e-pasta programmā. Ja tā neatvērās, nokopē tekstu un sūti uz ${MAIL} vai piezvani.`, cp: "Kopēt tekstu", cpd: "Nokopēts", call: "Zvani 29 620 679" },
  en: { loc: "en-IE", ppl: n => n === 1 ? "person" : "people", pc: "pcs", big: "For more than 20 people", bigP: "We build a system this size to a calculation. Call us or send an enquiry.", bigB: "Request a calculation", bio: "Biological treatment plant", sep: "Septic tank", req: "On request", cap: (n, q) => `Up to ${n} people, ${q} litres a day`, hgt: "height", len: "length", wgt: "weight", kit: "Kit with drain field parts:", inc: ", delivery in Latvia included", ask: "Request this one", buy: "Buy in the online shop", see: "See in the online shop", max: "This is the most this model can take. If you often have guests, ask about the next size. ", n1: "Price incl. Latvian VAT. A VIRTE consultant checks the choice before you buy.",
    cel: { slipa: "Cellar with sloped entrance", taisna: "Cellar with direct entrance", vertikala: "Cellar with vertical entrance" }, one: "single wall", two: "double wall", plus: "extras", abt: "approx.", n2: "Approximate price incl. Latvian VAT, without delivery. A VIRTE consultant confirms the final price and date.",
    pon: "Pontoon", st: "straight ends", sl: "one sloped end", each: (n, p) => `${n} pcs at ${p}`, single: "Price for one pontoon", n3: "Price incl. Latvian VAT, without decking and delivery. A VIRTE consultant works out how many pontoons your walkway or house needs.",
    f: ["Name", "Phone", "Interested in", "Enquiry"], ok: "Thank you, we have your enquiry", okP: "We will call the number you gave.", no: "Sending failed", noP: "Please call", rdy: "Your e-mail is ready", rdyP: `Press Send in your e-mail app. If it did not open, copy the text and send it to ${MAIL}, or call us.`, cp: "Copy text", cpd: "Copied", call: "Call +371 29 620 679" },
  de: { loc: "de-DE", ppl: n => n === 1 ? "Person" : "Personen", pc: "Stk.", big: "Für mehr als 20 Personen", bigP: "Eine Anlage dieser Größe bauen wir nach Berechnung. Rufen Sie an oder senden Sie eine Anfrage.", bigB: "Berechnung anfragen", bio: "Biologische Kläranlage", sep: "Klärgrube", req: "Auf Anfrage", cap: (n, q) => `Bis ${n} Personen, ${q} Liter pro Tag`, hgt: "Höhe", len: "Länge", wgt: "Gewicht", kit: "Set mit Teilen für die Versickerung:", inc: ", Lieferung in Lettland inklusive", ask: "Diese anfragen", buy: "Im Onlineshop kaufen", see: "Im Onlineshop ansehen", max: "Mehr Personen schafft dieses Modell nicht. Bei häufigen Gästen fragen Sie nach der nächsten Größe. ", n1: "Preis inkl. lettischer MwSt. Vor dem Kauf prüft ein VIRTE-Berater die Auswahl.",
    cel: { slipa: "Keller mit schrägem Zugang", taisna: "Keller mit direktem Zugang", vertikala: "Keller mit senkrechtem Zugang" }, one: "einwandig", two: "doppelwandig", plus: "Extras", abt: "ca.", n2: "Richtpreis inkl. lettischer MwSt., ohne Lieferung. Endpreis und Termin bestätigt ein VIRTE-Berater.",
    pon: "Ponton", st: "gerade Enden", sl: "ein schräges Ende", each: (n, p) => `${n} Stk. zu je ${p}`, single: "Preis für einen Ponton", n3: "Preis inkl. lettischer MwSt., ohne Belag und Lieferung. Wie viele Pontons Ihr Steg oder Haus braucht, berechnet ein VIRTE-Berater.",
    f: ["Name", "Telefon", "Interesse an", "Anfrage"], ok: "Danke, Ihre Anfrage ist da", okP: "Wir rufen Sie unter der angegebenen Nummer an.", no: "Senden fehlgeschlagen", noP: "Bitte rufen Sie an:", rdy: "Ihre E-Mail ist fertig", rdyP: `Klicken Sie in Ihrem E-Mail-Programm auf Senden. Falls es sich nicht geöffnet hat, kopieren Sie den Text und senden ihn an ${MAIL}, oder rufen Sie an.`, cp: "Text kopieren", cpd: "Kopiert", call: "Tel. +371 29 620 679" },
  ru: { loc: "ru-RU", ppl: n => n % 10 === 1 && n % 100 !== 11 ? "человек" : n % 10 > 1 && n % 10 < 5 && (n < 10 || n > 20) ? "человека" : "человек", pc: "шт.", big: "Больше 20 человек", bigP: "Такую установку изготовим по расчёту. Позвоните или отправьте заявку.", bigB: "Запросить расчёт", bio: "Биологическая установка", sep: "Септик", req: "По запросу", cap: (n, q) => `До ${n} человек, ${q} литров в день`, hgt: "высота", len: "длина", wgt: "вес", kit: "Комплект с деталями для поля фильтрации:", inc: ", доставка по Латвии включена", ask: "Запросить", buy: "Купить в интернет-магазине", see: "Смотреть в интернет-магазине", max: "Это максимум для этой модели. Если часто бывают гости, спросите о следующем размере. ", n1: "Цена с НДС Латвии. Перед покупкой выбор проверит консультант VIRTE.",
    cel: { slipa: "Погреб с наклонным входом", taisna: "Погреб с прямым входом", vertikala: "Погреб с вертикальным входом" }, one: "одинарная стенка", two: "двойная стенка", plus: "дополнительно", abt: "примерно", n2: "Ориентировочная цена с НДС Латвии, без доставки. Окончательную цену и срок подтвердит консультант VIRTE.",
    pon: "Понтон", st: "прямые торцы", sl: "один скошенный торец", each: (n, p) => `${n} шт. по ${p}`, single: "Цена за один понтон", n3: "Цена с НДС Латвии, без настила и доставки. Сколько понтонов нужно для мостков или дома, рассчитает консультант VIRTE.",
    f: ["Имя", "Телефон", "Интересует", "Заявка"], ok: "Спасибо, заявка получена", okP: "Мы перезвоним по указанному номеру.", no: "Не удалось отправить", noP: "Пожалуйста, позвоните:", rdy: "Письмо готово", rdyP: `Нажмите «Отправить» в своей почтовой программе. Если она не открылась, скопируйте текст и отправьте на ${MAIL} или позвоните.`, cp: "Скопировать текст", cpd: "Скопировано", call: "Тел. +371 29 620 679" },
  sv: { loc: "sv-SE", ppl: n => n === 1 ? "person" : "personer", pc: "st", big: "För fler än 20 personer", bigP: "En anläggning i den storleken bygger vi efter beräkning. Ring eller skicka en förfrågan.", bigB: "Be om en beräkning", bio: "Biologiskt avloppsreningsverk", sep: "Septiktank", req: "På förfrågan", cap: (n, q) => `Upp till ${n} personer, ${q} liter per dygn`, hgt: "höjd", len: "längd", wgt: "vikt", kit: "Paket med delar till infiltrationen:", inc: ", leverans i Lettland ingår", ask: "Fråga om denna", buy: "Köp i webbutiken", see: "Visa i webbutiken", max: "Fler personer klarar inte modellen. Har du ofta gäster, fråga om nästa storlek. ", n1: "Pris inkl. lettisk moms. En konsult på VIRTE kontrollerar valet före köp.",
    cel: { slipa: "Källare med sluttande ingång", taisna: "Källare med rak ingång", vertikala: "Källare med vertikal ingång" }, one: "enkel vägg", two: "dubbel vägg", plus: "tillval", abt: "cirka", n2: "Ungefärligt pris inkl. lettisk moms, utan leverans. En konsult på VIRTE bekräftar slutpris och leveranstid.",
    pon: "Ponton", st: "raka ändar", sl: "en sned ände", each: (n, p) => `${n} st à ${p}`, single: "Pris för en ponton", n3: "Pris inkl. lettisk moms, utan trall och leverans. En konsult på VIRTE räknar ut hur många pontoner bryggan eller huset behöver.",
    f: ["Namn", "Telefon", "Gäller", "Förfrågan"], ok: "Tack, vi har fått din förfrågan", okP: "Vi ringer upp på numret du angav.", no: "Det gick inte att skicka", noP: "Ring oss gärna:", rdy: "Mejlet är klart", rdyP: `Tryck på Skicka i ditt mejlprogram. Om det inte öppnades, kopiera texten och skicka den till ${MAIL}, eller ring.`, cp: "Kopiera texten", cpd: "Kopierat", call: "Ring +371 29 620 679" }
};
const LG = document.documentElement.lang, t = T[LG] || T.lv;
const RU = LG === "ru", U = { m: RU ? "м" : "m", kg: RU ? "кг" : "kg" };
const num = (n, o) => n.toLocaleString(t.loc, { useGrouping: "min2", ...o }).replace(/\s/g, "\u00a0");
const eur = n => { const x = num(n, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); return LG === "en" ? "€" + x : x + "\u00a0€"; };
const m = n => num(n / 1000, { maximumFractionDigits: 2 }) + "\u00a0" + U.m;

/* izvēlne */
const top_ = $(".top"), mb = $(".mb"), dd = $(".dd");
const shut = () => { top_.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); dd.open = false; };
mb.onclick = () => { const o = top_.classList.toggle("open"); mb.setAttribute("aria-expanded", o); dd.open = o; };
document.addEventListener("click", e => { if (!top_.contains(e.target)) shut(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") shut(); });

/* galvene: augšā daļa no pirmā ekrāna, ritinot kļūst par joslu */
const stick = () => top_.classList.toggle("stuck", scrollY > 24);
addEventListener("scroll", stick, { passive: true }); stick();

/* pirmais ekrāns: 1,5 s pēc ielādes bilde vienreiz pārslīd no septiķa uz pagrabu un pontonu; uzbraucot rindai, rāda tās bildi */
const H = $(".hero");
if (H) {
  const tr = $(".shots", H), li = $$(".three a", H), im = $$("img", tr); let timer, at = 0, own = false;
  const show = i => { at = i; tr.style.transform = `translateX(${-100 * i}%)`; li.forEach((a, k) => a.classList.toggle("on", k === i)); };
  const next = async () => { const g = im[at + 1]; if (!(g.complete && g.naturalWidth)) await new Promise(k => { g.onload = k; setTimeout(k, 8000); }); if (own) return; show(at + 1); if (at < im.length - 1) timer = setTimeout(next, 2600); };
  const rest = () => im.slice(1).forEach(x => { x.srcset = x.dataset.srcset; x.src = x.dataset.src; });
  addEventListener("load", rest);
  addEventListener("load", () => { timer = setTimeout(next, 1500); });
  li.forEach((a, i) => ["pointerenter", "focus"].forEach(t => a.addEventListener(t, e => { if (e.pointerType === "touch") return; own = true; clearTimeout(timer); show(i); })));
  /* telefonā: bildi velk uz sāniem vai pieskaras, lai redzētu nākamo */
  const fr = $(".fr", H); let x0 = 0, y0 = 0;
  fr.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  fr.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) return; own = true; clearTimeout(timer); show((at + (dx > 30 ? im.length - 1 : 1)) % im.length); }, { passive: true });
  show(0);
}

/* jautājumi telefonā aizvērti, datorā atvērti */
if (innerWidth < 900) $$(".qa details").forEach(d => d.open = false);

/* apakšējā josla telefonā */
if ("IntersectionObserver" in window) {
  const bar = $(".bar"), first = $("main > :first-child"), form = $("#pieteikums"), vis = new Map();
  const bo = new IntersectionObserver(es => { es.forEach(e => vis.set(e.target, e.isIntersecting)); bar.classList.toggle("on", ![...vis.values()].some(Boolean)); });
  [first, form].forEach(e => e && bo.observe(e));
}

const range = r => r.style.setProperty("--v", (r.value - r.min) / (r.max - r.min) * 100 + "%");
/* ---------- attīrīšanas iekārtas izvēle ---------- */
/* dati: virte.lv tehniskās tabulas un veikals.virte.lv cenas, 28.12.2026. */
const BIO = [
  { n: "BioVRT-3N", max: 4, q: 600, d: 1265, h: 2000, kg: 140, p: 1840, u: "biologiska-attirisanas-iekarta-biovrt-3n", kit: 2600, ku: "biovrt-3n-biologiskas-attirisanas-iekartas-iebuves-komplekts" },
  { n: "BioVRT-5N", max: 6, q: 1000, d: 1500, h: 2000, kg: 180, p: 2220, u: "biologiskas-attirisanas-iekarta-biovrt-5n", kit: 3090, ku: "biovrt-5n-biologiskas-attirisanas-iekartas-iebuves-komplekts" },
  { n: "BioVRT-7N", max: 9, q: 1600, d: 1700, h: 2200, kg: 247, p: 2940, u: "biologiska-attirisanas-iekarta-biovrt-7n" },
  { n: "BioVRT-8", max: 12, q: 1800, d: 1500, l: 2000, kg: 290, p: 4385, u: "biologiska-attirisanas-iekarta-biovrt-8" },
  { n: "BioVRT-16", max: 20, q: 3200, d: 1500, l: 3000, kg: 381, p: 5385, u: "biologiska-attirisanas-iekarta-biovrt-16" }];
const SEP = [
  { n: "VRT1000", for: "pirts", max: 4, q: 330, d: 956, l: 1500, kg: 65, p: 830, u: "kanalizacijas-septikis-vrt1000", c: 2 },
  { n: "VRT2000", for: "vasarnica", max: 4, q: 600, d: 1265, l: 1700, kg: 101, p: 1070, u: "kanalizacijas-septikis-vrt2000", kit: 1325, ku: "vrt2000-kanalizacijas-septika-iebuves-komplekts", c: 2 },
  { n: "VRT3000", max: 5, q: 1000, d: 1265, l: 2500, kg: 135, p: 1360, u: "kanalizacijas-septikis-vrt3000", kit: 1660, ku: "vrt3000-kanalizacijas-septika-iebuves-komplekts", c: 3 },
  { n: "VRT4000", max: 6, q: 1300, d: 1265, l: 3400, kg: 164, p: 1610, u: "kanalizacijas-septikis-vrt4000", kit: 1964, ku: "vrt4000-kanalizacijas-septika-iebuves-komplekts", c: 3 },
  { n: "VRT5000", max: 8, q: 1500, d: 1500, l: 3000, kg: 185, p: 1840, u: "kanalizacijas-septikis-vrt5000", c: 3 },
  { n: "VRT6500", max: 13, q: 2000, d: 1500, l: 4000, kg: 355, c: 3 },
  { n: "VRT8500", max: 18, q: 2800, d: 1500, l: 5000, kg: 530, c: 3 },
  { n: "VRT10000", max: 21, q: 3200, d: 1500, l: 6000, kg: 710, c: 3 }];
const pick = (where, n, field) => {
  if (field) return SEP.find(s => s.for === where && n <= s.max) || SEP.find(s => !s.for && n <= s.max);
  return BIO.find(b => n <= b.max);
};
const P = $("#izvele");
if (P) {
  const upd = () => {
    const f = new FormData($("form", P)), where = f.get("kur"), n = +f.get("cilveki"), field = f.get("lauks") === "ja";
    range($("[name=cilveki]", P)); $("#cv").textContent = n + " " + t.ppl(n);
    const s = pick(where, n, field), R = $(".res", P);
    if (!s) { R.innerHTML = `<h3>${t.big}</h3><p class="note">${t.bigP}</p><div class="acts"><a class="btn" href="#pieteikums" data-ask="${t.bio}, ${n} ${t.ppl(n)}">${t.bigB}</a></div>`; return; }
    const kind = field ? t.sep : t.bio;
    R.innerHTML = `<div class="nm"><h3>${kind} ${s.n}</h3><span class="pr">${s.p ? eur(s.p) : t.req}</span></div>
      <ul><li>${t.cap(s.max, num(s.q))}</li><li>Ø ${m(s.d)}, ${s.h ? t.hgt + " " + m(s.h) : t.len + " " + m(s.l)}, ${t.wgt} ${s.kg} ${U.kg}</li>${s.kit ? `<li>${t.kit} <a href="${SHOP + s.ku}">${eur(s.kit)}</a>${field ? "" : t.inc}</li>` : ""}</ul>
      <div class="acts"><a class="btn" href="#pieteikums" data-ask="${kind} ${s.n}, ${n} ${t.ppl(n)}">${t.ask}</a>${s.u ? `<a class="btn g" href="${SHOP + s.u}">${t.buy}</a>` : ""}</div>
      <p class="note">${!field && n === s.max && s.max < 20 ? t.max : ""}${t.n1}</p>`;
  };
  P.addEventListener("input", upd); $("form", P).onsubmit = e => e.preventDefault(); upd();
}

/* ---------- pagraba kalkulators ---------- */
const CEL = {
  slipa: { u: "plastmasas-pagrabs-d2000-l2000", v: [7876, 9198, 10529, 11858, 13187], d: [8229, 9707, 11194, 12679, 14162] },
  taisna: { u: "pagrabs-ar-taisno-ieeju", v: [5630, 6965, 8290, 9620, 10950], d: [5942, 7433, 8914, 10400, 11886] },
  vertikala: { u: "pagrabs-ar-vertikalu-ieeju", v: [8360, 9680, 11012, 12342, 13672], d: [8713, 10148, 11636, 13163, 14649] }
};
const C = $("#pagrabs");
if (C) {
  const upd = () => {
    const f = new FormData($("form", C)), k = CEL[f.get("ieeja")], l = +f.get("garums"), dbl = f.get("siena") === "d"; range($("[name=garums]", C)); $("#gv").textContent = l + " " + U.m;
    let sum = (dbl ? k.d : k.v)[l - 2]; const ex = [];
    $$("[data-x]", C).forEach(i => { const pr = +i.dataset.x * (i.dataset.m ? l : 1); if (i.dataset.m) i.closest("label").querySelector("b").textContent = eur(pr); if (i.checked) { sum += pr; ex.push(i.closest("label").querySelector("span").textContent.toLowerCase()); } });
    const nm = `${t.cel[f.get("ieeja")]}, ${l} ${U.m}, ${dbl ? t.two : t.one}`;
    $(".res", C).innerHTML = `<div class="nm"><h3>${nm}</h3><span class="pr">${eur(sum)}</span></div><div class="acts"><a class="btn" href="#pieteikums" data-ask="${nm}${ex.length ? `; ${t.plus}: ` + ex.join(", ") : ""}; ${t.abt} ${eur(sum)}">${t.ask}</a><a class="btn g" href="${SHOP + k.u}">${t.see}</a></div><p class="note">${t.n2}</p>`;
  };
  C.addEventListener("input", upd); $("form", C).onsubmit = e => e.preventDefault(); upd();
}

/* ---------- pontona kalkulators ---------- */
const PON = {
  "400t": { u: "copy-of-d400-pontons-pe-ar-taisniem-galiem", v: [266.2, 319.44, 412.61, 465.85, 545.71, 631.62, 705.43, 758.67, 819.17] },
  "400s": { u: "d400-pontons-pe-ar-taisniem-galiem", v: [306.2, 359.44, 452.61, 505.85, 585.71, 671.62, 745.43, 798.67, 859.13] },
  "500t": { u: "d500-pontons-pe-ar-taisniem-galiem", v: [399.3, 511.83, 658.24, 758.67, 965.58, 1024.87, 1157.97, 1243.88, 1367.3] },
  "500s": { u: "d500-pontons-pe-ar-slipu-galu", v: [479.3, 591.83, 738.24, 838.67, 1045.58, 1104.87, 1237.97, 1323.88, 1447.3] }
};
const Q = $("#pontons");
if (Q) {
  const upd = () => {
    const f = new FormData($("form", Q)), d = f.get("d"), g = f.get("gals"), l = +f.get("garums"), n = +f.get("skaits"), k = PON[d + g], one = k.v[l - 1];
    $$("input[type=range]", Q).forEach(range); $("#pg").textContent = l + " " + U.m; $("#ps").textContent = n + " " + t.pc;
    const nm = `${t.pon} D${d}, ${l} ${U.m}, ${g === "t" ? t.st : t.sl}`;
    $(".res", Q).innerHTML = `<div class="nm"><h3>${nm}</h3><span class="pr">${eur(Math.round(one * n * 100) / 100)}</span></div><ul><li>${n > 1 ? t.each(n, eur(one)) : t.single}</li></ul><div class="acts"><a class="btn" href="#pieteikums" data-ask="${nm}, ${n} ${t.pc}">${t.ask}</a><a class="btn g" href="${SHOP + k.u}">${t.see}</a></div><p class="note">${t.n3}</p>`;
  };
  Q.addEventListener("input", upd); $("form", Q).onsubmit = e => e.preventDefault(); upd();
}

/* ---------- pieteikums ---------- */
const F = $("#pf"); let last = "", busy = false;
document.addEventListener("click", e => {
  const a = e.target.closest("[data-ask]"); if (!a || !F) return;
  /* jaunā izvēle nomaina iepriekšējo, bet cilvēka paša rakstītais paliek */
  F.zina.value = a.dataset.ask + "\n" + (F.zina.value.startsWith(last) ? F.zina.value.slice(last.length) : F.zina.value).replace(/^\n+/, ""); last = a.dataset.ask + "\n";
  setTimeout(() => F.vards.focus({ preventScroll: true }), 700);
});
if (F) {
  const bad = (n, b) => { F[n].closest(".f").classList.toggle("bad", b); F[n].setAttribute("aria-invalid", b); return b; };
  const okTel = v => { if (/[^\d\s()+./-]/.test(v)) return false; const d = v.replace(/[^\d+]/g, ""); if (LG !== "lv") return /^(\+|00)?\d{8,15}$/.test(d); return /^(\+?371)?[2-9]\d{7}$/.test(d) || /^(\+|00)(?!371)\d{8,15}$/.test(d); };
  /* kļūda pazūd rakstot, nevis izejot no lauka: citādi poga pabēg no klikšķa */
  F.vards.oninput = () => F.vards.value.trim() && bad("vards", false); F.talr.oninput = () => okTel(F.talr.value) && bad("talr", false);
  F.onsubmit = async e => {
    e.preventDefault(); const a = bad("vards", !F.vards.value.trim()), b = bad("talr", !okTel(F.talr.value));
    if (a || b) return F[a ? "vards" : "talr"].focus();
    if (F.website.value || busy) return;
    busy = true; setTimeout(() => busy = false, 1500);
    const body = [F.vards, F.talr, F.tema].map((x, i) => `${t.f[i]}: ${x.value.trim()}`).join("\n") + "\n\n" + F.zina.value, box = $("#ok"), btn = $("button", F);
    const show = h => { box.innerHTML = h; box.hidden = false; box.focus(); };
    if (ENDPOINT) {
      btn.disabled = true;
      try { const r = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(F), signal: AbortSignal.timeout(15000) }); if (!r.ok) throw 0; F.hidden = true; show(`<h3>${t.ok}</h3><p>${t.okP}</p>`); }
      catch { btn.disabled = false; show(`<h3>${t.no}</h3><p>${t.noP} <a href="tel:+37129620679">+371 29 620 679</a></p>`); }
    } else {
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent(t.f[3] + ": " + F.tema.value)}&body=${encodeURIComponent(body)}`;
      show(`<h3>${t.rdy}</h3><p>${t.rdyP}</p><button class="btn" type="button" id="cp">${t.cp}</button>`);
      $("#cp").onclick = async ev => { try { await navigator.clipboard.writeText(body); ev.target.textContent = t.cpd; } catch { ev.target.textContent = t.call; } };
    }
  };
}
