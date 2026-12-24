/* =====================================================================
   BRAND WORLDS — a brand page designed in the brand's own style
   (branding item with  layout:"world"  and  world:"trip" | "denthouse")
   The texts, colours and mockups come from data/site.json;
   the line art (logo outlines, sketches, lettering) from assets/worlds/art.json,
   which is only downloaded when one of these brands is opened.
   ===================================================================== */
(() => {
  const D = "images/2026-12/";
  const ar = () => document.documentElement.lang === "ar";
  const L = (en, a) => (ar() ? a : en);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tv = (v) => (v && typeof v === "object" && !Array.isArray(v) && ("en" in v || "ar" in v) ? v[ar() ? "ar" : "en"] || v.en : v);
  const rgb = (h) => { h = h.replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)).join(" "); };
  const dark = (h) => { const [r, g, b] = rgb(h).split(" ").map(Number); return r * 0.299 + g * 0.587 + b * 0.114 < 150; };

  // <svg> placeholders, filled from art.json after the page is on screen
  const A = (key, cls = "", label = "") => `<svg class="w-art ${cls}" data-art="${key}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}></svg>`;
  const img = (src, cls = "", alt = "") => `<img class="${cls}" src="${D}${src}" alt="${esc(alt)}" ${alt ? "" : 'aria-hidden="true"'} decoding="async">`;
  const words = (s, k = 0) => s.split(/\s+/).map((w, i) => `<span class="w-wd" style="--i:${k + i}">${esc(w)}</span>`).join(" ");
  const swatchBtn = (p, i, cls, inner) => `<button type="button" class="${cls}" data-hex="${esc(p.hex)}" style="--c:${p.hex};--ink:${dark(p.hex) ? "#fff" : "var(--w-ink)"};--i:${i}" title="${L("Copy the colour code", "انسخ كود اللون")}">${inner}</button>`;

  /* ============================== TRIP ============================== */
  // a Jamaican night at the shop: her own store mockup out of focus, string lights, leaves, tribal pattern
  const trip = (b, h) => {
    const T = (key, label, cls = "") => A(`trip.text.${key}`, cls, label);
    const H = (key, label, cls = "") => `<h3 class="t2-h ${cls}" data-w="rise">${T(`${L("en", "ar")}_${key}`, label)}</h3>`;
    const run = (inner, cls = "", n = 6) => `<div class="t2-run ${cls}" aria-hidden="true"><div>${`<span>${inner}</span>`.repeat(n)}</div></div>`;
    const apps = (b.applications || []).filter((a) => a && a.src);
    const by = (k) => apps.find((a) => a.k === k);
    const shot = (k, cls, w) => { const a = by(k); return a ? `<figure class="${cls}" data-w="${w}">${h.media(a, { cls: "bc-img" })}</figure>` : ""; };
    const rest = apps.filter((a) => !["store", "cups", "shirts", "cap"].includes(a.k));
    const paras = tv(b.storyParas) || [];
    // the construction lines, exactly as drawn in the guideline (tilted with the mask)
    const gl = [[655, 1268, 1110, 1206], [670, 1384, 1128, 1323], [688, 1519, 1142, 1458], [708, 1647, 1156, 1590], [735, 1206, 805, 1690], [795, 1202, 860, 1680], [951, 1183, 1005, 1666], [1022, 1174, 1075, 1660]];
    const embers = `<div class="t2-embers" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--x:${(i * 37 + 9) % 100}%;--d:${-(i * 1.7) % 13}s;--t:${9 + (i % 5) * 1.6}s;--s:${3 + (i % 4) * 2}px"></i>`).join("")}</div>`;
    const scene = (inner = "") => `<div class="t2-scene" aria-hidden="true"><i></i></div>${embers}${inner}`;
    const leaves = `<div class="t2-leaves" aria-hidden="true">${["a", "b", "c", "d"].map((k) => `<span class="${k}">${img("trip/monstera.webp")}</span>`).join("")}</div>`;
    // the sign: its outlines are drawn first, then the colour comes up through them
    const sign = (at) => `<svg class="t2-sign" ${at} viewBox="0 0 636 900" role="img" aria-label="TRIP"><image href="${D}trip/logo.webp" width="636" height="900"/><svg class="w-art w-draw t2-line" data-art="trip.trace" width="636" height="900"></svg></svg>`;
    const flag = `<div class="t2-flag" aria-hidden="true"></div>`;
    return `
    <article class="sh w w-trip" data-world="trip">
      <header class="t2-hero">
        ${scene(leaves)}
        <div class="t2-front" dir="ltr">
          <div class="t2-say a">${T("not1", "Not just chicken…")}</div>
          <div class="t2-logo" data-w="sign">${sign("")}</div>
          <div class="t2-say b">${T("not2", "It's jerk")}</div>
        </div>
        <h2 class="w-vh" id="sheet-t">${esc(b.name)}</h2>
        <div class="t2-ribbon" aria-hidden="true"><i></i></div>
      </header>
      ${flag}

      <section class="t2-story t2-tx">
        <div class="t2-text" data-w="rise">${T(`${L("en", "ar")}_story`, L("The trip", "الرحلة"), "t2-st")}${paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        <div class="t2-plate" data-w="spin"><i aria-hidden="true"></i>${img("trip/wing.webp", "", L("Jerk chicken", "دجاج جيرك"))}</div>
      </section>

      <section class="t2-jerk" data-w="jerk">
        <h3 class="t2-words">${T(L("en_j1", "ar_j1"), L("Jerk", "دجاج"))}${T(L("en_j2", "ar_j2"), L("chicken", "جيرك"))}</h3>
        <div class="t2-fire">${embers}${img("trip/jerk-grill.jpg", "", L("Jerk chicken on the grill", "دجاج جيرك على الشواية"))}</div>
      </section>

      <section class="t2-make is-light">
        ${H("logo", L("From sketch to sign", "من السكتش للوجو"))}
        <div class="t2-tiles" data-w="tiles">
          <figure class="c1" style="--i:0">${A("trip.skA", "w-draw")}</figure>
          <figure class="c2" style="--i:1">${A("trip.skB", "w-draw")}</figure>
          <figure class="c3" style="--i:2">${img("trip/mask.webp", "", L("The finished mask", "الماسك بشكله النهائي"))}</figure>
          <figure class="c4 wide" style="--i:0">${A("trip.skT", "w-draw")}</figure>
          <figure class="c5 wide" style="--i:1">${img("trip/word.webp", "", "TRIP")}</figure>
        </div>
      </section>

      ${flag}
      <section class="t2-grid">
        ${H("grid", L("Logo construction", "بناء اللوجو"), "is-cream")}
        <svg class="t2-con" data-w="con2" viewBox="640 1160 530 545" role="img" aria-label="${L("TRIP logo on its construction grid", "لوجو TRIP على شبكة البناء")}">
          ${sign('x="782" y="1237" width="279" height="395"')}
          ${gl.map((g, i) => `<line class="${i < 4 ? "h" : "v"}" x1="${g[0]}" y1="${g[1]}" x2="${g[2]}" y2="${g[3]}" style="--i:${i};--s:${i % 2 ? 1 : -1}"/>`).join("")}
        </svg>
      </section>

      <section class="t2-colour is-light">
        ${H("colour", L("Color palette", "لوحة الألوان"))}
        <div class="t2-bands" data-w="bands">${(b.palette || []).map((p, i) => swatchBtn(p, i, "t2-band", `<b>${esc(tv(p.name))}</b><span dir="ltr">${esc(p.hex)}</span><small dir="ltr">RGB ${rgb(p.hex)}</small>`)).join("")}</div>
      </section>

      <section class="t2-type is-light">
        ${H("type", L("Typography", "الخطوط"))}
        <article class="f1 t2-tx"><div class="t2-fh" data-w="rise">${T("t_big", "", "big")}<div><h4 dir="ltr">The Last Trunks</h4><p>${L("Logo & headings", "اللوجو والعناوين")}</p></div></div>${run(T("t_abc") + T("t_abc2") + T("t_num"), "", 2)}</article>
        <article class="f2 t2-tx"><div class="t2-fh" data-w="rise">${T("j_big", "", "big")}<div><h4 dir="ltr">Jenine Bold</h4><p>${L("Arabic headings", "العناوين العربية")}</p></div></div>${run(T("j_abc2") + T("j_abc"), "is-back", 3)}</article>
        <article class="f3 t2-tx"><div class="t2-fh" data-w="rise">${T("c_big", "", "big")}${T("ca_big", "", "big")}<div><h4 dir="ltr">Cocon Next Arabic</h4><p>${L("Body text, in both languages", "النصوص، باللغتين")}</p></div></div>${run(T("c_abc") + T("ca_abc2") + T("ca_abc"), "", 2)}</article>
      </section>

      ${flag}
      <section class="t2-pat">
        ${H("pattern", L("The pattern", "النقشة"), "is-cream")}
        <div class="t2-tapes" aria-hidden="true"><div class="r1"><i></i></div><div class="r2"><i></i></div></div>
      </section>

      <section class="t2-mock is-light">
        ${H("mock", L("In the wild", "على أرض الواقع"))}
        <div class="t2-shots">
        ${shot("store", "m-store", "zoom")}
        <div class="t2-wear">${shot("shirts", "m-shirts", "rise")}${shot("cap", "m-cap", "drop")}</div>
        ${shot("cups", "m-cups", "zoom")}
        ${rest.map((a) => `<figure class="m-cups" data-w="zoom">${h.media(a, { cls: "bc-img" })}</figure>`).join("")}
        </div>
      </section>

      ${flag}
      <footer class="t2-end">
        <div class="t2-sun" aria-hidden="true"></div>
        <div class="t2-three" data-w="three">${T("s1", "Smoked.")}${T("s2", "Spiced.")}${T("s3", "Unforgettable.")}</div>
      </footer>
    </article>`;
  };

  /* ============================ DENTHOUSE ============================ */
  let uid = 0;
  // the mark drawn like a pen: a stroke travels along the middle of each shape and uncovers it
  const dhMark = (cls, vb = "465 2264 313 130") => { const m = "dh" + ++uid; return `<svg class="dh-mark ${cls}" viewBox="${vb}" aria-hidden="true"><defs>
      <mask id="${m}a" maskUnits="userSpaceOnUse" x="440" y="2240" width="360" height="170"><path class="dhpen p1" pathLength="1" d="M499.5 2380C499 2335 503 2302 528 2285C552 2270 572 2287 596 2301"/></mask>
      <mask id="${m}b" maskUnits="userSpaceOnUse" x="440" y="2240" width="360" height="170"><path class="dhpen p2" pathLength="1" d="M536 2315C590 2331 612 2309 630 2295C662 2268 700 2265 721 2290C740 2314 740 2350 740 2382"/></mask>
      <mask id="${m}c" maskUnits="userSpaceOnUse" x="440" y="2240" width="360" height="170"><path class="dhpen p3" pathLength="1" d="M460 2392C563 2355 680 2355 784 2392"/></mask></defs>
      <g mask="url(#${m}b)"><path data-mark="0"/></g><g mask="url(#${m}a)"><path data-mark="1"/></g><g mask="url(#${m}c)"><path data-mark="2"/></g></svg>`; };
  const dhLogo = (cls, w = "", tag = true) => `<div class="dh-logo ${cls}" data-w="${w || "pen"}" role="img" aria-label="DentHouse — Dental & Facial Aesthetic Care">${dhMark("")}${A("dent.text.word", "dh-word w-letters")}${tag ? A("dent.text.tag", "dh-tag") : ""}</div>`;

  const denthouse = (b, h) => {
    const H = (key, en, a, cls = "") => `<h3 class="w-h dh-h ${cls}" data-w="head">${ar() ? `<span>${esc(a)}</span>` : A(`dent.text.en_${key}`, "w-ht", en)}</h3>`;
    const apps = (b.applications || []).filter((a) => a && a.src);
    const font = (big, name, role, abc) => `<article data-w="up"><div class="dh-big">${big}</div><h5 dir="ltr">${name}</h5><p class="role">${role}</p><div class="abc">${abc}</div></article>`;
    const intro = tv(b.intro) || "", story = tv(b.storyParas) || [], vision = tv(b.vision) || "";
    const gx = [395.8, 465.9, 493.8, 746.2, 776.2, 831.4], gy = [2268.4, 2273.6, 2303, 2328.4, 2363.6, 2373.1, 2393.1, 2412, 2460.4, 2495.4];
    return `
    <article class="sh w w-dent" data-world="denthouse">
      <header class="dh-hero">
        <div class="dh-sky" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        ${dhLogo("is-hero", "pen")}
        <h2 class="w-vh" id="sheet-t">${esc(b.name)}</h2>
      </header>

      <section class="dh-intro"><p data-w="words">${words(intro)}</p></section>

      <section class="dh-idea">
        ${H("idea", "The Idea", "الفكرة")}
        <div class="dh-eq" data-w="eq">
          <figure class="e1">${A("dent.tooth", "")}<figcaption>${L("Tooth", "سن")}</figcaption></figure>
          <b class="e2" aria-hidden="true">+</b>
          <figure class="e3">${A("dent.house", "")}<figcaption>${L("Curve house", "بيت منحني")}</figcaption></figure>
          <b class="e4" aria-hidden="true">=</b>
          <figure class="e5">${dhMark("")}<figcaption dir="ltr">DentHouse</figcaption></figure>
        </div>
      </section>

      <section class="dh-grid">
        <div class="dh-wrap">${H("grid", "Logo Grid", "شبكة اللوجو")}</div>
        <div class="dh-con" data-w="con">
          <svg class="dh-lines" viewBox="196 2190 836 380" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            ${gy.map((y, i) => `<line class="h" x1="-1200" x2="2400" y1="${y}" y2="${y}" style="--i:${i}"/>`).join("")}${gx.map((x, i) => `<line class="v" x1="${x}" x2="${x}" y1="1500" y2="3300" style="--i:${i + 4}"/>`).join("")}
          </svg>
          ${dhLogo("is-con", "none")}
        </div>
      </section>

      <section class="dh-story">
        <svg class="dh-wave" data-w="wave" viewBox="0 2840 1263 260" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-17 2968.9C-17 2968.9 218.6 2858.8 606.6 3013.8C994.6 3168.8 1279.9 2924.6 1279.9 2924.6"/></svg>
        <div class="dh-wrap dh-story-g">
          <div class="dh-mother" data-w="up">${img("denthouse/mother.webp", "", L("A mother holding her daughter", "أم تحضن بنتها"))}</div>
          <div class="dh-paper" data-w="paper"><span class="tape" aria-hidden="true"></span>
            ${ar() ? `<h3 class="dh-ph">قصتنا</h3>` : `<h3 class="dh-ph">${A("dent.text.en_story", "w-ht", "Our Story")}</h3>`}
            ${story.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>
        </div>
        ${vision ? `<p class="dh-vision" data-w="up">${esc(vision)}</p>` : ""}
      </section>

      <section class="dh-shade">
        <div class="dh-wrap">
          ${H("colour", "Color Palette", "لوحة الألوان")}
          <div class="dh-arches" data-w="arches">${(b.palette || []).map((p, i) => swatchBtn(p, i, "dh-arch", `<b>${esc(tv(p.name))}</b><span dir="ltr">${esc(p.hex)}</span><small dir="ltr">RGB ${rgb(p.hex)}</small>`)).join("")}</div>
        </div>
      </section>

      <section class="dh-type">
        <div class="dh-wrap">
          ${H("type", "Typography", "الخطوط", "is-light")}
          <div class="dh-pair" dir="ltr">
            ${font(A("dent.text.b_big", "big"), "Berlin Sans FB", L("Logo font", "خط اللوجو"), A("dent.text.b_abc") + A("dent.text.b_abc2") + A("dent.text.b_num"))}
            ${font(`<span class="taj" aria-hidden="true">Aa</span>`, "Tajawal", L("English text font", "خط النصوص الإنجليزية"), `<p dir="ltr">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>1234567890</p>`)}
          </div>
          <div class="dh-pair is-ar" dir="rtl">
            ${font(`<span class="taj" aria-hidden="true">أب</span>`, "Tajawal", L("Arabic text font", "خط النصوص العربية"), `<p dir="rtl">أ ب ت ث ج ح خ د ذ ر ز س ش ص<br>ض ط ظ ع غ ف ق ك ل م ن هـ و ي</p>`)}
            ${font(`<span class="ars" role="img" aria-label="${L("Arslan Wessam letters", "حروف خط أرسلان وسام")}"></span>`, "(A) Arslan Wessam A", L("Arabic, handwritten touch", "عربي بلمسة خط اليد"), `<span class="ars-abc" aria-hidden="true"></span>`)}
          </div>
        </div>
      </section>

      <section class="dh-mock">
        <div class="dh-wrap">
          ${H("mock", "In Practice", "على أرض الواقع")}
          <div class="dh-shots">${apps.map((a, i) => `<figure data-w="soft" style="--i:${i}">${h.media(a, { cls: "bc-img" })}</figure>`).join("")}</div>
        </div>
      </section>

      <footer class="dh-end">
        <div class="dh-sky" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        ${dhLogo("is-end", "pen")}
      </footer>
    </article>`;
  };

  /* ============================== shared ============================== */
  let art = null;
  const load = () => (art || (art = fetch("assets/worlds/art.json").then((r) => r.json()).catch(() => { art = null; return null; })));
  // one compound outline → its letters (a hole stays with its letter), left → right
  const letters = (d) => {
    const ps = d.split("M").filter((s) => s.trim()).map((s) => { const n = (s.match(/-?\d+(\.\d+)?/g) || []).map(Number), x = n.filter((_, i) => !(i % 2)), y = n.filter((_, i) => i % 2); return { s: "M" + s, a: Math.min(...x), b: Math.max(...x), c: Math.min(...y), e: Math.max(...y) }; });
    const inn = (p, q) => p !== q && p.a >= q.a && p.b <= q.b && p.c >= q.c && p.e <= q.e;
    const out = ps.filter((p) => !ps.some((q) => inn(p, q)));
    ps.filter((p) => !out.includes(p)).forEach((p) => { const o = out.find((q) => inn(p, q)); if (o) o.s += p.s; });
    return out.sort((p, q) => p.a - q.a).map((p) => p.s);
  };
  const fill = (root, data) => {
    root.querySelectorAll("svg[data-art]").forEach((s) => {
      const o = s.dataset.art.split(".").reduce((v, k) => v && v[k], data); if (!o) return;
      const list = o.p || (s.classList.contains("w-letters") ? letters(o.d) : [o.d]);
      s.setAttribute("viewBox", o.p ? `${o.x} ${o.y} ${o.w} ${o.h}` : `-1 -1 ${o.w + 2} ${o.h + 2}`);
      s.style.setProperty("--ar", (o.p ? o.w / o.h : (o.w + 2) / (o.h + 2)).toFixed(4));
      const len = s.classList.contains("w-draw") ? ' pathLength="1"' : "";
      s.innerHTML = list.map((d, i) => `<path d="${d}"${len} style="--i:${i}"/>`).join("");
    });
    root.querySelectorAll("[data-mark]").forEach((p) => p.setAttribute("d", data.dent.mark.p[+p.dataset.mark]));
  };
  const mount = async (scroller, reduce) => {
    const root = scroller.querySelector(".w"); if (!root) return;
    root.querySelectorAll("img[loading=lazy]").forEach((i) => { i.loading = "eager"; });   // so the page never jumps while scrolling
    const data = await load();
    if (!root.isConnected) return;
    if (data) fill(root, data);
    const els = [...root.querySelectorAll("[data-w]")];
    requestAnimationFrame(() => {
      root.classList.add("ready");
      if (reduce || !("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("on"));
      const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } }), { root: scroller, threshold: 0.2, rootMargin: "0px 0px -6% 0px" });
      els.forEach((e) => io.observe(e));
    });
    root.addEventListener("click", (e) => {
      const s = e.target.closest("[data-hex]"); if (!s || !navigator.clipboard) return;
      navigator.clipboard.writeText(s.dataset.hex).then(() => { s.classList.add("copied"); s.dataset.msg = L("Copied", "انتسخ"); setTimeout(() => s.classList.remove("copied"), 1300); }).catch(() => {});
    });
  };
  window.MMWorlds = { trip, denthouse, mount };
})();
