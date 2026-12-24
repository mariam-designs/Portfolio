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
  const trip = (b, h) => {
    const H = (key, label, cls = "") => `<h3 class="w-h ${cls}" data-w="head">${A(`trip.text.${L("en", "ar")}_${key}`, "w-ht", label)}</h3>`;
    const strip = (cls = "") => `<div class="tp-strip ${cls}" aria-hidden="true"></div>`;
    const bamboo = `<div class="tp-bamboo" aria-hidden="true">${"<i></i>".repeat(9)}</div>`;
    const apps = (b.applications || []).filter((a) => a && a.src);
    const by = (k) => apps.find((a) => a.k === k);
    const shot = (a, cls) => (a ? `<figure class="tp-shot ${cls}" data-w="up">${h.media(a, { cls: "bc-img" })}</figure>` : "");
    const rest = apps.filter((a) => !["store", "cups", "shirts", "cap"].includes(a.k));
    const paras = tv(b.storyParas) || [];
    // the construction lines, exactly as drawn in the guideline (tilted with the mask)
    const gl = [[655, 1268, 1110, 1206], [670, 1384, 1128, 1323], [688, 1519, 1142, 1458], [708, 1647, 1156, 1590], [735, 1206, 805, 1690], [795, 1202, 860, 1680], [951, 1183, 1005, 1666], [1022, 1174, 1075, 1660]];
    return `
    <article class="sh w w-trip" data-world="trip">
      <header class="tp-hero">
        <div class="tp-grill">${img("trip/grill.webp")}</div>
        <div class="tp-embers" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--s:${2 + (i % 4)}px;--t:${5 + (i % 5) * 1.3}s;--d:${-(i * 0.83).toFixed(2)}s;--dx:${(i % 2 ? 1 : -1) * (14 + (i * 11) % 60)}px"></i>`).join("")}</div>
        <div class="tp-logo">${img("trip/logo.webp", "", "TRIP")}</div>
        <h2 class="w-vh" id="sheet-t">${esc(b.name)}</h2>
        <div class="tp-lines">${A("trip.text.not1", "", "Not just chicken…")}${A("trip.text.not2", "is-hot", "It’s jerk")}</div>
        <div class="tp-branch" aria-hidden="true">${img("trip/branch.webp")}</div>
      </header>

      <section class="tp-story tp-green">
        <div class="tp-leaf tp-leaf--r" aria-hidden="true">${img("trip/monstera.webp")}</div>
        <div class="tp-leaf tp-leaf--l" aria-hidden="true">${img("trip/monstera.webp")}</div>
        <div class="tp-in tp-story-g">
          <div class="tp-cloth" data-w="cloth">
            <span class="tp-rod" aria-hidden="true"><i></i><i></i><i></i></span>
            <div class="tp-cloth-b">${A(`trip.text.${L("en", "ar")}_story`, "w-ht", L("The trip", "الرحلة"))}${paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
          </div>
          <div class="tp-mask" data-w="pop"><span class="tp-fire" aria-hidden="true"></span>${img("trip/mask.webp", "", L("The TRIP mask", "ماسك TRIP"))}</div>
        </div>
        <div class="tp-torch" aria-hidden="true"><span></span>${img("trip/torch.webp")}</div>
      </section>

      <section class="tp-wood">
        ${strip()}
        <div class="tp-in">
          ${H("logo", L("From sketch to sign", "من السكتش للوجو"))}
          <div class="tp-steps">
            <figure data-w="draw">${A("trip.skA", "w-draw")}</figure>
            <i class="tp-arrow" aria-hidden="true"></i>
            <figure data-w="draw">${A("trip.skB", "w-draw")}</figure>
            <i class="tp-arrow" aria-hidden="true"></i>
            <figure class="tp-final" data-w="pop">${img("trip/mask.webp", "", L("The finished mask", "الماسك بشكله النهائي"))}</figure>
          </div>
          <div class="tp-steps tp-steps--w">
            <figure data-w="draw">${A("trip.skT", "w-draw")}</figure>
            <i class="tp-arrow" aria-hidden="true"></i>
            <figure class="tp-final" data-w="pop">${img("trip/word.webp", "", "TRIP")}</figure>
          </div>
        </div>
      </section>

      <section class="tp-wood tp-wood--b">
        ${strip()}
        <div class="tp-in">
          ${H("grid", L("Logo construction", "بناء اللوجو"))}
          <svg class="tp-con" data-w="grid" viewBox="640 1160 530 545" role="img" aria-label="${L("TRIP logo on its construction grid", "لوجو TRIP على شبكة البناء")}">
            <image class="tp-con-g" href="${D}trip/logo.webp" x="782" y="1237" width="279" height="395"/>
            <image class="tp-con-c" href="${D}trip/logo.webp" x="782" y="1237" width="279" height="395"/>
            ${gl.map((g, i) => `<line x1="${g[0]}" y1="${g[1]}" x2="${g[2]}" y2="${g[3]}" style="--i:${i}"/>`).join("")}
            ${gl.slice(0, 4).map((g) => gl.slice(4).map((v) => { const d = (g[0] - g[2]) * (v[1] - v[3]) - (g[1] - g[3]) * (v[0] - v[2]), p = g[0] * g[3] - g[1] * g[2], q = v[0] * v[3] - v[1] * v[2]; return `<circle cx="${((p * (v[0] - v[2]) - (g[0] - g[2]) * q) / d).toFixed(1)}" cy="${((p * (v[1] - v[3]) - (g[1] - g[3]) * q) / d).toFixed(1)}" r="3.4"/>`; }).join("")).join("")}
          </svg>
        </div>
      </section>

      <section class="tp-col tp-green">
        <div class="tp-in">
          ${H("colour", L("Color palette", "لوحة الألوان"), "is-cream")}
          <div class="tp-flags" data-w="flags">${bamboo}
            <div class="tp-flags-r">${(b.palette || []).map((p, i) => swatchBtn(p, i, "tp-flag", `<i aria-hidden="true"></i><b>${esc(tv(p.name))}</b><span dir="ltr">${esc(p.hex)}</span><small dir="ltr">RGB ${rgb(p.hex)}</small>`)).join("")}</div>
          </div>
        </div>
      </section>

      <section class="tp-type tp-wood">
        <div class="tp-in">
          ${H("type", L("Typography", "الخطوط"))}
          <div class="tp-fonts">
            <article class="is-a" data-w="up">${A("trip.text.t_big", "big")}<div><h4 dir="ltr">The Last Trunks</h4><p>${L("Logo & headings", "اللوجو والعناوين")}</p>${A("trip.text.t_abc")}${A("trip.text.t_abc2")}${A("trip.text.t_num")}</div></article>
            <article class="is-b" data-w="up">${A("trip.text.j_big", "big")}<div><h4 dir="ltr">Jenine Bold</h4><p>${L("Arabic headings", "العناوين العربية")}</p>${A("trip.text.j_abc")}${A("trip.text.j_abc2")}</div></article>
            <article class="is-c" data-w="up"><span class="two">${A("trip.text.c_big", "big")}${A("trip.text.ca_big", "big")}</span><div><h4 dir="ltr">Cocon Next Arabic</h4><p>${L("Body text, in both languages", "النصوص، باللغتين")}</p>${A("trip.text.c_abc")}${A("trip.text.ca_abc")}${A("trip.text.ca_abc2")}</div></article>
          </div>
        </div>
      </section>

      <section class="tp-pat">
        <div class="tp-pat-r r1" aria-hidden="true"></div><div class="tp-pat-r r2" aria-hidden="true"></div><div class="tp-pat-r r3" aria-hidden="true"></div>
        <div class="tp-pat-t" data-w="pop"><h3 class="w-h is-cream">${A(`trip.text.${L("en", "ar")}_pattern`, "w-ht", L("The pattern", "النقشة"))}</h3></div>
      </section>

      <section class="tp-wood tp-mock">
        <div class="tp-in">${H("mock", L("In the wild", "على أرض الواقع"))}</div>
        <div class="tp-in">
          ${shot(by("store"), "is-store")}
          <div class="tp-wear">${by("shirts") ? `<figure class="is-shirts" data-w="up">${h.media(by("shirts"), { cls: "bc-img" })}</figure>` : ""}${by("cap") ? `<figure class="is-cap" data-w="pop">${h.media(by("cap"), { cls: "bc-img" })}</figure>` : ""}</div>
          ${shot(by("cups"), "is-cups")}
          ${rest.length ? `<div class="tp-rest">${rest.map((a) => shot(a, "")).join("")}</div>` : ""}
        </div>
      </section>

      <footer class="tp-end tp-green">
        <div class="tp-wing" data-w="pop" aria-hidden="true">${img("trip/wing.webp")}</div>
        <div class="tp-three" data-w="three">${A("trip.text.s1", "", "Smoked.")}${A("trip.text.s2", "", "Spiced.")}${A("trip.text.s3", "", "Unforgettable.")}</div>
        <div class="tp-endlogo" data-w="pop">${img("trip/logo.webp", "", "TRIP")}</div>
        ${strip("is-cream")}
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
          <figure class="e1">${A("dent.tooth", "w-draw is-fill")}<figcaption>${L("Tooth", "سن")}</figcaption></figure>
          <b class="e2" aria-hidden="true">+</b>
          <figure class="e3">${A("dent.house", "w-draw is-fill")}<figcaption>${L("Curve house", "بيت منحني")}</figcaption></figure>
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
          ${H("colour", "The Shade Guide", "دليل درجات الألوان")}
          <p class="dh-sub" data-w="up">${L("The palette, set out like a dentist’s shade guide", "الألوان مرتّبة مثل دليل درجات الأسنان في العيادة")}</p>
          <div class="dh-guide" data-w="guide"><span class="bar" aria-hidden="true"></span>
            ${(b.palette || []).map((p, i) => swatchBtn(p, i, "dh-tab", `<i class="stem" aria-hidden="true"></i><i class="tooth" aria-hidden="true"></i><b>${esc(tv(p.name))}</b><span dir="ltr">${esc(p.hex)}</span><small dir="ltr">RGB ${rgb(p.hex)}</small>`)).join("")}
          </div>
        </div>
      </section>

      <section class="dh-type">
        <div class="dh-wrap">
          ${H("type", "Typography", "الخطوط", "is-light")}
          <div class="dh-fonts">
            <article data-w="up">${A("dent.text.b_big", "big")}<div><h4 dir="ltr">Berlin Sans FB</h4><p>${L("Logo font", "خط اللوجو")}</p>${A("dent.text.b_abc")}${A("dent.text.b_abc2")}${A("dent.text.b_num")}</div></article>
            <article data-w="up"><span class="taj" dir="ltr" aria-hidden="true">Aa <em>أب</em></span><div><h4 dir="ltr">Tajawal</h4><p>${L("Text font, in both languages", "خط النصوص، باللغتين")}</p><p class="abc" dir="ltr">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 1234567890</p><p class="abc" dir="rtl">أ ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن هـ و ي</p></div></article>
            <article class="is-ars" data-w="up"><div><h4 dir="ltr">(A) Arslan Wessam A</h4><p>${L("Arabic, handwritten touch", "عربي بلمسة خط اليد")}</p></div><span class="ars" role="img" aria-label="${L("Arslan Wessam letters", "حروف خط أرسلان وسام")}"></span></article>
          </div>
        </div>
      </section>

      <section class="dh-mock">
        <div class="dh-wrap">
          ${H("mock", "In Practice", "على أرض الواقع")}
          <div class="dh-shots">${apps.map((a, i) => `<figure data-w="open" style="--i:${i}">${h.media(a, { cls: "bc-img" })}${tv(a.label) ? `<figcaption>${esc(tv(a.label))}</figcaption>` : ""}</figure>`).join("")}</div>
        </div>
      </section>

      <footer class="dh-end">
        <div class="dh-sky" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="dh-wrap dh-end-g">
          <div class="dh-boy" data-w="up">${img("denthouse/boy.webp", "", L("A boy brushing his teeth, holding a paper tooth", "ولد يفرّش أسنانه وماسك سن من ورق"))}</div>
          <div><p class="dh-every" data-w="words">${words(L("Because every detail matters", "لأن كل تفصيلة بتفرق"))}</p>${dhLogo("is-end", "pen")}</div>
        </div>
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
      s.style.setProperty("--ar", (o.w / o.h).toFixed(4));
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
