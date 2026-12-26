/* =====================================================================
   YOUR DASHBOARD CHANGES
   Everything you edit at  /admin  is saved in  data/site.json :
     site    → your details (name, photo, CV, links, experience, tools…)
     content → every section (clients, branding, social, print, campaigns…)
     text    → any wording you changed, in English and Arabic
   This file applies it before the site is drawn. If the file is missing,
   the site simply shows what is in site.config.js / content.js / i18n.js.
   Inside the dashboard's live preview (?edit=1) the site shows the unsaved
   draft sent by the dashboard instead, and loads the edit buttons.
   ===================================================================== */
(() => {
  const V = "20261226z2";
  const EDIT = /[?&]edit=1/.test(location.search) && window.parent !== window;
  if (EDIT) window.__MM_EDIT = true;     // main.js tags the texts so they can be edited in place
  let started = false;
  const start = () => {
    if (started) return; started = true;
    const s = document.createElement("script");
    s.src = "assets/js/main.js?v=" + V;
    if (EDIT) s.onload = () => { const e = document.createElement("script"); e.src = "assets/js/edit.js?v=" + V; document.body.appendChild(e); };
    document.body.appendChild(s);
  };
  const apply = (d) => {
    if (!d || typeof d !== "object") return;
    if (d.site && typeof d.site === "object") Object.assign(window.SITE || (window.SITE = {}), d.site);
    if (d.content && typeof d.content === "object") Object.assign(window.CONTENT || (window.CONTENT = {}), d.content);
    const S = window.I18N && window.I18N.strings;
    if (S && d.text) ["en", "ar"].forEach((l) => { if (d.text[l] && S[l]) Object.assign(S[l], d.text[l]); });
  };

  if (EDIT) {
    // pictures uploaded in this session are not on the live site yet — show the dashboard's local copies
    const swap = (v, map) => typeof v === "string" ? (map[v] || v) : Array.isArray(v) ? v.map((x) => swap(x, map)) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swap(x, map)])) : v;
    addEventListener("message", (e) => {
      if (e.origin !== location.origin || !e.data || e.data.type !== "mm-draft" || started) return;
      try { apply(swap(e.data.data, e.data.previews || {})); } catch (_) {}
      start();
    });
    window.parent.postMessage({ type: "mm-ready" }, location.origin);
    setTimeout(start, 6000);
    return;
  }

  setTimeout(start, 3000);   // never keep the site waiting
  fetch("data/site.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then(apply)
    .catch(() => {})
    .finally(start);
})();
