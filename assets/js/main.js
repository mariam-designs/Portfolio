/* ==========================================================================
   MARIAM MUSTAFA — PORTFOLIO · all behaviour
   Load order: site.config.js → i18n.js → art.js → content.js → main.js
   (the 3D hero objects live in a small module at the end of index.html)
   ========================================================================== */
(function () {
  const S = window.SITE, C = window.CONTENT;
  const { t, tv, num, isAr } = window.I18N;
  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  doc.classList.add("js");
  if (S.titleFont) doc.style.setProperty("--title-font", `"${S.titleFont}"`);

  // Animations always play (the site's motion is gentle). Set SITE.respectReducedMotion = true
  // to switch them off for visitors whose device asks for reduced motion.
  const force = !S.respectReducedMotion;
  if (force) doc.classList.add("force-motion");
  const reduce = !force && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad2 = (n) => num(String(n).padStart(2, "0"));
  const imgHtml = (img) => {
    if (!img) return "";
    if (img.video) return `<video src="${esc(img.video)}" muted loop playsinline autoplay preload="metadata"></video>`;
    if (img.src) return `<img src="${esc(img.src)}" alt="${esc(tv(img.alt))}" loading="lazy" decoding="async"${img.focus ? ` style="object-position:${esc(img.focus)}"` : ""}>`;
    return img.art && window.ART ? window.ART.render(img.art) : "";
  };
  const pic = (a) => (typeof a === "string" ? { art: a } : a || {});   // sample art name, or an uploaded picture
  const zoomData = (img, ar) => esc(JSON.stringify({ art: img.art || "", src: img.src || "", video: img.video || "", ar }));
  const media = (img, { zoom = true, ar = "", cls = "", extra = "" } = {}) =>
    `<div class="media ${zoom ? "zoomable" : ""} ${cls}" ${zoom ? `data-zoom='${zoomData(img, ar)}' data-cursor="view"` : ""}>${imgHtml(img)}${extra}</div>`;
  const sampleTag = (on) => (on ? `<span class="sample">${t("brand.sample")}</span>` : "");
  const tag = (n, label) => `<span class="tag"><b>${pad2(n)}</b>${esc(label)}</span>`;
  const ink = (hex) => { const h = hex.replace("#", ""); const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? "#140e1e" : "#fff"; };

  const ICON = {
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    behance: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.2 11.4c.9-.4 1.5-1.1 1.5-2.3C9.7 6.9 8 6 6 6H1v12h5.3c2.1 0 4-1 4-3.4 0-1.5-.8-2.7-2.1-3.2zM3.4 8h2.3c.9 0 1.7.3 1.7 1.3S6.8 10.7 6 10.7H3.4zm2.6 8H3.4v-3.2h2.7c1.1 0 1.8.5 1.8 1.6S7.1 16 6 16zM16.6 9.2c-2.6 0-4.3 1.9-4.3 4.4 0 2.6 1.6 4.4 4.3 4.4 2 0 3.3-.9 3.9-2.8h-2c-.2.7-1.1 1.1-1.8 1.1-1.3 0-2-.8-2-2.1h5.9c.1-2.7-1.4-5-4-5zm-1.9 3.5c.1-1.1.8-1.8 1.9-1.8 1.1 0 1.7.7 1.8 1.8zM14.5 6.6h4.6v1.3h-4.6z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3zM10 9.5h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.4 2.5 4.4 5.8v5.5h-4v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6v5H10z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" fill="currentColor" stroke="none"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
  };
  const GLYPH = {
    arch: '<path d="M5 21V11a7 7 0 0 1 14 0v10z"/>', moon: '<path d="M15 3a9 9 0 1 0 6 15A8 8 0 0 1 15 3z"/>',
    drop: '<path d="M12 3c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12z"/>', star: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>',
    ring: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>', leaf: '<path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z"/><path d="M4 20L14 10"/>',
  };

  /* ---------- static text ---------- */
  $$("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
  document.body.insertAdjacentHTML("afterbegin", `<div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div><div class="grain" aria-hidden="true"></div><div class="progress" aria-hidden="true"></div><a class="skip-link" href="#main">${t("skip")}</a>`);
  const progress = $(".progress");

  /* ======================= HEADER ======================= */
  // Section names stay in English in both languages
  const NAV = [["about", "About"], ["clients", "Clients"], ["branding", "Branding"], ["social", "Social Media"], ["print", "Print"], ["campaigns", "Campaigns"], ["contact", "Contact"]];
  const header = document.createElement("header");
  header.className = "site-header glass";
  header.innerHTML = `
    <a class="logo hold" href="#top" aria-label="${esc(tv(S.name))}"><img src="${esc(S.logo)}" alt="${esc(tv(S.name))}" width="70" height="24"></a>
    <nav class="nav" aria-label="Main" dir="ltr"><span class="nav-ind" aria-hidden="true"></span>${NAV.map(([id, l]) => `<a href="#${id}" data-nav="${id}">${l}</a>`).join("")}</nav>
    <div class="actions">
      <button class="cv-btn" type="button" data-cv aria-label="${t("nav.cv")}">${ICON.dl}<span class="cv-label">${t("nav.cv")}</span></button>
      <button class="lang-btn" type="button" lang="${isAr ? "en" : "ar"}" aria-label="${esc(t("nav.langLabel"))}" data-lang>${isAr ? "English" : "عربي"}</button>
      <button class="icon-btn menu-toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="${esc(t("nav.menu"))}"><span class="bars"></span></button>
    </div>`;
  document.body.prepend(header);
  const headerLogo = $(".logo", header);
  $("[data-lang]", header).addEventListener("click", () => {
    try { localStorage.setItem("mm-lang", isAr ? "en" : "ar"); } catch (e) {}
    const u = new URL(location.href); u.searchParams.delete("lang"); location.replace(u.toString());
  });

  const socials = () => [
    ["behance", "Behance", S.links.behance], ["instagram", "Instagram", S.links.instagram],
    ["linkedin", "LinkedIn", S.links.linkedin], ["whatsapp", "WhatsApp", S.links.whatsapp],
  ].filter((x) => x[2]);
  const menu = document.createElement("div");
  menu.className = "menu"; menu.id = "menu";
  menu.innerHTML = `<ol dir="ltr">${NAV.map(([id, l], i) => `<li><a href="#${id}"><span>${String(i + 1).padStart(2, "0")}</span>${l}</a></li>`).join("")}</ol>
    <div class="menu-foot label">${socials().map(([, l, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${l}</a>`).join("")}<span>${esc(tv(S.location))}</span></div>`;
  header.after(menu);
  const toggle = $(".menu-toggle", header);
  const setMenu = (open) => {
    doc.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.menu"));
    $$("a", menu).forEach((a) => (a.tabIndex = open ? 0 : -1));
  };
  setMenu(false);
  toggle.addEventListener("click", () => setMenu(!doc.classList.contains("menu-open")));
  menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));

  // small notice
  const toast = document.createElement("div");
  toast.className = "toast glass"; toast.setAttribute("role", "status");
  document.body.append(toast);
  let toastT;
  const showToast = (m) => { toast.textContent = m; toast.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("on"), 2400); };

  /* ======================= OVERLAYS: CV, viewer, sheet ======================= */
  let lastFocus = null;
  const openModal = (m, focusEl) => { lastFocus = document.activeElement; m.classList.add("open"); focusEl?.focus?.({ preventScroll: true }); };
  const closeModal = (m) => { m.classList.remove("open"); if (!$(".sheet.open, .modal.open, .viewer.open")) doc.classList.remove("locked"); lastFocus?.focus?.({ preventScroll: true }); };

  // CV
  const cvModal = $("[data-cv-modal]"), cvCard = $("[data-cv-card]");
  cvCard.innerHTML = `
    <div class="cv-head"><h2 id="cv-t">${t("cv.title")}</h2><button class="icon-btn" type="button" data-cv-close aria-label="${t("cv.close")}">✕</button></div>
    ${S.cv
      ? `${navigator.pdfViewerEnabled === false ? `<div class="cv-empty"><div class="a4" aria-hidden="true"><i class="h"></i><i></i><i></i><i></i><i class="s"></i><i></i><i></i><i></i><i class="s"></i><i></i><i></i><i></i><i></i></div></div>` : `<iframe class="cv-frame" data-src="${esc(S.cv)}" title="${t("cv.title")}"></iframe>`}<div class="cv-actions"><a class="btn btn--solid" href="${esc(S.cv)}" download>${t("cv.download")}</a></div>`
      : `<div class="cv-empty"><div class="a4" aria-hidden="true"><i class="h"></i><i></i><i></i><i></i><i class="s"></i><i></i><i></i><i></i><i class="s"></i><i></i><i></i><i></i><i></i></div><p>${t("cv.empty")}</p></div>`}`;
  // the PDF is only fetched when the CV is opened (loading it with the page made some phones download it by themselves)
  const openCv = () => { const f = $("iframe[data-src]", cvCard); if (f) { f.src = f.dataset.src; f.removeAttribute("data-src"); } openModal(cvModal, $("[data-cv-close]", cvCard)); };
  $("[data-cv]", header).addEventListener("click", openCv);
  $("[data-cv-close]", cvCard).addEventListener("click", () => closeModal(cvModal));
  cvModal.addEventListener("click", (e) => e.target === cvModal && closeModal(cvModal));

  // Viewer (any image full screen)
  const viewer = $("[data-viewer]"), vStage = $("[data-viewer-stage]"), vClose = $("[data-viewer-close]");
  vClose.textContent = t("zoom.close");
  const openViewer = (d) => {
    const [a, b] = (d.ar || "16/10").split("/").map(Number);
    vStage.innerHTML = `<div class="media ${a / b < 1 ? "tall" : ""}" style="--ar:${d.ar || "16/10"}">${imgHtml(d)}</div>`;
    $(".art-anim", vStage)?.classList.add("playing");
    openModal(viewer, vClose);
  };
  vClose.addEventListener("click", () => closeModal(viewer));
  viewer.addEventListener("click", (e) => !e.target.closest(".media") && closeModal(viewer));   // a tap anywhere beside the picture closes it
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (!z) return;
    try { openViewer(JSON.parse(z.dataset.zoom)); } catch (err) {}
  });

  // Sheet (detail view)
  const sheet = $("[data-sheet]"), sBody = $("[data-sheet-body]"), sKind = $("[data-sheet-kind]");
  const sPrev = $("[data-sheet-prev]"), sNext = $("[data-sheet-next]"), sClose = $("[data-sheet-close]");
  sPrev.innerHTML = isAr ? ICON.next : ICON.prev; sNext.innerHTML = isAr ? ICON.prev : ICON.next;
  sPrev.setAttribute("aria-label", t("sheet.prev")); sNext.setAttribute("aria-label", t("sheet.next"));
  sClose.textContent = t("sheet.close");
  let sheetList = null, sheetIdx = 0, sheetRender = null, backTo = null;   // backTo: the list a page was opened from (All brands), so Back returns to it
  const showSheet = async (list, i, render, kind) => {
    sheetList = list; sheetIdx = (i + list.length) % list.length; sheetRender = render;
    sKind.textContent = kind;
    sPrev.hidden = sNext.hidden = list.length < 2;
    const wasOpen = sheet.classList.contains("open");
    if (wasOpen && !reduce) { sBody.classList.add("swap"); await wait(320); }
    sBody.innerHTML = render(list[sheetIdx], sheetIdx);
    sBody.scrollTop = 0;
    sBody.classList.remove("swap");
    if (!wasOpen) { doc.classList.add("locked"); openModal(sheet, sClose); try { history.pushState({ mmSheet: 1 }, ""); } catch (e) {} }
    splitTitles(sBody);
    observe(sBody, sBody);
    requestAnimationFrame(() => $$(".board", sBody).forEach((b) => b.classList.add("in")));
  };
  sPrev.addEventListener("click", () => showSheet(sheetList, sheetIdx - 1, sheetRender, sKind.textContent));
  sNext.addEventListener("click", () => showSheet(sheetList, sheetIdx + 1, sheetRender, sKind.textContent));
  const setBack = (f) => { backTo = f; sKind.classList.toggle("is-link", !!f); };
  const goBack = () => { if (!backTo) return closeSheet(); const f = backTo; setBack(null); f(); };
  const closeSheet = () => { setBack(null); if (!sheet.classList.contains("open")) return; if (history.state && history.state.mmSheet) history.back(); else closeModal(sheet); };
  addEventListener("popstate", () => {
    if (window.__mmPop && window.__mmPop()) return;      // story viewer / full-screen grid close first
    if (viewer.classList.contains("open")) closeModal(viewer);
    if (sheet.classList.contains("open")) { if (backTo) { try { history.pushState({ mmSheet: 1 }, ""); } catch (e) {} return goBack(); } closeModal(sheet); }
  });
  sClose.addEventListener("click", closeSheet);
  $("[data-sheet-back]").addEventListener("click", goBack);
  sKind.addEventListener("click", () => { if (backTo) goBack(); });
  // phone: swipe the detail view from left to right to go back
  {
    let sx = 0, sy = 0, dx = 0, on = false, locked = null;
    const scroller = (el) => { for (let n = el; n && n !== sheet; n = n.parentElement) { if (n.scrollWidth > n.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(n).overflowX)) return true; } return false; };
    sheet.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1 || viewer.classList.contains("open") || scroller(e.target)) { on = false; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; on = true; locked = null;
    }, { passive: true });
    sheet.addEventListener("touchmove", (e) => {
      if (!on) return;
      const x = e.touches[0].clientX - sx, y = e.touches[0].clientY - sy;
      if (locked === null && Math.hypot(x, y) > 10) locked = Math.abs(x) > Math.abs(y) * 1.4 && x > 0 ? "x" : "y";
      if (locked !== "x") return;
      dx = Math.max(0, x); sheet.style.transition = "none"; sheet.style.transform = `translateX(${dx}px)`;
    }, { passive: true });
    const end = () => {
      if (!on || locked !== "x") { on = false; return; }
      on = false; sheet.style.transition = "transform .28s cubic-bezier(.2,.7,.3,1), opacity .5s";
      if (dx > Math.min(110, innerWidth * 0.28)) {
        sheet.style.transform = "translateX(100%)";
        setTimeout(() => { goBack(); setTimeout(() => { sheet.style.transition = ""; sheet.style.transform = ""; }, 520); }, 200);
      } else sheet.style.transform = "";
    };
    sheet.addEventListener("touchend", end); sheet.addEventListener("touchcancel", end);
  }
  $("[data-sheet-back]").setAttribute("aria-label", isAr ? "رجوع" : "Back");
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (viewer.classList.contains("open")) return closeModal(viewer);
    if (cvModal.classList.contains("open")) return closeModal(cvModal);
    if (sheet.classList.contains("open")) return goBack();
    setMenu(false);
  });

  /* ======================= HERO ======================= */
  const hero = $("#hero");
  $("[data-hero-name]").textContent = tv(S.name);
  if (window.__MM_EDIT) $("[data-hero-name]").dataset.f = "name";      // editable in the dashboard's live preview
  const pf = $("[data-pf]");
  pf.innerHTML = [..."Portfolio"].map((c, i) => `<span class="ch" style="--i:${i}">${c}</span>`).join("");
  $(".hero-cta").classList.add("hero-fade", "d2");

  // Letters lift and grow under the cursor
  if (fine && !reduce) {
    const chars = $$(".ch", pf);
    let mx = -1e4, my = -1e4, r = 0;
    const upd = () => {
      r = 0;
      chars.forEach((c) => {
        const b = c.getBoundingClientRect();
        const k = Math.max(0, 1 - Math.hypot(mx - (b.left + b.width / 2), my - (b.top + b.height / 2)) / 240);
        c.style.setProperty("--hs", (1 + 0.12 * k * k).toFixed(3));
        c.style.setProperty("--hy", `${(-0.08 * k * k).toFixed(3)}em`);
        c.style.setProperty("--hr", `${((mx - (b.left + b.width / 2)) / 240 * -6 * k).toFixed(2)}deg`);
      });
    };
    hero.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; if (!r) r = requestAnimationFrame(upd); });
    hero.addEventListener("pointerleave", () => { mx = my = -1e4; if (!r) r = requestAnimationFrame(upd); });
  }

  // Designer app icons floating on the edges (2D)
  const APPS = [
    { s: "Ps", fg: "#31A8FF", bg: "#001E36", pos: "left:4%;top:30%", size: 74, d: 20, r: -10 },
    { s: "Pr", fg: "#9999FF", bg: "#00005B", pos: "left:6%;bottom:24%", size: 62, d: 12, r: 6 },
    { s: "Ai", fg: "#FF9A00", bg: "#330000", pos: "right:3%;top:34%", size: 78, d: -24, r: 9 },
    { s: "Fi", fg: "#ffffff", bg: "#1E1E1E", pos: "right:13%;top:58%", size: 54, d: -12, r: -6, figma: true },
    { s: "Ae", fg: "#D291FF", bg: "#00005B", pos: "right:6%;bottom:24%", size: 66, d: 18, r: -8 },
  ];
  const figma = '<svg viewBox="0 0 38 57" aria-hidden="true" fill="currentColor"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path opacity=".55" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path opacity=".8" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path opacity=".7" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>';
  const appsEl = $("[data-apps]");
  // Photoshop / Illustrator tools — white line icons with a soft glow, floating between the apps
  const PSTOOLS = [
    ["left:11%;top:17%", 40, -8, '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>'],
    ["left:2.5%;top:47%", 34, 10, '<path d="M5 3l14 7-6 2-2 6z"/>'],
    ["left:22%;bottom:40%", 34, -12, '<path d="M17.5 2.5a2.1 2.1 0 0 1 3 3L18 8l-2-2z"/><path d="M16 6L5 17l-1 3 3-1L18 8"/>'],
    ["left:23%;bottom:11%", 38, 6, '<path d="M7 20c-2 0-3-1-3-2.5S6 15 8 15c3 0 4 2 7 2 3.5 0 6-2.5 6-6.5S17.5 3 12 3 3 6 3 10c0 1.5.6 2.8 1.5 3.8"/>'],
    ["right:11%;top:19%", 40, 9, '<path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L11 15.8 8.2 13z"/><path d="M7 14c-2 0-3.5 1.5-3.5 3.5 0 1.2-.8 2.2-2 2.5 1.2 1 2.7 1.5 4.3 1.5C8.5 21.5 10 19.5 10 17z"/>'],
    ["right:2.5%;top:48%", 34, -10, '<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>'],
    ["right:23%;bottom:41%", 34, 12, '<path d="M4 7V5h16v2"/><path d="M12 5v14"/><path d="M9 19h6"/>'],
    ["right:33%;bottom:8%", 36, -6, '<rect x="3" y="3" width="12" height="12" rx="1.5"/><circle cx="15.5" cy="15.5" r="5.5"/>'],
  ];
  const tlWrap = document.createElement("div");
  tlWrap.className = "ps-tools"; tlWrap.setAttribute("aria-hidden", "true");
  tlWrap.innerHTML = PSTOOLS.map(([pos, sz, r, d], i) => `<span class="ps-tool" style="${pos};--sz:${sz}px;--r:${r}deg;--i:${i}"><svg viewBox="0 0 24 24">${d}</svg></span>`).join("");
  hero.append(tlWrap);
  // Soft dot grid (like a design-app canvas) — brightens around the cursor
  const dots = document.createElement("div");
  dots.className = "dot-grid"; dots.setAttribute("aria-hidden", "true");
  dots.innerHTML = '<i class="dg-base"></i><i class="dg-glow"></i>';
  hero.prepend(dots);
  if (!reduce) {
    let dr = 0, dx = -9999, dy = -9999;
    const dupd = () => { dr = 0; const b = hero.getBoundingClientRect(); dots.style.setProperty("--mx", `${dx - b.left}px`); dots.style.setProperty("--my", `${dy - b.top}px`); };
    hero.addEventListener("pointermove", (e) => { dx = e.clientX; dy = e.clientY; dots.classList.add("on"); if (!dr) dr = requestAnimationFrame(dupd); });
    hero.addEventListener("pointerleave", () => dots.classList.remove("on"));
  }
  appsEl.innerHTML = APPS.map((a, i) => `<div class="app-f" style="${a.pos};--sz:${a.size}px;--r:${a.r}deg;--i:${i}"><div class="app-p"><div class="app-t">${a.figma ? figma : `<b>${a.s}</b>`}</div></div></div>`).join("");
  if (!reduce) {
    const fl = $$(".app-p", appsEl);
    let tx = 0, ty = 0, cx = 0, cy = 0, run = false;
    const move = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      const p = Math.min(1.2, scrollY / innerHeight);
      fl.forEach((el, i) => { const d = APPS[i].d; el.style.transform = `translate(${(cx * d).toFixed(1)}px, ${(cy * d - p * (80 + i * 30)).toFixed(1)}px) rotate(${(p * APPS[i].r * 2).toFixed(1)}deg)`; });
      appsEl.style.opacity = String(Math.max(0, 1 - p * 1.2));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) requestAnimationFrame(move); else run = false;
    };
    const kick = () => { if (!run) { run = true; requestAnimationFrame(move); } };
    addEventListener("pointermove", (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; kick(); }, { passive: true });
    addEventListener("scroll", kick, { passive: true });
    kick();
  }
  // Sticker hero: grid, name tag, script word, bursts and app icons flying like comets
  if (hero.classList.contains("hero--sticker")) {
    const grid = document.createElement("div");
    grid.className = "st-grid"; grid.setAttribute("aria-hidden", "true");
    hero.prepend(grid);
    const burst = (cls) => `<svg class="st-burst ${cls}" viewBox="0 0 60 60" aria-hidden="true"><path d="M6 40 L22 34"/><path d="M14 20 L27 30"/><path d="M32 6 L33 25"/><path d="M50 14 L38 28"/></svg>`;
    const box = $(".pf-box");
    box.insertAdjacentHTML("beforeend", `
      <span class="st-script" aria-hidden="true">${t("st.script")}</span>
      <span class="st-year" aria-hidden="true">${num("2026")}</span>
`);
    const CMT = [
      { s: "Ai", left: "64%", top: "-14%", dur: 11, delay: 0 },
      { s: "Ps", left: "104%", top: "18%", dur: 13, delay: 3.5 },
      { s: "Pr", left: "88%", top: "-22%", dur: 12, delay: 7 },
      { s: "Ae", left: "112%", top: "48%", dur: 14, delay: 9.5 },
      { s: "Fi", left: "46%", top: "-24%", dur: 15, delay: 5.5, figma: true },
    ];
    const fig = '<svg viewBox="0 0 38 57" fill="currentColor"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path opacity=".55" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path opacity=".8" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path opacity=".7" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>';
    const cm = document.createElement("div");
    cm.className = "st-comets"; cm.setAttribute("aria-hidden", "true");
    cm.innerHTML = CMT.map((c) => `<span class="st-comet" style="left:${c.left};top:${c.top};--dur:${c.dur}s;--delay:${c.delay}s"><span class="st-run"><i class="st-trail"></i><span class="st-head">${c.figma ? fig : `<b>${c.s}</b>`}</span></span></span>`).join("");
    hero.prepend(cm);
    // Scroll indicator at the bottom of the first screen
    const isAr = document.documentElement.lang === "ar";
    const sc = document.createElement("a");
    sc.className = "sc-ind"; sc.href = "#about"; sc.setAttribute("aria-label", isAr ? "انزلي لتحت" : "Scroll down");
    sc.classList.add("sc2");
    sc.innerHTML = `<span class="sc2-txt">${isAr ? "مرّر" : "Scroll"}</span><span class="sc2-line" aria-hidden="true"><i></i></span>`;
    hero.append(sc);
  }

  const intro = async () => {
    const add = (c) => hero.classList.add(c);
    if (reduce) { ["stage-type", "stage-text", "stage-done"].forEach(add); return; }
    add("stage-type"); await wait(900);
    add("stage-text"); await wait(1600);
    add("stage-done");
  };

  /* ======================= PREVIOUS CLIENTS — a curved frame; the names fall in and pile up like real objects ======================= */
  const cl = C.clients || [];
  const shown = cl.map((c, i) => [c, i]).filter(([c]) => c && ((c.logo || c.src) || String(c.name || "").trim()));   // a client with no logo and no name is not drawn
  // each client: its logo alone when there is one, otherwise the written name
  const clLogo = (c) => c.logo || c.src || "";
  const clientHtml = (c) => { const lg = clLogo(c); if (lg) return `<span class="client c-logo"><img class="cl-lg" src="${esc(lg)}" alt="${esc(c.name || "Client logo")}" draggable="false"></span>`; const ar = /[\u0600-\u06FF]/.test(c.name || ""); return `<span class="client c-plain"${ar ? ' lang="ar"' : ""}><span class="cl-nm">${esc(c.name || "")}</span></span>`; };
  const clEl = $("[data-clients]");
  const allLogos = shown.length > 0 && shown.every(([c]) => clLogo(c));
  clEl.innerHTML = `
    <div class="wrap">
      <div class="cf" data-cf>
        <p class="cf-plate"><span class="label" id="clients-t" data-tk="clients.title2">${t("clients.title2")}</span>${allLogos ? "" : `<span class="cl-note">${t("clients.note")}</span>`}</p>
        <div class="cf-box" role="list">${shown.map(([c, i], k) => `<span class="cf-tile ${k % 3 === 1 ? "v1" : "v0"}${clLogo(c) ? " is-logo" : ""}" role="listitem" data-ci="${i}">${clientHtml(c)}</span>`).join("")}</div>
        <p class="cf-hint" aria-hidden="true">${isAr ? (allLogos ? "✦ اسحب الشعارات وارمِها ✦" : "✦ اسحب الأسماء وارمِها ✦") : (allLogos ? "✦ Grab a logo and toss it ✦" : "✦ Grab a name and toss it ✦")}</p>
      </div>
    </div>`;
  {
    const cf = $("[data-cf]", clEl), box = $(".cf-box", cf);
    const els = $$(".cf-tile", box);
    const G = 0.62, REST = 0.18, FRIC = 0.86;
    let B = [], W = 0, H = 0, raf = 0, started = false, last = 0, acc = 0, held = null;
    const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    // the frame grows by itself when the boxes would not fit (narrow screens, or more clients added later)
    const fit = () => { box.style.height = ""; const area = els.reduce((s, el) => { const k = el.classList.contains("is-logo") ? el.offsetHeight * 0.18 : 0; return s + (el.offsetWidth - k) * (el.offsetHeight - k); }, 0), need = area / Math.max(1, box.clientWidth) / 0.66; if (need > box.clientHeight) box.style.height = Math.round(need) + "px"; };
    const layout = () => {
      fit();
      W = box.clientWidth; H = box.clientHeight;
      B = els.map((el, i) => {
        // logo tiles: random drop spot and tilt on every visit, and a slightly smaller hit box so they overlap into a messy pile
        const lg = el.classList.contains("is-logo"), ins = lg ? Math.round(el.offsetHeight * 0.09) : 0, R = lg ? Math.random : null;
        const w = el.offsetWidth - ins * 2, h = el.offsetHeight - ins * 2;
        const slot = R ? R() : ((i * 7) % els.length) / els.length; return { el, ins, w, h, x: Math.max(0, Math.min(W - w, slot * W - w / 2 + ((R ? R() : rnd(i, 1)) - 0.5) * 40)), y: -h - (R ? R() * els.length : i) * 34 - (R ? R() : rnd(i, 2)) * 50, vx: ((R ? R() : rnd(i, 3)) - 0.5) * (R ? 5 : 2), vy: 0, r: ((R ? R() : rnd(i, 4)) - 0.5) * (R ? 40 : 16), vr: 0, tilt: ((R ? R() : rnd(i, 5)) - 0.5) * (R ? 30 : 7) };
      });
    };
    const draw = () => B.forEach((b) => { b.el.style.transform = `translate(${(b.x - b.ins).toFixed(1)}px, ${(b.y - b.ins).toFixed(1)}px) rotate(${b.r.toFixed(1)}deg)`; });
    const sim = () => {
      B.forEach((b) => {
        if (b === held) return;
        b.vy += G; b.vx *= 0.995; b.x += b.vx; b.y += b.vy;
        if (b.y + b.h > H) { b.y = H - b.h; b.vy = Math.abs(b.vy) > 1.5 ? -b.vy * REST : 0; b.vx *= FRIC; }
        if (b.x < 0) { b.x = 0; b.vx = Math.abs(b.vx) * 0.4; }
        if (b.x + b.w > W) { b.x = W - b.w; b.vx = -Math.abs(b.vx) * 0.4; }
      });
      for (let it = 0; it < 4; it++) {
        for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
          const a = B[i], c = B[j];
          const ox = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x);
          const oy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y);
          if (ox <= 0 || oy <= 0) continue;
          const ia = a === held ? 0 : 1, ic = c === held ? 0 : 1, s = ia + ic; if (!s) continue;
          if (oy < ox) {                                     // stack: push apart vertically
            const top = a.y < c.y ? a : c, bot = top === a ? c : a, it2 = top === a ? ia : ic, ib = top === a ? ic : ia;
            top.y -= oy * it2 / s; bot.y += oy * ib / s;
            if (top.vy > bot.vy) { const m = (top.vy + bot.vy) / 2; top.vy = it2 ? Math.min(top.vy, m) * (1 - REST) : top.vy; bot.vy = ib ? Math.max(bot.vy, m) : bot.vy; }
            if (it2) top.vx = top.vx * FRIC + bot.vx * (1 - FRIC);
            if (it2) { const dx = (top.x + top.w / 2) - (bot.x + bot.w / 2); top.vx += Math.sign(dx) * 0.06 + dx * 0.0025; }   // off-centre → it slides off, so the pile spreads
          } else {                                           // side by side: push apart horizontally
            const l = a.x < c.x ? a : c, r = l === a ? c : a, il = l === a ? ia : ic, ir = l === a ? ic : ia;
            l.x -= ox * il / s; r.x += ox * ir / s;
            const m = (l.vx + r.vx) / 2; if (il) l.vx = Math.min(l.vx, m) * 0.6; if (ir) r.vx = Math.max(r.vx, m) * 0.6;
          }
        }
      }
      B.forEach((b) => {
        if (b === held) { b.vr += (-b.r) * 0.2; }
        else { const onFloor = b.y + b.h >= H - 0.5; const target = b.tilt + clamp(b.vx * 1.2, 9); b.vr += (target - b.r) * (onFloor ? 0.14 : 0.06); }
        b.vr *= 0.78; b.r += b.vr;
      });
    };
    const clamp = (v, a) => Math.max(-a, Math.min(a, v));
    const step = (now) => {
      const dt = last ? Math.min(100, now - last) : 16.7; last = now; acc += dt;
      let n = 0; while (acc >= 16.7 && n < 5) { acc -= 16.7; n++; sim(); } if (n === 5) acc = 0;
      draw();
      const calm = !held && B.every((b) => Math.abs(b.vx) < 0.05 && Math.abs(b.vy) < 0.05 && Math.abs(b.vr) < 0.02 && b.y > -1);
      if (calm) { raf = 0; return; }
      raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf) { last = 0; acc = 0; raf = requestAnimationFrame(step); } };
    const start = () => {
      if (started) return; started = true; cf.classList.add("live"); layout();
      if (reduce) { for (let k = 0; k < 900; k++) sim(); draw(); return; }
      draw(); kick();
    };
    // grab any name and throw it — it falls back onto the pile
    let gx = 0, gy = 0, px = 0, py = 0, pt = 0;
    const move = (e) => {
      if (!held) return;
      const r = box.getBoundingClientRect(), now = performance.now(), f = 16.7 / Math.max(8, now - pt);
      const nx = clamp(e.clientX - r.left - gx, W), ny = Math.min(H - held.h, e.clientY - r.top - gy);
      held.vx = (nx - held.x) * f; held.vy = (ny - held.y) * f; held.x = Math.max(0, Math.min(W - held.w, nx)); held.y = ny; pt = now;
    };
    const up = () => {
      if (!held) return; held.el.classList.remove("held");
      held.vx = clamp(held.vx, 26); held.vy = clamp(held.vy, 26); held = null;
      removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); kick();
    };
    box.addEventListener("pointerdown", (e) => {
      const el = e.target.closest(".cf-tile"); if (!el || !started || e.button > 0) return;
      e.preventDefault();
      held = B.find((b) => b.el === el); const r = box.getBoundingClientRect();
      gx = e.clientX - r.left - held.x; gy = e.clientY - r.top - held.y; pt = performance.now(); held.vx = held.vy = 0;
      el.classList.add("held"); box.append(el);
      addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up); kick();
    });
    addEventListener("resize", () => { if (!started) return; const oW = W; fit(); W = box.clientWidth; H = box.clientHeight; B.forEach((b) => { b.w = b.el.offsetWidth - b.ins * 2; b.h = b.el.offsetHeight - b.ins * 2; b.x = b.x * W / (oW || W); }); kick(); });
    // the logos fall the moment the Previous clients frame comes on screen — not before you reach it
    const chk = () => { const r = cf.getBoundingClientRect(); if (r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.2) { start(); removeEventListener("scroll", chk); } };
    new IntersectionObserver((en, ob) => { if (en.some((x) => x.isIntersecting)) { ob.disconnect(); addEventListener("scroll", chk, { passive: true }); chk(); } }, { threshold: 0.1 }).observe(cf);
  }

  /* ======================= BRANDING — teasers → detail ======================= */
  const brands = C.branding || [];
  const liveCover = (b) => { const c = b.layout === "world" && window.MMWorlds && window.MMWorlds.covers[b.world]; return c ? c() : ""; };
  const teaserCard = (item, i, kindLabel, cta, extra = "") => `
    <button class="teaser" type="button" data-open="${i}" data-reveal style="--k:${i};--c:${item.accent || "var(--accent)"}" aria-label="${esc(item.name)}">
      <span class="teaser-media">${liveCover(item) || imgHtml(item.teaser || item.cover)}</span>
      <span class="teaser-shade"></span>
      ${item.sample ? `<span class="sample">${t("brand.sample")}</span>` : ""}
      <span class="teaser-top"><span class="teaser-num">${pad2(i + 1)}</span><span class="teaser-kind">${esc(kindLabel)}</span></span>
      <span class="teaser-info">
        <span class="teaser-name">${esc(item.name)}</span>
        <span class="teaser-meta">${esc(extra)}</span>
      </span>
      <span class="teaser-go" aria-hidden="true">${ICON.arrow}</span>
    </button>`;
  const brandMeta = (b) => [tv(b.industry), b.year ? num(b.year) : ""].filter(Boolean).join(" · ");
  // a brand guideline (from a PDF): the story, then each guideline page as a numbered chapter
  // a full brand case (layout:"case"): logo title → cover → visual direction → story → logo (drawn) → colours → type (sticky notes) → mockups → pattern → closing.
  // Pictures always keep their own proportions; [data-a] items animate in as they scroll into view.
  const has = (x) => x && (x.src || x.art);
  const bcImg = (img, cls = "", zoom = true) => (has(img) ? media(img, { zoom, cls: `bc-img ${cls}` }) : "");
  const bcPlain = (img, cls = "") => (has(img) ? `<img class="${cls}" src="${esc(img.src)}" alt="${esc(tv(img.alt) || tv(img.label) || "")}" loading="lazy" decoding="async">` : "");
  const bcHead = (n, label) => `<div class="bc-h" data-a="head"><b>${pad2(n)}</b><h3><span>${esc(label)}</span></h3></div>`;
  // split a traced logo path into its shapes (a hole joins the shape around it), ordered right → left
  const bcShapes = (d) => {
    const ps = d.split("M").filter(Boolean).map((s) => {
      const n = (s.match(/-?\d+(\.\d+)?/g) || []).map(Number), xs = n.filter((_, i) => !(i % 2)), ys = n.filter((_, i) => i % 2);
      return { s: "M" + s, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
    });
    const inside = (a, b) => a !== b && a.x0 > b.x0 && a.x1 < b.x1 && a.y0 > b.y0 && a.y1 < b.y1;
    const outer = ps.filter((p) => !ps.some((q) => inside(p, q)));
    ps.filter((p) => !outer.includes(p)).forEach((h) => { const o = outer.find((q) => inside(h, q)); if (o) o.s += h.s; });
    return outer.sort((a, b) => b.x1 - a.x1);
  };
  const bcLogo = (lv, cls, draw, label) => !lv || !lv.d ? "" : `<svg class="${cls}" viewBox="0 0 ${lv.w} ${lv.h}" role="img" aria-label="${esc(label)}" style="--lc:${lv.color || "#494933"}">
      ${draw ? `<g class="bc-grid" aria-hidden="true">${(lv.gx || []).map((x, i) => `<line x1="${x}" y1="-14" x2="${x}" y2="${lv.h + 14}" pathLength="1" style="--i:${i}"/>`).join("")}${(lv.gy || []).map((y, i) => `<line x1="-14" y1="${y}" x2="${lv.w + 14}" y2="${y}" pathLength="1" style="--i:${i + 3}"/>`).join("")}</g>` : ""}
      ${draw
        // one path per shape, written right → left like Arabic, so the logo draws letter by letter (holes stay with their letter)
        ? bcShapes(lv.d).map((p, k) => `<path class="bc-lv" d="${p.s}" fill-rule="evenodd" pathLength="1" style="--k:${k}"/>`).join("")
        : `<path class="bc-lv" d="${lv.d}" fill-rule="evenodd"/>`}
    </svg>`;
  const bcAnimate = () => {
    const els = $$("[data-a]", sBody);
    if (reduce || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { root: sBody, threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
  };
  // the framed picture hangs on a nail: grab it and swing it left / right like the ID badge — it swings back and settles
  const bcSwing = () => {
    const f = $(".bc-frame", sBody), img = f && $("img", f); if (!img) return;
    const NAIL = 34;                                     // the nail sits this far above the frame
    img.style.transformOrigin = `50% -${NAIL}px`;
    let th = 0, w = 0, drag = false, raf = 0, last = 0, acc = 0, a0 = 0, th0 = 0, lt = 0;
    const len = () => img.offsetHeight * 0.55 + NAIL;
    const pivot = () => { const r = f.getBoundingClientRect(); return [r.left + r.width / 2, r.top - NAIL]; };
    const draw = () => { img.style.transform = th ? `rotate(${(th * 180 / Math.PI).toFixed(3)}deg)` : ""; };
    const sim = () => { if (!drag) { w += -Math.sin(th) * (9.8 / len()) * 0.5 - w * 0.035; th += w; } };
    const step = (now) => {
      const dt = last ? Math.min(100, now - last) : 16.7; last = now; acc += dt;
      let n = 0; while (acc >= 16.7 && n < 6) { acc -= 16.7; n++; sim(); } if (n === 6) acc = 0;
      draw();
      if (!drag && Math.abs(th) < 0.0006 && Math.abs(w) < 0.0003) { th = w = 0; draw(); raf = 0; }
      else raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf) { last = 0; acc = 0; raf = requestAnimationFrame(step); } };
    const ang = (e) => { const [ax, ay] = pivot(); return Math.atan2(e.clientX - ax, Math.max(60, e.clientY - ay)); };
    const move = (e) => {
      if (!drag) return;
      const nt = Math.max(-0.32, Math.min(0.32, th0 + (ang(e) - a0) * 0.9));
      const now = performance.now(), d = Math.max(8, now - lt) / 16.7; lt = now;
      w = w * 0.5 + ((nt - th) / d) * 0.5; th = nt;
    };
    const up = () => {
      if (!drag) return; drag = false; f.classList.remove("grabbing"); w = Math.max(-0.03, Math.min(0.03, w));
      removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); kick();
    };
    img.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      e.preventDefault(); drag = true; a0 = ang(e); th0 = th; lt = performance.now(); f.classList.add("grabbing");
      addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up); kick();
    });
    img.addEventListener("dragstart", (e) => e.preventDefault());
  };
  // the colours: on a laptop each swatch widens smoothly with the mouse (a soft wave that follows it, not a jump from one to the next)
  const bcFluid = () => {
    const pal = $(".bc-pal", sBody); if (!pal || !fine) return;
    const sws = $$(".bc-sw", pal); if (sws.length < 2) return;
    pal.classList.add("fluid");
    const base = sws.map((_, i) => (i ? 1 : 1.7)), cur = base.slice();
    let mx = null, raf = 0;
    const frame = () => {
      raf = 0;
      if (getComputedStyle(pal).flexDirection === "column") { sws.forEach((s) => (s.style.flexGrow = "")); return; }
      const r = pal.getBoundingClientRect(); let moving = false;
      const cx = sws.map((s) => { const b = s.getBoundingClientRect(); return (b.left + b.width / 2 - r.left) / r.width; });
      sws.forEach((s, i) => {
        const tg = mx == null ? base[i] : 1 + 1.6 * Math.exp(-(((mx - cx[i]) / 0.17) ** 2));
        cur[i] += (tg - cur[i]) * 0.11;
        if (Math.abs(tg - cur[i]) > 0.002) moving = true;
        s.style.flexGrow = cur[i].toFixed(4);
      });
      if (moving) raf = requestAnimationFrame(frame);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(frame); };
    pal.addEventListener("pointermove", (e) => { const r = pal.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; go(); });
    pal.addEventListener("pointerleave", () => { mx = null; go(); });
  };
  // vision board: photos (ivory border + tape) and cut-outs placed by "x,y,w,rotate,z" (desktop: p, phone: m) in percent of the board
  const bcBoard = (items) => `<div class="bc-board">${items.filter(has).map((it, i) => {
      const [x, y, w, r, z] = String(it.p || "0,0,30,0,1").split(",").map(Number), [mx, my, mw, mr, mz] = String(it.m || it.p || "0,0,40,0,1").split(",").map(Number);
      return `<figure class="bc-bi bc-bi--${it.t === "photo" ? "photo" : "cut"}" data-a="pin" style="--x:${x}%;--y:${y}%;--w:${w}%;--r:${r}deg;--z:${z};--mx:${mx}%;--my:${my}%;--mw:${mw}%;--mr:${mr}deg;--mz:${mz};--d:${i * 120}ms">${it.t === "photo" ? '<span class="bc-tape" aria-hidden="true"></span>' : ""}${bcPlain(it)}</figure>`;
    }).join("")}</div>`;
  // the story written out word by word (each word fades in on its own when the note scrolls into view)
  const bcStory = (b) => {
    const paras = tv(b.storyParas) || [], title = tv(b.storyTitle);
    let w = 0;
    const words = (p) => p.split(/\s+/).filter(Boolean).map((x) => `<span class="bc-w" style="--w:${w++}">${esc(x)}</span>`).join(" ");
    return `<div class="bc-story-wrap">
        <div class="bc-paper" data-a="story">
          <span class="bc-tape" aria-hidden="true"></span>
          ${title && title.src ? `<img class="bc-story-t" src="${esc(title.src)}" alt="${esc(title.alt || "")}" loading="lazy" decoding="async">` : ""}
          ${paras.map((p, i) => `${i ? '<i class="bc-orn" aria-hidden="true"></i>' : ""}<p>${words(p)}</p>`).join("")}
        </div>
        <div class="bc-props" data-a="props" aria-hidden="true">
          ${(b.storyProps || []).filter(has).map((p) => `<span class="bc-prop bc-prop--${esc(p.cls || "")}"><img src="${esc(p.src)}" alt="" loading="lazy" decoding="async">${p.cls === "gramo" ? '<i class="bc-note-m">♪</i><i class="bc-note-m">♫</i><i class="bc-note-m">♪</i>' : ""}</span>`).join("")}
          <span class="bc-shelf"></span>
        </div>
      </div>`;
  };
  const brandCase = (b) => {
    let n = 0;
    const sec = (cls, label, body) => (body ? `<section class="bc-sec ${cls}">${bcHead(++n, label)}${body}</section>` : "");
    const pal = b.palette || [], fonts = (b.fonts || []).filter(has), apps = (b.applications || []).filter(has);
    const ps = b.patternSet || {}, lv = b.logoVector;
    const ROT = [-2.4, 1.8, -1.2];
    const note = (f, i) => `<figure class="bc-note" data-a="note" style="--d:${i * 130}ms;--r:${ROT[i % 3]}deg"><span class="bc-tape" aria-hidden="true"></span><figcaption dir="ltr">${esc(f.family)}</figcaption>${bcImg(f, "", false)}</figure>`;
    const arF = fonts.filter((f) => f.script === "ar"), enF = fonts.filter((f) => f.script !== "ar");
    setTimeout(() => { bcAnimate(); bcSwing(); bcFluid(); }, 40);
    return `
    <article class="sh bc" style="--brand:${b.accent}" data-bi="${brands.indexOf(b)}">
      <header class="bc-hero" data-a="rise">
        <h2 class="bc-title" id="sheet-t">${lv ? bcLogo({ ...lv, color: lv.titleColor || b.accent }, "bc-title-logo", false, b.name) : esc(b.name)}</h2>
        ${has(b.words) ? bcPlain(b.words, "bc-words") : ""}
      </header>
      ${has(b.frame) ? `<div class="bc-frame" data-a="hang">${bcPlain(b.frame)}</div>` : ""}
      ${sec("bc-story", t("brand.story"), tv(b.storyParas) ? bcStory(b) : "")}
      ${sec("bc-visual", t("brand.visual"), (b.board || []).length ? bcBoard(b.board) : "")}
      ${sec("bc-logo", t("brand.logo"), lv ? `<div class="bc-draw" data-a="draw">${bcLogo({ ...lv, color: b.accent }, "bc-draw-svg", true, b.name)}</div>` : "")}
      ${sec("bc-colour", t("brand.colour"), pal.length ? `<div class="bc-pal">${pal.map((p, j) => `<div class="bc-sw" data-a="swatch" style="--c:${p.hex};--ink:${ink(p.hex)};--d:${j * 110}ms"><b>${esc(tv(p.name))}</b><span dir="ltr">${esc(p.hex)}</span>${p.rgb ? `<span dir="ltr">RGB ${esc(p.rgb)}</span>` : ""}${p.cmyk ? `<span dir="ltr">CMYK ${esc(p.cmyk)}</span>` : ""}</div>`).join("")}</div>` : "")}
      ${sec("bc-type", t("brand.type"), fonts.length ? `${arF.length ? `<p class="bc-sub" data-a="up">${t("brand.arabic")}</p><div class="bc-notes">${arF.map(note).join("")}</div>` : ""}${enF.length ? `<p class="bc-sub" data-a="up">${t("brand.english")}</p><div class="bc-notes">${enF.map(note).join("")}</div>` : ""}` : "")}
      ${sec("bc-apps", t("brand.mock"), apps.length ? `<div class="bc-mock">${apps.map((a, i) => `<figure data-a="mock" style="--d:${(i % 2) * 140}ms">${bcImg(a)}${tv(a.label) ? `<figcaption>${esc(tv(a.label))}</figcaption>` : ""}</figure>`).join("")}</div>` : "")}
      ${sec("bc-pattern", t("brand.pattern"), has(ps.band) || (ps.elements || []).length ? `${has(ps.band) ? `<div class="bc-band" data-a="band">${bcPlain(ps.band)}</div>` : ""}<div class="bc-els">${(ps.elements || []).filter(has).map((e, i) => `<figure data-a="pop" style="--d:${200 + i * 150}ms">${bcPlain(e)}<figcaption>${esc(tv(e.label))}</figcaption></figure>`).join("")}</div>` : "")}
      ${tv(b.closing) ? `<footer class="bc-end" data-a="rise">
        <div class="bc-end-icons" aria-hidden="true">${(ps.elements || []).filter(has).map((e, i) => `<img src="${esc(e.src)}" alt="" style="--d:${i * 0.6}s">`).join("")}</div>
        <p class="bc-end-t">${esc(tv(b.closing))}</p>
        ${lv ? bcLogo(lv, "bc-end-logo", false, b.name) : ""}
      </footer>` : ""}
    </article>`;
  };
  // four brands on the home page; the rest live in All brands
  const homeN = 4;
  $("[data-branding]").innerHTML = `<div class="teasers${brands.length > 3 ? " is-4" : ""}">${brands.slice(0, homeN).map((b, i) => teaserCard(b, i, t("brand.kind"), t("brand.view"), brandMeta(b))).join("")}</div>
    ${brands.length > 1 ? `<div class="so-more" data-reveal><button class="so-all-btn" type="button" data-all-brands><span class="so-all-ic">${ICON.grid}</span><span>${t("brand.all")}</span><b>${pad2(brands.length)}</b><i>${ICON.arrow}</i></button></div>` : ""}`;
  if (window.MMWorlds && !reduce) window.MMWorlds.eyes($("[data-branding]"));
  // a brand page in its own style (assets/js/worlds.js)
  const W = window.MMWorlds;
  const isWorld = (b) => b.layout === "world" && W && W[b.world];
  const brandWorld = (b) => { setTimeout(() => W.mount(sBody, reduce), 30); return W[b.world](b, { media }).replace("<article ", `<article data-bi="${brands.indexOf(b)}" `); };
  const brandCard = (b, i) => `
    <button class="br-card" type="button" data-open-all="${i}" style="--c:${b.accent || "var(--accent)"}">
      <span class="br-pic">${liveCover(b) || imgHtml([b.cover, b.teaser].find(has) || b.cover)}${sampleTag(b.sample)}</span>
      <span class="br-row"><span><b>${esc(b.name)}</b><small>${esc(brandMeta(b))}</small></span><span class="br-dots" aria-hidden="true">${(b.palette || []).slice(0, 6).map((p) => `<i style="--d:${esc(p.hex)}"></i>`).join("")}</span></span>
    </button>`;
  const brandSheet = (b) => isWorld(b) ? brandWorld(b) : b.layout === "case" ? brandCase(b) : `
    <article class="sh" style="--brand:${b.accent}" data-bi="${brands.indexOf(b)}">
      <header class="sh-head">
        <p class="label sh-kicker">${esc(brandMeta(b))}</p>
        <h2 class="sh-title" id="sheet-t" data-split>${esc(b.name)}</h2>
        <p class="sh-lead">${esc(tv(b.tagline))}</p>
      </header>
      <div class="board">
        <article class="tile t-cover" style="--k:0">${media(b.cover, { ar: "16/10" })}${sampleTag(b.sample)}</article>
        <div class="tile t-logo" style="--k:1">${tag(1, t("brand.logo"))}${media(b.logo, { ar: "16/10" })}</div>
        <div class="tile t-colour" style="--k:2">${tag(2, t("brand.colour"))}${(b.palette || []).map((p, j) => `<div class="swatch" style="--c:${p.hex};--ink:${ink(p.hex)};--j:${j}"><b>${esc(tv(p.name))}</b><span>${esc(p.hex)}</span></div>`).join("")}</div>
        <div class="tile t-type glass" style="--k:3">${tag(3, t("brand.type"))}${(b.fonts || []).map((f) => f.sample ? `<div class="spec"><span class="s" style="font-family:${f.css};font-weight:${f.weight || 400};letter-spacing:${f.spacing || 0};${f.italic ? "font-style:italic;" : ""}">${esc(f.sample)}</span><span class="n"><span>${esc(f.family)}</span><span>${esc(tv(f.role))}</span></span></div>` : `<div class="spec spec--name"><span class="n"><span>${esc(f.family)}</span><span>${esc(tv(f.role))}</span></span></div>`).join("")}</div>
        <div class="tile t-apps glass${b.appsWide ? " apps-wide" : ""}" style="--k:4">${tag(4, t("brand.apps"))}<div class="apps">${(b.applications || []).map((a) => `<figure class="app">${media(a, { ar: b.appsWide ? "16/9" : "4/5" })}<span>${esc(tv(a.label))}</span></figure>`).join("")}</div></div>
        ${b.pattern ? `<div class="tile t-pattern" style="--k:5">${tag(5, t("brand.pattern"))}${media(b.pattern, { ar: "16/10" })}</div>` : ""}
      </div>
    </article>`;
  // the pictures a brand page opens with are fetched while its card is on screen
  const warm = () => brands.some((b) => b.world === "wander") && ["petra-back", "petra-front", "ph2", "rum"].forEach((n, i) => { new Image().src = `images/2026-12/wander/${n}${i < 2 && matchMedia("(max-aspect-ratio:1/1)").matches ? "-m" : ""}.webp`; });
  const allBrands = () => warm() || showSheet([0], 0, () => `
    <article class="sh">
      <header class="sh-head"><p class="label sh-kicker">${pad2(brands.length)} ${t("sheet.items")}</p><h2 class="sh-title" id="sheet-t" data-split>${t("brand.allT")}</h2></header>
      <div class="br-tidy">${brands.map(brandCard).join("")}</div>
    </article>`, t("sec.branding"));
  sBody.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open-all]"); if (!b) return;
    const y = sBody.scrollTop;
    showSheet(brands, +b.dataset.openAll, brandSheet, t("brand.allT").replace(/<[^>]+>/g, ""));
    setBack(() => { allBrands().then(() => { sBody.scrollTop = y; }); });
  });  $("[data-branding]").addEventListener("click", (e) => {
    if (e.target.closest("[data-all-brands]")) return allBrands();
    const b = e.target.closest("[data-open]"); if (!b) return;
    showSheet(brands, +b.dataset.open, brandSheet, t("brand.kind"));
  });

  /* ======================= SOCIAL — tabs: posts (single · feed grids · rows) · carousels · stories ======================= */
  // every single post is Instagram's 4:5 portrait (1080 × 1350); old "square" posts show in the same frame
  const soc = (C.social || []).map((s) => (s && s.format === "square" ? { ...s, format: "post" } : s));
  const grids = C.socialGrids || [];
  const rows = C.socialRows || [];
  const cars = C.socialCarousels || [];
  const FMT = { story: ["9/16", "1080 × 1920"], post: ["4/5", "1080 × 1350"], square: ["1/1", "1080 × 1080"] };
  const handle = (b) => (b || "").toLowerCase().replace(/\s+/g, ".");
  // each client's logo: the one set for it in Social (dashboard), else its logo in Previous clients / Branding, else its first letter
  const normName = (x) => String(x || "").trim().toLowerCase();
  const logoOf = (name) => {
    const n = normName(name); if (!n) return "";
    const SL = C.socialLogos || {};
    for (const k in SL) if (normName(k) === n && SL[k]) return SL[k];
    const c = (C.clients || []).find((x) => normName(x.name) === n && (x.logo || x.src)); if (c) return c.logo || c.src;
    const b = brands.find((x) => (normName(x.name) === n || normName(x.nameAr) === n) && x.logo && x.logo.src);
    if (b) return b.logo.src;
    // "Fatty Dabs" also finds "Fatty Dab’s Burger Shack", and "Jarwan Coffee" finds "Jarwan"
    const w = (x) => normName(x).replace(/[’']/g, "") + " ", nw = w(name);
    const near = (C.clients || []).find((x) => normName(x.name).length > 4 && (x.logo || x.src) && (w(x.name).startsWith(nw) || nw.startsWith(w(x.name))));
    return near ? near.logo || near.src : "";
  };
  const avatar = (name, cls = "ig-av") => {
    const lg = logoOf(name);
    // the Previous-clients logos are white, so they sit on purple instead of the light circle
    if (lg) return `<i class="${cls} has-lg${(C.clients || []).some((x) => (x.logo || x.src) === lg) ? " is-lt" : ""}"><img src="${esc(lg)}" alt="" loading="lazy" decoding="async"></i>`;
    if (!String(name || "").trim()) return `<i class="${cls} is-blank"></i>`;   // no name: a plain purple circle (not my logo)
    return `<i class="${cls}">${esc((name || "?").trim()[0] || "?")}</i>`;
  };
  // grids and rows: the client's white logo on a purple circle when one is set (dashboard 🖼), else the usual picture
  const markOf = (name) => { const n = normName(name), SM = C.socialMarks || {}; for (const k in SM) if (normName(k) === n && SM[k]) return SM[k]; return ""; };
  const igHead = (brand, n, mk) => { const m = mk && markOf(brand); return `<div class="ig-head">${m ? `<i class="ig-av has-lg is-mark"><img src="${esc(m)}" alt="" loading="lazy" decoding="async"></i>` : avatar(brand)}<div><b><bdi>${esc(handle(brand))}</bdi></b>${n ? `<span>${num(n)} ${t("so.postsN")}</span>` : ""}</div></div>`; };
  // stories are plain 9:16 frames (the story look lives in the stories bar / viewer)
  const socItem = (s, frameAr) => `
    <figure class="so ${s.format}" style="--ar:${frameAr || FMT[s.format][0]}" data-si="${soc.indexOf(s)}">
      <div class="so-frame" data-zoom='${zoomData(s, FMT[s.format][0])}' data-cursor="view">${imgHtml(s)}</div>
      <figcaption><span>${esc(s.brand || "")}</span><span>${t("social." + s.format)}</span></figcaption>
    </figure>`;
  const ACT3 = `<span class="ig-acts"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1-4.2A8 8 0 1 1 20 12z"/></svg><svg viewBox="0 0 24 24"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg></span>`;
  const IG_ACTS = `<div class="ig-actions" aria-hidden="true">${ACT3}<span></span><svg class="ig-save" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg></div>`;
  // bare: inside the gallery the client's logo and name sit in the group title, so the post keeps only like · comment · share
  const igPost = (s, bare) => bare ? `
    <figure class="so igp igp--bare ${s.format}" data-si="${soc.indexOf(s)}">
      <div class="ig-card ig-post">
        <div class="so-frame" style="--ar:${FMT[s.format][0]}" data-zoom='${zoomData(s, FMT[s.format][0])}' data-cursor="view">${imgHtml(s)}</div>
        <div class="ig-actions" aria-hidden="true">${ACT3}</div>
      </div>
    </figure>` : `
    <figure class="so igp ${s.format}" data-si="${soc.indexOf(s)}">
      <div class="ig-card ig-post">${igHead(s.brand)}<span class="ig-more" aria-hidden="true"><i></i><i></i><i></i></span>
        <div class="so-frame" style="--ar:${FMT[s.format][0]}" data-zoom='${zoomData(s, FMT[s.format][0])}' data-cursor="view">${imgHtml(s)}</div>
        ${IG_ACTS}
      </div>
      <figcaption><span>${esc(s.brand || "")}</span><span>${t("social." + s.format)}</span></figcaption>
    </figure>`;
  const tileHtml = (a, z = true) => z ? `<div class="ig-t" data-zoom='${zoomData(pic(a), "4/5")}' data-cursor="view">${imgHtml(pic(a))}</div>` : `<div class="ig-t">${imgHtml(pic(a))}</div>`;
  // a grid: the whole card opens it full screen (data-grid-open), then a tile opens as a photo you can swipe through
  const igGrid = (g, open) => `
    <figure data-gi="${grids.indexOf(g)}" class="ig${open != null ? " ig--open" : ""}"${open != null ? ` data-grid-open="${open}" data-cursor="view" role="button" tabindex="0" aria-label="${esc(g.brand || "")}"` : ""}>
      <div class="ig-card">${igHead(g.brand, g.tiles.length, true)}<div class="ig-tiles">${g.tiles.map((a) => tileHtml(a, open == null)).join("")}</div></div>
      ${open != null ? "" : `<figcaption><span>${esc(g.brand || "")}</span><span>${t("social.grid")}</span></figcaption>`}
    </figure>`;
  const igRow = (g) => `
    <figure class="ig ig--row" data-ri="${rows.indexOf(g)}">
      <div class="ig-card">${igHead(g.brand, 0, true)}
        ${g.art || g.src
          ? `<div class="ig-pano" data-zoom='${zoomData({ art: g.art, src: g.src }, "12/5")}' data-cursor="view">${imgHtml({ art: g.art, src: g.src })}<i class="cut c1"></i><i class="cut c2"></i></div>`
          : `<div class="ig-tiles">${(g.tiles || []).slice(0, 3).map((a, j) => `<div class="ig-t" data-row-open="${rows.indexOf(g)}:${j}" data-cursor="view" role="button" tabindex="0" aria-label="${esc((g.brand || "") + " " + num(j + 1))}">${imgHtml(pic(a))}</div>`).join("")}</div>`}
      </div>
      <figcaption><span>${esc(g.brand || "")}</span><span>${t("social.row")}</span></figcaption>
    </figure>`;
  const carousel = (c, i, bare) => `
    <figure data-cxi="${cars.indexOf(c)}" class="car${typeof i === "number" ? " car--open" : ""}${bare ? " car--bare" : ""}"${typeof i === "number" ? ` data-car-open="${i}" data-cursor="view"` : ""}>
      <div class="ig-card ig-post">${bare ? "" : `${igHead(c.brand)}<span class="ig-more" aria-hidden="true"><i></i><i></i><i></i></span>`}
        <div class="car-view">
          <div class="car-track">${c.slides.map((a) => `<div class="car-s">${imgHtml(pic(a))}</div>`).join("")}</div>
          <button class="car-btn prev" type="button" data-car="-1" aria-label="${t("social.prev")}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button class="car-btn next" type="button" data-car="1" aria-label="${t("social.next")}"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
          <span class="car-n"><b>1</b>/${c.slides.length}</span>
        </div>
        <div class="ig-actions" aria-hidden="true">
          <span class="ig-acts"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1-4.2A8 8 0 1 1 20 12z"/></svg><svg viewBox="0 0 24 24"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg></span>
          <div class="car-dots">${c.slides.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div>
          ${bare ? "<span></span>" : '<svg class="ig-save" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>'}
        </div>
      </div>
      ${bare ? "" : `<figcaption><span>${esc(c.brand || "")}</span><span>${t("social.carousel")} · ${num(c.slides.length)} ${t("so.slides")}</span></figcaption>`}
    </figure>`;
  // the gallery's carousels: still (no sliding) — inside an Instagram frame, the first slide large and the others smaller beside it in one row.
  // The client's name sits in the frame's header and can be typed over in the live preview.
  const carStrip = (c, i) => {
    const k = cars.indexOf(c), ed = !!window.__MM_EDIT, ar = document.documentElement.lang === "ar", n = c.slides.length;
    return `
    <figure data-cxi="${k}" class="car-strip">
        <div class="ig-card cs-card at-start">
          <div class="ig-head">${avatar(c.brand)}<div><b${ed ? ` data-f="c:socialCarousels.${k}.brand"` : ""}><bdi>${esc(c.brand || "")}</bdi></b><span>${t("social.carousel")} · ${num(n)} ${t("so.slides")}</span></div></div>
          <span class="ig-more" aria-hidden="true"><i></i><i></i><i></i></span>
          <div class="cs-view">
            <div class="cs-track" data-car-open="${i}" data-cursor="view" role="button" tabindex="0" aria-label="${esc((c.brand || "") + " · " + t("social.carousel"))}">${c.slides.map((a) => `<div class="cs-s">${imgHtml(pic(a))}</div>`).join("")}</div>
            <span class="cs-n"><b>${num(1)}</b>/${num(n)}</span>
            ${n > 1 ? `<button type="button" class="cs-nav prev" data-cs-go="-1" aria-label="${ar ? "السابق" : "Previous"}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="cs-nav next" data-cs-go="1" aria-label="${ar ? "التالي" : "Next"}"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>` : ""}
            ${n > 1 ? `<button type="button" class="cs-swipe" data-cs-next aria-label="${ar ? "السلايد التالي" : "Next slide"}"><svg class="cs-hand" viewBox="0 0 24 24"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.9-2.6L4.2 14a1.5 1.5 0 0 1 2.4-1.8L9 15"/></svg><span class="cs-tl">${ar ? "شوف الكاروسيل" : "View carousel"}</span><span class="cs-tp">${ar ? "اسحب" : "Swipe"}</span><svg class="cs-arr" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>` : ""}
          </div>
          <div class="ig-actions" aria-hidden="true">${ACT3}<div class="cs-dots">${c.slides.map((_, j) => `<i${j ? "" : ' class="on"'}></i>`).join("")}</div><svg class="ig-save" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg></div>
        </div>
    </figure>`;
  };
  // a carousel's swipe: counter and dots follow; the button hides after the first swipe on a phone and on the last slide
  document.addEventListener("scroll", (e) => {
    const tr = e.target; if (!tr.classList || !tr.classList.contains("cs-track")) return;
    const card = tr.closest(".cs-card"), w = tr.clientWidth; if (!w) return;
    const j = Math.round(Math.abs(tr.scrollLeft) / w), last = tr.children.length - 1;
    const nb = $(".cs-n b", card); if (nb) nb.textContent = num(j + 1);
    $$(".cs-dots i", card).forEach((d, x) => d.classList.toggle("on", x === j));
    if (j > 0) card.classList.add("swiped");
    card.classList.toggle("at-end", j >= last); card.classList.toggle("at-start", j === 0);
  }, true);
  // the button: next slide (back to the first after the last)
  const csGo = (tr, j) => { const w = tr.clientWidth, rtl = getComputedStyle(tr).direction === "rtl"; glide(tr, (rtl ? -1 : 1) * j * w); };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cs-next],[data-cs-go]"); if (!b) return;
    e.stopPropagation();
    const tr = $(".cs-track", b.closest(".cs-view")); if (!tr || tr._gl) return;
    const j = Math.round(Math.abs(tr.scrollLeft) / tr.clientWidth), n = tr.children.length;
    const step = +(b.dataset.csGo || 1); csGo(tr, Math.max(0, Math.min(n - 1, j + step)));
  });
  // a laptop: drag the slides with the mouse; a drag is not a click (it doesn't open the full view)
  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const tr = e.target.closest && e.target.closest(".cs-track"); if (!tr || tr._gl) return;
    const x0 = e.clientX, s0 = tr.scrollLeft, w = tr.clientWidth, rtl = getComputedStyle(tr).direction === "rtl", n = tr.children.length;
    let moved = false; tr.style.scrollSnapType = "none"; tr.classList.add("dragging");
    const mv = (ev) => { const dx = ev.clientX - x0; if (Math.abs(dx) > 5) moved = true; tr.scrollLeft = s0 - dx; };
    const up = (ev) => {
      removeEventListener("pointermove", mv); removeEventListener("pointerup", up); tr.classList.remove("dragging");
      const dx = ev.clientX - x0, j0 = Math.round(Math.abs(s0) / w);
      let j = j0; if (Math.abs(dx) > w * 0.15) j = j0 + ((dx < 0) !== rtl ? 1 : -1);
      j = Math.max(0, Math.min(n - 1, j)); tr.style.scrollSnapType = ""; csGo(tr, j);
      if (moved) tr._dragged = true;
    };
    addEventListener("pointermove", mv); addEventListener("pointerup", up);
    e.preventDefault();
  });
  document.addEventListener("click", (e) => {
    const tr = e.target.closest && e.target.closest(".cs-track");
    if (tr && tr._dragged) { tr._dragged = false; e.stopPropagation(); e.preventDefault(); }
  }, true);
  // single posts and stories keep the dashboard order; the home page shows only the featured posts
  const singles = soc.filter((s) => s.format !== "story");
  const stories = soc.filter((s) => s.format === "story");
  const featured = (() => { const f = singles.filter((s) => s.featured).sort((a, b) => (+a.featured || 1) - (+b.featured || 1)); return (f.length ? f : singles).slice(0, 3); })();
  // the full gallery: single posts · grids · rows · carousels · stories, each grouped by client
  const SO_LIST = { posts: singles, grids: grids.filter((g) => (g.tiles || []).length), rows, carousels: cars, stories };
  const SO_LABEL = { posts: "so.single", grids: "so.grids", rows: "so.rows", carousels: "so.carousels", stories: "so.stories" };
  const SO_TABS = Object.keys(SO_LIST).filter((k) => SO_LIST[k].length);
  const soTotal = SO_TABS.reduce((n, k) => n + SO_LIST[k].length, 0);
  const soTabs = (cur) => `<div class="so-tabs so-tabs--5" role="tablist">${SO_TABS.map((k) => `<button type="button" role="tab" class="so-tab${k === cur ? " on" : ""}" aria-selected="${k === cur}" data-so-tab="${k}">${t(SO_LABEL[k])}<b>${pad2(SO_LIST[k].length)}</b></button>`).join("")}</div>`;
  // clients in the order they first appear in the dashboard; each keeps its items' order
  const byClient = (list) => { const m = new Map(); list.forEach((x, i) => { const k = (x.brand || "").trim(); if (!m.has(k)) m.set(k, []); m.get(k).push([x, i]); }); return [...m]; };
  // a client title: logo + name (+ how many)
  const ghLabel = (name, n) => `<span class="so-gl"><span><bdi>${esc(name || t("so.other"))}</bdi></span></span>${n ? `<b>${pad2(n)}</b>` : ""}`;
  const clientGroups = (list, cls, item, kind = "") => byClient(list).map(([name, xs]) =>
    `<section class="so-group so-client" data-client="${esc(name)}" data-kind="${kind}"><h3 class="so-gh">${ghLabel(name, xs.length)}</h3><div class="${cls}">${xs.map(([x, i]) => item(x, i)).join("")}</div></section>`).join("");

  /* ---------- stories bar: one ring per client, like Instagram ---------- */
  const storyClients = byClient(stories);
  let seenSt = []; try { seenSt = JSON.parse(localStorage.getItem("mm-seen-st") || "[]"); } catch (e) {}
  const storyBar = () => storyClients.length ? `<div class="sty-bar" role="list" aria-label="${isAr ? "القصص" : "Stories"}">${storyClients.map(([name, xs], k) =>
    `<button type="button" class="sty-b${seenSt.includes(name) ? " seen" : ""}" role="listitem" data-story="${k}" data-client="${esc(name)}" aria-label="${esc((name || t("so.other")) + " · " + num(xs.length))}"><span class="sty-ring">${avatar(name, "sty-av")}</span><span class="sty-nm">${esc(name || t("so.other"))}</span></button>`).join("")}</div>` : "";

  const soPanel = (k) => {
    // grids: one per client, side by side on a laptop (stacked on a phone); a grid opens full screen
    if (k === "grids") return `<div class="so-grid-row">${grids.map((g, i) => [g, i]).filter(([g]) => (g.tiles || []).length).map(([g, i]) =>
      `<section class="so-client so-gcol" data-client="${esc((g.brand || "").trim())}" data-kind="grids"><h3 class="so-gh">${ghLabel((g.brand || "").trim())}</h3>${igGrid(g, i)}</section>`).join("")}</div>`;
    // rows: just the Instagram frames, no client title above them
    if (k === "rows") return byClient(rows).map(([name, xs]) => `<section class="so-client so-client--bare" data-client="${esc(name)}" data-kind="rows"><div class="so-grids so-rowsl">${xs.map(([r]) => igRow(r)).join("")}</div></section>`).join("");
    // carousels: up to 3 beside each other; a client with one carousel takes one place, with two takes two, with three or more the whole line
    if (k === "carousels") return `<div class="so-ccols">${byClient(cars).map(([name, xs]) => `<section class="so-group so-client so-ccol" style="--n:${Math.min(3, xs.length)};--n2:${Math.min(2, xs.length)}" data-client="${esc(name)}" data-kind="carousels"><h3 class="so-gh">${ghLabel(name, xs.length > 1 ? xs.length : 0)}</h3><div class="so-cstrip">${xs.map(([c, i]) => carStrip(c, i)).join("")}</div></section>`).join("")}</div>`;
    if (k === "stories") return clientGroups(stories, "so-stories", (s) => socItem(s), "stories");
    return storyBar() + clientGroups(singles, "so-posts", (s) => igPost(s, true), "posts");
  };
  // carousels: arrows, dots and counter follow the swipe
  const wireCars = (root) => $$(".car-view", root).forEach((v) => {
    const tr = $(".car-track", v), dots = $$(".car-dots i", v.parentElement), n = $(".car-n b", v);
    const upd = () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); dots.forEach((d, j) => d.classList.toggle("on", j === i)); n.textContent = i + 1; v.dataset.i = i; v.classList.toggle("first", i === 0); v.classList.toggle("last", i === dots.length - 1); };
    tr.addEventListener("scroll", upd, { passive: true }); upd();
  });
  // glide a swipe track to a scroll position (soft start, soft landing)
  const glide = (tr, to, D = 620) => {
    if (tr._gl) return;
    if (reduce) { tr.scrollLeft = to; return; }
    const from = tr.scrollLeft, ease = (k) => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    tr.style.scrollSnapType = "none"; tr._gl = true; const t0 = performance.now();
    const f = (now) => {
      const k = Math.min(1, (now - t0) / D); tr.scrollLeft = from + (to - from) * ease(k);
      if (k < 1) requestAnimationFrame(f); else { tr.style.scrollSnapType = ""; tr._gl = false; }
    };
    requestAnimationFrame(f);
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-car]"); if (!b) return;
    const tr = $(".car-track", b.closest(".car-view")); if (tr._gl) return;
    const w = tr.clientWidth, dir = (getComputedStyle(tr).direction === "rtl" ? -1 : 1) * +b.dataset.car;
    glide(tr, Math.round(tr.scrollLeft / w) * w + dir * w);
    const car = b.closest(".car"); if (car && car === autoCar) autoRestart();
  });

  // carousels play by themselves: on a laptop while the mouse is over one, on a phone while it sits in the middle of the screen.
  // Only one plays at a time; it loops back to the first slide after the last.
  const AUTO_MS = 2800;
  let autoCar = null, autoT = 0;
  const autoStep = () => {
    const car = autoCar, tr = car && $(".car-track", car);
    if (!tr || !car.isConnected) return autoStop();
    if (tr._gl || tr._touch) return;
    const w = tr.clientWidth, n = tr.children.length; if (n < 2 || !w) return;
    const i = Math.round(Math.abs(tr.scrollLeft) / w), nx = (i + 1) % n;
    glide(tr, (getComputedStyle(tr).direction === "rtl" ? -1 : 1) * nx * w, nx ? 700 : 900);
  };
  const autoRestart = () => { clearInterval(autoT); autoT = setInterval(autoStep, AUTO_MS); };
  const autoStart = (car) => {
    if (car === autoCar) return;
    autoStop(); if (!car || $$(".car-s", car).length < 2) return;
    autoCar = car; car.classList.add("is-auto"); autoRestart();
  };
  const autoStop = () => { clearInterval(autoT); autoT = 0; if (autoCar) autoCar.classList.remove("is-auto"); autoCar = null; };
  document.addEventListener("touchstart", (e) => { const tr = e.target.closest && e.target.closest(".car-track"); if (tr) tr._touch = true; }, { passive: true });
  document.addEventListener("touchend", (e) => { const tr = e.target.closest && e.target.closest(".car-track"); if (tr) { tr._touch = false; if (autoCar && autoCar.contains(tr)) autoRestart(); } }, { passive: true });
  const covered = () => $(".stv.open, .gv.open, .viewer.open, .modal.open");
  if (fine) {
    document.addEventListener("pointerover", (e) => { const car = e.target.closest && e.target.closest(".car"); if (car && !covered()) autoStart(car); });
    document.addEventListener("pointerout", (e) => { const car = e.target.closest && e.target.closest(".car"); if (car && car === autoCar && !(e.relatedTarget && car.contains(e.relatedTarget))) autoStop(); });
  } else {
    let q = 0;
    const pickCar = () => {
      q = 0; if (covered()) return autoStop();
      const mid = innerHeight / 2; let best = null, bd = 1e9;
      $$(".car").forEach((c) => {
        if (c.closest(".sheet") && !sheet.classList.contains("open")) return;
        const r = c.getBoundingClientRect(); if (!r.height || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return;
        const d = Math.abs(r.top + r.height / 2 - mid); if (d < r.height * 0.45 && d < bd) { bd = d; best = c; }
      });
      best ? autoStart(best) : autoStop();
    };
    window.__mmPickCar = () => { if (!q) q = requestAnimationFrame(pickCar); };
    document.addEventListener("scroll", (e) => { if (e.target.classList && e.target.classList.contains("car-track")) return; window.__mmPickCar(); }, true);
    addEventListener("resize", window.__mmPickCar);
  }
  const pickCarSoon = () => window.__mmPickCar && setTimeout(window.__mmPickCar, 400);

  /* ---------- overlays of their own (story viewer, full-screen grid): the phone's back button closes them ---------- */
  const ovPush = () => { try { history.pushState({ mmOv: 1 }, ""); } catch (e) {} };
  const ovUnlock = () => { if (!$(".sheet.open, .modal.open, .viewer.open, .stv.open, .gv.open")) doc.classList.remove("locked"); };
  const ovClose = (fn) => { if (history.state && history.state.mmOv) history.back(); else fn(); };

  /* ---------- story viewer: each client's stories play one after another, then the next client's ---------- */
  const stv = document.createElement("div");
  stv.className = "stv"; stv.setAttribute("role", "dialog"); stv.setAttribute("aria-modal", "true"); stv.setAttribute("aria-label", isAr ? "القصص" : "Stories");
  stv.innerHTML = `<div class="stv-bg" data-stv-x></div>
    <button class="stv-arw prev" type="button" data-stv-go="-1" aria-label="${t("social.prev")}">${isAr ? ICON.next : ICON.prev}</button>
    <div class="stv-card">
      <div class="stv-media"></div>
      <div class="stv-shade" aria-hidden="true"></div>
      <div class="stv-bars"></div>
      <div class="stv-top"><span class="stv-who"></span><button class="stv-x" type="button" data-stv-x aria-label="${t("sheet.close")}">✕</button></div>
    </div>
    <button class="stv-arw next" type="button" data-stv-go="1" aria-label="${t("social.next")}">${isAr ? ICON.prev : ICON.next}</button>`;
  document.body.append(stv);
  const stCard = $(".stv-card", stv), stMedia = $(".stv-media", stv), stBars = $(".stv-bars", stv), stWho = $(".stv-who", stv);
  const ST_MS = 5000;
  let stC = 0, stI = 0, stEl = 0, stLast = 0, stRaf = 0, stHold = false, stLoad = false, stFrom = null;
  const stList = (c) => storyClients[c][1].map(([s]) => s);
  const stSeen = (c) => {
    const name = storyClients[c][0]; if (!seenSt.includes(name)) { seenSt.push(name); try { localStorage.setItem("mm-seen-st", JSON.stringify(seenSt)); } catch (e) {} }
    $$(`.sty-b[data-story="${c}"]`).forEach((b) => b.classList.add("seen"));
  };
  const stShow = (c, i, anim) => {
    stC = c; stI = i; stEl = 0; stLast = performance.now();
    const list = stList(c), s = list[i], name = storyClients[c][0];
    stWho.innerHTML = `${avatar(name, "stv-av")}<b>${esc(name || t("so.other"))}</b><span>${num(i + 1)}/${num(list.length)}</span>`;
    stBars.innerHTML = list.map((_, j) => `<i><b style="transform:scaleX(${j < i ? 1 : 0})"></b></i>`).join("");
    stMedia.innerHTML = imgHtml(s);
    const v = $("video", stMedia), im = $("img", stMedia);
    if (v) { v.loop = false; v.currentTime = 0; v.play().catch(() => {}); }
    stLoad = !!(im && !im.complete); if (im) { im.loading = "eager"; im.onload = im.onerror = () => { stLoad = false; stLast = performance.now(); }; }
    // the next picture loads while this one plays
    const nx = list[i + 1] || (storyClients[c + 1] && stList(c + 1)[0]); if (nx && nx.src) { const p = new Image(); p.src = nx.src; }
    if (i === list.length - 1) stSeen(c);
    if (anim && !reduce) stCard.animate(anim > 0
      ? [{ transform: "translateX(18%) rotateY(-28deg) scale(.92)", opacity: 0 }, { transform: "none", opacity: 1 }]
      : [{ transform: "translateX(-18%) rotateY(28deg) scale(.92)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" });
  };
  const stNext = () => {
    const n = stList(stC).length;
    if (stI + 1 < n) stShow(stC, stI + 1);
    else if (stC + 1 < storyClients.length) stShow(stC + 1, 0, 1);
    else stClose();
  };
  const stPrev = () => {
    if (stI > 0) stShow(stC, stI - 1);
    else if (stC > 0) stShow(stC - 1, 0, -1);
    else stShow(stC, 0);
  };
  const stTick = (now) => {
    stRaf = requestAnimationFrame(stTick);
    const dt = now - stLast; stLast = now;
    if (stHold || stLoad || document.hidden) return;
    const v = $("video", stMedia);
    let p;
    if (v) { p = v.duration ? v.currentTime / v.duration : 0; if (v.ended) p = 1; }
    else { stEl += Math.min(dt, 100); p = stEl / ST_MS; }
    const bar = stBars.children[stI] && stBars.children[stI].firstChild;
    if (bar) bar.style.transform = `scaleX(${Math.min(1, p).toFixed(4)})`;
    if (p >= 1) stNext();
  };
  const stOpen = (c, from) => {
    if (!storyClients[c]) return;
    stFrom = from || null; autoStop();
    stv.classList.add("open"); doc.classList.add("locked"); ovPush();
    stShow(c, 0);
    cancelAnimationFrame(stRaf); stLast = performance.now(); stRaf = requestAnimationFrame(stTick);
    // grows out of the ring that was tapped
    if (from && !reduce) {
      const a = from.getBoundingClientRect(), b = stCard.getBoundingClientRect();
      stCard.animate([{ transform: `translate(${a.left + a.width / 2 - (b.left + b.width / 2)}px, ${a.top + a.height / 2 - (b.top + b.height / 2)}px) scale(${(a.width / b.width).toFixed(3)})`, borderRadius: "50%", opacity: 0.4 }, { transform: "none", borderRadius: getComputedStyle(stCard).borderRadius, opacity: 1 }], { duration: 460, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
    $(".stv-x", stv).focus({ preventScroll: true });
  };
  const stShut = () => {
    if (!stv.classList.contains("open")) return;
    cancelAnimationFrame(stRaf); stRaf = 0;
    const v = $("video", stMedia); if (v) v.pause();
    stv.classList.remove("open"); stHold = false; stv.classList.remove("hold");
    setTimeout(() => { if (!stv.classList.contains("open")) stMedia.innerHTML = ""; }, 400);
    ovUnlock(); pickCarSoon();
    if (stFrom && stFrom.isConnected) stFrom.focus({ preventScroll: true });
  };
  const stClose = () => ovClose(stShut);
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-story]"); if (b) { e.preventDefault(); stOpen(+b.dataset.story, b); } });
  stv.addEventListener("click", (e) => {
    if (e.target.closest("[data-stv-x]")) return stClose();
    const g = e.target.closest("[data-stv-go]"); if (g) { const d = +g.dataset.stvGo; d > 0 ? stNext() : stPrev(); }
  });
  // hold to pause · tap the start side for back, the rest for next · swipe sideways for the next client · swipe down to close
  {
    let x0 = 0, y0 = 0, tDown = 0, down = false;
    stCard.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || e.button > 0) return;
      down = true; x0 = e.clientX; y0 = e.clientY; tDown = performance.now();
      stHold = true; stv.classList.add("hold"); const v = $("video", stMedia); if (v) v.pause();
      try { stCard.setPointerCapture(e.pointerId); } catch (er) {}
    });
    const up = (e) => {
      if (!down) return; down = false;
      stHold = false; stv.classList.remove("hold"); const v = $("video", stMedia); if (v) v.play().catch(() => {});
      if (e.type === "pointercancel") return;
      const dx = e.clientX - x0, dy = e.clientY - y0, held = performance.now() - tDown;
      if (dy > 90 && Math.abs(dy) > Math.abs(dx)) return stClose();
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {            // a swipe moves to the next / previous client
        const fwd = isAr ? dx > 0 : dx < 0;
        if (fwd) { if (stC + 1 < storyClients.length) stShow(stC + 1, 0, 1); else stClose(); }
        else if (stC > 0) stShow(stC - 1, 0, -1);
        return;
      }
      if (held > 260 || Math.hypot(dx, dy) > 12) return;                  // a long press only paused
      const r = stCard.getBoundingClientRect(), k = (e.clientX - r.left) / r.width;
      (isAr ? k > 0.66 : k < 0.34) ? stPrev() : stNext();
    };
    stCard.addEventListener("pointerup", up); stCard.addEventListener("pointercancel", up);
  }

  /* ---------- a grid full screen: the whole feed fits the screen; tap a post to swipe through them ---------- */
  const gv = document.createElement("div");
  gv.className = "gv"; gv.setAttribute("role", "dialog"); gv.setAttribute("aria-modal", "true");
  gv.innerHTML = `<div class="gv-top"><span class="gv-who"></span><button class="gv-x" type="button" data-gv-x>${t("sheet.close")}</button></div>
    <div class="gv-body"><div class="gv-grid"></div></div>
    <div class="gv-ph" aria-hidden="true">
      <button class="gv-back" type="button" data-gv-back>${isAr ? ICON.next : ICON.prev}<span>${isAr ? "الجريد" : "Grid"}</span></button>
      <div class="gv-track"></div>
      <button class="gv-arw prev" type="button" data-gv-go="-1" aria-label="${t("social.prev")}">${ICON.prev}</button>
      <button class="gv-arw next" type="button" data-gv-go="1" aria-label="${t("social.next")}">${ICON.next}</button>
      <span class="gv-n"></span>
    </div>`;
  document.body.append(gv);
  const gvGrid = $(".gv-grid", gv), gvTrack = $(".gv-track", gv), gvPh = $(".gv-ph", gv), gvN = $(".gv-n", gv);
  let gvTiles = [];
  const gvFit = () => {
    const rows = Math.ceil(gvTiles.length / 3) || 1, top = $(".gv-top", gv).offsetHeight;
    const u = parseFloat(getComputedStyle(doc).fontSize) / 16, W = Math.min(innerWidth - 28, 1100 * u), H = innerHeight - top - 36;
    gvGrid.style.width = `${Math.round(Math.min(W, Math.max(H * 3 / (rows * 1.25), Math.min(W, 300))))}px`;
  };
  const gvAt = () => Math.round(gvTrack.scrollLeft / (gvTrack.clientWidth || 1));
  const gvCount = () => { const i = gvAt(); gvN.textContent = `${num(i + 1)} / ${num(gvTiles.length)}`; gvPh.classList.toggle("first", i === 0); gvPh.classList.toggle("last", i === gvTiles.length - 1); };
  gvTrack.addEventListener("scroll", gvCount, { passive: true });
  const gvPhoto = (i) => {
    gv.classList.add("ph"); gvPh.setAttribute("aria-hidden", "false");
    const go = () => { gvTrack.style.scrollSnapType = "none"; gvTrack.scrollLeft = i * gvTrack.clientWidth; gvTrack.style.scrollSnapType = ""; gvCount(); };
    go(); requestAnimationFrame(go);
    $(".gv-back", gv).focus({ preventScroll: true });
  };
  const gvGridMode = () => { gv.classList.remove("ph"); gvPh.setAttribute("aria-hidden", "true"); $$("video", gvTrack).forEach((v) => v.pause()); };
  // solo: a row — opens straight on the tapped post, arrows / swipe move to the others, a tap beside it closes
  const gvOpen = (i, from, list = grids, solo = -1) => {
    const g = list[i]; if (!g) return; gv.classList.toggle("solo", solo >= 0);
    gvTiles = (g.tiles || []).map(pic); autoStop();
    gv.setAttribute("aria-label", g.brand || t("social.grid"));
    $(".gv-who", gv).innerHTML = `${avatar((g.brand || "").trim(), "gv-av")}<b>${esc((g.brand || "").trim() || t("so.other"))}</b><span>${num(gvTiles.length)} ${t("so.postsN")}</span>`;
    gvGrid.innerHTML = gvTiles.map((a, j) => `<button type="button" class="gv-t" data-gv-i="${j}" style="--j:${j}" aria-label="${num(j + 1)}">${imgHtml(a)}</button>`).join("");
    gvTrack.innerHTML = gvTiles.map((a) => `<div class="gv-s">${imgHtml(a)}</div>`).join("");
    gvGridMode(); gv.classList.add("open"); doc.classList.add("locked"); ovPush(); gvFit();
    if (solo >= 0) gvPhoto(solo);
    $(".gv-x", gv).focus({ preventScroll: true });
  };
  const gvShut = () => { if (!gv.classList.contains("open")) return; gv.classList.remove("open", "ph"); $$("video", gv).forEach((v) => v.pause()); ovUnlock(); pickCarSoon(); };
  const gvClose = () => ovClose(gvShut);
  document.addEventListener("click", (e) => { const r = e.target.closest("[data-row-open]"); if (r) { const [i, j] = r.dataset.rowOpen.split(":"); gvOpen(+i, r, rows, +j); } });
  document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-row-open]")) { e.preventDefault(); e.target.click(); } });
  gv.addEventListener("click", (e) => {
    if (e.target.closest("[data-gv-x]")) return gvClose();
    if (e.target.closest("[data-gv-back]")) return gvGridMode();
    const tl = e.target.closest("[data-gv-i]"); if (tl) return gvPhoto(+tl.dataset.gvI);
    const go = e.target.closest("[data-gv-go]"); if (go) { const w = gvTrack.clientWidth; glide(gvTrack, Math.max(0, Math.min(gvTiles.length - 1, gvAt() + +go.dataset.gvGo)) * w, 480); return; }
    if (gv.classList.contains("ph") && !e.target.closest(".gv-s img, .gv-s video, .gv-s svg")) return (gv.classList.contains("solo") ? gvClose() : gvGridMode());   // a tap beside the photo goes back to the grid
    if (!gv.classList.contains("ph") && (e.target === gv || e.target.classList.contains("gv-body"))) gvClose();
  });
  addEventListener("resize", () => { if (gv.classList.contains("open")) { gvFit(); if (gv.classList.contains("ph")) { const i = Math.round(+gvN.textContent.split("/")[0].replace(/[^\d]/g, "") || 1) - 1; gvTrack.scrollLeft = i * gvTrack.clientWidth; } } });

  // the phone's back button and the Esc / arrow keys reach these first
  window.__mmPop = () => {
    if (stv.classList.contains("open")) { stShut(); return true; }
    if (gv.classList.contains("open")) { gvShut(); return true; }
    return false;
  };
  addEventListener("keydown", (e) => {
    const L = isAr ? "ArrowRight" : "ArrowLeft", R = isAr ? "ArrowLeft" : "ArrowRight";
    if (stv.classList.contains("open")) {
      if (e.key === "Escape") stClose(); else if (e.key === R) stNext(); else if (e.key === L) stPrev();
      else if (e.key === " ") { stHold = !stHold; stv.classList.toggle("hold", stHold); } else return;
      e.preventDefault(); e.stopImmediatePropagation(); return;
    }
    if (gv.classList.contains("open")) {
      if (e.key === "Escape") { gv.classList.contains("ph") && !gv.classList.contains("solo") ? gvGridMode() : gvClose(); }
      else if (gv.classList.contains("ph") && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { const w = gvTrack.clientWidth; glide(gvTrack, Math.max(0, Math.min(gvTiles.length - 1, gvAt() + (e.key === "ArrowRight" ? 1 : -1))) * w, 480); }
      else return;
      e.preventDefault(); e.stopImmediatePropagation();
    }
  }, true);
  const soSwitch = (root, k) => {
    root.querySelectorAll("[data-so-tab]").forEach((b) => { const on = b.dataset.soTab === k; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    const panel = root.querySelector("[data-so-panel]");
    panel.classList.add("swap");
    setTimeout(() => { panel.innerHTML = soPanel(k); panel.dataset.k = k; panel.classList.remove("swap"); wireCars(panel); pickCarSoon(); }, reduce ? 0 : 220);
  };
  const soHome = $("[data-social]");
  soHome.innerHTML = `
    ${featured.length ? `<h3 class="so-gh so-feat-h" data-reveal><span data-tk="so.featured">${t("so.featured")}</span></h3>
    <div class="so-posts so-feat">${featured.map((s) => igPost(s)).join("")}</div>` : ""}
    <div class="so-more" data-reveal><button class="so-all-btn" type="button" data-all><span class="so-all-ic">${ICON.grid}</span><span data-tk="social.all">${t("social.all")}</span><b>${pad2(soTotal)}</b><i>${ICON.arrow}</i></button></div>`;
  // the full gallery — opens on Single posts
  const openAll = async (tab = SO_TABS[0] || "posts") => {
    await showSheet([0], 0, () => `
    <article class="sh sh-social">
      <header class="sh-head"><p class="label sh-kicker">${pad2(soTotal)} ${t("sheet.items")}</p><h2 class="sh-title" id="sheet-t" data-split>${t("social.allT")}</h2></header>
      ${soTabs(tab)}
      <div class="so-panel" data-so-panel data-k="${tab}">${soPanel(tab)}</div>
    </article>`, t("sec.social"));
    wireCars(sBody); sheet.scrollTop = 0; sBody.scrollTop = 0;
  };
  $("[data-all]").addEventListener("click", () => openAll());
  window.__mmOpenAll = openAll;   // the dashboard live preview reopens the gallery after a refresh
  const openCar = (i) => showSheet(cars, i, (c) => `
    <article class="sh sh-car">
      <header class="sh-head"><p class="label sh-kicker">${t("social.carousel")} · ${num(c.slides.length)} ${t("so.slides")}</p><h2 class="sh-title" id="sheet-t" data-split>${esc(c.brand || "")}</h2></header>
      <div class="so-cars is-one">${carousel(c)}</div>
    </article>`, t("sec.social"));
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-car]")) return;                 // the small arrows inside still flip slides
    const c = e.target.closest("[data-car-open]"); if (c) openCar(+c.dataset.carOpen);
  });
  // dots / counter follow the swipe for every carousel, including ones drawn later
  document.addEventListener("scroll", (e) => {
    const tr = e.target; if (!tr.classList || !tr.classList.contains("car-track")) return;
    const v = tr.parentElement, dots = $$(".car-dots i", v.closest(".car")), i = Math.round(tr.scrollLeft / tr.clientWidth);
    dots.forEach((d, j) => d.classList.toggle("on", j === i)); const n = $(".car-n b", v); if (n) n.textContent = i + 1;
    v.classList.toggle("first", i === 0); v.classList.toggle("last", i === dots.length - 1);
  }, true);
  // a grid opens full screen as one whole grid (never a single post)
  document.addEventListener("click", (e) => { if (e.target.closest(".mm-bar, .mm-b")) return; const g = e.target.closest("[data-grid-open]"); if (g) { e.preventDefault(); gvOpen(+g.dataset.gridOpen, g); } });
  document.addEventListener("keydown", (e) => { const g = e.target.closest && e.target.closest("[data-grid-open]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); gvOpen(+g.dataset.gridOpen, g); } });
  sBody.addEventListener("click", (e) => {
    const b = e.target.closest("[data-so-tab]"); if (!b) return;
    const art = b.closest(".sh-social"); if (!art) return;
    soSwitch(art, b.dataset.soTab, true);
  });

  /* ======================= PRINT ======================= */
  // posters as before: the home page shows the first three; "View all print designs" (always there, like Social media) opens everything
  const pr = C.print || {};
  const prCap = (p) => { const lb = String(tv(p.label) || "").trim(), nm = String(tv(p.name) || "").trim(); return lb ? `<b>${esc(lb)}</b><span>${esc(nm)}</span>` : `<b>${esc(nm)}</b>`; };
  const posterHtml = (p, i) => `<figure class="poster" data-reveal style="--i:${i}" data-pi="posters:${i}"><span class="pin" aria-hidden="true"></span>${media(p, { ar: "600/850" })}<figcaption>${prCap(p)}</figcaption></figure>`;
  // "View all print designs": three sections — Menus · Posters · Packaging — each grouped by client;
  // every frame takes its design's own shape (A4 portrait, A3 landscape…)
  const prAr = document.documentElement.lang === "ar", prEd = !!window.__MM_EDIT;
  const PR_KINDS = [["menus", "Menus", "المنيوهات"], ["posters", "Posters", "البوسترات"], ["packaging", "Packaging", "التغليف"]];
  const prItem = (k, p, i) => `<figure class="pr-it" data-pi="${k}:${i}">
      <div class="pr-fr" data-zoom='${zoomData(p, "3/4")}' data-cursor="view">${imgHtml(p)}</div>
      ${prEd ? `<figcaption data-f="c:print.${k}.${i}.name">${esc(String(tv(p.name) || "").trim())}</figcaption>` : ""}
    </figure>`;
  const prSections = () => PR_KINDS.map(([k, en, ar]) => {
    const list = pr[k] || [], groups = new Map();
    list.forEach((p, i) => { const nm = String(tv(p.name) || "").trim(); if (!groups.has(nm)) groups.set(nm, []); groups.get(nm).push([p, i]); });
    return `<section class="pr-sec" data-pk="${k}">
      <h3 class="pr-h"><span>${prAr ? ar : en}</span><b>${pad2(list.length)}</b><i aria-hidden="true"></i></h3>
      <div class="pr-grid">${[...groups].map(([nm, xs]) => `<div class="pr-cl" data-name="${esc(nm)}"><p class="pr-cn">${esc(nm || (prAr ? "بدون اسم" : "No name yet"))}</p><div class="pr-row">${xs.map(([p, i]) => prItem(k, p, i)).join("")}</div></div>`).join("")}${!list.length && !prEd ? `<div class="pr-empty"><span>${prAr ? "قريباً" : "Coming soon"}</span></div>` : ""}</div>
    </section>`;
  }).join("");
  // each frame takes its picture's shape once it is known
  const prShape = (im) => {
    const f = im.closest && im.closest(".pr-it"); if (!f || !im.naturalWidth) return;
    f.style.setProperty("--r", (im.naturalWidth / im.naturalHeight).toFixed(4));
    const z = im.closest(".pr-fr"); try { const d = JSON.parse(z.dataset.zoom); d.ar = `${im.naturalWidth}/${im.naturalHeight}`; z.dataset.zoom = JSON.stringify(d); } catch (_) {}
  };
  document.addEventListener("load", (e) => { if (e.target.tagName === "IMG" && e.target.closest(".pr-fr")) prShape(e.target); }, true);
  new MutationObserver(() => $$(".pr-fr img").forEach((im) => { if (im.complete && !im._sh) { im._sh = 1; prShape(im); } })).observe(document.body, { childList: true, subtree: true });
  const prTotal = PR_KINDS.reduce((n, [k]) => n + (pr[k] || []).length, 0);
  // the public site shows the press sheet and the print page (assets/js/print.js); the dashboard keeps the plain lists it edits
  const MP = !prEd && window.MMPrint;
  $("[data-print]").innerHTML = `
    ${MP ? MP.home() : `<div class="posters">${(pr.posters || []).slice(0, 3).map(posterHtml).join("")}</div>`}
    <div class="so-more pr-more" data-reveal><button class="so-all-btn" type="button" data-print-all><span class="so-all-ic">${ICON.grid}</span><span>${t("print.all")}</span><b>${pad2(prTotal)}</b><i>${ICON.arrow}</i></button></div>`;
  const showPrint = (k) => { showSheet([0], 0, () => MP.page(pr, { media }), t("sec.print")); setTimeout(() => { MP.mount(sBody, reduce); if (k) MP.go(sBody, k); }, 30); };
  window.__mmPrint = showPrint;
  if (MP) $("[data-print]").addEventListener("click", (e) => { const j = e.target.closest("[data-print-job]"); if (j) showPrint(j.dataset.printJob); });
  $("[data-print-all]").addEventListener("click", () => MP ? showPrint() : showSheet([0], 0, () => `
    <article class="sh sh-print">
      <header class="sh-head"><p class="label sh-kicker">${pad2(prTotal)} ${t("sheet.items")}</p><h2 class="sh-title" id="sheet-t" data-split>${t("print.allT")}</h2></header>
      ${prSections()}
    </article>`, t("sec.print")));
  const posters = $$("[data-par]");

  /* ======================= CAMPAIGNS ======================= */
  // the home page shows the first two; "View all campaigns" (always there) opens every one
  const campHtml = (c, i) => `
    <article class="camp ${i % 2 ? "flip" : ""}" data-cmi="${i}">
      <div class="camp-main" data-reveal>${media(c.main, { ar: "16/10", cls: c.mainFit ? "is-fit" : "", extra: c.mainFit && (c.sloganImg || c.logo) ? `${c.logo ? `<img class="camp-lg" src="${esc(c.logo)}" alt="">` : ""}${c.sloganImg ? `<img class="camp-sl" src="${esc(c.sloganImg)}" alt="">` : ""}` : "" })}${sampleTag(c.sample)}</div>
      <div class="camp-side">
        <div class="camp-info" data-reveal>
          <p class="camp-num">${pad2(i + 1)}</p>
          <h3 class="camp-name">${esc(tv(c.name))}</h3>
          ${c.slogan ? `<p class="camp-slogan">${esc(tv(c.slogan))}</p>` : ""}
          <p class="camp-meta">${esc(tv(c.client))} · ${num(c.year || "")}</p>
          <p class="camp-idea">${esc(tv(c.idea))}</p>
          <p class="camp-del"><span>${t("camp.deliv")}</span>${esc(tv(c.deliverables))}</p>
        </div>
        <div class="camp-more" data-reveal>${(c.more || []).map((m) => media(m, { ar: "4/5" })).join("")}</div>
      </div>
    </article>`;
  // the front of a campaign: one wide banner (logo + slogan + name | the key visual) and a row of picked pictures,
  // each in its own shape (nothing cropped). Little text: the name, the client and the year.
  const ratio = (a, d = 0.8) => { const m = String(a || "").split("/").map(Number); return m.length === 2 && m[0] && m[1] ? m[0] / m[1] : d; };
  const MC = window.MMCamps, isCampWorld = (c) => !!(c && c.world && MC && MC[c.world]);
  const campFront = (c, i) => {
    // one picture for the whole campaign, its name and the button, nothing else
    const ar = document.documentElement.lang === "ar", cover = c.cover || c.main;
    return `<article class="cpc${isCampWorld(c) ? " is-world" : ""}" data-cmi="${i}" data-reveal>
      <div class="cpc-pic">${media(cover, { ar: "1/1", zoom: false })}${sampleTag(c.sample)}</div>
      <div class="cpc-txt">
        <div><h3 class="cpc-name">${esc(tv(c.name))}</h3><p class="cpc-meta">${esc(tv(c.client))}<i></i>${num(c.year || "")}</p></div>
        <button type="button" class="cpc-go" data-camp-open>${ar ? "عرض الحملة" : "View campaign"}<span aria-hidden="true">${ar ? "←" : "→"}</span></button>
      </div>
    </article>`;
  };
  // inside "View all campaigns": the front, then the idea in short, then the whole campaign section by section
  const campInfo = (c) => `<div class="cpf-info" data-reveal>
      ${c.slogan ? `<p class="cpf-slogan">${esc(tv(c.slogan))}</p>` : ""}
      <p class="cpf-idea">${esc(tv(c.idea))}</p>
      ${tv(c.deliverables) ? `<p class="cpf-del"><span>${t("camp.deliv")}</span>${esc(tv(c.deliverables))}</p>` : ""}
    </div>`;
  // inside "View all campaigns": the whole campaign, section by section (packaging, outdoor, posts, stories, photoshoot…)
  // each section: { t: {en, ar}, k: layout name, ar: picture ratio, items: [{ src, w: "wide" | "tall" | "fit" }] }
  const campDetail = (c) => {
    const secs = (c.sections || []).filter((s) => (s.items || []).length);
    if (!secs.length) return "";
    return `<div class="cpd">
      ${c.logo || c.sloganImg ? `<div class="cpd-intro">${c.logo ? `<img class="cpd-logo" src="${esc(c.logo)}" alt="" loading="lazy">` : ""}${c.sloganImg ? `<img class="cpd-slogan" src="${esc(c.sloganImg)}" alt="${esc(tv(c.slogan))}" loading="lazy">` : ""}</div>` : ""}
      ${secs.map((s, n) => `<section class="cpd-sec cpd--${esc(s.k || "grid")}">
        <h4 class="cpd-h"><b>${pad2(n + 1)}</b><span>${esc(tv(s.t))}</span><i aria-hidden="true"></i></h4>
        <div class="cpd-g">${s.items.map((it) => media(it, { ar: it.ar || s.ar || "", cls: it.w ? `is-${esc(it.w)}` : "" })).join("")}</div>
      </section>`).join("")}
    </div>`;
  };
  const camps = C.campaigns || [], cpAr = document.documentElement.lang === "ar";
  $("[data-campaigns]").innerHTML = `<div class="camp-grid">${camps.slice(0, 2).map(campFront).join("")}</div>` + `
    <div class="so-more camp-all" data-reveal><button class="so-all-btn" type="button" data-camp-all><span class="so-all-ic">${ICON.grid}</span><span>${cpAr ? "عرض كل الحملات" : "View all campaigns"}</span><b>${pad2(camps.length)}</b><i>${ICON.arrow}</i></button></div>`;
  // a click anywhere on a campaign (its picture too) opens that campaign's own page
  const campKind = t("sec.campaigns") || (cpAr ? "الحملات" : "Campaigns");
  const campOrder = () => camps.filter(isCampWorld);
  const showCamp = (k) => showSheet(camps, k, (c, k) => {
    if (isCampWorld(c)) {
      setTimeout(() => { W.mount(sBody, reduce); MC.mount(sBody, reduce); }, 30);
      return MC[c.world](c, { media }).replace("<article ", `<article data-cpi="${k}" `);
    }
    return `<article class="sh sh-camp1" data-cpi="${k}"><h2 class="sr-only" id="sheet-t">${esc(tv(c.name))}</h2><div class="camp-wrap">${campFront(c, k)}${campInfo(c)}${campDetail(c)}</div></article>`;
  }, campKind);
  const showCamps = () => showSheet([0], 0, () => `
    <article class="sh sh-camps">
      <header class="sh-head"><p class="label sh-kicker">${pad2(camps.length)} ${cpAr ? "حملات" : "campaigns"}</p><h2 class="sh-title" id="sheet-t" data-split>${cpAr ? "كل الحملات" : "All campaigns"}</h2></header>
      <div class="camps-all">${camps.map((c, i) => `${campFront(c, i)}`).join("")}</div>
    </article>`, campKind);
  window.__mmCamp = (k) => camps[k] && showCamp(k);      // edit mode comes back to the same campaign after a refresh
  document.addEventListener("click", (e) => {
    const nx = e.target.closest("[data-camp-next]");
    if (nx) { const l = campOrder(), i = l.indexOf(camps[+nx.closest("[data-cpi]").dataset.cpi]); return showCamp(camps.indexOf(l[(i + 1) % l.length])); }
    const card = e.target.closest(".cpc[data-cmi]"); if (!card || card.closest(".sh-camp1")) return;
    const all = !!card.closest(".sh-camps"), y = sBody.scrollTop;
    if (all) setBack(() => { showCamps(); setTimeout(() => { sBody.scrollTop = y; }, 360); });
    showCamp(+card.dataset.cmi);
  });
  $("[data-camp-all]").addEventListener("click", () => { setBack(null); showCamps(); });

  /* ======================= ABOUT ======================= */
  // "Oct 2025 — Sep 2026" → start on one line, end under it (like the CV)
  const yrs = (v) => { const p = String(tv(v) || "").split(/\s+[—–-]\s+/); return p.length === 2 ? `<span>${esc(p[0])} —</span> <span>${esc(p[1])}</span>` : `<span>${esc(p[0])}</span>`; };
  // ID badge: the name on two lines
  const bdLines = (v, wrap) => String(v || "").trim().split(/\s+/).map((w, i) => wrap ? `<span style="--i:${i}"><b>${esc(w)}</b></span>` : esc(w)).join(wrap ? "" : "<br>");
  // In the dashboard's live preview (window.__MM_EDIT) every text here is tagged so it can be edited in place:
  // data-f = a field of your details, data-tk = a site text, data-row = one line of a list.
  const EDIT = !!window.__MM_EDIT;
  const ef = (path) => (EDIT ? ` data-f="${path}"` : "");
  // a line left empty is not shown on the real site
  if (!EDIT) { const filled = (x) => [x.years, x.place, x.role, x.school, x.degree].some((v) => String(tv(v) || "").trim()); S.experience = (S.experience || []).filter(filled); S.education = (S.education || []).filter(filled); }
  // the About photo: wide, melting into the page; the intro sits in its dark side (mirrored in Arabic)
  const abHero = () => `
    <div class="ab-hero">
      <div class="ab-hero-ph"${EDIT ? ' data-img="aboutPhoto"' : ""}><img src="${esc(S.aboutPhoto || "assets/img/about-photo.jpg")}" alt="${esc(tv(S.name) || "")}" fetchpriority="high" decoding="async"></div>
      <div class="ab-hero-tx">
        <div class="ab-head">
          <span class="ab-pf" aria-hidden="true">${[..."Portfolio"].map((c, i) => `<b style="--k:${i}">${c}</b>`).join("")}</span>
          <div class="ab-nm"><h1 class="ab-name"${ef("name")}>${EDIT ? esc(tv(S.name)) : String(tv(S.name) || "").trim().split(/\s+/).map((w) => `<span>${esc(w)}</span>`).join(" ")}</h1></div>
          <p class="ab-role" data-tk="badge.roleV">${t("badge.roleV")}</p>
          <p class="ab-loc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.6"/></svg><span data-tk="about.basedV">${t("about.basedV")}</span></p>
        </div>
        <p class="ab-p" data-tk="about.p">${t("about.p")}</p>
        <div class="ab-edu" data-ab-edu>${abEdu()}</div>
        ${abTools()}
      </div>
    </div>`;
  // the tools she works with: small app tiles in the site's purple; they lift and glow under the mouse
  const abTools = () => {
    const ar = document.documentElement.lang === "ar";
    const TOOLS = [
      ["Ps", "Photoshop"], ["Ai", "Illustrator"], ["Ae", "After Effects"], ["Pr", "Premiere Pro"],
      ["figma", "Figma"], ["ai", ar ? "أدوات الذكاء الاصطناعي" : "AI tools"],
    ];
    const ic = (k) => k === "figma"
      ? '<svg viewBox="0 0 24 24"><path d="M9 3h3v6H9a3 3 0 0 1 0-6zM12 3h3a3 3 0 0 1 0 6h-3zM9 9h3v6H9a3 3 0 0 1 0-6zM15 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM9 15h3v3a3 3 0 1 1-3-3z"/></svg>'
      : k === "ai"
        ? '<svg viewBox="0 0 24 24"><path d="M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6zM17.5 13l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z"/></svg>'
        : `<b>${k}</b>`;
    return `<div class="ab-tools">
          <p class="label xp2-h">${ar ? "الأدوات" : "Tools"}</p>
          <ul>${TOOLS.map(([k, n], i) => `<li style="--t:${i}" tabindex="0" aria-label="${esc(n)}"><span class="tl-ic">${ic(k)}</span><span class="tl-n">${esc(n)}</span></li>`).join("")}</ul>
        </div>`;
  };
  const abEdu = () => `
        ${(S.education || []).length || EDIT ? `<div class="xp2 edu" data-reveal data-list="education">
            <p class="label xp2-h"><span data-tk="about.edu">${t("about.edu")}</span></p>
            <div class="edu-box"><ol class="xp2-list">${(S.education || []).map((x, i) => `<li style="--d:${i}"${EDIT ? ` data-row="education:${i}"` : ""}><span class="xp2-y"${ef(`education.${i}.years`)}>${EDIT ? esc(tv(x.years)) : yrs(x.years)}</span><span class="xp2-r"><b${ef(`education.${i}.school`)}>${esc(tv(x.school))}</b>${tv(x.degree) || EDIT ? `<small${ef(`education.${i}.degree`)}>${esc(tv(x.degree))}</small>` : ""}</span></li>`).join("")}</ol></div>
          </div>` : ""}`;
  const abText = () => `
        ${(() => {
          const real = (S.experience || []).length > 0;
          const rows = real ? S.experience : [0, 1, 2, 3, 4].map(() => ({ years: "20XX — 20XX", role: t("xp.role"), place: t("xp.place") }));
          const live = EDIT && real;
          return `<div class="xp2${real ? "" : " is-ph"}" data-reveal data-list="experience">
            <p class="label xp2-h"><span data-tk="about.exp">${t("about.exp")}</span>${real ? "" : ` <span class="xp2-tag">${t("xp.sample")}</span>`}</p>
            <ol class="xp2-list">${rows.map((x, i) => { const pl = tv(x.place) || "", ro = tv(x.role) || ""; return live
              ? `<li style="--d:${i}" data-row="experience:${i}"><span class="xp2-y"${ef(`experience.${i}.years`)}>${esc(tv(x.years))}</span><span class="xp2-r"><b${ef(`experience.${i}.place`)}>${esc(pl)}</b><small${ef(`experience.${i}.role`)}>${esc(ro)}</small></span></li>`
              : `<li style="--d:${i}"><span class="xp2-y">${yrs(x.years)}</span><span class="xp2-r"><b>${esc(pl || ro)}</b>${pl && ro ? `<small>${esc(ro)}</small>` : ""}</span></li>`; }).join("")}</ol>
          </div>`;
        })()}`;
  $("[data-about]").innerHTML = `${abHero()}
    <div class="about about--nobadge">
      <div class="ab-text" data-ab-text>${abText()}</div>
    </div>`;
  // the photo, name and intro are the first screen; education/experience stay in the About section below
  { const top = $(".ab-hero"), hc = $(".hero-center"); if (top && hc) { hero.classList.add("hero--about"); hc.append(top); } }
  // the live preview redraws just the text column after adding or removing a line (the badge keeps swinging)
  if (EDIT) window.__mmAbout = () => { [["[data-ab-text]", abText], ["[data-ab-edu]", abEdu]].forEach(([s, f]) => { const el = $(s); if (!el) return; el.innerHTML = f(); $$("[data-reveal]", el).forEach((x) => x.classList.add("in")); }); };

  // ID badge on a real lanyard (woven strap + metal swivel clip). Hovering leaves it still;
  // press and drag left/right to swing it — it settles back firmly when you let go.
  {
    const wrap = $(".id-wrap"), badge = $(".id-badge"), card = $(".id-card");
    if (wrap && badge && card) {
      if (S.logo) wrap.style.setProperty("--bd-logo", `url("${new URL(S.logo, location.href).href.replace(/["\\\n]/g, "")}")`);
      const word = isAr ? tv(S.name) : String(tv(S.name)).toUpperCase();
      const label = `${word}  •  PORTFOLIO ${num("2026")}  •  `.repeat(5);
      wrap.insertAdjacentHTML("afterbegin", `<svg class="ly" aria-hidden="true" overflow="visible">
        <defs>
          <linearGradient id="lyMetal" x1="0" x2="1"><stop offset="0" stop-color="#6f6b7c"/><stop offset=".3" stop-color="#f4f2fa"/><stop offset=".55" stop-color="#b9b5c6"/><stop offset=".8" stop-color="#e9e6f2"/><stop offset="1" stop-color="#6f6b7c"/></linearGradient>
          <linearGradient id="lyFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
          <mask id="lyMask" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="4000" height="4000"><rect class="ly-solid" x="-2000" y="0" width="4000" height="4000" fill="#fff"/><rect class="ly-fade" x="-2000" y="-1" width="4000" height="1" fill="url(#lyFade)"/></mask>
        </defs>
        <g mask="url(#lyMask)">
          <path class="ly-shadow"/><path class="ly-band" id="lyPath"/><path class="ly-weave"/><path class="ly-edge-l"/>
          <text class="ly-txt" dy="3.2"><textPath href="#lyPath" startOffset="30">${esc(label)}</textPath></text>
        </g>
        <g class="ly-clip">
          <rect x="-12" y="-30" width="24" height="12" rx="2.5" fill="url(#lyMetal)" stroke="#5b5868" stroke-width=".8"/>
          <rect x="-9" y="-27" width="18" height="2" rx="1" fill="#8d8a99" opacity=".7"/>
          <circle cx="0" cy="-14" r="5" fill="none" stroke="url(#lyMetal)" stroke-width="3.2"/>
          <path d="M0 -9 L0 -4 C -7 -3 -8 6 -3 10 C 0 12 4 11 5 7 L 5 1" fill="none" stroke="url(#lyMetal)" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M5 1 L 2 -1" stroke="url(#lyMetal)" stroke-width="2.6" stroke-linecap="round"/>
        </g></svg>`);
      const svg = $(".ly", wrap), bandPaths = $$("g[mask] path", svg), clip = $(".ly-clip", svg), fade = $(".ly-fade", svg), solid = $(".ly-solid", svg);
      let TOP = 110; const CLIP = 26;            // strap starts this far above the wrap; clip length
      let L = 200, th = 0, w = 0, drag = false, raf = 0, shown = false, last = 0, acc = 0;
      const clamp = (v, a) => Math.max(-a, Math.min(a, v));
      const measure = () => {
        const sec = wrap.closest("section") || wrap.parentElement, kick0 = $(".sec-kicker", sec) || sec;
        const kr = kick0.getBoundingClientRect();
        const hero = $(".ab-hero", sec), hr = hero && hero.getBoundingClientRect();
        // strap starts at the "About" line — or, under the About photo, just below the photo (never across it)
        TOP = Math.max(40, Math.round(wrap.getBoundingClientRect().top - (hr && hr.height ? hr.bottom + 8 : kr.top + kr.height / 2)));
        L = badge.offsetTop + 16 + TOP; fade.setAttribute("y", -TOP); fade.setAttribute("height", TOP * 0.55 + 1); solid.setAttribute("y", -TOP * 0.45);
      };
      const draw = () => {
        const s = Math.sin(th), c = Math.cos(th);
        const ex = s * L, ey = c * L - TOP;                       // slot point (anchor sits TOP px above the wrap)
        const kx = s * (L - CLIP), ky = c * (L - CLIP) - TOP;     // where the strap meets the clip
        const bend = clamp(-w * 160, 14);                          // a woven strap barely bends
        const mx = kx / 2 + c * bend, my = (ky - TOP) / 2 - s * bend;
        const d = `M0 ${-TOP} Q${mx.toFixed(1)} ${my.toFixed(1)} ${kx.toFixed(1)} ${ky.toFixed(1)}`;
        bandPaths.forEach((p) => p.setAttribute("d", d));
        clip.setAttribute("transform", `translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${(-th * 180 / Math.PI).toFixed(2)})`);
        badge.style.transform = `translate(${ex.toFixed(1)}px, ${(ey + TOP - L).toFixed(1)}px) rotate(${(-th * 180 / Math.PI).toFixed(2)}deg)`;
      };
      const sim = () => { if (!drag) { w += -Math.sin(th) * (9.8 / L) * 0.35 - w * 0.075; th += w; } };
      const step = (now) => {
        const dt = last ? Math.min(100, now - last) : 16.7; last = now; acc += dt;
        let n = 0; while (acc >= 16.7 && n < 6) { acc -= 16.7; n++; sim(); } if (n === 6) acc = 0;
        draw();
        if (!drag && Math.abs(th) < 0.0008 && Math.abs(w) < 0.0004) { th = w = 0; draw(); raf = 0; }
        else raf = requestAnimationFrame(step);
      };
      const kick = () => { if (!raf && shown) { last = 0; acc = 0; raf = requestAnimationFrame(step); } };
      const anchor = () => { const r = svg.getBoundingClientRect(); return [r.left, r.top - TOP]; };
      let lt = 0;
      const move = (e) => {
        if (!drag) return;
        const [ax, ay] = anchor();
        const nt = clamp(Math.atan2(e.clientX - ax, Math.max(40, e.clientY - ay)), 1.05);   // left/right only, up to ~60°
        const now = performance.now(), dt = Math.max(8, now - lt) / 16.7; lt = now;
        w = w * 0.5 + ((nt - th) / dt) * 0.5; th = nt;
      };
      const up = () => {
        if (!drag) return; drag = false; wrap.classList.remove("grabbing");
        w = clamp(w, 0.06);
        removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
        kick();
      };
      card.addEventListener("pointerdown", (e) => {
        if (e.button > 0 || !shown) return;
        e.preventDefault();
        drag = true; w = 0; lt = performance.now(); wrap.classList.add("grabbing");
        addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
        kick();
      });
      addEventListener("resize", () => { measure(); draw(); });
      measure(); draw();
      const show = () => {
        if (shown) return; shown = true; wrap.classList.add("ly-on"); measure(); setTimeout(() => { measure(); draw(); kick(); }, 1400);
        if (reduce) { draw(); return; }
        th = 0.32; w = 0; draw(); kick();                          // a small, calm swing in
      };
      new IntersectionObserver((en, ob) => { if (en.some((x) => x.isIntersecting)) { show(); ob.disconnect(); } }, { threshold: 0.35 }).observe(wrap);
    }
  }

  /* ======================= CONTACT + FOOTER ======================= */
  const digits = (s) => String(s || "").replace(/[^\d+]/g, "");
  const CONTACTS = [
    { k: "mail", label: t("contact.email"), value: S.email, href: S.email ? `mailto:${S.email}` : "" },
    { k: "whatsapp", label: "WhatsApp", value: S.links.whatsapp ? "WhatsApp" : "", href: S.links.whatsapp },
    { k: "instagram", label: "Instagram", value: S.links.instagram ? S.links.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@").replace(/\/$/, "") : "", href: S.links.instagram },
    { k: "behance", label: "Behance", value: S.links.behance ? "behance.net" : "", href: S.links.behance },
    { k: "linkedin", label: "LinkedIn", value: S.links.linkedin ? "linkedin.com" : "", href: S.links.linkedin },
    { k: "cv", label: t("nav.cv"), value: S.cv ? "PDF" : "", href: "cv" },
  ];
  ICON.phone = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
  ICON.cv = ICON.dl;
  const primary = S.email ? `mailto:${S.email}` : S.links.whatsapp || "";
  $("[data-contact]").innerHTML = `
    <div class="ct5 wrap">
      <h2 class="ct5-title" id="contact-t" data-split>${t("contact.title")}</h2>
      <p class="ct5-sub" data-reveal>${t("contact.sub")}</p>
      <ul class="ct5-apps">
        ${CONTACTS.map((x, i) => `<li data-reveal style="transition-delay:${i * 70}ms"><a class="ct5-app" data-link="${x.k}" href="${x.href && x.href !== "cv" ? esc(x.href) : "#contact"}" ${x.href === "cv" ? "data-cv3" : x.href ? (x.k === "mail" ? "" : 'target="_blank" rel="noopener noreferrer"') : "data-missing"} aria-label="${esc(x.label)}">
          <span class="ct5-ic">${ICON[x.k]}</span><span class="ct5-l">${esc(x.label)}</span></a></li>`).join("")}
      </ul>
    </div>`;
  $("[data-cv3]").addEventListener("click", (e) => { e.preventDefault(); openCv(); });
  // the email icon: a small card with the address — write in Gmail (a new message to her opens), the mail app, or copy it
  const mailA = $('.ct5-app[data-link="mail"]');
  if (mailA && S.email) mailA.addEventListener("click", (e) => {
    e.preventDefault();
    const ar = document.documentElement.lang === "ar", em = S.email;
    let card = $(".mail-card");
    if (!card) {
      card = document.createElement("div"); card.className = "mail-card"; card.setAttribute("role", "dialog"); card.setAttribute("aria-modal", "true");
      card.innerHTML = `<div class="mc-box">
        <button type="button" class="mc-x" aria-label="${ar ? "إغلاق" : "Close"}">✕</button>
        <span class="mc-ic">${ICON.mail}</span>
        <p class="mc-t">${ar ? "راسليني على الإيميل" : "Send me an email"}</p>
        <p class="mc-em" dir="ltr">${esc(em)}</p>
        <div class="mc-acts">
          <a class="mc-b mc-main" href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(em)}" target="_blank" rel="noopener noreferrer">${ar ? "اكتب رسالة بـ Gmail" : "Write in Gmail"}</a>
          <a class="mc-b" href="mailto:${esc(em)}">${ar ? "تطبيق الإيميل" : "Mail app"}</a>
          <button type="button" class="mc-b mc-copy">${ar ? "نسخ الإيميل" : "Copy email"}</button>
        </div></div>`;
      document.body.append(card);
      const shut = () => card.classList.remove("open");
      card.addEventListener("click", (ev) => { if (ev.target === card || ev.target.closest(".mc-x")) shut(); });
      addEventListener("keydown", (ev) => { if (ev.key === "Escape") shut(); });
      card.querySelector(".mc-copy").addEventListener("click", async (ev) => {
        try { await navigator.clipboard.writeText(em); } catch (_) { const t2 = document.createElement("textarea"); t2.value = em; document.body.append(t2); t2.select(); document.execCommand("copy"); t2.remove(); }
        ev.currentTarget.textContent = ar ? "تم النسخ ✓" : "Copied ✓";
      });
    }
    card.querySelector(".mc-copy").textContent = ar ? "نسخ الإيميل" : "Copy email";
    requestAnimationFrame(() => card.classList.add("open"));
  });
  // Floating WhatsApp button — always bottom-right
  const wa = document.createElement("a");
  wa.className = "wa-float"; wa.setAttribute("aria-label", "WhatsApp");
  wa.innerHTML = ICON.whatsapp;
  if (S.links.whatsapp) { wa.href = S.links.whatsapp; wa.target = "_blank"; wa.rel = "noopener noreferrer"; }
  else { wa.href = "#contact"; wa.setAttribute("data-missing", ""); }
  document.body.append(wa);  $$("[data-missing]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); showToast(t("contact.add")); }));
  /* ======================= THANK YOU, BYE! ======================= */
  const STICKERS = [
    { c: "s1", bg: "#f0abfc", ink: "#4a1170", svg: '<path d="M32 10l11 22-11 22-11-22z"/><path d="M32 10v20" stroke="#f0abfc" stroke-width="2.5" fill="none"/><circle cx="32" cy="33" r="3.2" fill="#f0abfc"/>' },
    { c: "s2", bg: "#8b5cf6", ink: "#fff", svg: '<path d="M45 12l7 7-17 17-7-7z"/><path d="M27 31l6 6c-1 7-7 12-15 12 2-4 1-9 3-12 2-4 4-5 6-6z"/>' },
    { c: "s3", bg: "#ddd0ff", ink: "#5b21b6", svg: '<path d="M32 9c2 12 9 19 23 23-14 4-21 11-23 23-2-12-9-19-23-23 14-4 21-11 23-23z"/>' },
    { c: "s4", bg: "#c084fc", ink: "#fff", svg: '<path d="M32 52S12 40 12 25c0-7 5-12 11-12 4 0 7 2 9 6 2-4 5-6 9-6 6 0 11 5 11 12 0 15-20 27-20 27z"/>' },
    { c: "s5", bg: "#6d28d9", ink: "#f5d0fe", svg: '<path d="M32 10c8 11 14 19 14 27a14 14 0 0 1-28 0c0-8 6-16 14-27z"/><path d="M26 38a6 6 0 0 0 6 6" stroke="#6d28d9" stroke-width="3" fill="none" stroke-linecap="round"/>' },
  ];
  $("[data-bye]").innerHTML = `
    <div class="bye-in wrap">
      <div class="bye-block" data-reveal>
        <h2 class="bye-t" id="bye-t"><span class="bye-frame"><span class="bye-ty">${t("bye.ty")}</span><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i></span> <span class="bye-s">${t("bye.s")}</span></h2>
        <p class="bye-p">${t("bye.p").split("<br>").map((x, i) => i ? `<span>${x}</span>` : `<b>${x}</b>`).join("")}</p>
        ${S.links.whatsapp ? `<a class="bye-cta" href="${esc(S.links.whatsapp)}" target="_blank" rel="noopener noreferrer">${ICON.whatsapp}<span>${t("bye.cta")}</span></a>` : ""}
        ${STICKERS.map((s, i) => `<span class="bye-st ${s.c}" style="--bg:${s.bg};--i:${i}" aria-hidden="true"><svg viewBox="0 0 64 64" fill="${s.ink}">${s.svg}</svg></span>`).join("")}
      </div>
    </div>`;

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<img src="${esc(S.logo)}" alt=""><span>© ${num(new Date().getFullYear())} ${esc(tv(S.name))} · ${t("footer.rights")}</span><a href="#top">${t("footer.top")} ↑</a>`;
  document.body.append(footer);

  /* ======================= TYPE ANIMATION: titles rise word by word ======================= */
  function splitTitles(root = document) {
    $$("[data-split]:not(.split)", root).forEach((el) => {
      el.classList.add("split");
      let i = 0;
      const out = [];
      el.childNodes.forEach((n) => {
        if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach((w) => { if (!w) return; out.push(/^\s+$/.test(w) ? " " : `<span class="w"><span style="--i:${i++}">${esc(w)}</span></span>`); });
        else if (n.nodeName === "BR") out.push("<br>");
        else out.push(`<span class="w"><span style="--i:${i++}">${n.outerHTML}</span></span>`);
      });
      el.innerHTML = out.join("");
    });
  }
  splitTitles();

  /* ======================= REVEALS + ARTWORK PLAYBACK ======================= */
  function observe(root = document, scrollRoot = null) {
    const io = new IntersectionObserver((en) => en.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)), { root: scrollRoot, rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    $$("[data-reveal]:not(.in), [data-split]:not(.in)", root).forEach((el) => (reduce ? el.classList.add("in") : io.observe(el)));
    const art = new IntersectionObserver((en) => en.forEach((e) => e.target.classList.toggle("playing", e.isIntersecting && !reduce)), { root: scrollRoot, threshold: 0.2 });
    $$(".art-anim", root).forEach((a) => { if (!a.closest("[data-hoverplay], [data-viewer]") || !fine) art.observe(a); });
  }
  observe(document.querySelector("main"));

  /* ======================= SCROLL: smooth wheel, progress, nav ======================= */
  let target = scrollY, current = scrollY, raf = 0;
  const maxY = () => doc.scrollHeight - innerHeight;
  const loop = () => {
    current += (target - current) * 0.1;
    if (Math.abs(target - current) < 0.5) { current = target; raf = 0; }
    scrollTo(0, current);
    if (raf) raf = requestAnimationFrame(loop);
  };
  const scrollToY = (y) => {
    if (reduce) { scrollTo(0, y); return; }
    current = scrollY; target = Math.max(0, Math.min(y, maxY()));
    if (!raf) raf = requestAnimationFrame(loop);
  };
  // gallery page: same soft, eased scroll as the main page
  let sT = 0, sC = 0, sRaf = 0, sLast = 0;
  const sLoop = (now) => {
    const dt = sLast ? Math.min(250, now - sLast) : 16.7; sLast = now;
    sC += (sT - sC) * (1 - Math.pow(0.88, dt / 16.7));          // same feel at any frame rate
    if (Math.abs(sT - sC) < 0.5) { sC = sT; sRaf = 0; sLast = 0; }
    sBody.scrollTop = sC; if (sRaf) sRaf = requestAnimationFrame(sLoop);
  };
  const sheetWheel = (e) => {
    e.preventDefault();
    if (!sRaf) sC = sT = sBody.scrollTop;
    sT = Math.max(0, Math.min(sT + e.deltaY * (e.deltaMode === 1 ? 40 : 1), sBody.scrollHeight - sBody.clientHeight));
    if (!sRaf) sRaf = requestAnimationFrame(sLoop);
  };
  if (fine && !reduce) {
    addEventListener("wheel", (e) => {
      if (e.ctrlKey) return;
      if ($(".sheet.open") && !$(".viewer.open, .modal.open") && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) { sheetWheel(e); return; }
      if (doc.classList.contains("menu-open") || doc.classList.contains("locked") || $(".modal.open, .viewer.open, .sheet.open")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (!raf) current = target = scrollY;
      target = Math.max(0, Math.min(target + e.deltaY * (e.deltaMode === 1 ? 40 : 1), maxY()));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: false });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (a.dataset.nav === "about") { e.preventDefault(); scrollToY(0); return; }   // About now lives on the first screen
    const el = id === "top" ? document.body : document.getElementById(id); if (!el) return;
    e.preventDefault();
    scrollToY(id === "top" ? 0 : el.getBoundingClientRect().top + scrollY - 40);
  });

  const ind = $(".nav-ind", header);
  const setActive = (id) => {
    let on = null;
    $$("[data-nav]", header).forEach((a) => { const m = a.dataset.nav === id; a.classList.toggle("on", m); if (m) on = a; });
    if (on) { ind.style.opacity = 1; ind.style.width = `${on.offsetWidth}px`; ind.style.transform = `translateX(${on.offsetLeft}px)`; } else ind.style.opacity = 0;
  };
  const navIo = new IntersectionObserver((en) => en.forEach((e) => e.isIntersecting && setActive(e.target.id === "hero" ? "about" : e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
  [hero, ...$$("[data-sec]"), $("#clients")].filter(Boolean).forEach((s) => navIo.observe(s));

  let tick = false;
  const center = $(".hero-center");
  const onScroll = () => {
    tick = false;
    if (!raf) current = target = scrollY;
    header.classList.toggle("compact", scrollY > 40);
    progress.style.transform = `scaleX(${(scrollY / Math.max(1, maxY())).toFixed(4)})`;
    if (!reduce) {
      const p = Math.min(1, scrollY / innerHeight);
      center.style.transform = `translateY(${p * 90}px) scale(${1 - p * 0.06})`;
      center.style.opacity = String(1 - p * 1.15);

    }
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ======================= CURSOR — light & quick ======================= */
  if (fine && !reduce) {
    doc.classList.add("has-cursor");
    const c = document.createElement("div");
    c.className = "cursor hide"; c.innerHTML = "<span></span>"; c.setAttribute("aria-hidden", "true");
    document.body.append(c);
    const lab = c.firstChild;
    let x = 0, y = 0, cx = 0, cy = 0, run = false;
    const step = () => { cx += (x - cx) * 0.5; cy += (y - cy) * 0.5; c.style.transform = `translate3d(${cx}px,${cy}px,0)`; if (Math.abs(x - cx) > 0.1 || Math.abs(y - cy) > 0.1) requestAnimationFrame(step); else run = false; };
    addEventListener("pointermove", (e) => {
      x = e.clientX; y = e.clientY; c.classList.remove("hide");
      const tg = e.target.closest ? e.target : document.body;
      const l = tg.closest("[data-cursor]");
      if (l) lab.textContent = t("cursor." + l.dataset.cursor);
      c.classList.toggle("label", !!l);
      c.classList.toggle("link", !l && !!tg.closest("a, button"));
      if (!run) { run = true; requestAnimationFrame(step); }
    }, { passive: true });
    document.addEventListener("pointerleave", () => c.classList.add("hide"));
  }

  /* ======================= LOADER: draw → fill → shine → fly to the top bar ======================= */
  const loader = $(".loader"), logoSvg = $("[data-loader-logo]");
  const countEl = $("[data-count]"), lineEl = $("[data-line]");
  const fonts = document.fonts?.ready ? Promise.race([document.fonts.ready, wait(1000)]) : Promise.resolve();
  // The logo draws itself on every visit (it is short, and it is the signature moment)
  const quick = /[?&]edit=1/.test(location.search);   // the dashboard live preview skips the long intro

  const counter = (dur) => new Promise((res) => {
    const t0 = performance.now();
    const f = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      countEl.textContent = Math.round(e * 100); lineEl.style.transform = `scaleX(${e})`;
      if (k < 1) requestAnimationFrame(f); else res();
    };
    requestAnimationFrame(f);
    setTimeout(() => { countEl.textContent = "100"; lineEl.style.transform = "scaleX(1)"; res(); }, dur + 300);
  });
  // The loader logo flies into the top bar. It follows the top bar's real position on every frame
  // (the bar slides in at the same time) and resolves only when it has landed, so the swap is seamless.
  const flyToHeader = () => new Promise((done) => {
    const img = $("img", headerLogo);
    logoSvg.style.transition = "filter .6s"; logoSvg.style.transformOrigin = "0 0"; logoSvg.style.transform = "none";
    const from = logoSvg.getBoundingClientRect();
    const vb = logoSvg.viewBox && logoSvg.viewBox.baseVal;
    const sameArt = !!(vb && vb.width && /logo\.svg/.test(img.getAttribute("src") || ""));
    // where the drawing sits inside the loader box: the whole viewBox (same file in the top bar), or just the ink
    let ox, oy, ow;
    if (sameArt) { const k0 = Math.min(from.width / vb.width, from.height / vb.height); ox = (from.width - vb.width * k0) / 2; oy = (from.height - vb.height * k0) / 2; ow = vb.width * k0; }
    else {
      const ink = $$(".lg-body path", logoSvg).map((p) => p.getBoundingClientRect());
      const il = ink.length ? Math.min(...ink.map((r) => r.left)) : from.left, ir = ink.length ? Math.max(...ink.map((r) => r.right)) : from.right, it = ink.length ? Math.min(...ink.map((r) => r.top)) : from.top;
      ox = il - from.left; oy = it - from.top; ow = ir - il;
    }
    const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
    const DUR = 1000; let t0 = 0;
    const step = (now) => {
      if (!t0) t0 = now;
      const k = Math.min(1, (now - t0) / DUR), e = ease(k), to = img.getBoundingClientRect();
      const s = to.width / ow, tx = to.left - from.left - ox * s, ty = to.top - from.top - oy * s;
      logoSvg.style.transform = `translate(${(tx * e).toFixed(2)}px, ${(ty * e).toFixed(2)}px) scale(${(1 + (s - 1) * e).toFixed(4)})`;
      if (k < 1) requestAnimationFrame(step); else done();
    };
    requestAnimationFrame(step);
  });

  // the live preview refreshing itself after a change: no intro at all, the page is simply there
  let again = false; try { again = quick && !!sessionStorage.getItem("mm-edit-state"); } catch (e) {}
  (async () => {
    if (again) {
      document.body.classList.add("is-ready"); headerLogo.classList.remove("hold");
      logoSvg.style.visibility = "hidden"; loader.remove(); ["stage-type", "stage-text", "stage-done"].forEach((c) => hero.classList.add(c)); return;
    }
    await fonts;
    if (quick) { loader.classList.add("quick"); countEl.textContent = "100"; lineEl.style.transform = "scaleX(1)"; await wait(400); }
    else {
      loader.classList.add("run");          // 1) the outline draws itself (clearly visible)
      await counter(2300);                  // 2) fill + dots arrive while the counter reaches 100
      loader.classList.add("shine");        // 3) a light sweeps across
      logoSvg.classList.add("glow");
      try { $("#shineAnim1").beginElement(); $("#shineAnim2").beginElement(); } catch (e) {}
      await wait(650);
      logoSvg.classList.remove("glow");
    }
    loader.classList.add("exit");           // 4) it flies into the top bar
    document.body.classList.add("is-ready");
    await flyToHeader();
    headerLogo.classList.add("land"); headerLogo.classList.remove("hold");
    logoSvg.style.visibility = "hidden";   // the top-bar logo takes over on the exact same pixels
    setTimeout(() => headerLogo.classList.remove("land"), 120);
    loader.style.transition = "opacity .35s"; loader.style.opacity = "0";
    intro();
    await wait(400);
    loader.remove();
  })();
})();