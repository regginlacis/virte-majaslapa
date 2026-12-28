/* Kur sūtīt pieteikumu. Tukšs = atveras apmeklētāja e-pasts ar gatavu vēstuli uz info@virte.lv.
   Ieliec formas adresi (piem., Formspree vai savs serveris), un pieteikumi nāks pa tiešo. */
const ENDPOINT = "";
const MAIL = "info@virte.lv", SHOP = "https://veikals.virte.lv/products/";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const eur = n => n.toLocaleString("lv-LV", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).replace(/\s/g, "\u00a0") + "\u00a0€";
const m = n => (n / 1000).toLocaleString("lv-LV", { maximumFractionDigits: 2 }) + "\u00a0m";
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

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
  const next = async () => { try { await im[at + 1].decode(); } catch { return; } if (own) return; show(at + 1); if (at < im.length - 1) timer = setTimeout(next, 2600); };
  const rest = () => im.slice(1).forEach(x => { x.srcset = x.dataset.srcset; x.src = x.dataset.src; });
  addEventListener("load", rest);
  if (!calm) addEventListener("load", () => { timer = setTimeout(next, 1500); });
  li.forEach((a, i) => ["pointerenter", "focus"].forEach(t => a.addEventListener(t, e => { if (e.pointerType === "touch") return; own = true; clearTimeout(timer); show(i); })));
  show(0);
}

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
    range($("[name=cilveki]", P)); $("#cv").textContent = n === 1 || n === 21 ? n + " cilvēks" : n + " cilvēki";
    const t = pick(where, n, field), R = $(".res", P);
    if (!t) { R.innerHTML = `<h3>Vairāk nekā 20 cilvēkiem</h3><p class="note">Tādu iekārtu izgatavojam pēc aprēķina. Piezvani vai atsūti pieteikumu.</p><div class="acts"><a class="btn" href="#pieteikums" data-ask="Bioloģiskā iekārta ${n} cilvēkiem">Pieprasīt aprēķinu</a></div>`; return; }
    const kind = field ? "Septiķis" : "Bioloģiskā iekārta";
    R.innerHTML = `<div class="nm"><h3>${kind} ${t.n}</h3><span class="pr">${t.p ? eur(t.p) : "Pēc pieprasījuma"}</span></div>
      <ul><li>Līdz ${t.max} cilvēkiem, ${t.q.toLocaleString("lv-LV")} litri dienā</li><li>Ø ${m(t.d)}, ${t.h ? "augstums " + m(t.h) : "garums " + m(t.l)}, svars ${t.kg} kg</li>${t.kit ? `<li>Komplekts ar infiltrācijas lauka daļām: <a href="${SHOP + t.ku}">${eur(t.kit)}</a>${field ? "" : ", piegāde iekļauta"}</li>` : ""}</ul>
      <div class="acts"><a class="btn" href="#pieteikums" data-ask="${kind} ${t.n}, ${n} cilv.">Pieprasīt šo</a>${t.u ? `<a class="btn g" href="${SHOP + t.u}">Pirkt e-veikalā</a>` : ""}</div>
      <p class="note">${!field && n === t.max && t.max < 20 ? "Tas ir šī modeļa maksimums. Ja būs viesi, jautā par nākamo izmēru. " : ""}Cena ar PVN. Pirms pirkuma izvēli pārbauda VIRTE konsultants.</p>`;
    const flat = !!t.l;
  };
  P.addEventListener("input", upd); $("form", P).onsubmit = e => e.preventDefault(); upd();
}

/* ---------- pagraba kalkulators ---------- */
const CEL = {
  slipa: { t: "slīpu ieeju", u: "plastmasas-pagrabs-d2000-l2000", v: [7876, 9198, 10529, 11858, 13187], d: [8229, 9707, 11194, 12679, 14162] },
  taisna: { t: "taisnu ieeju", u: "pagrabs-ar-taisno-ieeju", v: [5630, 6965, 8290, 9620, 10950], d: [5942, 7433, 8914, 10400, 11886] },
  vertikala: { t: "vertikālu ieeju", u: "pagrabs-ar-vertikalu-ieeju", v: [8360, 9680, 11012, 12342, 13672], d: [8713, 10148, 11636, 13163, 14649] }
};
const C = $("#pagrabs");
if (C) {
  const upd = () => {
    const f = new FormData($("form", C)), k = CEL[f.get("ieeja")], l = +f.get("garums"), dbl = f.get("siena") === "d"; range($("[name=garums]", C)); $("#gv").textContent = l + " m";
    let sum = (dbl ? k.d : k.v)[l - 2]; const ex = [];
    $$("[data-x]", C).forEach(i => { const pr = +i.dataset.x * (i.dataset.m ? l : 1); if (i.dataset.m) i.closest("label").querySelector("b").textContent = eur(pr); if (i.checked) { sum += pr; ex.push(i.closest("label").querySelector("span").textContent.toLowerCase()); } });
    const nm = `Pagrabs ar ${k.t}, ${l} m, ${dbl ? "dubultsienu" : "viensienu"}`;
    $(".res", C).innerHTML = `<div class="nm"><h3>${nm}</h3><span class="pr">${eur(sum)}</span></div><div class="acts"><a class="btn" href="#pieteikums" data-ask="${nm}${ex.length ? "; papildus: " + ex.join(", ") : ""}; orientējoši ${eur(sum)}">Pieprasīt šo</a><a class="btn g" href="${SHOP + k.u}">Skatīt e-veikalā</a></div><p class="note">Orientējoša cena ar PVN, bez piegādes. Gala cenu un termiņu saskaņo VIRTE konsultants.</p>`;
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
    $$("input[type=range]", Q).forEach(range); $("#pg").textContent = l + " m"; $("#ps").textContent = n + " gab.";
    const nm = `Pontons D${d}, ${l} m, ${g === "t" ? "taisni gali" : "slīps gals"}`;
    $(".res", Q).innerHTML = `<div class="nm"><h3>${nm}</h3><span class="pr">${eur(Math.round(one * n * 100) / 100)}</span></div><ul><li>${n > 1 ? `${n} gab. pa ${eur(one)}` : "Cena par vienu pontonu"}</li></ul><div class="acts"><a class="btn" href="#pieteikums" data-ask="${nm}, ${n} gab.">Pieprasīt šo</a><a class="btn g" href="${SHOP + k.u}">Skatīt e-veikalā</a></div><p class="note">Cena ar PVN, bez klāja un piegādes. Cik pontonu vajag laipai vai mājai, aprēķina VIRTE konsultants.</p>`;
  };
  Q.addEventListener("input", upd); $("form", Q).onsubmit = e => e.preventDefault(); upd();
}

/* ---------- pieteikums ---------- */
const F = $("#pf");
document.addEventListener("click", e => {
  const a = e.target.closest("[data-ask]"); if (!a || !F) return;
  F.zina.value = a.dataset.ask + "\n"; const o = [...F.tema.options].find(o => o.dataset.k && new RegExp(o.dataset.k, "i").test(a.dataset.ask)); if (o) F.tema.value = o.value;
  setTimeout(() => F.vards.focus({ preventScroll: true }), 700);
});
if (F) {
  const bad = (n, b) => { F[n].closest(".f").classList.toggle("bad", b); F[n].setAttribute("aria-invalid", b); return b; };
  const okTel = v => { const d = v.replace(/[^\d+]/g, ""); return /^(\+?371)?[2-9]\d{7}$/.test(d) || /^(\+|00)(?!371)\d{8,15}$/.test(d); };
  /* kļūda pazūd rakstot, nevis izejot no lauka: citādi poga pabēg no klikšķa */
  F.vards.oninput = () => F.vards.value.trim() && bad("vards", false); F.talr.oninput = () => okTel(F.talr.value) && bad("talr", false);
  F.onsubmit = async e => {
    e.preventDefault(); const a = bad("vards", !F.vards.value.trim()), b = bad("talr", !okTel(F.talr.value));
    if (a || b) return F[a ? "vards" : "talr"].focus();
    if (F.website.value) return;
    const body = `Vārds: ${F.vards.value}\nTālrunis: ${F.talr.value}\nInteresē: ${F.tema.value}\n\n${F.zina.value}`, box = $("#ok"), btn = $("button", F);
    const show = h => { box.innerHTML = h; box.hidden = false; box.focus(); };
    if (ENDPOINT) {
      btn.disabled = true;
      try { const r = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(F) }); if (!r.ok) throw 0; F.hidden = true; show("<h3>Paldies, pieteikums saņemts</h3><p>Piezvanīsim uz norādīto numuru.</p>"); }
      catch { btn.disabled = false; show('<h3>Neizdevās nosūtīt</h3><p>Lūdzu, piezvani <a href="tel:+37129620679">29 620 679</a>.</p>'); }
    } else {
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent("Pieteikums: " + F.tema.value)}&body=${encodeURIComponent(body)}`;
      show(`<h3>Vēstule ir gatava</h3><p>Nospied "Sūtīt" savā e-pasta programmā. Ja tā neatvērās, nokopē tekstu un sūti uz ${MAIL} vai piezvani.</p><button class="btn" type="button" id="cp">Kopēt tekstu</button>`);
      $("#cp").onclick = async ev => { try { await navigator.clipboard.writeText(body); ev.target.textContent = "Nokopēts"; } catch { ev.target.textContent = "Zvani 29 620 679"; } };
    }
  };
}
