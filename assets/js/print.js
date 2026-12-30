/* =====================================================================
   PRINT — the print section and its page, every job shown its own way
   home: the names beside one big picture that changes by itself
   page: Meat Me (the sleeve, flat then wrapped) · Jarwan (stickers onto the bags) ·
         Error (a folding menu) · KOW CO. (pages under a light) ·
         B Hungry (still, no movement) · Pollo (the screens in the shop)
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

  /* ---------- home: the names beside one big picture that changes by itself ---------- */
  const ED = () => !!window.__MM_EDIT;
  const cover = (pr) => { const l = Array.isArray(pr.cover) && pr.cover.length ? pr.cover : window.PRINT_COVER || []; return l.map((c, i) => [c, i]).filter(([c]) => c && (ED() || c.src || c.video)); };
  const home = (pr) => {
    const l = cover(pr);
    return `<div class="cb" data-reveal>
      <div class="cb-l">${l.map(([c, i], n) => { const j = JOBS.find((x) => same(tv(c.name), x.name)); return `<div class="cb-i${n ? "" : " on"}" data-cvi="${i}"><button type="button" class="cb-b" data-cb="${n}" data-job="${j ? j.k : ""}"><b><bdi>${esc(tv(c.name) || (ED() ? "—" : ""))}</bdi></b><span>${esc(tv(c.kind) || "")}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></span></button><i aria-hidden="true"></i></div>`; }).join("")}</div>
      <div class="cb-s" data-cursor="view">${l.map(([c], n) => `<div class="cb-p${n ? "" : " on"}">${c.video ? `<video src="${esc(c.video)}" muted loop playsinline autoplay></video>` : c.src ? `<img src="${esc(c.src)}" alt="" loading="lazy" decoding="async">` : ""}</div>`).join("")}</div>
    </div>`;
  };
  // the active name carries a thin line that fills up; when it is full the next design comes in.
  // It waits while the mouse is on it, while it is off the screen and while something is open over the page.
  const homeMount = (root, open, reduce) => {
    const cb = root.querySelector(".cb"); if (!cb) return;
    const I = [...cb.querySelectorAll(".cb-i")], P = [...cb.querySelectorAll(".cb-p")], n = I.length; if (!n) return;
    let at = 0, want = 0, wasOn = true, hover = false, seen = false;
    const go = () => { cb.classList.toggle("run", seen && !hover && n > 1 && !reduce); };
    const show = (k) => {
      want = k = (k + n) % n; if (k === at) return;
      const im = P[k].querySelector("img");
      if (im && !im.complete) { im.loading = "eager"; const f = () => { if (want === k) show(k); }; im.onload = f; im.onerror = f; if (!im.complete) return; }
      P.forEach((p, i) => { p.classList.toggle("was", i === at); p.classList.toggle("on", i === k); });
      I.forEach((x, i) => x.classList.toggle("on", i === k)); at = k;
    };
    cb.addEventListener("animationend", (e) => { if (e.animationName === "cbLine" && !reduce) show(at + 1); });
    cb.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hover = true; go(); } });
    cb.addEventListener("pointerleave", () => { hover = false; go(); });
    I.forEach((x, k) => {
      const b = x.querySelector(".cb-b");
      x.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") show(k); });
      b.addEventListener("pointerdown", (e) => { wasOn = e.pointerType === "mouse" || k === at; });
      b.addEventListener("focus", () => { if (b.matches(":focus-visible")) { wasOn = true; show(k); } });
      // on a phone the first tap brings the picture, the second one opens it
      b.addEventListener("click", () => { const o = wasOn && !ED(); wasOn = true; show(k); if (o) open(b.dataset.job); });
    });
    cb.querySelector(".cb-s").addEventListener("click", () => open(I[at].querySelector(".cb-b").dataset.job));
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; go(); }, { threshold: 0.35 }).observe(cb.querySelector(".cb-s"));
    cb._show = show;
  };

  /* ---------- page ---------- */
  const st = (k, len, inner) => `<section class="ps ps-${k}" data-ps="${k}" style="--len:${len}"><div class="ps-in">${inner}</div></section>`;
  const page = (pr, h) => {
    const er = pics(pr, "error"), kw = pics(pr, "kow"), bh = pics(pr, "hungry"), pl = pics(pr, "pollo");
    const used = new Set([...er, ...kw, ...bh, ...pl]);
    // whatever else was added in the dashboard (other clients, more designs) keeps a place at the end
    const rest = ["menus", "packaging"].flatMap((l) => (pr[l] || []).filter((p) => p && p.src && !used.has(p.src) && !(l === "packaging" && /\/print\/(mm-|jw-)/.test(p.src))));
    const third = (src, n) => `<span class="er-f" style="background-image:url('${esc(src)}');background-position:${n * 50}% 0"></span>`;
    return `<article class="sh w cw pw">
      <header class="pw-top">${marks}
        <h2 id="sheet-t">${L("Print design", "تصميم المطبوعات")}</h2>
        <nav>${JOBS.map((j) => `<button type="button" data-ps-go="${j.k}" dir="ltr">${esc(j.name)}</button>`).join("")}<button type="button" data-ps-go="posters">${L("Posters", "البوسترات")}</button></nav>
        <div class="press-b" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      </header>

      ${st("meat", 3.4, `
        <div class="mm-box">
          <img class="mm-tub" src="${D}mm-tub.webp" alt="${L("Meat Me smoked beef tallow tub with its printed sleeve", "علبة سموكد بيف تالو من ميت مي مع شريطها المطبوع")}" ${zoom(D + "mm-tub.webp", "1162/755")}>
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
        <div class="er-sc"><div class="er-book">
          ${[0, 1, 2].map((n) => `<div class="er-p er-${n}"><div class="er-in" ${zoom(er[0], "2000/1414")}>${third(er[0], n)}</div><div class="er-out" ${zoom(er[1], "2000/1414")}>${third(er[1], 2 - n)}</div></div>`).join("")}
        </div></div>${title("error")}`)}

      ${st("kow", 3, `
        <div class="kw-row">${[0, 1].map((n) => `<img src="${esc(kw[n])}" alt="${L("KOW CO. menu, page", "منيو KOW CO. صفحة")} ${n + 1}" ${zoom(kw[n], "1414/2000")}>`).join("")}</div>
        <div class="kw-dark" aria-hidden="true"></div>${title("kow")}`)}


      <section class="pw-bh ps-hungry" data-ps="hungry">
        <div class="bh-t"><h3 dir="ltr">B Hungry</h3><p>${L("Restaurant menu", "منيو المطعم")}</p></div>
        <div class="bh-p">${[0, 1].map((n) => `<img src="${esc(bh[n])}" alt="${L("B Hungry menu, page", "منيو B Hungry صفحة")} ${n + 1}" loading="lazy" ${zoom(bh[n], "2000/1414")}>`).join("")}</div>
      </section>

      ${st("pollo", 5, `
        <div class="pl-shop" aria-hidden="true"><i class="pl-ceil"></i><i class="pl-wall"></i><i class="pl-top"></i><i class="pl-count"><img src="assets/clients/pollo.png" alt=""></i></div>
        <div class="pl-row">${pl.map((s, n) => `<div class="pl-s"><i class="pl-arm" aria-hidden="true"></i><div class="pl-tv" ${zoom(s, "2000/1085")}><img src="${esc(s)}" alt="${L("Pollo menu screen", "شاشة منيو بولو")} ${n + 1}"></div></div>`).join("")}</div>${title("pollo")}`)}

      <section class="pw-posters" data-ps="posters"><h3>${L("Posters", "البوسترات")}</h3>
        <div>${(pr.posters || []).map((p) => `<figure>${marks}${h.media(p, { ar: "600/850" })}</figure>`).join("")}</div>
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
    const book = $(".er-book"), e0 = $(".er-0"), e2 = $(".er-2");
    const kr = $(".kw-row"), kd = $(".kw-dark"); let ptr = null;
    const ps = $$(".pl-s");
    S.kow.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { const r = S.kow.firstElementChild.getBoundingClientRect(); ptr = [e.clientX - r.left, e.clientY - r.top]; ask(); } });
    S.kow.addEventListener("pointerleave", () => { ptr = null; ask(); });

    // the title keeps its own side of the scene; what is left is for the work
    const free = (sec, W) => { const tt = sec.querySelector(".pt"), m = parseFloat(getComputedStyle(tt)[ar() ? "right" : "left"]) || 40, w = W - tt.offsetWidth - m * 2.4; return [w - m * 0.6, ar() ? m * 0.6 + (w - m * 0.6) / 2 : W - m * 0.6 - (w - m * 0.6) / 2]; };
    const F = {
      // the lid seen from above is squashed to the photo's angle while the two ends fold down, then the tub takes over
      meat(p, W, H) {
        const ph = W < H * 0.8, s = Math.min(W / 870, H / 790), top = ph ? 0.54 : 0.53;
        const t = seg(p, 0.16, 0.56), fold = seg(p, 0.22, 0.56) * Math.PI / 2, show = seg(p, 0.5, 0.64);
        const f0 = Math.min(W * 0.97 / 1080, (H - 150) / 1100) / s, k = mix(f0, 1, t), sy = mix(1, 0.6935, t), up = Math.sqrt(1 - sy * sy);
        const cx = mix(581, 595, t), cy = mix(377 + (ph ? 0 : (H * 0.545 - H * top) / s), 307.5, t), dx = 0.6794, dy = -0.7337, nx = 0.7337, ny = 0.6794;
        box.style.transform = `translate(${W / 2 - 581 * s}px,${H * top - 377 * s}px) scale(${s})`;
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
      error(p, W, H) {
        const ph = W < H * 0.8, [aw, ax] = ph ? [W * 0.94, W / 2] : free(S.error, W), h = Math.min((H - 130) * 0.92, aw * 0.707, H * 0.8), w = h * 1.4144 / 3, o = seg(p, 0.1, 0.36), o2 = seg(p, 0.28, 0.48), fl = seg(p, 0.68, 0.9);
        const k = mix(ph ? 1.95 : 1.06, 1, o);
        book.style.width = `${w * 3}px`; book.style.height = `${h}px`; book.style.setProperty("--w", `${w}px`);
        book.style.transform = `translateX(${ax - W / 2}px) scale(${k}) rotateX(${mix(10, 4, o)}deg) rotateY(${mix(-14, 0, o) + fl * 180}deg)`;
        e2.style.transform = `translateZ(${(1 - o) * 9}px) rotateY(${-179.6 * (1 - o)}deg)`; e0.style.transform = `translateZ(${(1 - o2) * 2}px) rotateY(${179.7 * (1 - o2)}deg)`;
      },
      kow(p, W, H) {
        const ph = W < H * 0.8; if (ph) { kr.style.transform = `translateX(${-seg(p, 0.4, 0.6) * W}px)`; kr.style.left = ""; kr.style.width = ""; kr.style.removeProperty("--h"); }
        const [aw, ax] = ph ? [W, W / 2] : free(S.kow, W);
        if (!ph) { kr.style.transform = ""; kr.style.left = `${ax - aw / 2}px`; kr.style.width = `${aw}px`; kr.style.setProperty("--h", `${Math.min(kr.offsetHeight, (aw - 26) / 2 / 0.707)}px`); }
        const q = cl(p / 0.72), x = ph ? W * (0.5 + 0.22 * Math.sin(q * 9)) : ax + aw * mix(-0.25, 0.25, seg(q, 0.42, 0.62)), y = H * (0.22 + 0.62 * Math.abs(((q * 2) % 2) - (q > 0.5 ? 1 : 0)));
        const [lx, ly] = ptr || [x, y]; kd.style.setProperty("--x", `${lx}px`); kd.style.setProperty("--y", `${ly}px`); kd.style.opacity = 1 - seg(p, 0.76, 0.92);
      },
      pollo(p, W, H) {
        const ph = W < H * 0.8, w0 = ph ? W * 0.62 : W * 0.225, w1 = ph ? W * 0.97 : Math.min(W * 0.66, (H - 150) * 1.72);
        ps.forEach((e, i) => {
          const s0 = 0.03 + i * 0.205, a = seg(p, s0, s0 + 0.07) * (1 - seg(p, s0 + 0.165, s0 + 0.235)), on = seg(p, s0 - 0.01, s0 + 0.03);
          const x = ph ? 0 : (i - 1.5) * W * 0.238, y = ph ? H * 0.135 + (i * (w0 * 0.5425 + 14)) + w0 * 0.27 : H * 0.41;
          e.style.width = `${w1}px`; e.style.zIndex = Math.round(a * 10) + 1; e.style.setProperty("--on", on.toFixed(3)); e.style.setProperty("--a", a.toFixed(3));
          e.style.transform = `translate(-50%,-50%) translate(${W / 2 + mix(x, 0, a)}px,${mix(y, H * 0.52, a)}px) perspective(1600px) rotateY(${ph ? 0 : mix((1.5 - i) * 7, 0, a)}deg) scale(${mix(w0, w1, a) / w1})`;
        });
        S.pollo.style.setProperty("--glow", seg(p, 0, 0.12).toFixed(3)); S.pollo.style.setProperty("--dim", Math.max(...ps.map((e) => +e.style.getPropertyValue("--a"))).toFixed(3));
      },
    };
    const last = {};
    const draw = () => {
      if (!root.isConnected) return end();
      const H = scroller.clientHeight, top = scroller.getBoundingClientRect().top;
      for (const k in F) { const r = S[k].getBoundingClientRect(); if (r.bottom < top - H || r.top > top + H * 2) continue; const p = reduce ? 1 : cl((top - r.top) / Math.max(1, r.height - H)), key = `${p.toFixed(4)}|${r.width}|${H}|${k === "kow" ? ptr : ""}`; if (last[k] !== key) { last[k] = key; F[k](p, r.width, H); } }
    };
    let q = false;
    const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; draw(); }); } };
    const end = () => { scroller.removeEventListener("scroll", ask); removeEventListener("resize", ask); };
    scroller.addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); draw();
    root.addEventListener("click", (e) => { const b = e.target.closest("[data-ps-go]"); if (b) go(scroller, b.dataset.psGo, !reduce); });
  };
  const go = (scroller, k, smooth) => { const e = scroller.querySelector(`[data-ps="${k}"]`); if (e) scroller.scrollTo({ top: scroller.scrollTop + e.getBoundingClientRect().top - scroller.getBoundingClientRect().top, behavior: smooth ? "smooth" : "instant" }); };
  window.MMPrint = { home, homeMount, page, mount, go };
})();
