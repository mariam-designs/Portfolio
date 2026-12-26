/* =====================================================================
   PRINT — the print section and its page, every job shown its own way
   home: the six printed pieces on two shelves
   page: Meat Me (the sleeve, flat then wrapped) · Jarwan (stickers onto the bags) ·
         Error (a folding menu) · KOW CO. (pages under a light) ·
         B Hungry (paper tears, the menu opens) · Pollo (the screens in the shop)
   The menu pictures come from content.print.menus in data/site.json (by client name),
   so replacing one in the dashboard changes it here too. The dashboard itself keeps its plain grid.
   ===================================================================== */
(() => {
  const D = "images/2026-12/print/";
  const ar = () => document.documentElement.lang === "ar";
  const L = (en, a) => (ar() ? a : en);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tv = (v) => (v && typeof v === "object" && ("en" in v || "ar" in v) ? v[ar() ? "ar" : "en"] || v.en : v);
  const cl = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const seg = (p, a, b) => { const t = cl((p - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;
  const zoom = (src, r) => `data-zoom='${esc(JSON.stringify({ src, ar: r }))}' data-cursor="view"`;

  const JOBS = [
    { k: "meat", name: "Meat Me", list: "packaging", t: ["Sleeve packaging", "تغليف وداي كات"] },
    { k: "jarwan", name: "Jarwan", list: "packaging", t: ["Coffee stickers", "استيكرات أكياس القهوة"] },
    { k: "error", name: "Error", list: "menus", t: ["Folded menu", "منيو مطوي"] },
    { k: "kow", name: "KOW CO.", list: "menus", t: ["New items menu", "منيو الأصناف الجديدة"] },
    { k: "hungry", name: "B Hungry", list: "menus", t: ["Restaurant menu", "منيو المطعم"] },
    { k: "pollo", name: "Pollo", list: "menus", t: ["In-store screens", "شاشات داخل المحل"] },
  ];
  const DEF = { error: ["er-in.jpg", "er-out.jpg"], kow: ["kw-1.webp", "kw-2.webp"], hungry: ["bh-1.jpg", "bh-2.jpg"], pollo: ["pl-1.webp", "pl-2.webp", "pl-3.webp", "pl-4.webp"] };
  const same = (a, b) => String(a || "").trim().toLowerCase() === b.toLowerCase();
  const pics = (pr, k) => { const j = JOBS.find((x) => x.k === k), l = (pr[j.list] || []).filter((p) => p && p.src && same(tv(p.name), j.name)).map((p) => p.src); return DEF[k].map((d, i) => l[i] || D + d); };
  const marks = '<i class="pm a"></i><i class="pm b"></i><i class="pm c"></i><i class="pm d"></i>';
  const title = (k) => { const j = JOBS.find((x) => x.k === k); return `<div class="pt"><h3 dir="ltr">${esc(j.name)}</h3><p>${L(...j.t)}</p></div>`; };

  // each job as the real printed piece: the round label, a sticker, the folded menu, the pages, the screen
  const piece = (k, pr) => {
    const im = (s) => `<img src="${esc(s)}" alt="" loading="lazy" decoding="async">`, p = (x, i = 0) => pics(pr, x)[i];
    return `<span class="pc pc-${k}">${k === "meat" ? `<i style="background-image:url('${D}mm-lid.webp')"></i>` : k === "jarwan" ? im(D + "jw-s1.webp") : k === "error" ? `<i style="background-image:url('${esc(p("error", 1))}')"></i>` : im(p(k, k === "pollo" ? 0 : 0))}</span>`;
  };
  /* ---------- home: the pieces standing on two shelves ---------- */
  const home = (pr) => `
    <div class="shv" data-reveal>${[JOBS.slice(0, 3), JOBS.slice(3)].map((row) => `
      <div class="shv-r">${row.map((j) => `
        <button type="button" class="shv-i shv-${j.k}" data-print-job="${j.k}">${piece(j.k, pr)}<span class="shv-n"><b dir="ltr">${esc(j.name)}</b><span>${L(...j.t)}</span></span></button>`).join("")}</div>`).join("")}
    </div>`;

  /* ---------- page ---------- */
  const st = (k, len, inner) => `<section class="ps ps-${k}" data-ps="${k}" style="--len:${len}"><div class="ps-in">${inner}</div></section>`;
  const page = (pr, h) => {
    const er = pics(pr, "error"), kw = pics(pr, "kow"), bh = pics(pr, "hungry"), pl = pics(pr, "pollo");
    const used = new Set([...er, ...kw, ...bh, ...pl]);
    const line = []; for (let i = 0, s = 11; i <= 34; i++) { s = (s * 16807) % 2147483647; line.push([49 + Math.sin(i * 0.55) * 1.6 + ((s % 1000) / 1000 - 0.5) * 2.2, (i / 34) * 100]); }
    const poly = (side, d) => `polygon(${side ? "100% 0," : "0 0,"}${line.map(([x, y], i) => `${(x + d + (d ? Math.sin(i * 2.3) * 0.35 : 0)).toFixed(2)}% ${y.toFixed(2)}%`).join(",")},${side ? "100% 100%" : "0 100%"})`;
    // whatever else was added in the dashboard (other clients, more designs) keeps a place at the end
    const rest = ["menus", "packaging"].flatMap((l) => (pr[l] || []).filter((p) => p && p.src && !used.has(p.src) && !(l === "packaging" && /\/print\/(mm-|jw-)/.test(p.src))));
    // the folds sit in the white gaps of each side of the design (they are not equal thirds)
    const FOLD = [[0, 652, 1350, 2000], [0, 617, 1240, 2000]];
    const side = (s) => `<div class="er-s er-s${s}" ${zoom(er[1 - s], "2000/1414")}>${[0, 1, 2].map((n) => { const a = FOLD[s][n], b = FOLD[s][n + 1], w = b - a; return `<i class="er-${n}" style="left:${a / 20}%;width:${w / 20}%;background-image:url('${esc(er[1 - s])}');background-size:${200000 / w}% 100%;background-position:${n === 2 ? 100 : (a / (2000 - w)) * 100}% 0"></i>`; }).join("")}</div>`;
    return `<article class="sh w cw pw">
      <header class="pb"><h2 class="sr-only" id="sheet-t">${L("Print design", "تصميم المطبوعات")}</h2>
        ${JOBS.map((j, i) => `<button type="button" class="pb-b pb-${j.k}" data-ps-go="${j.k}" style="--i:${i}"><b dir="ltr">${esc(j.name)}</b>${piece(j.k, pr)}</button>`).join("")}
      </header>

      ${st("meat", 3.4, `
        <div class="mm-box">
          <img class="mm-tub" src="${D}mm-tub2.webp" alt="${L("Meat Me smoked beef tallow tub with its printed sleeve", "علبة سموكد بيف تالو من ميت مي مع شريطها المطبوع")}" ${zoom(D + "mm-tub2.webp", "13/10")}>
          <div class="mm-tab bk"><img src="${D}mm-tab.webp" alt=""><svg viewBox="0 0 142 300"><path d="M-6 0V262L12 292H130L148 262V0"/><path class="f" d="M-6 0H148M-6 262H148"/></svg></div>
          <div class="mm-lid"><img src="${D}mm-lid.webp" alt=""><svg viewBox="-430 -430 860 860"><g transform="rotate(-47.2)"><path d="M-410 -77H-274A285 285 0 0 1 274 -77H410M-410 77H-274A285 285 0 0 0 274 77H410"/></g></svg></div>
          <div class="mm-tab fr"><img src="${D}mm-tab.webp" alt=""><svg viewBox="0 0 142 300"><path d="M-6 0V276H148V0"/><path class="f" d="M-6 0H148"/></svg></div>
        </div>${title("meat")}`)}

      ${st("jarwan", 3.4, `
        <div class="jw-box">
          <img class="jw-bags" src="${D}jw-bags.webp" alt="${L("Three Jarwan coffee bags", "ثلاث أكياس قهوة جروان")}">
          ${[1, 2, 3].map((n) => `<img class="jw-s" src="${D}jw-s${n}.webp" alt="${["Brazil", "Guatemala", "Indonesia"][n - 1]}" ${zoom(D + `jw-s${n}.webp`, "9/10")}>`).join("")}
        </div>${title("jarwan")}`)}

      ${st("error", 4, `
        <div class="er-sc"><div class="er-book">${side(0)}${side(1)}</div><i class="er-sh" aria-hidden="true"></i></div>${title("error")}`)}

      ${st("kow", 3, `
        <div class="kw-row">${[0, 1].map((n) => `<img src="${esc(kw[n])}" alt="${L("KOW CO. menu, page", "منيو KOW CO. صفحة")} ${n + 1}" ${zoom(kw[n], "1414/2000")}>`).join("")}</div>
        <div class="kw-dark" aria-hidden="true"></div>${title("kow")}`)}

      ${st("hungry", 3.4, `
        <div class="bh-sc"><div class="bh-book">${[0, 1].map((n) => `<img class="bh-${n}" src="${esc(bh[n])}" alt="${L("B Hungry menu, page", "منيو B Hungry صفحة")} ${n + 1}" ${zoom(bh[n], "2000/1414")}>`).join("")}</div></div>
        ${[0, 1].map((n) => `<div class="bh-t bh-t${n}" aria-hidden="true"><i style="clip-path:${poly(n, n ? -0.9 : 0.9)}"></i><div style="clip-path:${poly(n, 0)}"><b dir="ltr"><em>B</em> HUNGRY</b></div></div>`).join("")}${title("hungry")}`)}

      ${st("pollo", 5, `
        <div class="pl-shop" aria-hidden="true"><i class="pl-ceil"></i><i class="pl-wall"></i><i class="pl-top"></i><i class="pl-count"><img src="assets/clients/pollo.png" alt=""></i></div>
        <div class="pl-row">${pl.map((s, n) => `<div class="pl-s"><i class="pl-arm" aria-hidden="true"></i><div class="pl-tv" ${zoom(s, "2000/1085")}><div class="pl-sc">${pl.map((x) => `<img class="big" src="${esc(x)}" alt="" style="left:${-(n % 2) * 100}%;top:${-(n >> 1) * 100}%">`).join("")}<img src="${esc(s)}" alt="${L("Pollo menu screen", "شاشة منيو بولو")} ${n + 1}"></div></div></div>`).join("")}</div>${title("pollo")}`)}

      <section class="pw-posters" data-ps="posters"><h3>${L("Posters", "البوسترات")}</h3>
        <div class="po-r">${(pr.posters || []).map((p) => `<figure class="po"><svg viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><path d="M8 26L50 1L92 26"/></svg><i class="po-b"></i><div class="po-w">${h.media(p, { ar: "600/850" })}</div><i class="po-b po-e"></i></figure>`).join("")}</div>
        ${rest.length ? `<div class="pw-rest">${rest.map((p) => `<figure>${marks}${h.media(p, {})}<figcaption>${esc(tv(p.name))}</figcaption></figure>`).join("")}</div>` : ""}
      </section>
    </article>`;
  };

  /* ---------- movement ---------- */
  const homog = (w, h, q) => { // a w×h picture onto four corners
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, a = x1 - x2, b = x3 - x2, c = x0 - x1 + x2 - x3, d = y1 - y2, e = y3 - y2, f = y0 - y1 + y2 - y3, t = a * e - b * d, g = (c * e - b * f) / t, k = (a * f - c * d) / t;
    return `matrix3d(${(x1 - x0 + g * x1) / w},${(y1 - y0 + g * y1) / w},0,${g / w},${(x3 - x0 + k * x3) / h},${(y3 - y0 + k * y3) / h},0,${k / h},0,0,1,0,${x0},${y0},0,1)`;
  };
  const BAGS = [[[142.5, 402], [296, 361.5], [307.5, 535], [153.5, 578]], [[396, 330], [549, 293.5], [561, 467], [407.5, 511.5]], [[650, 261], [805.5, 219.5], [818, 392], [661, 438.5]]];

  const mount = (scroller, reduce) => {
    const root = scroller.querySelector(".pw"); if (!root) return;
    const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
    const S = Object.fromEntries($$(".ps").map((e) => [e.dataset.ps, e]));
    const box = $(".mm-box"), lid = $(".mm-lid"), tf = $(".mm-tab.fr"), tb = $(".mm-tab.bk"), tub = $(".mm-tub");
    const jb = $(".jw-box"), jbag = $(".jw-bags"), js = $$(".jw-s");
    const book = $(".er-book"), es = $$(".er-s"), esh = $(".er-sh");
    const kr = $(".kw-row"), kd = $(".kw-dark"); let ptr = null;
    const bk = $(".bh-book"), bp = [$(".bh-0"), $(".bh-1")], bt = $$(".bh-t"), bl = S.hungry.querySelector(".pt"), pos = $$(".po");
    const ps = $$(".pl-s");
    S.kow.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { const r = S.kow.firstElementChild.getBoundingClientRect(); ptr = [e.clientX - r.left, e.clientY - r.top]; ask(); } });
    S.kow.addEventListener("pointerleave", () => { ptr = null; ask(); });

    // the title keeps its own side of the scene; what is left is for the work
    const free = (sec, W) => { const tt = sec.querySelector(".pt"), m = parseFloat(getComputedStyle(tt)[ar() ? "right" : "left"]) || 40, w = W - tt.offsetWidth - m * 2.4; return [w - m * 0.6, ar() ? m * 0.6 + (w - m * 0.6) / 2 : W - m * 0.6 - (w - m * 0.6) / 2]; };
    const F = {
      // the lid seen from above is squashed to the angle of the tub picture while the two ends fold down, then the tub takes over
      meat(p, W, H) {
        const ph = W < H * 0.8, s = ph ? W / 880 : Math.min(W / 900, (H - 110) / 850), top = ph ? 0.54 : 0.55;
        const t = seg(p, 0.16, 0.56), fold = seg(p, 0.22, 0.56) * Math.PI / 2, show = seg(p, 0.5, 0.64);
        const f0 = Math.min(W * 0.97 / 1080, (H - 150) / 1100) / s, k = mix(f0, 1, t), sy = mix(1, 0.58, t), up = Math.sqrt(1 - sy * sy);
        const cx = 650, cy = mix(500, 330, t), dx = 0.6794, dy = -0.7337, nx = 0.7337, ny = 0.6794;
        box.style.transform = `translate(${W / 2 - 650 * s}px,${H * top - 500 * s}px) scale(${s})`;
        lid.style.transform = `matrix(${k},0,0,${k * sy},${cx},${cy})`;
        const tab = (el, sg) => { const ox = dx * sg, oy = dy * sg, c = Math.cos(fold), z = Math.sin(fold); el.style.transform = `matrix(${-nx * sg * k},${-ny * sg * k * sy},${ox * c * k},${(oy * c * sy + z * up) * k},${cx + ox * 410 * k},${cy + oy * 410 * k * sy})`; };
        tab(tf, -1); tab(tb, 1);
        tub.style.opacity = show; [lid, tf, tb].forEach((e) => { e.style.opacity = 1 - seg(p, 0.6, 0.7); });
        tb.style.opacity = 1 - show; root.style.setProperty("--dl", 1 - seg(p, 0.14, 0.3)); tub.style.pointerEvents = show > 0.9 ? "" : "none";
      },
      jarwan(p, W, H) {
        const ph = W < H * 0.8, s = ph ? W / 850 : Math.min(W / 880, (H - 90) / 610), bx = W / 2 - (ph ? 440 : 433) * s, by = H * 0.55 - 315 * s;
        jb.style.transform = `translate(${bx}px,${by}px) scale(${s})`;
        const a = seg(p, 0.12, 0.34); jbag.style.opacity = a; jbag.style.transform = `translateY(${(1 - a) * 90}px)`;
        js.forEach((e, i) => {
          const w = ph ? W * 0.46 : Math.min(W * 0.235, H * 0.46), h = w / 0.9, X = ph ? W * [0.26, 0.74, 0.26][i] : W / 2 + (i - 1) * w * 1.13, Y = ph ? H * [0.36, 0.57, 0.79][i] : H * (ar() ? 0.455 : 0.62);
          const flat = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [(X + u * w / 2 - bx) / s, (Y + v * h / 2 - by) / s]), t = seg(p, 0.36 + i * 0.13, 0.56 + i * 0.13), lift = Math.sin(t * Math.PI) * 46;
          e.style.transform = homog(360, 400, flat.map((c, n) => [mix(c[0], BAGS[i][n][0], t), mix(c[1], BAGS[i][n][1], t) - lift])); e.style.setProperty("--l", (1 - t).toFixed(3));
        });
      },
      // side one stands open, the whole sheet turns over, side two stands open
      error(p, W, H) {
        const ph = W < H * 0.8, [aw, ax] = ph ? [W * 0.9, W / 2] : free(S.error, W), h = Math.min((H - 130) * 0.82, aw * 0.66), w = h * 1.4144;
        const fl = seg(p, 0.42, 0.68), th = mix(34, 13, seg(p, 0.02, 0.24)) * (1 - Math.sin(Math.min(1, fl) * Math.PI)), a = fl * 180, up = Math.sin(fl * Math.PI) * h * 0.05;
        book.style.width = `${w}px`; book.style.height = `${h}px`; book.style.transform = `translate(${ax - W / 2}px,${-up}px) rotateX(3deg) rotateY(${-a}deg)`;
        es.forEach((s, i) => { s.style.visibility = (a < 90) === (i === 0) ? "visible" : "hidden"; s.children[0].style.transform = `rotateY(${th}deg)`; s.children[2].style.transform = `rotateY(${-th}deg)`; });
        esh.style.width = `${w * 1.02}px`; esh.style.transform = `translate(-50%,0) translate(${ax - W / 2}px,${h / 2}px) scaleX(${Math.max(0.12, Math.abs(Math.cos((a * Math.PI) / 180)))})`;
      },
      kow(p, W, H) {
        const ph = W < H * 0.8; if (ph) { kr.style.transform = `translateX(${-seg(p, 0.4, 0.6) * W}px)`; kr.style.left = ""; kr.style.width = ""; kr.style.removeProperty("--h"); }
        const [aw, ax] = ph ? [W, W / 2] : free(S.kow, W);
        if (!ph) { kr.style.transform = ""; kr.style.left = `${ax - aw / 2}px`; kr.style.width = `${aw}px`; kr.style.setProperty("--h", `${Math.min(kr.offsetHeight, (aw - 26) / 2 / 0.707)}px`); }
        const q = cl(p / 0.72), x = ph ? W * (0.5 + 0.22 * Math.sin(q * 9)) : ax + aw * mix(-0.25, 0.25, seg(q, 0.42, 0.62)), y = H * (0.22 + 0.62 * Math.abs(((q * 2) % 2) - (q > 0.5 ? 1 : 0)));
        const [lx, ly] = ptr || [x, y]; kd.style.setProperty("--x", `${lx}px`); kd.style.setProperty("--y", `${ly}px`); kd.style.opacity = 1 - seg(p, 0.76, 0.92);
      },
      // the black paper tears down the middle and the menu opens like a book behind it
      hungry(p, W, H) {
        const ph = W < H * 0.8, t = seg(p, 0.1, 0.5), o = seg(p, 0.2, 0.62), pw = ph ? Math.min(W * 0.94, (H - 230) / 2 * 1.414) : Math.min(W * 0.455, (H - 170) * 1.414), h = pw / 1.41443;
        bp.forEach((e, i) => { const s = i ? 1 : -1; e.style.width = `${pw}px`; e.style.height = `${h}px`; e.style.transform = ph ? `translate(${-pw / 2}px,${i ? 4 : -h - 4}px) rotateX(${s * mix(62, 0, o)}deg)` : `translate(${i ? 0 : -pw}px,${-h / 2}px) rotateY(${-s * mix(66, 0, o)}deg)`; });
        bk.style.transform = `translate(${W / 2}px,${H * (ph ? 0.54 : 0.5)}px) scale(${mix(0.86, 1, o)})`;
        bt.forEach((e, i) => { const s = i ? 1 : -1; e.style.transform = `translate(${s * t * 58}%,${t * 6}%) rotate(${s * t * 9}deg)`; e.style.visibility = t > 0.995 ? "hidden" : "visible"; e.style.setProperty("--f", seg(p, 0.05, 0.12)); });
        bl.style.opacity = seg(p, 0.6, 0.72);
      },
      // four screens as one wall: a menu runs across all of them, they turn over to the next one, then each hangs on its own
      pollo(p, W, H) {
        const ph = W < H * 0.8, w1 = ph ? W * 0.96 : Math.min(W * 0.7, (H - 170) * 1.72), tw = w1 / 2, w0 = ph ? W * 0.62 : W * 0.225, a = 1 - seg(p, 0.76, 0.92), T = [0.18, 0.36, 0.54, 0.74];
        ps.forEach((e, i) => {
          let n = 0, f = 0; T.forEach((t) => { const x = cl((p - t - i * 0.02) / 0.075); if (x >= 1) n++; else if (x > 0) f = x * x * (3 - 2 * x); });
          const k = f < 0.5 ? n : n + 1, on = seg(p, i * 0.012, 0.03 + i * 0.012);
          [...e.querySelectorAll(".pl-sc img")].forEach((m, j) => { m.style.visibility = j === k ? "visible" : "hidden"; });
          const X = W / 2 + ((i % 2) - 0.5) * tw, Y = H * (ph ? 0.44 : 0.52) + ((i >> 1) - 0.5) * tw * 0.5425, x = ph ? W / 2 : W / 2 + (i - 1.5) * W * 0.238, y = ph ? H * 0.135 + i * (w0 * 0.5425 + 14) + w0 * 0.27 : H * 0.41;
          e.style.width = `${tw}px`; e.style.setProperty("--on", on.toFixed(3)); e.style.setProperty("--a", a.toFixed(3));
          e.style.transform = `translate(-50%,-50%) translate(${mix(x, X, a)}px,${mix(y, Y, a)}px) perspective(1400px) scale(${mix(w0 / tw, 1, a)}) rotateX(${(f < 0.5 ? f : f - 1) * 180}deg)`;
        });
        S.pollo.style.setProperty("--glow", seg(p, 0, 0.05).toFixed(3)); S.pollo.style.setProperty("--dim", (a * 0.75).toFixed(3));
      },
    };
    const last = {};
    const draw = () => {
      if (!root.isConnected) return end();
      const H = scroller.clientHeight, top = scroller.getBoundingClientRect().top;
      roll(H, top);
      for (const k in F) { const r = S[k].getBoundingClientRect(); if (r.bottom < top - H || r.top > top + H * 2) continue; const p = reduce ? 1 : cl((top - r.top) / Math.max(1, r.height - H)), key = `${p.toFixed(4)}|${r.width}|${H}|${k === "kow" ? ptr : ""}`; if (last[k] !== key) { last[k] = key; F[k](p, r.width, H); } }
    };
    // each poster rolls down from its rod as it comes up the page
    const roll = (H, top) => pos.forEach((e, i) => { const r = e.getBoundingClientRect(), one = r.width > scroller.clientWidth * 0.5, q = reduce ? 1 : seg(((top + H - r.top) / H), 0.12 + (one ? 0 : i * 0.09), 0.62 + (one ? 0 : i * 0.09)), w = e.querySelector(".po-w"); w.style.clipPath = `inset(0 0 ${(1 - q) * 100}% 0)`; e.querySelector(".po-e").style.transform = `translateY(${-(1 - q) * w.offsetHeight}px)`; });
    let q = false;
    const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; draw(); }); } };
    const end = () => { scroller.removeEventListener("scroll", ask); removeEventListener("resize", ask); };
    scroller.addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); draw();
    root.addEventListener("click", (e) => { const b = e.target.closest("[data-ps-go]"); if (b) go(scroller, b.dataset.psGo, !reduce); });
  };
  const go = (scroller, k, smooth) => { const e = scroller.querySelector(`[data-ps="${k}"]`); if (e) scroller.scrollTo({ top: scroller.scrollTop + e.getBoundingClientRect().top - scroller.getBoundingClientRect().top, behavior: smooth ? "smooth" : "instant" }); };
  window.MMPrint = { home, page, mount, go };
})();
