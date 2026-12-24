/* =====================================================================
   BRAND WORLDS — a brand page designed in the brand's own style
   (branding item with  layout:"world"  and  world:"trip" | "denthouse" | "mamacare")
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
    const paras = tv(b.storyParas) || [];
    // the construction lines, exactly as drawn in the guideline (tilted with the mask)
    const gl = [[655, 1268, 1110, 1206], [670, 1384, 1128, 1323], [688, 1519, 1142, 1458], [708, 1647, 1156, 1590], [735, 1206, 805, 1690], [795, 1202, 860, 1680], [951, 1183, 1005, 1666], [1022, 1174, 1075, 1660]];
    const embers = `<div class="t2-embers" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--x:${(i * 37 + 9) % 100}%;--d:${-(i * 1.7) % 13}s;--t:${9 + (i % 5) * 1.6}s;--s:${3 + (i % 4) * 2}px"></i>`).join("")}</div>`;
    const scene = (inner = "") => `<div class="t2-scene" aria-hidden="true"><i></i></div>${embers}${inner}`;
    const leaves = `<div class="t2-leaves" aria-hidden="true">${["a", "b", "c", "d"].map((k) => `<span class="${k}">${img("trip/monstera.webp")}</span>`).join("")}</div>`;
    // a few small leaves stay at both edges of the screen while you scroll
    const side = `<div class="t2-side" aria-hidden="true">${["a", "b", "c"].map((k) => `<span class="${k}"><i>${img("trip/monstera.webp")}</i></span>`).join("")}</div>`;
    // the sign: its outlines are drawn first, then the colour comes up through them
    const sign = (at) => `<svg class="t2-sign" ${at} viewBox="0 0 636 900" role="img" aria-label="TRIP"><image href="${D}trip/logo.webp" width="636" height="900"/><svg class="w-art w-draw t2-line" data-art="trip.trace" width="636" height="900"></svg></svg>`;
    const flag = `<div class="t2-flag" aria-hidden="true"></div>`;
    return `
    <article class="sh w w-trip" data-world="trip">
      <header class="t2-hero">
        ${scene(leaves)}
        <div class="t2-logo" data-w="sign">${sign("")}</div>
        <h2 class="w-vh" id="sheet-t">${esc(b.name)}</h2>
      </header>
      ${flag}
      ${side}

      <section class="t2-story">
        <div data-w="rise">${T(`${L("en", "ar")}_story`, L("The trip", "الرحلة"), "t2-st")}</div>
        <div class="t2-text" data-w="rise">${paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      </section>

      <section class="t2-make is-light">
        ${H("logo", L("From sketch to sign", "من السكتش للوجو"))}
        <div class="t2-tiles" data-w="tiles" data-soon>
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
          ${gl.map((g, i) => `<line class="${i < 4 ? "h" : "v"}" x1="${g[0]}" y1="${g[1]}" x2="${g[2]}" y2="${g[3]}" style="--i:${i};--s:${i % 2 ? 1 : -1}"/>`).join("")}
          ${sign('x="782" y="1237" width="279" height="395"')}
        </svg>
      </section>

      <section class="t2-colour is-light">
        ${H("colour", L("Color palette", "لوحة الألوان"))}
        <div class="t2-bands" data-w="bands">${(b.palette || []).map((p, i) => swatchBtn(p, i, "t2-band", `<b>${esc(tv(p.name))}</b><span dir="ltr">${esc(p.hex)}</span><small dir="ltr">RGB ${rgb(p.hex)}</small>`)).join("")}</div>
      </section>

      <section class="t2-type is-light">
        ${H("type", L("Typography", "الخطوط"))}
        <article class="f1"><div class="t2-fh" data-w="rise">${T("t_big", "", "big")}<div><h4 dir="ltr">The Last Trunks</h4><p>${L("Logo & headings", "اللوجو والعناوين")}</p></div></div>${run(T("t_abc") + T("t_abc2") + T("t_num"), "", 2)}</article>
        <article class="f2"><div class="t2-fh" data-w="rise">${T("j_big", "", "big")}<div><h4 dir="ltr">Jenine Bold</h4><p>${L("Arabic headings", "العناوين العربية")}</p></div></div>${run(T("j_abc2") + T("j_abc"), "is-back", 3)}</article>
        <article class="f3"><div class="t2-fh" data-w="rise">${T("c_big", "", "big")}${T("ca_big", "", "big")}<div><h4 dir="ltr">Cocon Next Arabic</h4><p>${L("Body text, in both languages", "النصوص، باللغتين")}</p></div></div>${run(T("c_abc") + T("ca_abc2") + T("ca_abc"), "", 2)}</article>
      </section>

      ${flag}
      <section class="t2-pat">
        ${H("pattern", L("The pattern", "النقشة"), "is-cream")}
        <div class="t2-tapes" aria-hidden="true"><div class="r1"><i></i></div><div class="r2"><i></i></div></div>
      </section>

      <section class="t2-mock is-light">
        ${H("mock", L("In the wild", "على أرض الواقع"))}
        <div class="t2-shots">
          ${apps.map((a) => `<figure class="m-${esc(a.k || "x")}" data-w="zoom">${h.media(a, { cls: "bc-img" })}</figure>`).join("")}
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

  /* ============================ MAMACARE ============================ */
  // everything is made of one line: the "m" that is a mother hugging her child — and it has eyes
  const MM = "M369.18 319.49C369.18 319.49 366.2 294.44 378.94 283.39C390.9 273.03 414.32 277.21 420.72 298.3C421.78 301.79 421.49 305.57 419.79 308.79C418.63 311 417.5 312.16 414.61 313.12C409.52 314.82 403.73 309.67 402.72 304.63C401.87 300.38 402.31 295.08 403.57 291.89C406.53 284.42 414.58 272.07 431.87 266.83C444.68 262.96 458.67 268.16 465.23 279.82C469.79 287.92 472.94 300.37 471.92 319.49";
  const WORM = "M168.03 640L168.03 419.3C168.03 419.3 168.03 330.98 210.13 277.75C249.5 227.97 351.98 252.96 377.67 337.54C381.91 351.5 380.75 366.67 373.95 379.58C369.28 388.45 364.74 393.09 353.17 396.95C332.74 403.76 309.54 383.11 305.49 362.89C302.09 345.87 303.83 324.62 308.9 311.81C320.75 281.86 353.04 232.35 422.39 211.34C473.73 195.78 529.84 216.65 556.16 263.4C574.46 295.89 582.63 349.3 582.44 426.09L582.44 640";
  // the logo's own m, scaled up as it is: same height, same width, same line
  const LOGO_M = WORM.replace("M168.03 640L168.03 419.3", "M168.03 426.09L168.03 419.3").replace("L582.44 640", "");
  const mLine = (at, w) => `<path class="mc-pen" pathLength="1" d="${MM}" ${at} stroke-width="${w}"/>`;
  const heart = `<svg class="mc-heart" viewBox="190 188 116 158" aria-hidden="true"><path d="M204 196C210 189 217 193 220 202C228 222 238 243 246 260C256 270 265 248 271 222C274 209 281 208 284 210C291 203 299 202 302 214C303 240 296 262 290 282C286 305 282 325 274 341C262 343 250 340 240 334C232 312 218 284 207 262C200 245 192 215 204 196Z"/></svg>`;
  const nest = (key, x, y, h, ar_) => { const s = h / ar_[1]; return `<svg class="w-art w-letters mc-let" data-art="mama.text.${key}" x="${(x - s).toFixed(2)}" y="${(y - s).toFixed(2)}" width="${((ar_[0] + 2) * s).toFixed(2)}" height="${((ar_[1] + 2) * s).toFixed(2)}"></svg>`; };
  // the two logos, placed exactly as in the guideline
  const mcLogo = (cls, w = "mpen") => `<svg class="mc-logo ${cls}" data-w="${w}" viewBox="50 146 205 32" role="img" aria-label="Mamacare">${mLine('transform="translate(-113.74 29.48) scale(.4551)"', 8.79)}${nest("word", 104.48, 155.05, 19.9, [410.9, 55.2])}</svg>`;
  const mcLogo2 = (cls, w = "mpen") => `<svg class="mc-logo ${cls}" data-w="${w}" viewBox="98 302 127 56" role="img" aria-label="Mamacare">${mLine('transform="translate(6.76 201.35) scale(.40724)"', 9.82)}${nest("sec1", 100.29, 304.8, 27.62, [138.9, 73])}${nest("sec2", 202.67, 312.46, 19.9, [53, 52.9])}${nest("sec3", 146, 334.75, 20.86, [206.2, 55.2])}</svg>`;
  // the friend: its line is drawn, then the eyes pop open
  const worm = (cls, d = WORM, vb = "140 168 470 252") => `<svg class="mc-worm ${cls}" data-w="worm" viewBox="${vb}" aria-hidden="true"><g class="bod"><path class="ln" pathLength="1" d="${d}"/>
      ${[[423, 211.5], [496.5, 213.5]].map(([x, y], i) => `<g class="pop" style="--i:${i};transform-origin:${x}px ${y}px"><g class="eye" style="transform-origin:${x}px ${y}px"><circle class="wh" cx="${x}" cy="${y}" r="19.6"/><g class="look"><circle class="pu" cx="${x}" cy="${y}" r="10.8"/><circle class="gl" cx="${x + 3.6}" cy="${y - 4}" r="2.6"/></g></g></g>`).join("")}</g></svg>`;
  const hearts = (n, cols) => `<div class="mc-rain" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="--x:${(i * 41 + 7) % 100}%;--d:${-(i * 1.9) % 15}s;--t:${11 + (i % 5) * 1.7}s;--s:${12 + (i % 4) * 6}px;--c:${cols[i % cols.length]}">${heart}</i>`).join("")}</div>`;
  // the living cover on the home page
  const mamaCover = () => `<span class="mc-cover">${hearts(7, ["#f3a9b8", "#7fcac7", "#dcc6be"])}<img src="${D}mamacare/logo.svg" alt="Mamacare" decoding="async">${worm("is-cover on", LOGO_M, "146 180 458 248")}</span>`;

  const mamacare = (b, h) => {
    const T = (key, label = "", cls = "") => A(`mama.text.${key}`, cls, label);
    const H = (key, en, a, cls = "") => `<h3 class="mc-h ${cls}" data-w="hop">${T(`${L("en", "ar")}_${key}`, L(en, a), "w-letters")}</h3>`;
    const curl = (cls) => `<svg class="mc-curl ${cls}" viewBox="360 258 118 66" aria-hidden="true"><path d="${MM}"/></svg>`;
    const apps = (b.applications || []).filter((a) => a && a.src), known = ["tags", "bag", "phone", "boxes", "cards", "flat"];
    const shot = (k, w) => { const a = apps.find((x) => x.k === k); return a ? `<figure class="mc-s s-${k}" data-w="${w}">${h.media(a, { cls: "bc-img" })}</figure>` : ""; };
    const story = tv(b.intro) || "";
    const note = (k, en, a, txt) => (txt ? `<article class="mc-note n-${k}" data-w="note"><span class="tape" aria-hidden="true"></span><div><h4>${T(`${L("en", "ar")}_${k}`, L(en, a))}</h4><p>${esc(txt)}</p></div></article>` : "");
    // the checkerboard: a heart on colour, then the "m" on white — six tiles that repeat, shifted by three on every second row
    const pal = ["var(--pink)", "var(--sand)", "var(--mint)"];
    const tiles = Array.from({ length: 4 * 24 }, (_, i) => { const r = Math.floor(i / 24), c = i % 24, k = (c + (r % 2) * 3) % 6, col = pal[k >> 1], st = `--c:${col};--i:${r + (c % 12)}`; return k % 2 ? `<i class="m" style="${st}"><svg viewBox="360 258 118 66"><path pathLength="1" d="${MM}"/></svg></i>` : `<i class="q" style="${st}">${heart}</i>`; }).join("");
    const gh = [243, 248, 254, 296], gv = [93, 101, 188, 195, 238, 243, 503];
    const font = (cls, big, name, role, abc) => `<article class="${cls}" data-w="card"><div class="big">${big}</div><h5 dir="ltr">${name}</h5><p>${role}</p><div class="abc">${abc}</div></article>`;
    return `
    <article class="sh w w-mama" data-world="mamacare">
      <header class="mc-hero">
        ${hearts(14, ["#f7c3cd", "#a9dedb", "#ecdcd6"])}
        ${mcLogo("is-hero")}
        ${worm("is-hero")}
        <h2 class="w-vh" id="sheet-t">${esc(b.name)}</h2>
      </header>

      <section class="mc-about">
        ${H("about", "About us", "من نحن", "is-mid")}
        <p class="mc-intro" data-w="words">${words(story)}</p>
        <div class="mc-notes">${note("mission", "Our Mission", "مهمتنا", tv(b.mission))}${note("vision", "Our Vision", "رؤيتنا", tv(b.vision))}</div>
      </section>

      <section class="mc-mean">
        ${H("mean", "Meaning", "المعنى")}
        <div class="mc-hug">
          <figure class="mc-photo" data-w="hug"><span class="tape" aria-hidden="true"></span>
            ${img("mamacare/hug.webp", "", L("A mother hugging her baby", "أم حاضنة طفلها"))}</figure>
          <div class="mc-why">
            <svg class="mc-two" data-w="two" viewBox="92 200 142 126" role="img" aria-label="${L("The logo line hugging a mother and her child", "خط اللوجو حاضن الأم وطفلها")}"><image href="${D}mamacare/hug-cut.webp" x="65.58" y="208.5" width="188.18" height="125.44"/>${mLine('transform="translate(-311.5 -98.47) scale(1.1307)"', 5.6)}</svg>
            <div class="mc-who" dir="ltr"><span>${T(`${L("en", "ar")}_child`, L("Child", "الطفل"))}</span><span>${T(`${L("en", "ar")}_mother`, L("Mother", "الأم"))}</span></div>
            <p data-w="up">${esc(tv(b.meaning) || "")}</p>
          </div>
        </div>
      </section>

      <section class="mc-make">
        ${H("logo", "From sketch to logo", "من السكتش للوجو")}
        <div class="mc-tiles" data-w="tiles2" data-soon>
          <figure class="a">${A("mama.skM", "w-draw")}</figure>
          <figure class="b">${A("mama.skW", "w-draw")}</figure>
          <figure class="c">${mcLogo("is-white", "mpen")}</figure>
          <figure class="d">${mcLogo2("", "mpen")}</figure>
        </div>
      </section>

      <section class="mc-grid">
        <div class="mc-board">
          ${H("grid", "Logo construction", "بناء اللوجو")}
          <svg class="mc-con" data-w="mpen" data-soon viewBox="44 186 516 168" role="img" aria-label="${L("Mamacare logo on its construction grid", "لوجو Mamacare على شبكة البناء")}">
            ${gh.map((y, i) => `<line class="cn-h" x1="44" x2="558" y1="${y}" y2="${y}" style="--i:${i}"/>`).join("")}${gv.map((x, i) => `<line class="cn-v" x1="${x}" x2="${x}" y1="189" y2="350" style="--i:${i + 3}"/>`).join("")}
            ${mLine('transform="translate(-240.74 2.46) scale(.9152)"', 6.556)}${nest("word", 198, 254.7, 41.1, [410.9, 55.2])}
          </svg>
        </div>
      </section>

      <section class="mc-colour">
        ${curl("k2")}
        ${H("colour", "Color palette", "لوحة الألوان", "is-mid")}
        <div class="mc-pola" data-w="pola">${(b.palette || []).map((p, i) => swatchBtn(p, i, "mc-card", `<i aria-hidden="true"></i><b>${esc(tv(p.name))}</b><span dir="ltr">${esc(p.hex)}</span><small dir="ltr">RGB ${rgb(p.hex)}</small>`)).join("")}</div>
      </section>

      <section class="mc-type">
        ${H("type", "Typography", "الخطوط")}
        <div class="mc-fonts" dir="ltr">
          ${font("f-a", T("c_big", "Aa"), "Cheese Matcha", L("English headings", "العناوين الإنجليزية"), T("c_abc") + T("c_abc2") + T("c_low") + T("c_low2"))}
          ${font("f-b", T("p_big", "أب"), "Palestine", L("Arabic headings", "العناوين العربية"), T("p_abc") + T("p_abc2"))}
          ${font("f-c", T("m_big", "Aa"), "Montserrat", L("English text, website & app", "النصوص الإنجليزية، للموقع والتطبيق"), T("m_abc") + T("m_low"))}
          ${font("f-d", `<span class="taj" aria-hidden="true">أب</span>`, "Tajawal", L("Arabic text, website & app", "النصوص العربية، للموقع والتطبيق"), `<p dir="rtl">أ ب ت ث ج ح خ د ذ ر ز س ش ص ض<br>ط ظ ع غ ف ق ك ل م ن هـ و ي</p>`)}
        </div>
      </section>

      <section class="mc-pat">
        ${H("pattern", "The pattern", "النقشة")}
        <div class="mc-check" data-w="check" aria-hidden="true"><div>${tiles}</div></div>
      </section>

      <section class="mc-mock">
        ${H("mock", "In real life", "على أرض الواقع")}
        <div class="mc-stage">
          <div class="mc-st1" data-w="st1">${hearts(12, ["#f9cdd6", "#c4e5e3", "#ecdfda"])}<i class="sq" aria-hidden="true"></i>${shot("tags", "hang")}${shot("bag", "bag")}</div>
          ${shot("phone", "card")}
          <div class="mc-st2" data-w="st1"><i class="band" aria-hidden="true"></i><i class="sun" aria-hidden="true"></i>${shot("boxes", "slide")}${shot("cards", "slide2")}</div>
          ${apps.filter((a) => !known.includes(a.k)).map((a) => `<figure class="mc-s s-phone" data-w="card">${h.media(a, { cls: "bc-img" })}</figure>`).join("")}
        </div>
      </section>

      <footer class="mc-end">
        ${hearts(12, ["var(--pink)", "#fff", "var(--sand)"])}
        ${mcLogo2("is-white is-end")}
        <div class="mc-thanks" data-w="up">${T("en_thanks", "Thank you for choosing Mamacare")}</div>
        ${worm("is-end")}
      </footer>
    </article>`;
  };
  // the eyes glide after the pointer; when it rests (or on a touch screen) they look around on their own (CSS)
  const mamaEyes = (root) => {
    const ws = [...root.querySelectorAll(".mc-worm")]; if (!ws.length || !matchMedia("(hover:hover)").matches) return;
    let on = false, px = 0, py = 0, rest = 0; const at = new Map(ws.map((w) => [w, [0, 0]]));
    const step = () => {
      let busy = false;
      ws.forEach((w) => {
        const r = w.getBoundingClientRect(), p = at.get(w); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
        const dx = px - (r.left + r.width * 0.68), dy = py - (r.top + r.height * 0.18), d = Math.hypot(dx, dy) || 1, k = 8 * (1 - Math.exp(-d / (r.width * 0.35)));
        p[0] += ((dx / d) * k - p[0]) * 0.085; p[1] += ((dy / d) * k - p[1]) * 0.085;
        if (Math.abs((dx / d) * k - p[0]) + Math.abs((dy / d) * k - p[1]) > 0.02) busy = true;
        w.style.setProperty("--ex", `${p[0].toFixed(2)}px`); w.style.setProperty("--ey", `${p[1].toFixed(2)}px`);
      });
      if (busy && ws[0].isConnected) requestAnimationFrame(step); else on = false;
    };
    const move = (e) => {
      if (!ws[0].isConnected) return document.removeEventListener("pointermove", move);
      px = e.clientX; py = e.clientY; ws.forEach((w) => w.classList.add("sees"));
      clearTimeout(rest); rest = setTimeout(() => ws.forEach((w) => w.classList.remove("sees")), 6000);
      if (!on) { on = true; requestAnimationFrame(step); }
    };
    document.addEventListener("pointermove", move, { passive: true });
  };

  // TRIP: scrolling is the wind that moves the side leaves
  const tripWind = (root, scroller) => {
    const side = root.querySelector(".t2-side"); if (!side) return;
    let last = scroller.scrollTop, wind = 0, now = 0, on = false;
    const step = () => {
      wind *= 0.93; now += (wind - now) * 0.12;
      side.style.setProperty("--wind", now.toFixed(3));
      if (side.isConnected && Math.abs(wind) + Math.abs(now) > 0.01) requestAnimationFrame(step); else on = false;
    };
    const blow = () => {
      if (!side.isConnected) return scroller.removeEventListener("scroll", blow);
      const y = scroller.scrollTop; wind = Math.max(-1, Math.min(1, wind + (y - last) / 420)); last = y;
      if (!on) { on = true; requestAnimationFrame(step); }
    };
    scroller.addEventListener("scroll", blow, { passive: true });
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
    if (!reduce) { mamaEyes(root); tripWind(root, scroller); }
    const els = [...root.querySelectorAll("[data-w]")];
    requestAnimationFrame(() => {
      root.classList.add("ready");
      if (reduce || !("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("on"));
      const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } }), { root: scroller, threshold: 0.2, rootMargin: "0px 0px -6% 0px" });
      const soon = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("on"); soon.unobserve(x.target); } }), { root: scroller, threshold: 0.02 });
      els.forEach((e) => ("soon" in e.dataset ? soon : io).observe(e));
    });
    root.addEventListener("click", (e) => {
      const s = e.target.closest("[data-hex]"); if (!s || !navigator.clipboard) return;
      navigator.clipboard.writeText(s.dataset.hex).then(() => { s.classList.add("copied"); s.dataset.msg = L("Copied", "انتسخ"); setTimeout(() => s.classList.remove("copied"), 1300); }).catch(() => {});
    });
  };
  const covers = { mamacare: mamaCover };
  window.MMWorlds = { trip, denthouse, mamacare, mount, covers, eyes: mamaEyes };
})();
