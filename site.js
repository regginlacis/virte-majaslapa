const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LG = document.documentElement.lang;

/* izvēlne */
const top_ = $(".top"), mb = $(".mb"), dd = $(".dd");
const shut = () => { top_.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); dd.open = false; };
mb.onclick = () => { const o = top_.classList.toggle("open"); mb.setAttribute("aria-expanded", o); dd.open = o; };
document.addEventListener("click", e => { if (!top_.contains(e.target)) shut(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") shut(); });

/* galvene: augšā daļa no pirmā ekrāna, ritinot kļūst par joslu */
const stick = () => top_.classList.toggle("stuck", scrollY > 24);
addEventListener("scroll", stick, { passive: true }); stick();

/* valodu izvēlne datorā */
const lg = $(".lg"), lb = $("button", lg), lang = o => { lg.classList.toggle("on", o); lb.setAttribute("aria-expanded", o); };
lb.onclick = () => { lang(!lg.classList.contains("on")); dd.open = false; };
document.addEventListener("click", e => { if (!lg.contains(e.target)) lang(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") lang(false); });

/* jautājumi telefonā aizvērti, datorā atvērti */
if (innerWidth < 900) $$(".qa details").forEach(d => d.open = false);

/* apakšējā josla telefonā */
if ("IntersectionObserver" in window) {
  const bar = $(".bar"), first = $("main > :first-child"), form = $("#pieteikums"), vis = new Map();
  const bo = new IntersectionObserver(es => { es.forEach(e => vis.set(e.target, e.isIntersecting)); bar.classList.toggle("on", ![...vis.values()].some(Boolean)); });
  [first, form].forEach(e => e && bo.observe(e));
}

/* ---------- pieteikums: adresi, kur sūtīt, ieraksta build.py rindā FORM. Kamēr tā ir tukša, nekas netiek sūtīts ---------- */
const NO = { lv: "Neizdevās nosūtīt. Lūdzu, piezvani", en: "Sending failed. Please call", de: "Senden fehlgeschlagen. Bitte rufen Sie an:", ru: "Не удалось отправить. Пожалуйста, позвоните:", sv: "Det gick inte att skicka. Ring oss gärna:" };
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
    busy = true; const btn = $("button", F), box = $("#ok"), to = F.dataset.to; btn.disabled = true; box.hidden = true;
    try {
      if (to) { const r = await fetch(to, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(F), signal: AbortSignal.timeout(15000) }); if (!r.ok) throw 0; }
      location.href = F.dataset.next;
    } catch { box.innerHTML = `<p>${NO[LG] || NO.lv} <a href="tel:+37129620679">+371 29 620 679</a></p>`; box.hidden = false; box.focus(); }
    busy = false; btn.disabled = false;
  };
}
/* atgriežoties no paldies lapas, poga atkal strādā */
addEventListener("pageshow", () => { busy = false; const b = F && $("button", F); if (b) b.disabled = false; });
