/* =====================================================================
   LIVE EDITING — loaded only inside the dashboard's "Live preview".
   Puts small edit buttons on the site. Each button tells the dashboard
   what to edit; the dashboard changes the draft and refreshes this page.
   Nothing here changes the published site.
   ===================================================================== */
(() => {
  const O = location.origin, AR = document.documentElement.lang === "ar";
  const L = (en, ar) => (AR ? ar : en);
  const C = window.CONTENT || {};
  const send = (act, d = {}) => window.parent.postMessage({ type: "mm-act", act, ...d }, O);
  document.documentElement.classList.add("mm-edit");

  document.head.append(Object.assign(document.createElement("style"), { textContent: `
    .mm-bar{position:absolute;z-index:40;top:10px;inset-inline-end:10px;display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;pointer-events:auto}
    .mm-b{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:30px;height:30px;padding:0 10px;border-radius:999px;cursor:pointer;
      font:700 12px/1 Manrope,"IBM Plex Sans Arabic",system-ui,sans-serif;color:#1a0f24;background:#fff;box-shadow:0 6px 18px -6px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.08);transition:transform .15s,background .15s}
    .mm-b:hover{transform:scale(1.07);background:#f3e8ff}
    .mm-b.star.on{background:#facc15}
    .mm-b.del:hover{background:#fecaca}
    .mm-b.add{background:linear-gradient(135deg,#a855f7,#7e22ce);color:#fff}
    .mm-b.add:hover{background:linear-gradient(135deg,#b56cff,#8b2be0)}
    .mm-edit [data-si],.mm-edit [data-gi],.mm-edit [data-ri],.mm-edit [data-cxi]{position:relative}
    .mm-edit [data-si]{outline:2px dashed transparent;outline-offset:4px;border-radius:18px;transition:outline-color .2s}
    .mm-edit [data-si]:hover{outline-color:rgba(192,132,252,.7)}
    .mm-edit :is(.so-posts,.so-stories,.so-grids,.so-cars,.teasers,.posters,.print-more){padding-top:42px!important;row-gap:50px!important}
    .mm-edit .camp{margin-top:46px}
    #mm-layer{position:fixed;inset:0;z-index:2147482000;pointer-events:none;overflow:hidden}
    #mm-layer .mm-fl{position:absolute;top:0;left:0;display:flex;gap:5px;pointer-events:auto;will-change:transform;padding:3px;border-radius:999px;background:rgba(20,10,30,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
    #mm-layer .mm-fl.off{visibility:hidden}
    #mm-layer .mm-fl.sm{padding:0;background:none;backdrop-filter:none;-webkit-backdrop-filter:none}
    #mm-layer .mm-fl.sm .mm-b{min-width:24px;height:24px;padding:0 6px;font-size:11px}
    .mm-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center;margin:0 0 18px}
    .mm-gh{display:inline-flex;gap:6px;margin-inline-start:6px}
    .mm-gh .mm-b{height:26px;font-size:11px;letter-spacing:0;text-transform:none}
    .mm-plate{display:flex;justify-content:center;margin:10px 0 0}
    .mm-txt{position:fixed;z-index:2147483000;display:none}
    .mm-edit #hero,.mm-edit .sec,.mm-edit [data-open],.mm-edit [data-open-all],.mm-edit [data-pi],.mm-edit [data-cmi],.mm-edit article[data-bi]{position:relative}
    .mm-sec{top:14px;inset-inline-end:clamp(14px,4vw,48px);z-index:45}
    #hero > .mm-sec{top:auto;bottom:90px}
    .mm-sec .mm-b{height:34px;padding:0 14px;font-size:12.5px;box-shadow:0 0 0 2px rgba(168,85,247,.55),0 8px 22px -8px rgba(0,0,0,.7)}
    .mm-sec .mm-b.add{box-shadow:0 8px 22px -8px rgba(0,0,0,.7)}
    .mm-top{top:16px;inset-inline-end:auto;inset-inline-start:16px;position:sticky;display:inline-flex;margin:0 0 -40px}
    .mm-hl{outline:2px dashed rgba(250,204,21,.9)!important;outline-offset:4px;border-radius:6px}
  ` }));

  const btn = (label, title, act, d = {}, cls = "") => {
    const b = document.createElement("button");
    b.type = "button"; b.className = `mm-b ${cls}`; b.textContent = label; b.title = title;
    ["pointerdown", "mousedown", "touchstart"].forEach((ev) => b.addEventListener(ev, (e) => e.stopPropagation(), { passive: true }));
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); typeof act === "function" ? act() : send(act, d); });
    return b;
  };
  // section buttons sit in the page; item buttons float in a layer above everything,
  // just above their design, so no frame or scroll box can cut them
  const inPage = (host, buttons, cls) => { if (host.querySelector(`:scope > .${cls.split(" ")[0]}`)) return; const w = document.createElement("div"); w.className = cls; w.append(...buttons); host.append(w); };
  const layer = document.createElement("div"); layer.id = "mm-layer"; document.body.append(layer);
  const FL = new Map();          // design → its floating buttons
  const clipsOf = (el) => { const out = []; for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (s.overflowX !== "visible" || s.overflowY !== "visible") out.push(p); } return out; };
  const bar = (host, buttons, cls = "mm-bar") => {
    if (cls !== "mm-bar") return inPage(host, buttons, cls);
    if (FL.has(host)) return;
    const w = document.createElement("div"); w.className = `mm-fl${host.matches("[data-ci]") ? " sm" : ""}`; w.append(...buttons);
    layer.append(w); FL.set(host, { w, clips: clipsOf(host) });
  };
  const place = () => {
    const sheetEl = document.querySelector("[data-sheet]"), sheet = sheetEl && sheetEl.classList.contains("open") ? sheetEl : null, modal = document.querySelector("[data-viewer].open,[data-cv-modal].open");
    const VW = innerWidth, VH = innerHeight;
    FL.forEach(({ w, clips }, host) => {
      if (!host.isConnected) { w.remove(); FL.delete(host); return; }
      const r = host.getBoundingClientRect();
      let t = Math.max(r.top, 0), b = Math.min(r.bottom, VH), l = Math.max(r.left, 0), rt = Math.min(r.right, VW);
      clips.forEach((c) => { const q = c.getBoundingClientRect(); t = Math.max(t, q.top); b = Math.min(b, q.bottom); l = Math.max(l, q.left); rt = Math.min(rt, q.right); });
      const hide = modal || (sheet ? !sheet.contains(host) : sheetEl && sheetEl.contains(host)) || b - t < 24 || rt - l < 28 || !r.width || (!host.matches("[data-ci]") && rt - l < r.width * 0.6);   // mostly swiped away → no buttons
      w.classList.toggle("off", !!hide); if (hide) return;
      const bw = w.offsetWidth, bh = w.offsetHeight, sm = w.classList.contains("sm");
      let y = sm ? r.top - bh / 2 : r.top >= t - 1 ? r.top - bh - 6 : t + 6;   // above the design; inside it only when its top is scrolled away
      if (y < 4) y = Math.max(4, t + 6);
      let x = AR ? (sm ? r.left - bw / 2 : l) : (sm ? r.right - bw / 2 : rt - bw);
      x = Math.max(4, Math.min(VW - bw - 4, x));
      w.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
    });
    requestAnimationFrame(place);
  };
  requestAnimationFrame(place);

  const decorate = () => {
    // previous clients
    document.querySelectorAll("[data-ci]").forEach((t) => bar(t, [btn("✎", L("Edit this client", "تعديل الكلاينت"), "client-edit", { i: +t.dataset.ci })]));
    const plate = document.querySelector("#clients .cf");
    if (plate && !plate.querySelector(".mm-plate")) { const w = document.createElement("div"); w.className = "mm-plate"; w.append(btn(L("＋ Add client", "＋ أضف كلاينت"), "", "client-add", {}, "add")); plate.prepend(w); }
    // single posts and stories
    document.querySelectorAll("[data-si]").forEach((f) => {
      const si = +f.dataset.si, it = (C.social || [])[si]; if (!it) return;
      const post = it.format !== "story";
      bar(f, [
        post ? btn(it.featured ? `★ ${it.featured}` : "☆", it.featured ? L("Remove from the home page", "إزالة من الصفحة الرئيسية") : L("Feature on the home page", "تمييز على الصفحة الرئيسية"), "post-feat", { si }, `star${it.featured ? " on" : ""}`) : null,
        btn("↺", L("Replace the picture", "تبديل الصورة"), "post-replace", { si }),
        btn("✎", L("Client name", "اسم الكلاينت"), "post-edit", { si }),
        btn("✕", L("Delete", "حذف"), "post-del", { si }, "del"),
      ].filter(Boolean));
    });
    // grids, rows, carousels
    [["gi", "grids"], ["ri", "rows"], ["cxi", "carousels"]].forEach(([a, list]) => document.querySelectorAll(`[data-${a}]`).forEach((f) => {
      const i = +f.dataset[a]; if (i < 0) return;
      bar(f, [btn(L("✎ Edit", "✎ تعديل"), "", "set-edit", { list, i }), btn("✕", L("Delete", "حذف"), "set-del", { list, i }, "del")]);
    }));
    // client groups in the full gallery
    document.querySelectorAll(".so-client[data-kind]").forEach((g) => {
      const h = g.querySelector(".so-gh"); if (!h || h.querySelector(".mm-gh")) return;
      const kind = g.dataset.kind, client = g.dataset.client || "";
      const w = document.createElement("span"); w.className = "mm-gh";
      w.append(btn(L("＋ Add", "＋ أضف"), L("Add designs for this client", "أضف تصاميم لهذا الكلاينت"), "group-add", { kind, client }, "add"),
        btn(L("✎ Name", "✎ الاسم"), L("Rename this client", "تغيير اسم الكلاينت"), "group-rename", { kind, client }));
      h.insertBefore(w, h.querySelector("b") ? h.querySelector("b").nextSibling : null);
    });
    // a new client in the open gallery tab
    const panel = document.querySelector(".sh-social [data-so-panel]");
    if (panel && !panel.querySelector(".mm-row")) {
      const kind = panel.dataset.k || "posts", w = document.createElement("div"); w.className = "mm-row";
      w.append(btn(L("＋ New client", "＋ كلاينت جديد"), "", "group-new", { kind }, "add"));
      panel.prepend(w);
    }
    // whole sections: one button that opens the full editor of that part
    [["hero", [["✎ Home cards", "✎ كروت الواجهة", "home"]]],
     ["about", [["✎ About & contact", "✎ نبذة وتواصل", "about"]]],
     ["branding", [["✎ All branding", "✎ كل البراندنج", "branding"], ["＋ New brand", "＋ براند جديد", "brand-new"]]],
     ["print", [["✎ Print", "✎ الطباعة", "print"]]],
     ["campaigns", [["✎ Campaigns", "✎ الحملات", "campaigns"], ["＋ New campaign", "＋ حملة جديدة", "camp-new"]]],
     ["contact", [["✎ Contact details", "✎ بيانات التواصل", "about"]]],
    ].forEach(([id, list]) => {
      const s = document.getElementById(id); if (!s) return;
      bar(s, list.map(([en, ar, k]) => /-new$/.test(k) ? btn(L(en, ar), "", k, {}, "add") : btn(L(en, ar), "", "sec", { k })), "mm-sec mm-bar");
    });
    // brands: the cards and an open brand
    document.querySelectorAll("[data-open],[data-open-all]").forEach((b) => {
      const i = +(b.dataset.open ?? b.dataset.openAll); if (isNaN(i)) return;
      bar(b, [btn(L("✎ Edit", "✎ تعديل"), "", "brand-edit", { i })]);
    });
    document.querySelectorAll("article[data-bi]").forEach((a) => { const i = +a.dataset.bi; if (i >= 0) bar(a, [btn(L("✎ Edit this brand", "✎ تعديل هالبراند"), "", "brand-edit", { i })], "mm-bar mm-top"); });
    // print and campaigns
    document.querySelectorAll("[data-pi]").forEach((f) => {
      const [list, i] = f.dataset.pi.split(":");
      bar(f, [btn("✎", L("Edit", "تعديل"), "print-edit", { list, i: +i }), btn("✕", L("Delete", "حذف"), "print-del", { list, i: +i }, "del")]);
    });
    document.querySelectorAll("[data-cmi]").forEach((c) => bar(c, [btn(L("✎ Edit campaign", "✎ تعديل الحملة"), "", "camp-edit", { i: +c.dataset.cmi }), btn("✕", L("Delete", "حذف"), "camp-del", { i: +c.dataset.cmi }, "del")]));
    // featured posts on the home page
    const fh = document.querySelector("#social .so-feat-h");
    if (fh && !fh.querySelector(".mm-gh")) { const w = document.createElement("span"); w.className = "mm-gh"; w.append(btn(L("☆ Choose featured", "☆ اختيار المميّز"), L("Open all posts and tap ☆", "افتحي كل البوستات واضغطي ☆"), () => window.__mmOpenAll && window.__mmOpenAll("posts"))); fh.append(w); }
  };

  // texts: hover any sentence → one floating "edit text" button
  const tb = btn(L("✎ Edit text", "✎ تعديل النص"), "", () => { if (cur) send("text", { key: cur.dataset.i18n || cur.dataset.tk }); }, {}, "mm-txt");
  document.body.append(tb);
  let cur = null, hideT = 0;
  const showFor = (el) => {
    clearTimeout(hideT); if (cur && cur !== el) cur.classList.remove("mm-hl");
    cur = el; el.classList.add("mm-hl");
    const r = el.getBoundingClientRect();
    tb.style.display = "inline-flex"; tb.style.top = `${Math.max(6, r.top - 34)}px`;
    tb.style.left = `${Math.min(innerWidth - 130, Math.max(6, AR ? r.left : r.right - 120))}px`;
  };
  document.addEventListener("mouseover", (e) => { const el = e.target.closest && e.target.closest("[data-i18n],[data-tk]"); if (el) showFor(el); else if (!e.target.closest(".mm-txt")) { clearTimeout(hideT); hideT = setTimeout(() => { tb.style.display = "none"; if (cur) cur.classList.remove("mm-hl"); cur = null; }, 400); } });
  addEventListener("scroll", () => { if (cur) showFor(cur); }, { passive: true, capture: true });

  // messages from the dashboard
  addEventListener("message", (e) => {
    if (e.origin !== O || !e.data) return;
    const m = e.data;
    if (m.type === "mm-text") document.querySelectorAll(`[data-i18n="${CSS.escape(m.key)}"],[data-tk="${CSS.escape(m.key)}"]`).forEach((el) => (el.innerHTML = AR ? m.ar : m.en));
    if (m.type === "mm-open-all" && window.__mmOpenAll) window.__mmOpenAll(m.tab || "posts");
    if (m.type === "mm-reload") {
      const sheet = document.querySelector("[data-sheet]"), body = document.querySelector("[data-sheet-body]"), p = document.querySelector(".sh-social [data-so-panel]");
      const isOpen = sheet && sheet.classList.contains("open"), bi = isOpen && document.querySelector("[data-sheet-body] article[data-bi]");
      const other = !isOpen ? "" : bi ? `b:${bi.dataset.bi}` : document.querySelector("[data-sheet-body] .sh-print") ? "print" : document.querySelector("[data-sheet-body] .br-all") ? "brands" : "";
      const open = isOpen && p;
      try { sessionStorage.setItem("mm-edit-state", JSON.stringify({ y: scrollY, tab: open ? p.dataset.k : "", other, sy: isOpen ? body.scrollTop : 0 })); } catch (_) {}
      location.reload();
    }
  });

  // after a refresh: back to the same place (and the same gallery tab)
  let st = null; try { st = JSON.parse(sessionStorage.getItem("mm-edit-state") || "null"); sessionStorage.removeItem("mm-edit-state"); } catch (_) {}
  const ready = () => document.body.classList.contains("is-ready") && !document.querySelector(".loader");
  const restore = async () => {
    if (!st) return;
    window.scrollTo({ top: st.y, behavior: "instant" });
    const pause = (ms) => new Promise((r) => setTimeout(r, ms)), q = (s) => document.querySelector(s);
    const body = () => { const b = q("[data-sheet-body]"); setTimeout(() => { if (b) b.scrollTop = st.sy; }, 120); };
    if (st.tab && window.__mmOpenAll) { await window.__mmOpenAll(st.tab); body(); return; }
    const o = st.other || "";
    if (o === "print" && q("[data-print-all]")) { q("[data-print-all]").click(); await pause(400); body(); }
    else if (o === "brands" && q("[data-all-brands]")) { q("[data-all-brands]").click(); await pause(400); body(); }
    else if (o.startsWith("b:")) {
      const i = o.slice(2), home = q(`#branding [data-open="${i}"]`);
      if (home) home.click();
      else if (q("[data-all-brands]")) { q("[data-all-brands]").click(); await pause(700); const c = q(`[data-open-all="${i}"]`); if (c) c.click(); }
      await pause(500); body();
    }
  };
  const wait = setInterval(() => { if (!ready()) return; clearInterval(wait); restore(); decorate(); send("loaded"); }, 120);

  let mt = 0;
  new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(decorate, 60); }).observe(document.body, { childList: true, subtree: true });
  decorate();
})();
