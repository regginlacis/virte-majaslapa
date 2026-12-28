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

/* parādīšanās */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".rv,.tl").forEach(e => io.observe(e));
  const bar = $(".bar"), first = $("main > :first-child"), form = $("#pieteikums"), vis = new Map();
  const bo = new IntersectionObserver(es => { es.forEach(e => vis.set(e.target, e.isIntersecting)); bar.classList.toggle("on", ![...vis.values()].some(Boolean)); });
  [first, form].forEach(e => e && bo.observe(e));
} else $$(".rv,.tl").forEach(e => e.classList.add("in"));

/* vienmērīga skaitļu maiņa zīmējumos */
function tween(draw) {
  let cur = null, raf;
  return next => {
    if (!cur || calm) { cur = { ...next }; return draw(cur); }
    cancelAnimationFrame(raf); const from = { ...cur }, t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 420)), e = 1 - Math.pow(1 - k, 3);
      for (const p in next) cur[p] = typeof next[p] === "number" ? from[p] + (next[p] - from[p]) * e : next[p];
      draw(cur); if (k < 1) raf = requestAnimationFrame(step);
    })(t0);
  };
}
const range = r => r.style.setProperty("--v", (r.value - r.min) / (r.max - r.min) * 100 + "%");
const T = (x, y, s, o = "") => `<text x="${x}" y="${y}" font-size="15" font-weight="600" ${o}>${s}</text>`;
/* cilvēks 1,75 m; s = pikseļi metrā */
const man = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s / 100})" fill="#0f1010"><circle cy="-161" r="14"/><path d="M-20-142h40q8 0 9 9l5 56q0 7-6 7t-7-7l-5-40v112q0 7-8 7t-8-7v-66h-1v66q0 7-8 7t-8-7V-117l-5 40q-1 7-7 7t-6-7l5-56q1-9 10-9z"/></g>`;
const dim = (x1, y1, x2, y2, t, vert) => `<g stroke="#fff" stroke-width="1.5"><path d="M${x1} ${y1}L${x2} ${y2}"/><path d="${vert ? `M${x1 - 6} ${y1}h12M${x2 - 6} ${y2}h12` : `M${x1} ${y1 - 6}v12M${x2} ${y2 - 6}v12`}"/></g>` + (vert ? T(x1 + 12, (y1 + y2) / 2 + 5, t, 'fill="#fff"') : T((x1 + x2) / 2, y1 + 24, t, 'fill="#fff" text-anchor="middle"'));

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
  const svg = $(".scene svg", P), S = 82, G = 200, W = 640;
  const draw = tween(t => {
    const w = t.w / 1000 * S, h = t.h / 1000 * S, x = (W - w) / 2 + 24, y = G + t.top / 1000 * S, neck = t.top > 20, lvl = y + h * .3, id = "k", r = 6 + 6 * t.rx;
    let s = `<rect x="-900" y="-900" width="2600" height="${G + 900}" fill="#cfd6d6"/><path d="M-330 ${G}V${G - 215}h-22L-155 ${G - 370}l197 155H20V${G}z" fill="#b4bebd"/><rect x="-70" y="${G - 172}" width="74" height="172" fill="#8f9b9a"/><rect x="-900" y="${G}" width="2600" height="1500" fill="#23211d"/><rect x="-900" y="${G}" width="2600" height="9" fill="#5d7a3e"/>`;
    s += [[60, 470], [150, 520], [520, 505], [590, 400], [600, 280], [30, 330], [330, 535]].map(([a, b], i) => `<ellipse cx="${a}" cy="${b}" rx="${10 + i * 2}" ry="${6 + i}" fill="#35322c"/>`).join("");
    s += `<path d="M-60 ${G}V${G + 62}H${x}" fill="none" stroke="#b7643a" stroke-width="9"/>`;
    const out = t.field > .5 ? 1700 : x + w + 170;
    s += `<path d="M${x + w} ${G + 68}H${out}" stroke="#b7643a" stroke-width="9" ${t.field > .5 ? 'stroke-dasharray="12 5"' : ""}/>`;
    if (neck) { const nk = .4 * S; s += [x + w * .24, x + w * .76].map(c => `<rect x="${c - nk / 2}" y="${G - 8}" width="${nk}" height="${y - G + 14}" fill="#0b0c0c"/><rect x="${c - nk / 2 - 5}" y="${G - 13}" width="${nk + 10}" height="8" rx="3" fill="#0b0c0c"/>`).join(""); }
    else s += `<rect x="${x - 6}" y="${G - 13}" width="${w + 12}" height="9" rx="4" fill="#0b0c0c"/>`;
    s += `<clipPath id="${id}"><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="${r - 3}"/></clipPath><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#0b0c0c"/><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffb800"/><rect x="${x}" y="${lvl}" width="${w}" height="${h}" fill="#2f6f86"/><rect x="${x}" y="${lvl}" width="${w}" height="3" fill="#a9d4e0"/>`;
    const c = Math.round(t.c); for (let i = 1; i < c; i++) s += `<rect x="${x + w * (c === 2 ? .62 : [0, .5, .76][i]) - 3}" y="${y}" width="6" height="${h}" fill="#0b0c0c"/>`;
    if (t.bio > .5) s += [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${x + w * .28 + (i % 2) * 13}" cy="${y + h - 16 - i * 15}" r="${3 + i % 3}" fill="#d7eef4"/>`).join("");
    s += `</g>`;
    if (t.bio > .5) s += `<path d="M${x + w + 34} ${G - 20}v44H${x + w * .3}" fill="none" stroke="#0b0c0c" stroke-width="0"/><rect x="${x + w + 18}" y="${G - 32}" width="38" height="32" rx="5" fill="#0b0c0c"/>`;
    s += dim(x, y + h + 18, x + w, y + h + 18, m(t.w)) + dim(Math.min(x + w + 22, W - 80), y, Math.min(x + w + 22, W - 80), y + h, m(t.h), 1);
    s += man(Math.max(128, x - 52), G, S); svg.innerHTML = s;
  });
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
    const flat = !!t.l; draw({ w: flat ? t.l : t.d, h: flat ? t.d : t.h, top: flat ? 750 : 0, rx: flat ? 1 : 0, c: t.c || 3, bio: field ? 0 : 1, field: field ? 1 : 0 });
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
  const svg = $(".scene svg", C), S = 66, W = 640, G = 170;
  const draw = tween(t => {
    const L = t.l * S, H = 2 * S, x = W - L - 46, y = t.e > 1.5 ? G + 30 : G + 46;
    let s = `<rect x="-900" y="-900" width="2600" height="${G + 900}" fill="#cfd6d6"/>`;
    const soil = "#23211d", e = Math.round(t.e);
    if (e === 1) s += `<path d="M-900 1700V${y + H + 6}H${x}V${y + 8}Q${x + 10} ${G - 40} ${x + 90} ${G - 46}H1700V1700z" fill="${soil}"/><path d="M${x} ${y + 8}Q${x + 10} ${G - 40} ${x + 90} ${G - 46}H1700" fill="none" stroke="#5d7a3e" stroke-width="9"/><path d="M-900 ${y + H + 6}H${x}" stroke="#5d7a3e" stroke-width="9"/>`;
    else s += `<rect x="-900" y="${G}" width="2600" height="1500" fill="${soil}"/><rect x="-900" y="${G}" width="2600" height="9" fill="#5d7a3e"/>`;
    if (e === 0) s += `<path d="M${x + 6} ${y + H - 4}L${x - 124} ${G - 22}l52-46L${x + 60} ${y + 8}z" fill="#0b0c0c"/><path d="M${x + 6} ${y + H - 20}L${x - 108} ${G - 20}l34-30L${x + 40} ${y + 24}z" fill="#ffb800"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${x - 88 + i * 21}" y="${G + 8 + i * 22}" width="24" height="5" fill="#dfe2e0"/>`).join("");
    if (e === 2) s += `<rect x="${x + 22}" y="${G - 34}" width="66" height="${y - G + 44}" fill="#0b0c0c"/><rect x="${x + 30}" y="${G - 24}" width="50" height="${y - G + 60}" fill="#ffb800"/><rect x="${x + 16}" y="${G - 42}" width="78" height="10" rx="4" fill="#0b0c0c"/>`;
    s += `<rect x="${x}" y="${y}" width="${L}" height="${H}" rx="8" fill="#0b0c0c"/><rect x="${x + 7}" y="${y + 7}" width="${L - 14}" height="${H - 14}" rx="3" fill="#ffb800"/>`;
    if (e === 0) s += `<path d="M${x - 10} ${y + 20}H${x + 40}V${y + H - 8}H${x + 12}L${x - 4} ${y + H - 26}z" fill="#ffb800"/>`;
    if (e === 1) s += `<rect x="${x - 3}" y="${y + 14}" width="10" height="${H - 20}" fill="#f3f3ef"/>`;
    if (e === 2) s += `<rect x="${x + 30}" y="${y - 2}" width="50" height="12" fill="#ffb800"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${x + 42}" y="${G - 6 + i * 24}" width="26" height="4" fill="#0b0c0c"/>`).join("");
    const a = x + (e === 2 ? 100 : 74), b = x + L - 14;
    if (b > a + 10) s += [.26, .48, .7].map(k => `<rect x="${a}" y="${y + H * k}" width="${b - a}" height="5" fill="#5b2f1c"/>` + Array.from({ length: Math.max(0, Math.floor((b - a - 6) / 17)) }, (_, i) => `<rect x="${a + 5 + i * 17}" y="${y + H * k - 14}" width="11" height="14" rx="2" fill="${["#b7643a", "#5d7a3e", "#8c2f2a", "#e9e4d2"][i % 4]}"/>`).join("")).join("");
    if (t.gr > .5) s += `<rect x="${x + 7}" y="${y + H - 16}" width="${L - 14}" height="6" fill="#b9bebd"/>`;
    if (t.wall > .5) s += `<rect x="${x + L * .55}" y="${y + 7}" width="7" height="${H - 14}" fill="#f3f3ef"/>`;
    const v = x + L - 34; s += `<path d="M${v} ${y + 6}V${(e === 1 ? G - 46 : G) - 34}h16" fill="none" stroke="#0b0c0c" stroke-width="10"/>`;
    s += man(x + 48 + (e === 2 ? 58 : 0), y + H - (t.gr > .5 ? 16 : 7), S * .98) + dim(x, y + H + 22, x + L, y + H + 22, m(t.l * 1000)) + dim(x + L + 14, y, x + L + 14, y + H, "", 1) + T(x + L - 6, y + H + 46, "Ø 2 m", 'fill="#fff" text-anchor="end"');
    svg.innerHTML = s;
  });
  const upd = () => {
    const f = new FormData($("form", C)), k = CEL[f.get("ieeja")], l = +f.get("garums"), dbl = f.get("siena") === "d"; range($("[name=garums]", C)); $("#gv").textContent = l + " m";
    let sum = (dbl ? k.d : k.v)[l - 2]; const ex = [];
    $$("[data-x]", C).forEach(i => { const pr = +i.dataset.x * (i.dataset.m ? l : 1); if (i.dataset.m) i.closest("label").querySelector("b").textContent = eur(pr); if (i.checked) { sum += pr; ex.push(i.closest("label").querySelector("span").textContent.toLowerCase()); } });
    const nm = `Pagrabs ar ${k.t}, ${l} m, ${dbl ? "dubultsienu" : "viensienu"}`;
    $(".res", C).innerHTML = `<div class="nm"><h3>${nm}</h3><span class="pr">${eur(sum)}</span></div><div class="acts"><a class="btn" href="#pieteikums" data-ask="${nm}${ex.length ? "; papildus: " + ex.join(", ") : ""}; orientējoši ${eur(sum)}">Pieprasīt šo</a><a class="btn g" href="${SHOP + k.u}">Skatīt e-veikalā</a></div><p class="note">Orientējoša cena ar PVN, bez piegādes. Gala cenu un termiņu saskaņo VIRTE konsultants.</p>`;
    draw({ l, e: ["slipa", "taisna", "vertikala"].indexOf(f.get("ieeja")), gr: f.get("grida") ? 1 : 0, wall: f.get("starpsiena") ? 1 : 0 });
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
  const svg = $(".scene svg", Q), S = 62, W = 640, G = 300;
  const draw = tween(t => {
    const L = t.l * S, H = t.d / 1000 * S, x = (W - L) / 2, y = G - H * .55, c = t.s * H * .9;
    svg.innerHTML = `<rect x="-900" y="-900" width="2600" height="${G + 900}" fill="#cfd6d6"/><path d="M-900 ${G - 40}q240-40 480-14t440-14 460 10 460-6 760 16v60H-900z" fill="#8fa08d"/><rect x="-900" y="${G}" width="2600" height="1500" fill="#1f4a59"/><path d="M${x} ${y}H${x + L}V${y + H - c}L${x + L - c} ${y + H}H${x + c}L${x} ${y + H - c}z" fill="#0b0c0c"/>`
      + Array.from({ length: Math.max(1, Math.floor(L / 9)) }, (_, i) => `<rect x="${x - 3 + i * 9}" y="${y - 13}" width="8" height="10" fill="${i % 2 ? "#c99b5c" : "#d6aa6c"}"/>`).join("")
      + `<rect x="-900" y="${G}" width="2600" height="1500" fill="#1f4a59" opacity=".38"/><rect x="-900" y="${G}" width="2600" height="3" fill="#a9d4e0"/>` + man(x + L * .5, y - 13, S) + dim(x, y + H + 34, x + L, y + H + 34, m(t.l * 1000)) + T(W / 2, y + H + 84, `Ø ${Math.round(t.d)} mm`, 'fill="#fff" text-anchor="middle"');
  });
  const upd = () => {
    const f = new FormData($("form", Q)), d = f.get("d"), g = f.get("gals"), l = +f.get("garums"), n = +f.get("skaits"), k = PON[d + g], one = k.v[l - 1];
    $$("input[type=range]", Q).forEach(range); $("#pg").textContent = l + " m"; $("#ps").textContent = n + " gab.";
    const nm = `Pontons D${d}, ${l} m, ${g === "t" ? "taisni gali" : "slīps gals"}`;
    $(".res", Q).innerHTML = `<div class="nm"><h3>${nm}</h3><span class="pr">${eur(Math.round(one * n * 100) / 100)}</span></div><ul><li>${n > 1 ? `${n} gab. pa ${eur(one)}` : "Cena par vienu pontonu"}</li></ul><div class="acts"><a class="btn" href="#pieteikums" data-ask="${nm}, ${n} gab.">Pieprasīt šo</a><a class="btn g" href="${SHOP + k.u}">Skatīt e-veikalā</a></div><p class="note">Cena ar PVN, bez klāja un piegādes. Cik pontonu vajag laipai vai mājai, aprēķina VIRTE konsultants.</p>`;
    draw({ l, d: +d, s: g === "s" ? 1 : 0 });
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
