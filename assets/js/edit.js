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
    @media (max-width:600px){#mm-layer .mm-fl:not(.sm){gap:3px;padding:2px}#mm-layer .mm-fl:not(.sm) .mm-b{min-width:25px;height:27px;padding:0 6px;font-size:11px}}
    .mm-newc{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 26px}
    .mm-newc .mm-b{height:38px;padding:0 18px;font-size:13.5px}
    .mm-newc small{font-size:12px;opacity:.65}
    .so-panel .mm-newc + .sty-bar,.mm-newc + .sty-bar{margin-top:44px!important}
    .mm-endc{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:92px;margin:34px 0 10px;border:1.5px dashed rgba(196,181,253,.5);border-radius:20px;background:rgba(168,85,247,.07);color:#e9d5ff;font:700 15px/1.2 Manrope,"IBM Plex Sans Arabic",sans-serif;transition:background .2s,border-color .2s}
    .mm-endc b{font-size:26px;font-weight:400}.mm-endc:hover,.mm-endc:focus-visible{background:rgba(168,85,247,.16);border-color:#c084fc}
    .mm-edit .sty-bar .mm-sty-new{all:unset;box-sizing:border-box;cursor:pointer;flex:none;display:flex;flex-direction:column;align-items:center;gap:10px;width:86px;color:#e9d5ff;font:600 12px/1.3 Manrope,"IBM Plex Sans Arabic",sans-serif;text-align:center}
    .mm-edit .sty-bar .sty-b{min-width:112px}
    .mm-sty-new b{display:grid;place-items:center;width:62px;height:62px;border-radius:50%;border:1.5px dashed rgba(196,181,253,.6);background:rgba(168,85,247,.1);font-size:24px;font-weight:400}
    .mm-cvb{display:none;gap:5px;flex-wrap:wrap;margin:8px 0 2px}.cb-i.on>.mm-cvb{display:flex}
    .mm-edit .cb-i{cursor:grab;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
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
    /* edit in place */
    .mm-ed{cursor:text;outline:1px dashed transparent;outline-offset:3px;border-radius:4px;transition:outline-color .15s,background .15s;-webkit-user-select:text;user-select:text}
    .mm-ed:hover{outline-color:rgba(192,132,252,.65)}
    .mm-ed:focus{outline:2px solid #c084fc;background:rgba(168,85,247,.10)}
    .mm-ed:empty::before{content:attr(data-ph);opacity:.45}
    .mm-add{display:flex;justify-content:flex-start;margin:14px 0 0}
    .mm-edit [data-row]{position:relative}
    .mm-b.mm-rowx{position:absolute;inset-inline-start:-58px;top:50%;transform:translateY(-50%);min-width:26px;height:26px;padding:0;opacity:0;transition:opacity .15s}
    .mm-edit [data-row]:hover>.mm-rowx,.mm-edit [data-row]:focus-within>.mm-rowx{opacity:1}
    @media (hover:none){.mm-b.mm-rowx{opacity:.85;inset-inline-start:auto;inset-inline-end:-4px}}
    .mm-drop{cursor:pointer;position:relative;outline:2px dashed rgba(192,132,252,.55);outline-offset:-6px}
    .mm-drop::after{content:attr(data-tip);position:absolute;inset:auto 8px 8px;padding:6px 8px;border-radius:10px;background:rgba(20,10,30,.78);color:#fff;font:700 11px/1.2 Manrope,"IBM Plex Sans Arabic",sans-serif;text-align:center;opacity:0;transition:opacity .2s;pointer-events:none}
    .mm-drop:hover::after,.mm-drop.mm-over::after{opacity:1}
    .mm-drop.mm-over{outline-color:#facc15;outline-style:solid}
    .mm-drop.mm-busy{opacity:.55;filter:grayscale(.4)}
    #mm-layer .mm-pop{position:absolute;pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:12px;border-radius:16px;background:linear-gradient(180deg,#1d1229,#120c1a);border:1px solid rgba(196,181,253,.26);box-shadow:0 20px 50px -14px rgba(0,0,0,.85);color:#f3edff;font:600 12.5px Manrope,"IBM Plex Sans Arabic",sans-serif}
    #mm-layer .mm-pop b{flex:1 1 100%;font-size:12px;color:#c4b5fd}
    #mm-layer .mm-pop small{flex:1 1 100%;opacity:.6}
    #mm-layer .mm-pop input{flex:1;min-width:0;height:34px;padding:0 10px;border-radius:10px;border:1px solid rgba(196,181,253,.3);background:#1a1124;color:#fff;font:inherit;outline:0}
    #mm-layer .mm-pop input:focus{border-color:#a855f7;box-shadow:0 0 0 3px rgba(168,85,247,.2)}
    #mm-layer .mm-pop .x{position:absolute;top:-10px;inset-inline-end:-10px;min-width:26px;height:26px;padding:0}
    #mm-layer .mm-note{left:50%;bottom:24px;transform:translateX(-50%);max-width:320px}
    #mm-layer .mm-b.mic{position:absolute;top:0;left:0;pointer-events:auto;min-width:30px;padding:0}
    #mm-layer .mm-b.mic.on{background:#f87171;color:#fff;animation:mmMic 1.2s infinite}
    @keyframes mmMic{0%{box-shadow:0 0 0 0 rgba(248,113,113,.6)}70%{box-shadow:0 0 0 10px rgba(248,113,113,0)}100%{box-shadow:0 0 0 0 rgba(248,113,113,0)}}
    .mm-b.mm-grip{cursor:grab;touch-action:none;background:#2a1a3d;color:#e9d5ff}
    .mm-b.mm-grip:hover{background:#7e22ce;color:#fff}
    .mm-b.mm-rowg{position:absolute;inset-inline-start:-90px;top:50%;transform:translateY(-50%);min-width:26px;height:26px;padding:0;opacity:0;transition:opacity .15s}
    .mm-edit [data-row]:hover>.mm-rowg,.mm-edit [data-row]:focus-within>.mm-rowg{opacity:1}
    @media (hover:none){.mm-b.mm-rowg{opacity:.85;inset-inline-start:auto;inset-inline-end:28px}}
    .mm-edit :is(.so-client .so-gh,.so-client [data-si],.pr-sec [data-pi],.posters [data-pi],[data-cmi],[data-open],[data-open-all],.sty-b,.so-gcol,[data-ri],[data-cxi] .ig-head){cursor:grab;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
    .mm-dragging{opacity:.3!important}
    .mm-dragmode,.mm-dragmode *{cursor:grabbing!important}
    #mm-layer .mm-ghost{position:absolute;top:0;left:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px;border-radius:16px;background:#1d1229;border:2px solid #a855f7;color:#fff;font:700 13px/1.2 Manrope,"IBM Plex Sans Arabic",sans-serif;box-shadow:0 24px 50px -12px rgba(0,0,0,.8);pointer-events:none;will-change:transform}
    #mm-layer .mm-ghost img{display:block;max-width:170px;max-height:150px;border-radius:10px}
    .mm-dz-t{box-shadow:0 -10px 0 -4px #a855f7,0 -16px 24px -8px rgba(168,85,247,.9)!important}
    .mm-dz-u{box-shadow:0 10px 0 -4px #a855f7,0 16px 24px -8px rgba(168,85,247,.9)!important}
    .mm-dragmode #mm-layer .mm-fl{opacity:0!important;pointer-events:none!important}
    .mm-dz-b,.mm-dz-a,.mm-dz-t,.mm-dz-u{position:relative;overflow:visible}
    .mm-dz-b{box-shadow:-10px 0 0 -6px #a855f7,-14px 0 22px -8px rgba(168,85,247,.9)!important}
    .mm-dz-a{box-shadow:10px 0 0 -6px #a855f7,14px 0 22px -8px rgba(168,85,247,.9)!important}
    [dir=rtl] .mm-dz-b{box-shadow:10px 0 0 -6px #a855f7,14px 0 22px -8px rgba(168,85,247,.9)!important}
    [dir=rtl] .mm-dz-a{box-shadow:-10px 0 0 -6px #a855f7,-14px 0 22px -8px rgba(168,85,247,.9)!important}
    .mm-dz-g{outline:2px dashed #a855f7;outline-offset:10px;border-radius:18px;background:rgba(168,85,247,.06)}
  ` }));

  const btn = (label, title, act, d = {}, cls = "") => {
    const b = document.createElement("button");
    b.type = "button"; b.className = `mm-b ${cls}`; b.textContent = label; b.title = title;
    ["pointerdown", "mousedown", "touchstart"].forEach((ev) => b.addEventListener(ev, (e) => e.stopPropagation(), { passive: true }));
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); if (typeof flushAll === "function") flushAll(); typeof act === "function" ? act() : send(act, d); });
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
    const w = document.createElement("div"); w.className = `mm-fl${host.matches("[data-ci]") ? " sm" : ""}`; if (typeOf(host)) w.append(grip(host)); else if (host.matches(".so-gcol [data-gi]")) w.append(grip(host.closest(".so-gcol"))); w.append(...buttons);
    layer.append(w); FL.set(host, { w, clips: clipsOf(host) });
  };
  // client logos pile up in their frame: a logo's ✎ shows only while the mouse is on that logo (or on the ✎ itself),
  // so no button floats over the pile where its logo is hidden
  let hotTile = null, hotAt = 0;
  document.addEventListener("pointermove", (e) => {
    const t = e.target.closest && e.target.closest("[data-ci]");
    if (t) { hotTile = t; hotAt = performance.now(); }
    else if (e.target.closest && e.target.closest("#mm-layer .mm-fl.sm")) hotAt = performance.now();
  }, { passive: true });
  const place = () => {
    const sheetEl = document.querySelector("[data-sheet]"), sheet = sheetEl && sheetEl.classList.contains("open") ? sheetEl : null, modal = document.querySelector("[data-viewer].open,[data-cv-modal].open");
    const VW = innerWidth, VH = innerHeight;
    FL.forEach(({ w, clips }, host) => {
      if (!host.isConnected) { w.remove(); FL.delete(host); return; }
      const r = host.getBoundingClientRect();
      let t = Math.max(r.top, 0), b = Math.min(r.bottom, VH), l = Math.max(r.left, 0), rt = Math.min(r.right, VW);
      clips.forEach((c) => { const q = c.getBoundingClientRect(); t = Math.max(t, q.top); b = Math.min(b, q.bottom); l = Math.max(l, q.left); rt = Math.min(rt, q.right); });
      const cold = host.matches("[data-ci]") && (host !== hotTile || performance.now() - hotAt > 900);
      const hide = cold || modal ||(sheet ? !sheet.contains(host) : sheetEl && sheetEl.contains(host)) || b - t < 24 || rt - l < 28 || !r.width || (!host.matches("[data-ci]") && rt - l < r.width * 0.6);   // mostly swiped away → no buttons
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

  /* ---- drag & drop on the site itself ----
     Everything that has an order can be dragged: brands, posts, stories, grids, rows, carousels, print, campaigns, CV lines.
     Mouse: press the item and drag. Phone: hold it a moment, then drag — or drag its ⠿ button at once.
     A purple line shows where it will land; the dashboard then moves it in the data. */
  const idx = (el, a) => +el.dataset[a];
  const same = (el, sel) => [...el.parentElement.querySelectorAll(`:scope > ${sel}`)];
  const inRoot = (el, sel) => [...(el.closest("[data-sheet-body]") || document.querySelector("main") || document.body).querySelectorAll(sel)];
  const cl = (el) => { const g = el.closest(".so-client"); return g ? g.dataset.client || "" : ""; };
  const kindOf = (el) => (el.closest(".so-client") || el).dataset.kind;
  const lm = (list, a) => (el, t, after) => send("list-move", { list, from: idx(el, a), to: idx(t, a), after });
  // rows and carousels sit under their client: next to another client's one, the whole client moves there
  const setT = (list, a) => ({
    item: `.so-client [data-${a}]`, peers: (el) => inRoot(el, `.so-client [data-${a}]`), label: (el) => cl(el),
    box: (el, t) => (t && cl(t) !== cl(el) ? el.closest(".so-client") : el), tbox: (t, el) => (cl(t) !== cl(el) ? t.closest(".so-client") : t),
    drop: (el, t, after) => (cl(el) !== cl(t) ? send("group-move", { kind: list, client: cl(el), to: cl(t), after }) : lm(list, a)(el, t, after)),
  });
  const brandT = (a) => ({
    item: `[data-${a === "open" ? "open" : "open-all"}]`, peers: (el) => same(el, "button"),
    label: (el) => ((C.branding || [])[idx(el, a)] || {}).name || "", pic: (el) => { const b = (C.branding || [])[idx(el, a)] || {}; return (b.teaser && b.teaser.src) || (b.cover && b.cover.src) || ""; },
    drop: lm("branding", a),
  });
  const hops = (a, b) => a.closest(".pr-cl") !== b.closest(".pr-cl") && a.dataset.pi.split(":")[0] === b.dataset.pi.split(":")[0];
  const TYPES = [
    // a client's title: the whole client moves
    { item: ".so-client[data-kind]:not(.so-gcol)", grab: ".so-gh", peers: (el) => inRoot(el, `.so-client[data-kind="${el.dataset.kind}"]`), label: (el) => el.dataset.client,
      drop: (el, t, after) => send("group-move", { kind: el.dataset.kind, client: el.dataset.client || "", to: t.dataset.client || "", after }) },
    // posts and stories: another place, or another client
    { item: ".so-client[data-kind] [data-si]", peers: (el) => inRoot(el, `.so-client[data-kind="${kindOf(el)}"] [data-si]`), zone: (el, under) => { const g = under && under.closest(".so-client[data-kind]"); return g && g.dataset.kind === kindOf(el) ? g : null; },
      into: (g) => g.querySelector(".so-posts, .so-stories"), label: (el) => cl(el),
      drop: (el, t, after, g, from) => { send("post-move", { si: idx(el, "si"), to: t ? idx(t, "si") : null, after, client: t ? cl(t) : g.dataset.client || "" }); if (from && !from.querySelector("[data-si]")) from.remove(); } },
    // the featured posts on the home page
    { item: "#social [data-si]", peers: (el) => same(el, "[data-si]"), label: () => "★", drop: (el) => send("feat-order", { order: same(el, "[data-si]").map((x) => idx(x, "si")) }) },
    { item: ".sty-b[data-client]", peers: (el) => same(el, ".sty-b[data-client]"), label: (el) => el.dataset.client, drop: (el) => send("story-order", { order: same(el, ".sty-b[data-client]").map((x) => x.dataset.client) }) },
    { item: ".so-gcol", peers: (el) => same(el, ".so-gcol"), label: (el) => el.dataset.client, drop: (el, t, after) => lm("grids", "gi")(el.querySelector("[data-gi]"), t.querySelector("[data-gi]"), after) },
    setT("rows", "ri"), setT("carousels", "cxi"),
    brandT("open"), brandT("openAll"),
    // print: another place or another kind (menus · posters · packaging); next to another client of the same kind, the whole client moves there
    { item: ".pr-sec [data-pi]", peers: (el) => inRoot(el, ".pr-sec [data-pi]"), zone: (el, under) => under && (under.closest(".pr-cl") || under.closest(".pr-sec")), into: (g) => g.querySelector(".pr-row") || g.querySelector(".pr-grid"),
      box: (el, t) => (t && hops(el, t) ? el.closest(".pr-cl") : el), tbox: (t, el) => (hops(el, t) ? t.closest(".pr-cl") : t),
      label: (el) => { const c = el.closest(".pr-cl"); return c ? c.dataset.name : ""; },
      drop: (el, t, after, g) => send("print-move", { from: el.dataset.pi, to: t ? t.dataset.pi : null, after, list: (t || g).closest(".pr-sec").dataset.pk, whole: !!t && el.dataset.pi.split(":")[0] === t.dataset.pi.split(":")[0] }) },
    // the print cover: its names
    { item: ".cb-i[data-cvi]", peers: (el) => same(el, ".cb-i"), label: (el) => el.querySelector("b").textContent, pic: (el) => { const p = el.closest(".cb").querySelectorAll(".cb-p")[same(el, ".cb-i").indexOf(el)], im = p && p.querySelector("img"); return im ? im.src : ""; }, drop: lm("cover", "cvi") },
    { item: ".posters [data-pi]", peers: (el) => same(el, "[data-pi]"), label: (el) => el.innerText.trim(), drop: (el, t, after) => send("print-move", { from: el.dataset.pi, to: t.dataset.pi, after, list: t.dataset.pi.split(":")[0] }) },
    { item: "[data-cmi]", peers: (el) => (el.closest(".camps-all") ? [...el.closest(".camps-all").querySelectorAll("[data-cmi]")] : same(el, "[data-cmi]")), box: (el) => el.closest(".camp-wrap") || el, tbox: (t) => t.closest(".camp-wrap") || t,
      label: (el) => { const n = el.querySelector("h3"); return n ? n.textContent : ""; }, drop: lm("campaigns", "cmi") },
    // experience and education lines (their texts are typed in place, so they move by ⠿ only)
    { item: "[data-row]", grab: ".mm-grip", peers: (el) => same(el, "[data-row]"), label: (el) => { const b = el.querySelector("b"); return b ? b.textContent : ""; },
      drop: (el, t, after) => { const [list, from] = el.dataset.row.split(":"); send("row-move", { list, from: +from, to: +t.dataset.row.split(":")[1], after }); } },
  ];
  const typeOf = (el) => TYPES.find((T) => el.matches(T.item));
  const grip = (host) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "mm-b mm-grip"; b.textContent = "⠿"; b.title = L("Drag to move", "اسحبيها لتنقليه"); b.contentEditable = "false"; b._host = host;
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); });
    return b;
  };
  let DR = null, dragEnd = 0, reloadAfter = false;
  const clearMarks = () => document.querySelectorAll(".mm-dz-b,.mm-dz-a,.mm-dz-t,.mm-dz-u,.mm-dz-g").forEach((x) => x.classList.remove("mm-dz-b", "mm-dz-a", "mm-dz-t", "mm-dz-u", "mm-dz-g"));
  const scroller = (n, ax) => { for (let p = n.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p); if (/auto|scroll/.test(ax === "x" ? s.overflowX : s.overflowY) && (ax === "x" ? p.scrollWidth > p.clientWidth + 4 : p.scrollHeight > p.clientHeight + 4)) return p; } return ax === "x" ? null : document.scrollingElement; };
  const aim = () => {
    const d = DR, T = d.T; clearMarks(); d.at = null;
    const under = document.elementFromPoint(d.x, d.y), ps = T.peers(d.el).filter((p) => p !== d.el && p.offsetWidth);
    let t = under && ps.find((p) => p.contains(under));
    if (!t && under && d.el.contains(under)) return;                       // back on its own place
    const g = !t && T.zone ? T.zone(d.el, under) : null;
    if (!t && !g) {                                                        // between items: the nearest one
      let best = 170; ps.forEach((p) => { const r = p.getBoundingClientRect(), q = Math.hypot(Math.max(r.left - d.x, 0, d.x - r.right), Math.max(r.top - d.y, 0, d.y - r.bottom)); if (q < best) { best = q; t = p; } });
    }
    if (t) {
      const r = t.getBoundingClientRect();
      const beside = [...ps, d.el].some((p) => { if (p === t) return false; const q = p.getBoundingClientRect(); return Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) > Math.min(q.height, r.height) * 0.5; });
      const after = beside ? (d.x > r.left + r.width / 2) !== AR : d.y > r.top + r.height / 2;
      t.classList.add(beside ? (after ? "mm-dz-a" : "mm-dz-b") : after ? "mm-dz-u" : "mm-dz-t"); d.at = { t, after };
    } else if (g) { g.classList.add("mm-dz-g"); d.at = { t: null, after: true, g }; }
  };
  const ghostFor = (el, T) => {
    const n = document.createElement("div"); n.className = "mm-ghost";
    let src = T.pic ? T.pic(el) : ""; if (!src) { const im = [...el.querySelectorAll("img")].find((x) => x.offsetWidth > 60) || el.querySelector("img"); src = im ? im.currentSrc || im.src : ""; }
    if (src) { const im = document.createElement("img"); im.src = src; im.alt = ""; n.append(im); }
    const s = String(T.label(el) || "").trim(); if (s) { const b = document.createElement("b"); b.textContent = s; n.append(b); }
    if (!src && !s) n.textContent = "⠿";
    return n;
  };
  const ghostAt = () => { DR.ghost.style.transform = `translate(${DR.x}px,${DR.y}px) translate(-50%,-50%) rotate(-2deg)`; };
  const autoRoll = () => {
    const d = DR; if (!d || !d.on) return;
    const go = (sc, ax) => {
      if (!sc) return;
      const pg = sc === document.scrollingElement, r = pg ? { top: 0, bottom: innerHeight } : sc.getBoundingClientRect(), a = ax === "x" ? Math.max(0, r.left) : Math.max(0, r.top), b = ax === "x" ? Math.min(innerWidth, r.right) : Math.min(innerHeight, r.bottom), v = ax === "x" ? d.x : d.y, edge = ax === "x" ? 50 : 90;
      const k = v < a + edge ? v - a - edge : v > b - edge ? v - b + edge : 0; if (!k) return;
      const st = Math.max(-20, Math.min(20, k / 4)); sc.scrollBy({ [ax === "x" ? "left" : "top"]: st, behavior: "instant" }); aim();
    };
    go(d.sy, "y"); go(d.sx, "x"); d.raf = requestAnimationFrame(autoRoll);
  };
  const begin = () => {
    const d = DR; if (!d || d.on) return; d.on = true;
    d.sy = scroller(d.el, "y"); d.sx = scroller(d.el, "x"); d.ghost = ghostFor(d.el, d.T); layer.append(d.ghost);
    d.el.classList.add("mm-dragging"); document.body.classList.add("mm-dragmode"); getSelection().removeAllRanges();
    ghostAt(); aim(); d.raf = requestAnimationFrame(autoRoll);
  };
  const finish = (apply) => {
    const d = DR; if (!d) return; DR = null; clearTimeout(d.holdT); cancelAnimationFrame(d.raf);
    if (!d.on) return;
    dragEnd = performance.now(); d.ghost.remove(); d.el.classList.remove("mm-dragging"); document.body.classList.remove("mm-dragmode"); clearMarks();
    const a = d.at, T = d.T;
    if (apply && a) {
      const box = T.box ? T.box(d.el, a.t) : d.el, from = d.el.closest(".so-client"), old = [box.previousElementSibling, box.nextElementSibling, box.parentElement];
      if (a.t) (T.tbox ? T.tbox(a.t, d.el) : a.t).insertAdjacentElement(a.after ? "afterend" : "beforebegin", box);
      else { const into = T.into(a.g); if (into) into.insertBefore(box, into.querySelector(":scope > .mm-pr-new")); }
      if (box.previousElementSibling !== old[0] || box.nextElementSibling !== old[1] || box.parentElement !== old[2]) T.drop(d.el, a.t, a.after, a.g, from);
    }
    if (reloadAfter) { reloadAfter = false; dispatchEvent(new MessageEvent("message", { origin: O, data: { type: "mm-reload" } })); }
  };
  addEventListener("pointerdown", (e) => {
    if (e.button > 0 || !e.isPrimary || DR || !e.target.closest) return;
    const h = e.target.closest(".mm-grip"); let el = null, T = null;
    if (h) { el = h._host; T = el && typeOf(el); if (T) e.stopPropagation(); }
    else {
      if (e.target.closest("#mm-layer,.mm-b,[contenteditable],input,textarea,select,.cs-track,.car-track,.cs-nav,.cs-swipe,.mm-pr-new,.mm-car-new,.mm-cn-ed")) return;
      for (const X of TYPES) { const x = e.target.closest(X.item); if (!x) continue; if (X.grab && !(e.target.closest(X.grab) && x.contains(e.target.closest(X.grab)))) continue; el = x; T = X; break; }
    }
    if (!T || T.peers(el).length < 2 && !T.zone) return;
    const touch = e.pointerType !== "mouse";
    DR = { el, T, id: e.pointerId, touch, hold: touch && !h, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, on: false };
    if (DR.hold) DR.holdT = setTimeout(begin, 320);
  }, true);
  addEventListener("pointermove", (e) => {
    const d = DR; if (!d || e.pointerId !== d.id) return;
    d.x = e.clientX; d.y = e.clientY;
    if (!d.on) {
      const far = Math.hypot(d.x - d.x0, d.y - d.y0);
      if (d.hold) { if (far > 10) finish(false); return; }                 // a swipe scrolls as usual
      if (far < 6) return; begin();
    }
    e.preventDefault(); e.stopImmediatePropagation(); ghostAt(); aim();
  }, { capture: true, passive: false });
  addEventListener("pointerup", (e) => { if (DR && e.pointerId === DR.id) finish(true); }, true);
  addEventListener("pointercancel", (e) => { if (DR && e.pointerId === DR.id) finish(false); }, true);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && DR && DR.on) { e.preventDefault(); e.stopImmediatePropagation(); finish(false); } }, true);
  addEventListener("touchmove", (e) => { if (DR && DR.on) e.preventDefault(); }, { passive: false, capture: true });
  addEventListener("contextmenu", (e) => { if (DR && DR.touch) e.preventDefault(); }, true);
  addEventListener("dragstart", (e) => { if (e.target.closest && TYPES.some((T) => e.target.closest(T.item))) e.preventDefault(); }, true);   // no browser picture-drag
  addEventListener("click", (e) => { if (performance.now() - dragEnd < 350) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);        // letting go is not a click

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
      const g = f.closest(".so-client");
      bar(f, [list === "rows" && g && g.dataset.client ? btn("＋", L("Add another row for this client", "أضف رو ثاني لهالكلاينت"), "group-add", { kind: "rows", client: g.dataset.client }, "add") : null, btn(L("✎ Edit", "✎ تعديل"), "", "set-edit", { list, i }), btn("✕", L("Delete", "حذف"), "set-del", { list, i }, "del")].filter(Boolean));
    }));
    // the Instagram profile picture on grids, rows and carousels: 🖼 sets the client's picture
    document.querySelectorAll("[data-gi] .ig-head .ig-av, [data-ri] .ig-head .ig-av, [data-cxi] .ig-head .ig-av").forEach((av) => {
      const g = av.closest("[data-client]"), client = g ? g.dataset.client || "" : ""; if (!client) return;
      // grids and rows: the uploaded logo turns white on a purple circle; carousels: the picture as it is
      const mark = !av.closest("[data-cxi]");
      bar(av, [btn("🖼", mark ? L("Logo — it turns white on purple", "اللوجو — بيصير أبيض على بنفسجي") : L("Profile picture", "صورة البروفايل"), mark ? "soc-mark" : "soc-logo", { client })]);
    });
    // each client's carousels end with an empty frame: ＋ add another carousel for this client
    document.querySelectorAll('.so-client[data-kind="carousels"] .so-cstrip').forEach((box) => {
      if (box.querySelector(".mm-car-new")) return;
      const client = box.closest(".so-client").dataset.client || "";
      const e = document.createElement("button"); e.type = "button"; e.className = "mm-car-new";
      e.innerHTML = `<b>＋</b><span>${L("Add a carousel", "أضيفي كاروسيل")}</span>`;
      e.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); send("group-add", { kind: "carousels", client }); });
      box.append(e);
    });
    // the stories circles: rename the client, change its picture
    document.querySelectorAll(".sty-b[data-client]").forEach((b) => {
      const client = b.dataset.client || ""; if (!client) return;
      bar(b, [btn("✎", L("Rename this client", "تغيير اسم الكلاينت"), "group-rename", { kind: "stories", client }), btn("🖼", L("Picture", "الصورة"), "soc-logo", { client })]);
    });
    // client groups in the full gallery
    document.querySelectorAll(".so-client[data-kind]").forEach((g) => {
      const h = g.querySelector(".so-gh"); if (!h || h.querySelector(".mm-gh")) return;
      const kind = g.dataset.kind, client = g.dataset.client || "";
      const w = document.createElement("span"); w.className = "mm-gh";
      w.append(btn(L("＋ Add", "＋ أضف"), L("Add designs for this client", "أضف تصاميم لهذا الكلاينت"), "group-add", { kind, client }, "add"),
        btn(L("✎ Name", "✎ الاسم"), L("Rename this client", "تغيير اسم الكلاينت"), "group-rename", { kind, client }));
      h.insertBefore(w, h.querySelector("b") ? h.querySelector("b").nextSibling : null);
    });
    // a new client: at the top of every gallery tab, and an empty frame at its end
    document.querySelectorAll(".sh-social [data-so-panel]").forEach((panel) => {
      const kind = panel.dataset.k || "posts";
      if (!panel.querySelector(":scope > .mm-newc")) {
        const w = document.createElement("div"); w.className = "mm-newc";
        w.append(btn(L("＋ New client", "＋ كلاينت جديد"), "", "group-new", { kind }, "add"), Object.assign(document.createElement("small"), { textContent: { posts: L("a name, then its posts", "الاسم وبعدين بوستاته"), stories: L("a name, then its stories", "الاسم وبعدين ستورياته"), grids: L("a name, then its grid", "الاسم وبعدين الجريد"), rows: L("a name, then its row", "الاسم وبعدين الرو"), carousels: L("a name, then its carousel", "الاسم وبعدين الكاروسيل") }[kind] || "" }));
        panel.prepend(w);
      }
      let end = panel.querySelector(":scope > .mm-endc");
      if (!end) {
        end = document.createElement("button"); end.type = "button"; end.className = "mm-endc"; end.innerHTML = `<b>＋</b><span>${L("New client", "كلاينت جديد")}</span>`;
        end.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); send("group-new", { kind }); });
      }
      if (panel.lastElementChild !== end) panel.append(end);
      const sb = panel.querySelector(".sty-bar");
      if (sb && !sb.querySelector(".mm-sty-new")) {
        const e = document.createElement("button"); e.type = "button"; e.className = "mm-sty-new"; e.innerHTML = `<b>＋</b><span>${L("New stories", "ستوريز جديدة")}</span>`;
        e.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); send("group-new", { kind: "stories" }); });
        sb.append(e);
      }
    });
    // the print cover: buttons under the name that is showing, and ＋ at the end of the names
    document.querySelectorAll(".cb-i[data-cvi]").forEach((x) => {
      if (x.querySelector(".mm-cvb")) return;
      const i = +x.dataset.cvi, w = document.createElement("div"); w.className = "mm-cvb";
      w.append(grip(x), btn("↺", L("Replace the picture", "تبديل الصورة"), "print-replace", { list: "cover", i }), btn(L("✎ Edit", "✎ تعديل"), "", "print-edit", { list: "cover", i }), btn("✕", L("Delete", "حذف"), "print-del", { list: "cover", i }, "del"));
      x.append(w);
    });
    const cvl = document.querySelector("#print .cb-l");
    if (cvl && !cvl.querySelector(".mm-newc")) { const w = document.createElement("div"); w.className = "mm-newc"; w.style.margin = "14px 0 0"; w.append(btn(L("＋ Add to the cover", "＋ أضف على الكفر"), "", "cover-new", {}, "add")); cvl.append(w); }
    // whole sections: one button that opens the full editor of that part
    // (home, about and contact are edited in place — no section button)
    [["branding", [["✎ All branding", "✎ كل البراندنج", "branding"], ["＋ New brand", "＋ براند جديد", "brand-new"]]],
     ["clients", [["✎ All clients", "✎ كل الكلاينتس", "clients"]]],
     ["social", [["✎ Social media", "✎ السوشيال ميديا", "social"], ["＋ New client", "＋ كلاينت جديد", "group-new"]]],
     ["print", [["✎ Print", "✎ الطباعة", "print"], ["＋ New client", "＋ كلاينت جديد", "print-new-client"]]],
     ["campaigns", [["✎ Campaigns", "✎ الحملات", "campaigns"], ["＋ New campaign", "＋ حملة جديدة", "camp-new"]]],
    ].forEach(([id, list]) => {
      const s = document.getElementById(id); if (!s) return;
      bar(s, list.map(([en, ar, k]) => /-new/.test(k) ? btn(L(en, ar), "", k, {}, "add") : btn(L(en, ar), "", "sec", { k })), "mm-sec mm-bar");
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
      bar(f, [btn("↺", L("Replace the picture", "تبديل الصورة"), "print-replace", { list, i: +i }), btn("✎", L("Edit", "تعديل"), "print-edit", { list, i: +i }), btn("✕", L("Delete", "حذف"), "print-del", { list, i: +i }, "del")]);
    });
    // each print kind: ＋ Add (pick pictures) and an empty frame to drop new ones on
    document.querySelectorAll(".pr-sec[data-pk]").forEach((s) => {
      const list = s.dataset.pk, h = s.querySelector(".pr-h");
      if (h && !h.querySelector(".mm-gh")) { const w = document.createElement("span"); w.className = "mm-gh"; w.append(btn(L("＋ New client", "＋ كلاينت جديد"), L("A client name, then its designs", "اسم الكلاينت وبعدين تصاميمه"), "print-new-client", { list }, "add")); h.insertBefore(w, h.querySelector("i")); }
      const g = s.querySelector(".pr-grid");
      if (g && !g.querySelector(":scope > .mm-pr-new")) {
        const e = document.createElement("button"); e.type = "button"; e.className = "mm-pr-new mm-pr-client";
        e.innerHTML = `<b>＋</b><span>${L("New client", "كلاينت جديد")}</span>`;
        e.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); send("print-new-client", { list }); });
        g.append(e);
      }
      // each client: ✎ its name, and an empty frame at the end of its designs to add more for it
      s.querySelectorAll(".pr-cl").forEach((c) => {
        const name = c.dataset.name || "", cn = c.querySelector(".pr-cn"), row = c.querySelector(".pr-row");
        if (cn && !cn.querySelector(".mm-cn-ed")) {
          const b = document.createElement("button"); b.type = "button"; b.className = "mm-cn-ed"; b.textContent = L("✎ Name", "✎ الاسم");
          b.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); send("print-rename", { list, name }); });
          cn.append(b);
        }
        if (row && !row.querySelector(".mm-pr-new")) {
          const e = document.createElement("button"); e.type = "button"; e.className = "mm-pr-new";
          e.innerHTML = `<b>＋</b><span>${L("Add design", "أضيفي تصميم")}</span>`;
          e.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); send("print-add", { list, name }); });
          row.append(e);
        }
      });
    });
    document.querySelectorAll("[data-cmi]").forEach((c) => bar(c, [btn(L("✎ Edit campaign", "✎ تعديل الحملة"), "", "camp-edit", { i: +c.dataset.cmi }), btn("✕", L("Delete", "حذف"), "camp-del", { i: +c.dataset.cmi }, "del")]));
    // featured posts on the home page
    const fh = document.querySelector("#social .so-feat-h");
    if (fh && !fh.querySelector(".mm-gh")) { const w = document.createElement("span"); w.className = "mm-gh"; w.append(btn(L("☆ Choose featured", "☆ اختيار المميّز"), L("Open all posts and tap ☆", "افتحي كل البوستات واضغطي ☆"), () => window.__mmOpenAll && window.__mmOpenAll("posts"))); fh.append(w); }

    // ---- edit in place: texts, your details, list lines, photo, contact links
    document.querySelectorAll("[data-f],[data-tk],[data-i18n]").forEach((el) => { if (!el.closest(".loader,#mm-layer,.mm-pop")) (inLink(el) ? null : editable(el)); });
    document.querySelectorAll("[data-row]").forEach((li) => {
      if (li.querySelector(":scope > .mm-rowx")) return;
      const [list, i] = li.dataset.row.split(":"), x = btn("✕", L("Delete this line", "حذف هالسطر"), "row-del", { list, i: +i }, "del mm-rowx");
      x.contentEditable = "false"; li.append(x); const g = grip(li); g.classList.add("mm-rowg"); li.append(g);
    });
    document.querySelectorAll("[data-list]").forEach((box) => {
      if (box.querySelector(":scope > .mm-add")) return;
      const list = box.dataset.list, w = document.createElement("div"); w.className = "mm-add";
      w.append(btn(list === "experience" ? L("＋ Add experience", "＋ أضف خبرة") : L("＋ Add education", "＋ أضف دراسة"), "", "row-add", { list }, "add"));
      box.append(w);
    });
    document.querySelectorAll("[data-img]").forEach(photoSpot);
    document.querySelectorAll("[data-link]").forEach((a) => { if (a.dataset.mmLink) return; a.dataset.mmLink = 1; a.addEventListener("click", (e) => { e.preventDefault(); e.stopImmediatePropagation(); linkPop(a); }, true); });
  };

  /* ---------------- edit in place ---------------- */
  const escH = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const inLink = (el) => !!el.closest("a,button,label,select");
  // keep only <em>, <b>, <strong> and <br> (the accent words); everything else becomes plain text
  const clean = (el) => {
    const walk = (n) => [...n.childNodes].map((c) => c.nodeType === 3 ? escH(c.textContent) : c.nodeType !== 1 ? "" : c.tagName === "BR" ? "<br>" : /^(EM|B|STRONG)$/.test(c.tagName) ? `<${c.tagName.toLowerCase()}>${walk(c)}</${c.tagName.toLowerCase()}>` : walk(c)).join("");
    return walk(el).replace(/\s+/g, " ").replace(/<(em|b|strong)>\s*<\/\1>/g, "").trim();
  };
  const plainOf = (el) => el.innerText.replace(/\s+/g, " ").trim();
  const timers = new Map();
  const flushAll = () => [...timers.keys()].forEach((el) => flush(el));
  const flush = (el) => {
    clearTimeout(timers.get(el)); timers.delete(el);
    if (el.dataset.f) {
      const value = plainOf(el);
      document.querySelectorAll(`[data-f="${CSS.escape(el.dataset.f)}"]`).forEach((o) => { if (o !== el) o.textContent = value; });
      send("field", { path: el.dataset.f, value, lang: AR ? "ar" : "en" });
    } else {
      const key = el.dataset.tk || el.dataset.i18n, html = clean(el);
      document.querySelectorAll(`[data-tk="${CSS.escape(key)}"],[data-i18n="${CSS.escape(key)}"]`).forEach((o) => { if (o !== el) o.innerHTML = html; });
      send("textkey", { key, html, lang: AR ? "ar" : "en" });
    }
  };
  const editable = (el) => {
    if (el.dataset.mmEd) return; el.dataset.mmEd = "1";
    try { el.contentEditable = el.dataset.f ? "plaintext-only" : "true"; } catch (_) { el.contentEditable = "true"; }
    el.spellcheck = false; el.classList.add("mm-ed");
    if (!plainOf(el)) el.dataset.ph = L("Type here…", "اكتبي هون…");
    ["pointerdown", "mousedown", "touchstart"].forEach((ev) => el.addEventListener(ev, (e) => e.stopPropagation(), { passive: true }));
    el.addEventListener("click", (e) => e.stopPropagation());
    el.addEventListener("input", () => { clearTimeout(timers.get(el)); timers.set(el, setTimeout(() => flush(el), 450)); });
    el.addEventListener("blur", () => { if (timers.has(el)) flush(el); });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); el.blur(); }
      if (e.key === "Escape") el.blur();
    });
    el.addEventListener("paste", (e) => { e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain")); });
    el.addEventListener("focus", () => mic.show(el));
    el.addEventListener("blur", () => mic.hide(el));
  };

  // texts inside buttons and links: a small ✎ opens the text panel (clicking them still works as usual)
  const tb = btn("✎", L("Edit this text", "تعديل النص"), () => { if (cur) send("text", { key: cur.dataset.i18n || cur.dataset.tk }); }, {}, "mm-txt");
  document.body.append(tb);
  let cur = null, hideT = 0;
  const showFor = (el) => {
    clearTimeout(hideT); cur = el;
    const r = el.getBoundingClientRect();
    tb.style.display = "inline-flex"; tb.style.top = `${Math.max(6, r.top - 30)}px`;
    tb.style.left = `${Math.min(innerWidth - 40, Math.max(6, AR ? r.left - 8 : r.right - 22))}px`;
  };
  document.addEventListener("mouseover", (e) => { const el = e.target.closest && e.target.closest("[data-i18n],[data-tk]"); if (el && inLink(el)) showFor(el); else if (!e.target.closest(".mm-txt")) { clearTimeout(hideT); hideT = setTimeout(() => { tb.style.display = "none"; cur = null; }, 500); } });
  addEventListener("scroll", () => { if (cur) showFor(cur); }, { passive: true, capture: true });

  // the photo: click to choose one, or drop a picture on it
  const pickFile = (accept) => new Promise((res) => { const i = document.createElement("input"); i.type = "file"; i.accept = accept; i.style.display = "none"; i.addEventListener("change", () => { res(i.files[0] || null); i.remove(); }); document.body.append(i); i.click(); });
  const photoSpot = (box) => {
    if (box.dataset.mmImg) return; box.dataset.mmImg = "1"; box.classList.add("mm-drop");
    box.dataset.tip = L("📷 Click or drop a photo", "📷 اضغطي أو اسحبي صورة");
    const sendFile = (f) => { if (!f || !/^image\//.test(f.type)) return; box.classList.add("mm-busy"); send("img", { key: box.dataset.img, file: f }); };
    ["pointerdown", "mousedown", "touchstart"].forEach((ev) => box.addEventListener(ev, (e) => e.stopPropagation(), { passive: true }));
    box.addEventListener("click", async (e) => { e.preventDefault(); e.stopPropagation(); sendFile(await pickFile("image/*")); });
    box.addEventListener("dragover", (e) => { e.preventDefault(); box.classList.add("mm-over"); });
    box.addEventListener("dragleave", () => box.classList.remove("mm-over"));
    box.addEventListener("drop", (e) => { e.preventDefault(); box.classList.remove("mm-over"); sendFile(e.dataTransfer.files[0]); });
  };

  // contact links: click an icon → a small box to paste the link (the CV takes a PDF)
  const LINKS = { mail: ["email", L("Email address", "الإيميل"), "name@example.com"], whatsapp: ["links.whatsapp", L("WhatsApp link", "رابط واتساب"), "https://wa.me/9627…"],
    instagram: ["links.instagram", L("Instagram link", "رابط إنستغرام"), "https://instagram.com/…"], behance: ["links.behance", L("Behance link", "رابط بيهانس"), "https://behance.net/…"],
    linkedin: ["links.linkedin", L("LinkedIn link", "رابط لينكدإن"), "https://linkedin.com/in/…"] };
  let pop = null;
  const closePop = () => { if (pop) { pop.remove(); pop = null; } };
  const linkPop = (a) => {
    closePop();
    const k = a.dataset.link, r = a.getBoundingClientRect();
    pop = document.createElement("div"); pop.className = "mm-pop";
    const S = window.SITE || {}, get = (p) => p.split(".").reduce((o, x) => (o || {})[x], S) || "";
    if (k === "cv") {
      const b = btn(L("⬆ Upload your CV (PDF)", "⬆ ارفعي السيرة الذاتية (PDF)"), "", async () => { const f = await pickFile("application/pdf"); if (f) { send("img", { key: "cv", file: f }); closePop(); } }, {}, "add");
      pop.append(Object.assign(document.createElement("b"), { textContent: L("CV", "السيرة الذاتية") }), b, Object.assign(document.createElement("small"), { textContent: L("…or drop the PDF here", "…أو اسحبي الملف هون") }));
      pop.addEventListener("dragover", (e) => e.preventDefault());
      pop.addEventListener("drop", (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f && /pdf/i.test(f.type)) { send("img", { key: "cv", file: f }); closePop(); } });
    } else if (LINKS[k]) {
      const [path, label, ph] = LINKS[k];
      const inp = Object.assign(document.createElement("input"), { type: k === "mail" ? "email" : "url", value: get(path), placeholder: ph, dir: "ltr" });
      const save = () => { const v = inp.value.trim(); send("field", { path, value: v, lang: AR ? "ar" : "en" }); if (k !== "mail") a.href = v || "#contact"; closePop(); };
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") save(); if (e.key === "Escape") closePop(); });
      pop.append(Object.assign(document.createElement("b"), { textContent: label }), inp, btn(L("Save ✓", "حفظ ✓"), "", save, {}, "add"));
      setTimeout(() => inp.focus(), 30);
    } else return;
    pop.append(btn("✕", L("Close", "إغلاق"), closePop, {}, "x"));
    layer.append(pop);
    const pw = Math.min(300, innerWidth - 16);
    pop.style.width = `${pw}px`; pop.style.left = `${Math.max(8, Math.min(innerWidth - pw - 8, r.left + r.width / 2 - pw / 2))}px`;
    pop.style.top = `${r.bottom + 10 + 150 > innerHeight ? Math.max(8, r.top - 160) : r.bottom + 10}px`;
  };
  addEventListener("pointerdown", (e) => { if (pop && !pop.contains(e.target) && !e.target.closest("[data-link]")) closePop(); }, true);

  // voice typing: a 🎤 next to the text you are editing (Chrome / Edge / Safari)
  const mic = (() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const b = btn("🎤", L("Type with your voice", "اكتبي بصوتك"), () => toggle(), {}, "mic");
    b.addEventListener("pointerdown", (e) => e.preventDefault());   // keep the text focused
    b.addEventListener("mousedown", (e) => e.preventDefault());
    b.style.display = "none"; layer.append(b);
    let target = null, rec = null, on = false, hideT2 = 0;
    const place = () => { if (!target || b.style.display === "none") return; const r = target.getBoundingClientRect(); b.style.transform = `translate(${Math.round(Math.max(4, Math.min(innerWidth - 40, AR ? r.left - 38 : r.right + 6)))}px, ${Math.round(Math.max(4, r.top + r.height / 2 - 15))}px)`; requestAnimationFrame(place); };
    const stop = () => { on = false; b.classList.remove("on"); try { rec && rec.stop(); } catch (_) {} };
    const toggle = () => {
      if (on) return stop();
      if (!target) return;
      rec = new SR(); rec.lang = AR ? "ar-JO" : "en-US"; rec.interimResults = false; rec.continuous = true;
      rec.onresult = (e) => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { target.focus(); const sp = target.innerText.trim() && !/\s$/.test(target.innerText) ? " " : ""; document.execCommand("insertText", false, sp + e.results[i][0].transcript.trim()); } };
      rec.onerror = (e) => { stop(); if (e.error === "not-allowed") alertBox(L("Allow the microphone for this page to type with your voice.", "اسمحي للمايكروفون بهالصفحة عشان تكتبي بصوتك.")); };
      rec.onend = () => { if (on) stop(); };
      on = true; b.classList.add("on"); rec.start();
    };
    return {
      show: (el) => { if (!SR) return; clearTimeout(hideT2); if (target !== el && on) stop(); target = el; b.style.display = "inline-flex"; place(); },
      hide: () => { hideT2 = setTimeout(() => { if (on) return; b.style.display = "none"; target = null; }, 250); },
    };
  })();
  const alertBox = (msg) => { const d = document.createElement("div"); d.className = "mm-pop mm-note"; d.textContent = msg; layer.append(d); setTimeout(() => d.remove(), 4000); };

  // messages from the dashboard
  addEventListener("message", (e) => {
    if (e.origin !== O || !e.data) return;
    const m = e.data;
    if (m.type === "mm-text") document.querySelectorAll(`[data-i18n="${CSS.escape(m.key)}"],[data-tk="${CSS.escape(m.key)}"]`).forEach((el) => (el.innerHTML = AR ? m.ar : m.en));
    if (m.type === "mm-open-all" && window.__mmOpenAll) window.__mmOpenAll(m.tab || "posts");
    // a line was added or removed: redraw the About text column at once, and put the cursor in the new line
    if (m.type === "mm-site") {
      Object.assign(window.SITE || {}, m.site || {});
      if (window.__mmAbout) window.__mmAbout();
      decorate();
      if (m.focus) setTimeout(() => { const el = document.querySelector(`[data-f="${CSS.escape(m.focus)}"]`); if (el) { el.scrollIntoView({ block: "center", behavior: "smooth" }); el.focus(); const s = getSelection(), r = document.createRange(); r.selectNodeContents(el); s.removeAllRanges(); s.addRange(r); } }, 60);
    }
    // a photo was uploaded: show it straight away
    if (m.type === "mm-img") {
      document.querySelectorAll(`[data-img="${CSS.escape(m.key)}"]`).forEach((box) => {
        box.classList.remove("mm-busy");
        if (!m.url) return;
        let img = box.querySelector("img"); if (!img) { img = document.createElement("img"); img.alt = ""; box.append(img); }
        img.src = m.url;
      });
      if (m.key === "cv" && m.url) alertBox(L("CV uploaded ✓", "انرفعت السيرة الذاتية ✓"));
    }
    // deleted in the dashboard: gone from the preview at once
    if (m.type === "mm-remove") {
      const A = { social: "si", grids: "gi", rows: "ri", carousels: "cxi", clients: "ci", cover: "cvi" }[m.list];
      if (A) document.querySelectorAll(`[data-${A}="${+m.i}"]`).forEach((el) => {
        const tile = el.closest(".cf-tile") || el;
        // its little edit buttons go at once (nothing left floating where it was)
        FL.forEach(({ w }, host) => { if (tile === host || tile.contains(host)) { w.remove(); FL.delete(host); } });
        tile.style.transition = "opacity .2s"; tile.style.opacity = "0"; tile.style.pointerEvents = "none";
        setTimeout(() => {
          let box = tile.parentElement; tile.remove();
          // and any box it leaves empty (a grid column, a client's group)
          const ITEMS = "[data-si],[data-gi],[data-ri],[data-cxi]";
          for (const sel of [".so-gcol", ".so-client"]) { const b = box && box.closest(sel); if (b && !b.querySelector(ITEMS)) { b.querySelectorAll("*").forEach((k) => FL.has(k) && (FL.get(k).w.remove(), FL.delete(k))); b.remove(); } }
        }, 200);
      });
    }
    if (m.type === "mm-reload" && DR) { reloadAfter = true; return; }      // never refresh in the middle of a drag
    if (m.type === "mm-reload") {
      const sheet = document.querySelector("[data-sheet]"), body = document.querySelector("[data-sheet-body]"), p = document.querySelector(".sh-social [data-so-panel]");
      const isOpen = sheet && sheet.classList.contains("open"), bi = isOpen && document.querySelector("[data-sheet-body] article[data-bi]");
      const other = !isOpen ? "" : bi ? `b:${bi.dataset.bi}` : document.querySelector("[data-sheet-body] .sh-print") ? "print" : document.querySelector("[data-sheet-body] [data-cpi]") ? `c:${document.querySelector("[data-sheet-body] [data-cpi]").dataset.cpi}` : document.querySelector("[data-sheet-body] .sh-camps") ? "camps" : document.querySelector("[data-sheet-body] :is(.br-all,.br-tidy)") ? "brands" : "";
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
    else if (o.startsWith("c:") && window.__mmCamp) { window.__mmCamp(+o.slice(2)); await pause(400); body(); }
    else if (o === "camps" && q("[data-camp-all]")) { q("[data-camp-all]").click(); await pause(400); body(); }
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
