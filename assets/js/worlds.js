/* =====================================================================
   BRAND WORLDS — a brand page designed in the brand's own style
   (branding item with  layout:"world"  and  world:"awal" | "trip" | "denthouse" | "mamacare" | "wander")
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
    const leaves = `<div class="t2-leaves" aria-hidden="true">${["a", "b", "c", "d"].map((k) => `<span class="${k}">${img("trip/leaf.webp")}</span>`).join("")}</div>`;
    // a few small leaves stay at both edges of the screen while you scroll
    const side = `<div class="t2-side" aria-hidden="true">${["a", "b", "c"].map((k) => `<span class="${k}"><i>${img("trip/leaf.webp")}</i></span>`).join("")}</div>`;
    // the sign: its outlines are drawn first, then the colour comes up through them
    const sign = (at) => `<svg class="t2-sign" ${at} viewBox="0 0 636 900" role="img" aria-label="TRIP"><image href="${D}trip/logo.webp" width="636" height="900"/><svg class="w-art w-draw t2-line" data-art="trip.trace" width="636" height="900"></svg></svg>`;
    const flag = `<div class="t2-flag" aria-hidden="true"></div>`;
    return `
    <article class="sh w w-trip" data-world="trip">
      <div class="t2-mini"><button type="button" class="t2-play" aria-pressed="false" aria-label="${L("Play or stop the reggae music", "تشغيل أو إيقاف الموسيقى الجامايكية")}"><i></i><i></i><i></i><i></i></button></div>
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

  /* ============================ AWAL BEIT ============================ */
  // an old house you walk into: the sign hangs on the wall, a gramophone plays, the gilded frame is the door
  const AW = "M1431 362H1498.5V386L1467 394V402H1514.5L1515 439H1413V399H1431ZM1427 457H1507.5V508L1485.5 515L1488 642.5H1406V574L1427 573ZM1382.5 443V642.5H1233V617.5L1309 593L1203 591.5V538L1227 533.5V474ZM1278 518V538H1321V518ZM1120 443H1204L1203.5 509L1180 516L1181.5 642H1005.5V518.5H1079L1084 579H1119ZM395 518L465 517L471 556L612 554.5L612.5 499H684V554H708V500.5H836V553.5L913 553L913.5 499.5L982.5 499V614H777.5L777 562H755L754.5 624L395 625.5ZM514 447.5L544 477L514 507L484 477.5ZM575 447.5L605 477L575 507L545 477.5ZM807 628L833 654L807 681L780.5 654.5ZM857.5 627.5L884 654L857.5 680L831.5 654ZM947.5 628L974 654L947.5 681L920.5 655Z";
  const abLogo = (cls = "", hide = false) => `<svg class="aw-logo ${cls}" viewBox="393 360 1124 323" ${hide ? 'aria-hidden="true"' : 'role="img" aria-label="أول بيت — Awal Beit"'}><path fill-rule="evenodd" d="${AW}"/></svg>`;
  const abImg = (n, cls = "", alt = "") => img(`awal/${n}.webp`, cls, alt);
  const NOTES = ["M9 27a5 4 0 1 1-2-3V4l13-3v20a5 4 0 1 1-2-3V7L9 9Z", "M9 27a5 4 0 1 1-2-3V2c2 5 9 6 8 14c-1-4-4-5-6-5Z", "M9 27a5 4 0 1 1-2-3V3h2Z"];
  // the gramophone: her picture, with the horn, the record and the notes as moving layers
  const abGramo = () => `<span class="aw-g" aria-hidden="true">${abImg("gramo", "g0")}
      <svg class="g-rec" viewBox="0 0 1100 1204"><defs><clipPath id="abc${++uid}"><path d="M0 0H672V785H1100V1204H0Z"/></clipPath></defs><g clip-path="url(#abc${uid})">
        <g transform="translate(570 758) scale(1 .216)"><g class="spin"><path d="M0 0L226 -34A228 228 0 0 1 226 34Z"/><path d="M0 0L-226 -34A228 228 0 0 0 -226 34Z"/><path class="t" d="M0 0L60 -220A228 228 0 0 1 100 -205Z"/><path class="t" d="M0 0L-60 220A228 228 0 0 1 -100 205Z"/></g></g>
        <g transform="translate(560 751) scale(1 .33)"><g class="spin"><circle r="81" class="lab"/><circle r="70" class="ring"/><path class="lg" fill-rule="evenodd" transform="translate(-53 -56) scale(.055)" d="${AW}"/><circle cx="0" cy="50" r="7" class="dot"/></g></g><circle class="pin" cx="560" cy="748" r="6"/></g></svg>
      ${abImg("gramo", "g-horn")}
      <span class="g-notes">${Array.from({ length: 9 }, (_, i) => `<i style="--i:${i};--a:${(i * 53) % 90 - 30}px;--r:${(i * 47) % 50 - 25}deg;--s:${(0.7 + ((i * 3) % 5) * 0.16).toFixed(2)}"><svg viewBox="0 0 22 32"><path d="${NOTES[i % 3]}"/></svg></i>`).join("")}</span></span>`;
  const awalCover = () => `<span class="aw-cover">${abImg("light", "lt")}${abLogo("", true)}<span class="aw-cg">${abGramo()}</span></span>`;

  const awal = (b, h) => {
    const T = (key, label = "", cls = "") => A(`awal.text.${key}`, cls, label);
    const H = (key, en, a, cls = "") => `<h3 class="aw-h ${cls}" data-w="rise">${T(`${L("en", "ar")}_${key}`, L(en, a))}<i aria-hidden="true"></i></h3>`;
    const apps = (b.applications || []).filter((a) => a && a.src);
    const paras = tv(b.storyParas) || [];
    const motif = (k) => `<i class="mot ${k}"></i>`;
    const niche = (n, en, a, i) => `<figure class="aw-niche tn${i % 4}" style="--i:${i}"><span>${abImg(n, "n-" + n, L(en, a))}</span></figure>`;
    const gx = [395, 612.5, 684, 708, 836, 913, 982.5, 1005.5, 1120, 1204, 1227, 1382.5, 1406, 1515], gy = [362, 443, 499, 554, 614, 642.5, 681];
    // measures as written on her own sketch
    const dim = (x1, y1, x2, y2, t, i) => { const v = x1 === x2; return `<g class="dim" style="--i:${i}"><path d="M${x1} ${y1}L${x2} ${y2}M${v ? `${x1 - 7} ${y1}h14M${x2 - 7} ${y2}h14` : `${x1} ${y1 - 7}v14M${x2} ${y2 - 7}v14`}"/><text x="${(x1 + x2) / 2 + (v ? (x1 < 800 ? -24 : 24) : 0)}" y="${(y1 + y2) / 2 + (v ? 6 : -9)}">${t}</text></g>`; };
    const font = (k, name, i) => `<article class="aw-font tn${i % 3}" data-w="rise" style="--i:${i % 3}"><div class="arch">${T(`${k}_big`)}</div><h4 dir="ltr">${name}</h4><div class="abc" role="img" aria-label="${L("Alphabet in", "حروف خط")} ${name}">${T(`${k}_abc`)}${T(`${k}_abc2`)}</div></article>`;
    return `
    <article class="sh w w-awal" data-world="awal">
      <header class="aw-hero">
        <div class="aw-light" aria-hidden="true">${abImg("light")}</div>
        <div class="aw-sign" data-w="awhang"><div class="swg"><span class="hang"><i class="wire a" aria-hidden="true"></i><i class="wire b" aria-hidden="true"></i>${abLogo("is-block")}</span></div>
          <div class="aw-more">${T(`${L("en", "ar")}_more`, L("Antique · Coffee · More", "تحف · قهوة · والمزيد"))}</div></div>
        <h2 class="w-vh" id="sheet-t">${esc(b.name)}</h2>
        <div class="aw-table" aria-hidden="true"></div>
        <div class="aw-still" aria-hidden="true">${abImg("plate", "o-plate")}${abImg("jar", "o-jar")}${abImg("books", "o-books")}<span class="o-candle">${abImg("candle")}<i class="fl"></i></span></div>
        <button type="button" class="aw-gramo" data-play aria-pressed="false" aria-label="${L("Play or stop the gramophone music", "تشغيل أو إيقاف موسيقى الغرامافون")}">${abGramo()}</button>
      </header>
      <div class="aw-mini"><button type="button" data-play aria-pressed="false" aria-label="${L("Stop the music", "وقّف الموسيقى")}"><i></i></button></div>

      <section class="aw-enter"><button type="button" class="aw-room" data-open>
        <span class="aw-win">${abImg("house", "", L("The Awal Beit house at dusk", "بيت أول بيت وقت المغرب"))}<i class="glow" aria-hidden="true"></i></span>
        <span class="aw-frame" aria-hidden="true"><svg class="cord" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M1 40L50 3L99 40"/></svg><i class="nail"></i>${abImg("frame")}</span>
        <span class="aw-openb"><b class="on0">${L("Open the house", "افتح البيت")}</b><b class="on1">${L("Scroll down", "انزل لتحت")}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5.5 12.5L12 19l6.5-6.5"/></svg></b></span>
      </button></section>

      <section class="aw-story">
        <div class="aw-letter" data-w="rise">
          <h3 class="w-vh">${L("Our Story", "قصة الهوية")}</h3>          <div class="aw-ink" aria-hidden="true"><picture><source media="(max-width:760px)" srcset="images/2026-12/awal/storym.png"/><img src="images/2026-12/awal/story.png" alt="" loading="lazy" decoding="async"/></picture></div>
          <div class="w-vh">${paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        </div>
        <div class="aw-props" aria-hidden="true">${abImg("stool", "p-stool")}${abImg("books2", "p-books")}</div>
      </section>

      <section class="aw-pieces">
        ${H("pieces", "Every piece tells a story", "لكل قطعة حكاية", "is-sand")}
        <div class="aw-niches" data-w="niches">${[["bust", "Marble bust", "تمثال نصفي"], ["vase", "Olive vase", "مزهرية زيتون"], ["plate2", "Painted plate", "صحن مزخرف"], ["books2", "Old books", "كتب قديمة"], ["candle", "Brass candlestick", "شمعدان نحاسي"], ["jar", "Clay jar", "جرة فخار"]].map((n, i) => niche(...n, i)).join("")}</div>
      </section>

      <section class="aw-make is-paper">
        ${H("logo", "From sketch to logo", "من السكتش للوجو")}
        <svg class="aw-draft" data-w="draft" viewBox="318 268 1274 494" role="img" aria-label="${L("Awal Beit logo drawn on its construction grid", "لوجو أول بيت مرسوم على شبكة البناء")}">
          <defs><pattern id="abh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#3f291b" stroke-width="1.6"/></pattern></defs>
          ${gy.map((y, i) => `<line class="gl" x1="340" x2="1570" y1="${y}" y2="${y}" pathLength="1" style="--i:${i}"/>`).join("")}${gx.map((x, i) => `<line class="gl" y1="322" y2="721" x1="${x}" x2="${x}" pathLength="1" style="--i:${i + 3}"/>`).join("")}
          ${dim(395, 300, 1515, 300, "8.5x", 0)}${dim(395, 738, 745, 738, "4x", 1)}${dim(465, 412, 632, 412, "1.5x", 6)}${dim(1204, 338, 1408, 338, "2x", 7)}${dim(1005.5, 738, 1182, 738, "1.5x", 2)}${dim(1227, 738, 1515, 738, "3x", 3)}${dim(1566, 362, 1566, 642.5, "3x", 4)}${dim(346, 443, 346, 625, "2.5x", 5)}
          <path class="hatch" fill="url(#abh)" fill-rule="evenodd" d="${AW}"/><path class="full" fill-rule="evenodd" d="${AW}"/>
          ${AW.split("Z").filter(Boolean).map((d, i) => `<path class="pen" pathLength="1" d="${d}Z" style="--i:${i}"/>`).join("")}
        </svg>
      </section>

      <section class="aw-colour">
        ${H("colour", "Color palette", "لوحة الألوان", "is-sand")}
        <div class="aw-lps" data-w="lps">${(b.palette || []).map((p, i) => swatchBtn(p, i, `aw-lp${dark(p.hex) ? "" : " is-pale"}`, `<i class="disc" aria-hidden="true"></i><span class="slv">${abLogo("", true)}<b>${esc(tv(p.name))}</b><span dir="ltr">${esc(p.hex)}</span><small dir="ltr">RGB ${rgb(p.hex)}</small></span>`)).join("")}</div>
      </section>

      <section class="aw-type is-paper">
        <div class="aw-th">${H("type", "Typography", "الخطوط")}<button type="button" class="aw-radio" data-play aria-pressed="false" data-w="rise" aria-label="${L("Play or stop the radio", "تشغيل أو إيقاف الراديو")}">${abImg("radio")}<i class="dial"></i></button></div>
        <div class="aw-fonts">${font("p", "NT Panorama Naskh", 0)}${font("a", "AmmanV3 Sans", 1)}${font("t", "Tajawal", 2)}${font("y", "Stylus BT", 3)}${font("b", "Britannic Bold", 4)}${font("g", "Get Show", 5)}</div>
      </section>

      <section class="aw-pat">
        ${H("pattern", "The pattern", "النقشة", "is-sand")}
        <div class="aw-rug" data-w="rug" data-soon aria-hidden="true"><div class="weave">${Array.from({ length: 3 }, (_, r) => `<div class="row r${r}">${Array.from({ length: 15 }, (_, c) => motif(["palm", "star", "vessel"][(c + r) % 3])).join("")}</div>`).join("")}<div class="band">${abImg("motifs")}${abImg("motifs", "b2")}</div></div><i class="roll"></i></div>
      </section>

      <section class="aw-mock is-paper">
        ${H("mock", "In real life", "على أرض الواقع")}
        <div class="aw-album">${apps.map((a) => `<figure class="aw-photo k-${esc(a.k || "x")}" data-w="zoom">${h.media(a, { cls: "bc-img" })}</figure>`).join("")}</div>
      </section>

      <footer class="aw-end">
        <div class="aw-light" aria-hidden="true">${abImg("light")}</div>
        <div class="aw-sign is-end" data-w="awhang"><div class="swg">${abLogo("is-block")}</div><p>${esc(tv(b.closing) || "")}</p></div>
        <div class="aw-still is-end" aria-hidden="true">${abImg("vase", "o-vase")}${abImg("radio", "o-radio")}${abImg("bust", "o-bust")}</div>
        <div class="aw-table" aria-hidden="true"></div>
      </footer>
    </article>`;
  };

  /* ============================== WANDER ============================== */
  // one trail through Jordan: it leaves the Petra mountains, turns into the logo, and leads to the app.
  // two landscape photos only, from Unsplash (Petra: Sam Power, Wadi Rum: Anton Lecock); everything else is drawn or is Mariam's own work.
  const WD = `${D}wander/`;
  const wdPaths = (parts) => parts.split("").map((k) => `<path class="${k}" data-wd="${k}"${k === "l" ? ' fill-rule="evenodd"' : ' pathLength="1"'}/>`).join("");
  const wdLogo = (cls = "") => `<svg class="wd-logo ${cls}" viewBox="-14 -332 824 348" role="img" aria-label="Wander">${wdPaths("mhl")}</svg>`;
  const wdMark = (cls = "") => `<svg class="wd-logo ${cls}" viewBox="-14 -332 380 348" aria-hidden="true">${wdPaths("mh")}</svg>`;
  // the mountains are fetched as soon as the card comes near, so the page opens with them already there
  let wdSoon = false;
  const wdReady = () => {
    if (wdSoon || !("IntersectionObserver" in window)) return; wdSoon = true;
    setTimeout(() => { const c = document.querySelector(".teaser .wd-cover"); if (!c) { wdSoon = false; return; }
      const io = new IntersectionObserver((e) => { if (!e.some((x) => x.isIntersecting)) return; io.disconnect(); const m = window.matchMedia("(max-aspect-ratio:1/1)").matches ? "-m" : ""; [`petra-back${m}`, `petra-front${m}`, "ph2", "ph1", "ph3", "rum"].forEach((n) => { new Image().src = `${WD}${n}.webp`; }); }, { rootMargin: "300px" });
      io.observe(c.closest(".teaser")); }, 1500);
  };
  const wdLay = (n) => `<picture class="${n}"><source media="(max-width:760px)" srcset="${WD}petra-${n}-m.webp"><img src="${WD}petra-${n}.webp" alt="" decoding="async"></picture>`;
  const wdCover = () => (wdReady(), `<span class="wd-cover">${wdLay("back")}<img class="lg" src="${WD}logo-w.svg" alt="Wander" decoding="async">${wdLay("front")}</span>`);
  const wdPic = (n, cls, alt = "") => `<picture class="${cls}"><source media="(max-aspect-ratio:1/1)" srcset="${WD}${n}-m.webp"><img src="${WD}${n}.webp" alt="${alt}" decoding="async"></picture>`;
  // the stops, north to south: how far along the line, and which side the name sits on
  const wdStops = [[0, "Ajloun", "عجلون", "r"], [0.2, "Dibbeen", "دبين", "t"], [0.44, "Wadi al-Mujib", "وادي الموجب", "l"], [0.66, "Petra", "البتراء", "r"], [1, "Wadi Rum", "وادي رم", "b"]];

  const wander = (b, h) => {
    const app = {}; (b.applications || []).forEach((a) => { if (a && a.src) app[a.k] = a; });
    const M = (k) => (app[k] ? h.media(app[k], { cls: "bc-img" }) : "");
    const U = 19, X0 = -2;   // one square of the grid = the thickness of the line
    const grid = () => { let s = ""; for (let i = -3; i <= 45; i++) s += `<path d="M${X0 + i * U} -399V76"/>`; for (let i = -21; i <= 4; i++) s += `<path d="M-59 ${i * U}H853"/>`; return s; };
    const rule = (y, en, a) => `<path d="M-59 ${y}H853"/><text x="849" y="${y - 6}" text-anchor="end">${L(en, a)}</text>`;
    const steps = [["Pick your season", "اختر موسمك", "ph2"], ["Open the app", "افتح التطبيق", "ph1"], ["Get your gear", "جهّز عدّتك", "ph3"]];
    return `
    <article class="sh w w-wand" data-world="wander">
      <header class="wd-hero"><div class="wd-stick">
        ${wdPic("petra-back", "lay bk")}
        <svg class="wd-sky" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Wander"><g class="sink"><g class="at">${wdPaths("mhl")}</g></g></svg>
        ${wdPic("petra-front", "lay fr", L("The mountains of Petra, Jordan", "جبال البتراء في الأردن"))}
        <svg class="wd-way" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><mask id="wdway" maskUnits="userSpaceOnUse" x="0" y="0" width="3000" height="2000"><path class="rv" pathLength="1" d="M1130 2010C1210 1840 1500 1880 1610 1770S1450 1590 1520 1480 1690 1390 1610 1300 1540 1220 1590 1160 1660 1110 1640 1070"/></mask></defs><path class="ds" mask="url(#wdway)" d="M1130 2010C1210 1840 1500 1880 1610 1770S1450 1590 1520 1480 1690 1390 1610 1300 1540 1220 1590 1160 1660 1110 1640 1070"/><circle cx="1640" cy="1064" r="15"/></svg>
        <p class="wd-tag">${L("Your next adventure<br>starts here", "مغامرتك القادمة<br>تبدأ من هنا")}</p>
        <i class="fade" aria-hidden="true"></i>
      </div></header>

      <section class="wd-trail">
        ${wdPic("petra-front", "far")}
        <div class="say" data-w="wup"><h3>${L("One trail<br>through Jordan", "مسار واحد<br>بيمر بالأردن")}</h3><p>${esc(tv(b.concept) || tv(b.intro) || "")}</p></div>
        <svg class="ln" data-w="wtrail" viewBox="-70 -350 560 390" role="img" aria-label="${L("A hiking trail through Jordan in the shape of the Wander logo", "مسار هايكينج بالأردن على شكل لوجو Wander")}"><defs><mask id="wdrv" maskUnits="userSpaceOnUse" x="-80" y="-420" width="960" height="520"><path class="rv" data-wd="m" pathLength="1"/></mask></defs>
          ${wdPaths("mh")}<path class="ds" data-wd="m" mask="url(#wdrv)"/>
          ${wdStops.map((s) => `<g class="st ${s[3]}" data-at="${s[0]}" style="--t:${s[0]}"><circle class="o" r="11"/><circle r="6"/><text>${L(s[1], s[2])}</text></g>`).join("")}
        </svg>
      </section>

      <section class="wd-grid">
        <h3 data-w="wup">${L("Built on a grid", "مبني على جريد")}</h3>
        <svg class="gd" data-w="wgrid" viewBox="-62 -402 918 481" role="img" aria-label="${L("The Wander logo on its construction grid", "لوجو Wander على الجريد")}">
          <g class="gr">${grid()}</g>
          <g class="ru">${rule(-327, "Cap height", "أعلى نقطة")}${rule(-202, "Ascender", "ارتفاع الحروف العالية")}${rule(-126, "x-height", "ارتفاع الحروف")}${rule(-29, "Baseline", "خط الأساس")}</g>
          <g class="so">${wdPaths("mhl")}</g>
          <path class="ax" d="M-40 38L330 -312"/>
          <g class="ci"><circle cx="254" cy="-291" r="37" pathLength="1"/><circle cx="147" cy="-64" r="38" pathLength="1"/><circle cx="270" cy="-98" r="38" pathLength="1"/></g>
          <path class="ce" data-wd="m"/>
          <g class="no">${[[0, 0], [118, -64], [147, -36], [255, -317], [280, -285], [246, -150], [268, -69], [351, -186]].map((p) => `<rect x="${p[0] - 4}" y="${p[1] - 4}" width="8" height="8"/>`).join("")}</g>
        </svg>
      </section>

      <section class="wd-pal" data-w="wpal">
        ${(b.palette || []).map((p, i) => swatchBtn(p, i, "sw", `<svg viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path data-peak="${i}"/></svg><span class="row"><b>${esc(tv(p.name))}</b><span class="cx" dir="ltr">${esc(p.hex)}</span><span class="cx" dir="ltr">${rgb(p.hex)}</span></span>`)).join("")}
      </section>

      <section class="wd-app"><div class="wd-stick">
        <h3>${L("The app rises<br>with the sun", "التطبيق بيطلع<br>مع الشمس")}</h3><i class="sun" aria-hidden="true"></i>
        <div class="trio">${steps.map((s, i) => `<figure style="--i:${i}"><img width="428" height="904" src="${WD}${s[2]}.webp" alt="${L("Wander app screen", "شاشة من تطبيق Wander")}: ${L(s[0], s[1])}" decoding="async"><figcaption>${L(s[0], s[1])}</figcaption></figure>`).join("")}</div>
        <img width="2400" height="740" class="rum" src="${WD}rum.webp" alt="${L("A mountain in Wadi Rum, Jordan", "جبل في وادي رم بالأردن")}" decoding="async">
      </div></section>

      <footer class="wd-night">
        <canvas aria-hidden="true"></canvas>
        <svg class="cn" data-w="wstar" viewBox="-14 -340 824 364" role="img" aria-label="Wander">${wdPaths("mhl")}<path class="th" data-wd="m" pathLength="1"/><path class="th b" data-wd="h" pathLength="1"/><g class="dots"></g></svg>
        <div class="tx" data-w="wup"><h3>${L("No signal? No problem.", "ما في شبكة؟ ما في مشكلة.")}</h3><p>${L("The stars over Wadi Rum know the way.", "نجوم وادي رم بتعرف الطريق.")}</p></div>
        <img width="2400" height="740" class="dn" src="${WD}rum.webp" alt="${L("Wadi Rum at night", "وادي رم بالليل")}" decoding="async">
        <div class="lo"><a class="be" href="https://www.behance.net/gallery/235278133/Wander-UI-UX-design-Hiking" target="_blank" rel="noopener">${L("See the full project on Behance", "شوف المشروع كامل على Behance")}</a></div>
      </footer>
    </article>`;
  };
  const wanderWalk = (root, scroller, reduce, data) => {
    if (root.dataset.world !== "wander") return;
    if (!document.getElementById("wd-font")) { const l = document.createElement("link"); l.id = "wd-font"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap"; document.head.append(l); }
    const wd = (data && data.wander) || {}, $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
    $$("[data-wd]").forEach((p) => p.setAttribute("d", wd[p.dataset.wd] || ""));
    // the four colours are four mountains, one in front of the other: each takes its own stretch of the Petra skyline
    const rp = wd.rp || []; if (rp.length) $$("[data-peak]").forEach((p) => {
      const k = +p.dataset.peak, n = 66, at = [0, 52, 20, 44][k % 4], s = Array.from({ length: n + 1 }, (_, i) => rp[Math.min(rp.length - 1, k % 2 ? at + n - i : at + i)]), lo = Math.min(...s), hi = Math.max(...s);
      p.setAttribute("d", `M0 101L${s.map((y, i) => `${((i * 1200) / n).toFixed(1)} ${(3 + ((y - lo) / (hi - lo)) * 82).toFixed(1)}`).join("L")}L1200 101Z`);
    });
    const line = $(".wd-trail .ln .m"), len = line.getTotalLength ? line.getTotalLength() : 0;
    if (len) {
      $$(".wd-trail .st").forEach((g) => { const p = line.getPointAtLength(len * g.dataset.at); g.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); });
      let s = ""; for (let i = 0; i <= 16; i++) { const p = line.getPointAtLength((len * i) / 16); s += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${[4.6, 2.8, 3.6][i % 3]}" style="--i:${i}"/>`; }
      $(".wd-night .dots").innerHTML = s;
    }
    const cl = (x) => Math.max(0, Math.min(1, x)), ez = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, seg = (p, a, b) => cl((p - a) / (b - a));
    const tall = window.matchMedia("(max-aspect-ratio:1/1)"), hero = $(".wd-hero"), appS = $(".wd-app"), trio = $(".trio");
    const size = () => {
      const T = tall.matches; [$(".wd-sky"), $(".wd-way")].forEach((s) => s.setAttribute("viewBox", T ? "890 0 1500 2000" : "0 0 3000 2000"));
      $(".wd-sky .at").setAttribute("transform", T ? "translate(1262 840) scale(.96)" : "translate(846 800) scale(1.64)");
    };
    const prog = (el) => { const r = el.getBoundingClientRect(), t = scroller.getBoundingClientRect().top; return cl((t - r.top) / Math.max(1, r.height - scroller.clientHeight)); };
    // one scroll on the mountains goes straight to the trail (and back)
    const gate = () => scroller.scrollTop + $(".wd-trail").getBoundingClientRect().top - scroller.getBoundingClientRect().top;
    let glide = 0, hold = 0;
    const wheel = (e) => {
      if (!root.isConnected || e.ctrlKey || !e.deltaY) return;
      const now = performance.now(), g = gate(), y = scroller.scrollTop;
      if (glide || now < hold) { hold = Math.max(hold, Math.min(now + 90, glide ? Infinity : hold)); e.preventDefault(); return; }
      if (!(e.deltaY > 0 ? y < g - 4 : y > 2 && y <= g + 2)) return;
      e.preventDefault(); const to = e.deltaY > 0 ? g : 0, t0 = now;
      const step = (t) => { const x = cl((t - t0) / 950); scroller.scrollTo({ top: y + (to - y) * (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), behavior: "instant" }); if (x < 1 && root.isConnected) glide = requestAnimationFrame(step); else { glide = 0; hold = performance.now() + 220; } };
      glide = requestAnimationFrame(step);
    };
    if (!reduce) scroller.addEventListener("wheel", wheel, { passive: false });
    let q = false;
    const draw = () => {
      if (!root.isConnected) return end();
      const hr = hero.getBoundingClientRect(); hero.style.setProperty("--p", cl((scroller.getBoundingClientRect().top - hr.top) / Math.max(1, hr.height)).toFixed(4));
      if (touch && !reduce) scroller.classList.toggle("wd-snap", scroller.scrollTop < gate() - 6);
      const a = prog(appS); appS.style.setProperty("--up", ez(seg(a, 0, 0.5)).toFixed(4)); appS.style.setProperty("--away", ez(seg(a, 0.5, 0.72)).toFixed(4));
      appS.classList.toggle("done", a > 0.66);
      const st = tall.matches ? Math.abs(trio.children[1].offsetLeft - trio.children[0].offsetLeft) * (1 - 2 * ez(seg(a, 0.7, 0.98))) : 0; trio.style.setProperty("--tx", `${st.toFixed(1)}px`);
    };
    const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; draw(); }); } };
    const re = () => { size(); ask(); };
    const end = () => { scroller.classList.remove("wd-snap"); scroller.removeEventListener("wheel", wheel); scroller.removeEventListener("scroll", ask); window.removeEventListener("resize", re); };
    scroller.addEventListener("scroll", ask, { passive: true }); window.addEventListener("resize", re); size(); draw();

    // the night sky: quiet stars, a falling one now and then, or wherever the sky is tapped
    const night = $(".wd-night"), cv = night.querySelector("canvas"), cx = cv.getContext("2d"); let sky = [], fall = null, next = 2600, W = 0, H = 0, live = false;
    const fit = () => { const d = Math.min(2, window.devicePixelRatio || 1); W = night.clientWidth; H = night.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); sky = Array.from({ length: Math.round(Math.min(340, (W * H) / 3600)) }, () => [Math.random() * W, Math.pow(Math.random(), 1.35) * H * 0.8, 0.4 + Math.random() * 1.15, Math.random() * 6.3, 0.4 + Math.random() * 1.3]); };
    const paint = (t) => {
      cx.clearRect(0, 0, W, H); cx.fillStyle = "#fff";
      sky.forEach((s) => { cx.globalAlpha = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(s[3] + (t / 1000) * s[4])); cx.beginPath(); cx.arc(s[0], s[1], s[2], 0, 6.3); cx.fill(); });
      if (!fall && t > next) fall = [W * (0.35 + Math.random() * 0.6), H * Math.random() * 0.2, t];
      if (fall) { const k = (t - fall[2]) / 900; if (k >= 1) { fall = null; next = t + 4200 + Math.random() * 3500; } else { const x = fall[0] - k * W * 0.26, y = fall[1] + k * H * 0.22, g = cx.createLinearGradient(x, y, x + 110, y - 62); g.addColorStop(0, "#fff"); g.addColorStop(1, "rgba(255,255,255,0)"); cx.globalAlpha = Math.sin(k * Math.PI); cx.strokeStyle = g; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + 110, y - 62); cx.stroke(); } }
      cx.globalAlpha = 1;
    };
    const loop = (t) => { if (!live || !root.isConnected) return; if (W !== night.clientWidth || H !== night.clientHeight) fit(); paint(t); requestAnimationFrame(loop); };
    if (reduce || !("IntersectionObserver" in window)) { fit(); next = Infinity; paint(0); }
    else new IntersectionObserver((e) => { const on = e[e.length - 1].isIntersecting; if (on && !live) { live = true; next = performance.now() + 2600; requestAnimationFrame(loop); } else if (!on) live = false; }, { root: scroller }).observe(night);
    night.addEventListener("pointerdown", (e) => { if (reduce || e.target.closest("a")) return; const r = night.getBoundingClientRect(); fall = [e.clientX - r.left, e.clientY - r.top, performance.now()]; });
  };

  // the record: Erik Satie, Gymnopédie No. 1 (1888, public domain): its opening, played by the browser itself as an old piano record — no sound file
  let tune = null;
  const abTune = (onEnd) => {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const ac = regAC || (regAC = new AC()), sr = ac.sampleRate, out = ac.createGain(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), pk = ac.createBiquadFilter();
    hp.type = "highpass"; hp.frequency.value = 150; lp.type = "lowpass"; lp.frequency.value = 3400; pk.type = "peaking"; pk.frequency.value = 1100; pk.gain.value = 5;   // the horn's narrow, warm voice
    hp.connect(pk).connect(lp).connect(out).connect(ac.destination);
    out.gain.setValueAtTime(0, ac.currentTime); out.gain.linearRampToValueAtTime(touch ? 0.5 : 0.62, ac.currentTime + 0.2);
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12), buf = {};
    // one piano string: a few partials, the high ones dying first
    const string = (m) => buf[m] || (buf[m] = (() => {
      const f = hz(m), len = m < 50 ? 4.6 : 3.6, n = Math.floor(sr * len), B = ac.createBuffer(1, n, sr), d = B.getChannelData(0); let top = 0;
      for (let k = 1; k <= 9; k++) {
        const fk = f * k * Math.sqrt(1 + 0.0004 * k * k); if (fk > 5200) break;
        const w = (2 * Math.PI * fk) / sr, c = 2 * Math.cos(w), dec = Math.exp(-1 / (sr * (1.9 * Math.pow(60 / m, 1.5)) / (1 + 0.55 * k))), amp = Math.pow(k, -1.25) * (k === 7 ? 0.3 : 1);
        let a = 0, b = Math.sin(w), e = amp; for (let i = 0; i < n; i++) { d[i] += a * e; const nx = c * b - a; a = b; b = nx; e *= dec; }
      }
      for (let i = 0; i < n; i++) { d[i] *= Math.min(1, i / (sr * 0.006)) * Math.min(1, (n - i) / (sr * 0.25)); if (Math.abs(d[i]) > top) top = Math.abs(d[i]); }
      for (let i = 0; i < n; i++) d[i] /= top; return B; })());
    const note = (t, m, v) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = string(m); s.playbackRate.value = 1 + Math.sin(t * 1.9) * 0.003; g.gain.value = v; s.connect(g).connect(hp); s.start(t); };
    // the needle on old shellac
    const cr = ac.createBuffer(1, sr * 3, sr), cd = cr.getChannelData(0); for (let i = 0; i < cd.length; i++) cd[i] = (Math.random() * 2 - 1) * 0.012; for (let k = 0; k < 42; k++) { const at = Math.floor(Math.random() * (cd.length - 60)), a = 0.1 + Math.random() * 0.25; for (let i = 0; i < 50; i++) cd[at + i] += (Math.random() * 2 - 1) * a * (1 - i / 50); }
    const cs = ac.createBufferSource(); cs.buffer = cr; cs.loop = true; cs.connect(lp); cs.start();
    const G = [43, [59, 62, 66]], D = [38, [57, 61, 66]], A1 = [[0, 1], [78, 1], [81, 1]], A2 = [[79, 1], [78, 1], [73, 1]], A3 = [[71, 1], [73, 1], [74, 1]];
    const S = [[G], [D], [G], [D], [G, A1], [D, A2], [G, A3], [D, [[69, 3]]], [G, [[66, 3]]], [D], [G], [D], [G, A1], [D, A2], [G, A3], [D, [[69, 3]]], [[42, [57, 61, 66]], [[73, 3]]], [[35, [59, 62, 66]], [[78, 3]]], [[40, [55, 59, 64]], [[64, 3]]], [[45, [55, 61, 64]]]];
    const E = 0.8; let t = ac.currentTime + 0.15, k = 0;
    const tick = () => {
      if (onEnd()) return stop();
      while (t < ac.currentTime + 0.6) {
        const [[bass, chord], tune = []] = S[k % S.length]; k++;
        note(t, bass, 0.34); chord.forEach((m, i) => note(t + E + i * 0.012, m, 0.11));
        let at = t; for (const [m, len] of tune) { if (m) note(at + 0.01, m, 0.42); at += len * E; }
        t += 3 * E;
      }
    };
    const id = setInterval(tick, 200);
    const stop = () => { clearInterval(id); out.gain.cancelScheduledValues(ac.currentTime); out.gain.setTargetAtTime(0, ac.currentTime, 0.12); setTimeout(() => { try { cs.stop(); out.disconnect(); } catch (x) {} }, 900); tune = null; };
    ac.resume(); tick();
    return { stop, ac };
  };
  const awalRoom = (root, scroller, reduce) => {
    if (root.dataset.world !== "awal") return;
    const set = (on) => { root.classList.toggle("is-playing", on); root.querySelectorAll("[data-play]").forEach((x) => x.setAttribute("aria-pressed", on)); };
    const gone = () => !root.isConnected || document.hidden || !scroller.closest(".open");
    root.addEventListener("click", (e) => {
      if (!e.target.closest("[data-play]")) return;
      if (tune) { off = true; tune.stop(); set(false); loud(false, root); } else { off = false; play(); }
    });
    let off = false;
    // the record plays by itself as soon as the house opens; the gramophone (or the small record) stops it
    const play = () => {
      if (tune) tune.stop();
      loud(true, root);
      const me = tune = abTune(() => { if (gone()) { set(false); loud(false, root); return true; } return false; }); set(!!me);
      if (me) setTimeout(() => { if (tune === me && me.ac.state !== "running") { me.stop(); set(false); loud(false, root); } }, 900);   // the browser refused sound: wait for a tap
    };
    play(); nudge(root, () => !off && !tune && !gone(), play);
    // two ways in: scroll and the frame grows around you, or press it and it walks in by itself
    const sec = root.querySelector(".aw-enter"), room = sec.querySelector(".aw-room"), win = room.querySelector(".aw-win"), fr = room.querySelector(".aw-frame");
    const A0 = 0.04, A1 = 0.84; let p = 0, walk = 0;
    const run = () => sec.offsetHeight - room.offsetHeight, topOf = () => sec.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
    const place = () => {
      if (!root.isConnected) { scroller.removeEventListener("scroll", ask); removeEventListener("resize", ask); return; }
      root.style.setProperty("--awtop", getComputedStyle(scroller).paddingTop);   // sticky parts sit under the sheet's top bar
      const raw = reduce ? 0 : Math.max(0, Math.min(1, -topOf() / (run() || 1)));
      p = Math.max(0, Math.min(1, (raw - A0) / (A1 - A0)));
      const vw = room.clientWidth, vh = room.clientHeight, fh = Math.min(vh * 0.62, (vw * 0.8) / 0.9125), fw = fh * 0.9125, w0 = fw * 0.6716, h0 = fh * 0.6904, k = Math.exp(Math.log(Math.max(vw / w0, vh / h0) * 1.08) * p);
      win.style.width = `${Math.min(vw, w0 * k + 2)}px`; win.style.height = `${Math.min(vh, h0 * k + 2)}px`; win.style.top = `${54 - 4 * p}%`;
      fr.style.width = `${fw}px`; fr.style.height = `${fh}px`; fr.style.top = `${54 - 4 * p}%`; fr.style.transform = `translate(-50%,-50%) scale(${k.toFixed(4)})`;
      fr.style.visibility = p >= 1 ? "hidden" : ""; room.style.setProperty("--p", p.toFixed(3));
      room.classList.toggle("is-open", p > 0.6);
    };
    let q = false; const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; place(); }); } };
    const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    const stop = () => { cancelAnimationFrame(walk); walk = 0; };
    ["wheel", "touchstart"].forEach((n) => scroller.addEventListener(n, () => { if (root.isConnected) stop(); }, { passive: true }));
    room.addEventListener("click", () => {
      if (walk) return;
      if (reduce || p > 0.97) { root.querySelector(".aw-story").scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); return; }
      const from = scroller.scrollTop, to = from + topOf() + run() * 0.9, t0 = performance.now();
      const step = (t) => { const x = Math.min(1, Math.max(0, (t - t0) / 2100)); scroller.scrollTo({ top: from + (to - from) * ease(x), behavior: "instant" }); walk = x < 1 && root.isConnected ? requestAnimationFrame(step) : 0; };
      walk = requestAnimationFrame(step);
    });
    if (reduce) sec.classList.add("still");
    scroller.addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); place();
  };

  /* ===== TRIP music: an original one-drop reggae loop (the version Mariam chose), made by the browser itself — no sound file ===== */
  let regAC = null, regBuf = null;
  // phones only allow sound that starts from a tap, so the tap that opens a brand also wakes the player
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".teaser,[data-open-all],[data-sheet-prev],[data-sheet-next]")) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { regAC = regAC || new AC(); regAC.resume(); } catch (x) {}
    loud(true); setTimeout(() => { if (!boss) loud(false); }, 4000);
  }, true);
  // an iPhone on silent mutes music made by the browser; asking for "playback" lets it through like any song (older iPhones need a silent player running beside it)
  let hush = null, boss = null;   // boss: the brand page whose music is on
  const loud = (on, who = null) => {
    if (!on && who && boss !== who) return;   // a page that just closed must not mute the next one
    boss = on ? who : null;
    try {
      if (navigator.audioSession) { navigator.audioSession.type = on ? "playback" : "auto"; return; }
      if (!/iP(hone|ad|od)/.test(navigator.userAgent) && !(/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)) return;
      if (!on) { if (hush) hush.pause(); return; }
      if (!hush) {
        const n = 8000, v = new DataView(new ArrayBuffer(44 + n)), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
        w(0, "RIFF"); v.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, "data"); v.setUint32(40, n, true);
        for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
        hush = new Audio(URL.createObjectURL(new Blob([v.buffer], { type: "audio/wav" }))); hush.loop = true; hush.setAttribute("playsinline", "");
      }
      hush.play().catch(() => {});
    } catch (x) {}
  };
  // if the phone refused the music, or paused it (locked screen, another app), the next touch anywhere on the page starts it
  const nudge = (root, wants, go) => {
    const evs = ["touchend", "click", "keydown"], off = () => { evs.forEach((n) => document.removeEventListener(n, on, true)); document.removeEventListener("visibilitychange", on); };
    const on = (e) => {
      if (!root.isConnected) return off();
      if (!wants() || !regAC || (e.target.closest && e.target.closest("[data-play],.t2-play,[data-sheet-close],[data-sheet-back],[data-sheet-prev],[data-sheet-next]"))) return;
      if (e.type !== "visibilitychange") loud(true, root);
      regAC.resume().then(() => { if (root.isConnected && wants()) go(); }).catch(() => {});
    };
    evs.forEach((n) => document.addEventListener(n, on, { capture: true, passive: true })); document.addEventListener("visibilitychange", on);
  };
  const touch = matchMedia("(pointer:coarse)").matches;
  const regLoop = () => regBuf || (regBuf = (async () => {
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, sr = 44100, B = 60 / 76, bars = 8, n = Math.round(bars * 4 * B * sr), hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    // each sound is made once, very short, then the loop is mixed from them — ready in a moment, even on a phone
    let oc = null, bus = null; const jobs = {}, plan = [];
    const put = (at, key, dur, make, wet) => { if (!jobs[key]) { oc = new OC(1, Math.ceil(dur * sr), sr); bus = oc.destination; make(0); jobs[key] = oc.startRendering().then((b) => b.getChannelData(0)); } plan.push([Math.round(at * sr), key, wet]); };
    const nb = new Float32Array(sr), nd = nb; for (let i = 0; i < sr; i++) nd[i] = Math.random() * 2 - 1;
    const env = (t, a, hold, r, v, to) => { const g = oc.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0008, t + a + hold + r); g.connect(to); return g; };
    const filt = (type, f, q, to) => { const b = oc.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
    const osc = (type, f, t, d, to, det = 0) => { const o = oc.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.connect(to); o.start(t); o.stop(t + d); return o; };
    const noise = (t, d, to) => { const s = oc.createBufferSource(), nB = oc.createBuffer(1, sr, sr); nB.getChannelData(0).set(nb); s.buffer = nB; s.connect(to); s.start(t, 0.1, d); };
    const chop = (t, ch, v) => { const g = env(t, 0.004, 0.035, 0.07, v, filt("bandpass", 1500, 0.8, bus)); ch.forEach((m, i) => { osc("triangle", hz(m), t + i * 0.004, 0.16, g); }); };
    const organ = (t, ch, v) => { const g = env(t, 0.008, 0.06, 0.06, v, filt("lowpass", 1100, 0.6, bus)); ch.forEach((m) => { osc("triangle", hz(m - 12), t, 0.2, g); osc("sine", hz(m), t, 0.2, g); }); };
    const bass = (t, m, d, v) => { const g = env(t, 0.012, d * 0.7, 0.12, v, filt("lowpass", 620, 0.7, bus)); osc("triangle", hz(m), t, d + 0.2, g); osc("sine", hz(m), t, d + 0.2, g); };
    const kick = (t, v) => { const g = env(t, 0.003, 0.03, 0.2, v, bus), o = osc("sine", 110, t, 0.3, g); o.frequency.exponentialRampToValueAtTime(46, t + 0.12); };
    const rim = (t, v) => { noise(t, 0.05, env(t, 0.001, 0.006, 0.05, v * 0.4, filt("bandpass", 1750, 3, bus))); osc("triangle", 820, t, 0.05, env(t, 0.001, 0.004, 0.035, v * 0.5, bus)); };
    const hat = (t, v) => noise(t, 0.06, env(t, 0.001, 0.004, 0.04, v, filt("bandpass", 7500, 1.4, bus)));
    const tom = (t, f, v) => { const g = env(t, 0.002, 0.02, 0.16, v, bus), o = osc("sine", f, t, 0.25, g); o.frequency.exponentialRampToValueAtTime(f * 0.72, t + 0.16); };
    const lead = (t, m, d, v) => { const g = env(t, 0.035, Math.max(0.05, d - 0.09), 0.1, v, filt("lowpass", 2000, 0.5, bus)), a = osc("triangle", hz(m), t, d + 0.15, g), b = osc("sine", hz(m), t, d + 0.15, g), l = oc.createOscillator(), lg = oc.createGain(); l.frequency.value = 5.2; lg.gain.value = hz(m) * 0.006; l.connect(lg); lg.connect(a.frequency); lg.connect(b.frequency); l.start(t); l.stop(t + d + 0.15); };
    const G = [43, [59, 62, 67]], Em = [40, [59, 64, 67]], C = [48, [60, 64, 67]], D = [38, [57, 62, 66]];
    const song = [[G, G], [Em, Em], [C, C], [D, D], [G, G], [Em, Em], [C, D], [G, G]];
    const mel = [[[0.5, 71, 0.5], [1, 74, 1], [2.5, 71, 0.5], [3, 69, 1]], [[0, 67, 2]], [[0.5, 76, 0.5], [1, 74, 1], [2.5, 72, 0.5], [3, 71, 1]], [[0, 69, 2], [3, 71, 0.5], [3.5, 72, 0.5]], [[0, 74, 1.4], [1.5, 71, 0.5], [2, 67, 1], [3, 69, 1]], [[0, 71, 1], [1, 67, 1.5]], [[0, 64, 1], [1, 67, 1], [2, 69, 1], [3, 66, 0.9]], [[0, 67, 2.6]]];
    const Chop = (t, c, v) => put(t, `c${c}${v}`, 0.2, (o) => chop(o, c, v)), Organ = (t, c, v) => put(t, `o${c}${v}`, 0.25, (o) => organ(o, c, v)), Bass = (t, m, d, v) => put(t, `b${m}${d}${v}`, d + 0.25, (o) => bass(o, m, d, v)), Kick = (t, v) => put(t, `k${v}`, 0.32, (o) => kick(o, v)), Rim = (t, v) => put(t, `r${v}`, 0.08, (o) => rim(o, v)), Hat = (t, v) => put(t, `h${v}`, 0.07, (o) => hat(o, v)), Tom = (t, f, v) => put(t, `t${f}`, 0.27, (o) => tom(o, f, v)), Lead = (t, m, d, v) => put(t, `l${m}${d}`, d + 0.17, (o) => lead(o, m, d, v), 1);
    for (let b = 0; b < bars; b++) {
      const at = (x) => { const w = Math.floor(x), f = x - w; return (b * 4 + w + (f === 0.5 ? 0.56 : f)) * B; };   // a little swing on the off-beat
      for (let q = 0; q < 4; q++) { const ch = song[b][q >> 1]; Chop(at(q + 0.5), ch[1], 0.13); Organ(at(q + 0.5), ch[1], 0.06); Organ(at(q + 0.75), ch[1], 0.03); Hat(at(q), 0.012); Hat(at(q + 0.5), 0.02); }
      const [r1] = song[b][0], [r2] = song[b][1];
      Bass(at(0), r1, 0.55, 0.3); Bass(at(1), r1 + 7 > 50 ? r1 - 5 : r1 + 7, 0.3, 0.22); Bass(at(1.5), r1, 0.3, 0.25); Bass(at(2.5), r2, 0.3, 0.27); Bass(at(3), r2 + 4 - (r2 === 40 ? 1 : 0), 0.3, 0.22); Bass(at(3.5), r2 + 7 > 50 ? r2 - 5 : r2 + 7, 0.3, 0.22);
      Kick(at(2), 0.5); Rim(at(2), 0.34);
      if (b % 4 === 3) { Rim(at(3.25), 0.16); Tom(at(3.5), 260, 0.16); Tom(at(3.75), 200, 0.18); }
      mel[b].forEach(([x, m, d]) => Lead(at(x), m, d * B, 0.075));
    }
    const snd = {}; await Promise.all(Object.keys(jobs).map(async (k) => { snd[k] = await jobs[k]; }));
    const out = new Float32Array(n), send = new Float32Array(n);
    for (const [at, k, wet] of plan) { const s = snd[k]; for (let i = 0; i < s.length; i++) { const j = (at + i) % n; out[j] += s[i]; if (wet) send[j] += s[i]; } }
    const gap = Math.round(B * 0.75 * sr), line = new Float32Array(gap); let w = 0, y = 0;   // the dub echo; the second pass joins the end to the start
    for (let i = 0; i < n * 2; i++) { const j = i % n; y += (line[w] - y) * 0.38; line[w] = send[j] + y * 0.36; if (i >= n) out[j] += y * 0.34; w = (w + 1) % gap; }
    let top = 0; for (const v of out) if (Math.abs(v) > top) top = Math.abs(v);
    for (let i = 0; i < n; i++) out[i] /= top;
    return { sr, out };
  })().catch(() => { regBuf = null; return null; }));
  const tripMusic = (root, scroller) => {
    if (root.dataset.world !== "trip") { if (root.dataset.world !== "awal") { loud(false); if (regAC && regAC.state === "running") regAC.suspend().catch(() => {}); } return; }
    const bt = root.querySelector(".t2-play"); if (!bt) return;
    root.style.setProperty("--awtop", getComputedStyle(scroller).paddingTop);
    let src = null, gain = null, watch = 0, busy = false, off = false;
    const gone = () => !root.isConnected || document.hidden || !scroller.closest(".open");
    const show = (on) => { root.classList.toggle("is-playing", on); bt.setAttribute("aria-pressed", on); };
    const stop = () => { clearInterval(watch); show(false); if (!src) return; const s = src, t = regAC.currentTime; src = null; gain.gain.cancelScheduledValues(t); gain.gain.setTargetAtTime(0, t, 0.12); s.stop(t + 0.7); loud(false, root); };
    const start = async () => {
      if (src || busy) return; busy = true; loud(true, root);
      try {
        const AC = window.AudioContext || window.webkitAudioContext; regAC = regAC || new AC(); const up = regAC.resume();
        const L0 = await regLoop(); await Promise.race([up, new Promise((r) => setTimeout(r, 400))]);
        if (!L0 || gone() || regAC.state !== "running") return loud(false, root);
        const b = regAC.createBuffer(1, L0.out.length, L0.sr); b.getChannelData(0).set(L0.out);
        src = regAC.createBufferSource(); src.buffer = b; src.loop = true; gain = regAC.createGain(); gain.gain.setValueAtTime(0, regAC.currentTime); gain.gain.linearRampToValueAtTime(touch ? 0.2 : 0.3, regAC.currentTime + 0.4);   // soft, in the background
        let end = regAC.destination;
        if (touch) for (let i = 0; i < 2; i++) { const f = regAC.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 130; f.Q.value = 0; f.connect(end); end = f; }   // the deepest bass only makes a small speaker rattle
        src.connect(gain).connect(end); src.start(); show(true);
        watch = setInterval(() => { if (gone()) stop(); }, 250);
      } catch (x) { show(false); } finally { busy = false; }
    };
    bt.addEventListener("click", () => { off = !!src; src ? stop() : start(); });
    start(); nudge(root, () => !off && !src && !busy && !gone(), start);
  };
  // both are made ready while the visitor is still on the home page, so the music starts the moment a brand opens
  const ready = () => { if (document.querySelector(".teaser")) { load(); regLoop(); } };
  addEventListener("load", () => setTimeout(ready, 2500));
  // every brand opens with a small sign to scroll
  const downSign = (root, scroller, reduce) => {
    const hero = root.querySelector("header"); if (!hero) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "w-down";
    b.innerHTML = `<span>${L("Scroll", "انزل لتحت")}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5.5 12.5L12 19l6.5-6.5"/></svg>`;
    b.addEventListener("click", () => scroller.scrollBy({ top: hero.getBoundingClientRect().bottom - scroller.getBoundingClientRect().top, behavior: reduce ? "auto" : "smooth" }));
    hero.append(b);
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
    awalRoom(root, scroller, reduce);
    wanderWalk(root, scroller, reduce, data);
    tripMusic(root, scroller); downSign(root, scroller, reduce);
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
  const covers = { mamacare: mamaCover, awal: awalCover, wander: wdCover };
  window.MMWorlds = { trip, denthouse, mamacare, awal, wander, mount, covers, eyes: mamaEyes };
})();
