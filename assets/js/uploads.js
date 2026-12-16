/* =====================================================================
   YOUR DASHBOARD CHANGES
   Everything you edit at  /admin  is saved in  data/site.json :
     site    → your details (name, photo, CV, links, experience, tools…)
     content → every section (clients, branding, social, print, campaigns…)
     text    → any wording you changed, in English and Arabic
   This file applies it before the site is drawn. If the file is missing,
   the site simply shows what is in site.config.js / content.js / i18n.js.
   ===================================================================== */
(() => {
  let started = false;
  const start = () => {
    if (started) return; started = true;
    const s = document.createElement("script");
    s.src = "assets/js/main.js?v=20261216d";
    document.body.appendChild(s);
  };
  setTimeout(start, 3000);   // never keep the site waiting

  fetch("data/site.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d || typeof d !== "object") return;
      if (d.site && typeof d.site === "object") Object.assign(window.SITE || (window.SITE = {}), d.site);
      if (d.content && typeof d.content === "object") Object.assign(window.CONTENT || (window.CONTENT = {}), d.content);
      const S = window.I18N && window.I18N.strings;
      if (S && d.text) ["en", "ar"].forEach((l) => { if (d.text[l] && S[l]) Object.assign(S[l], d.text[l]); });
    })
    .catch(() => {})
    .finally(start);
})();
