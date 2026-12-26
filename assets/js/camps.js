/* =====================================================================
   CAMPAIGN WORLDS — a campaign page designed in the campaign's own style
   (a campaign in data/site.json with  world:"nashama" | "ramadan")
   nashama: the page is a match, from kick-off (0') to full time (90')
   ramadan: the page is one Ramadan night, from iftar to suhoor
   The pictures of the screens, posts, ads and stories come from the campaign's
   "sections" in data/site.json, so they can be changed from the dashboard.
   ===================================================================== */
(() => {
  const D = "images/2026-12/hamada/";
  const ar = () => document.documentElement.lang === "ar";
  const L = (en, a) => (ar() ? a : en);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tv = (v) => (v && typeof v === "object" && ("en" in v || "ar" in v) ? v[ar() ? "ar" : "en"] || v.en : v);
  const img = (src, cls = "", alt = "") => `<img class="${cls}" src="${D}${src}" alt="${esc(alt)}" ${alt ? "" : 'aria-hidden="true"'} decoding="sync">`;
  const items = (c, k) => { const s = (c.sections || []).find((x) => x.k === k); return s ? (s.items || []).filter((x) => x && (x.src || x.video)) : []; };

  /* ---------- Instagram frames (shared) ---------- */
  // the account picture is the full Hamada logo; the design itself carries no white card and no buttons
  const fit = (h, p, d) => h.media(p, { ar: p.ar || d }).replace("<div ", `<div style="aspect-ratio:${p.ar || d}" `);
  const av = `<span class="hg-av"><i>${img("rm-lk1.webp")}</i></span>`;
  const igPost = (h, p, i) => `
    <figure class="hg-post" data-w="up" style="--i:${i}">
      <figcaption>${av}<b dir="ltr">hamada</b><em aria-hidden="true"><i></i><i></i><i></i></em></figcaption>
      ${fit(h, p, "4/5")}
    </figure>`;
  const igStory = (h, p, i, n) => `
    <figure class="hg-story" data-w="up" style="--i:${i}">
      <div class="hg-bars" aria-hidden="true">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? "full" : k === i ? "run" : ""}"></i>`).join("")}</div>
      <figcaption>${av}<b dir="ltr">hamada</b></figcaption>
      ${fit(h, p, "9/16")}
    </figure>`;

  /* ---------- a slogan on its guide lines, measured in x ---------- */
  const draft = (w, h, art, label, gx, gy, dims, cls = "") => {
    const line = (x1, y1, x2, y2, i) => `<line class="gl" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" pathLength="1" style="--i:${i}"/>`;
    const dim = ([side, a, b, t, at], i) => {
      const v = side === "l" || side === "r", p = at ?? (side === "l" || side === "t" ? -54 : (v ? w : h) + 54), m = (a + b) / 2;
      return `<g class="dim" style="--i:${i}"><path d="${v ? `M${p} ${a}V${b}M${p - 7} ${a}h14M${p - 7} ${b}h14` : `M${a} ${p}H${b}M${a} ${p - 7}v14M${b} ${p - 7}v14`}"/><text ${v ? `x="${p + (side === "l" ? -13 : 13)}" y="${m}" dy=".35em" text-anchor="${side === "l" ? "end" : "start"}"` : `x="${m}" y="${p}" dy="${side === "b" ? "1.2em" : "-.45em"}" text-anchor="middle"`}>${t}</text></g>`;
    };
    return `<svg class="sl ${cls}" data-w="draw" viewBox="-132 -104 ${w + 264} ${h + 208}" direction="ltr" role="img" aria-label="${label}">${gy.map((y, i) => line(-34, y, w + 34, y, i)).join("")}${gx.map((x, i) => line(x, -34, x, h + 34, i + 3)).join("")}${art}${dims.map(dim).join("")}</svg>`;
  };
  const pic = (n, w, h, vis = w) => `<svg class="art" x="0" y="0" width="${vis}" height="${h}" viewBox="0 0 ${vis} ${h}"><image href="${D}${n}" width="${w}" height="${h}"/></svg>`;

  /* ============================ AL NASHAMA BOX ============================ */
  const nashama = (c, h) => {
    const ph = (src, ratio, cls = "", at = "up") => `<figure class="nb-ph ${cls}" data-w="${at}" style="--ar:${ratio}">${h.media({ src: D + src }, { ar: ratio })}</figure>`;
    const face = (cls, x, y, w, hh, inner = "") => `<div class="bx ${cls}" style="--x:${x};--y:${y};--w:${w};--h:${hh}">${inner}</div>`;
    const box3d = face("bx-lid", 206, 874, 825, 567,
      face("bx-ll", 100, 874, 106, 567) + face("bx-lr", 1031, 874, 106, 567) + face("bx-lf", 206, 1441, 825, 106, face("bx-fl", 100, 1441, 106, 106) + face("bx-fr", 1031, 1441, 106, 106)) +
      face("bx-st", 206, 768, 825, 106, face("bx-sl", 100, 768, 106, 106) + face("bx-sr", 1031, 768, 106, 106) +
        face("bx-ba", 206, 201, 825, 567, face("bx-bl", 100, 201, 106, 567) + face("bx-br", 1031, 201, 106, 567) + face("bx-bt", 206, 95, 825, 106, face("bx-tl", 100, 95, 106, 106) + face("bx-tr", 1031, 95, 106, 106)))));
    const head = (title) => `<header class="nb-h" data-w="up"><h3>${title}</h3></header>`;
    const posts = items(c, "posts"), st = items(c, "stories"), out = items(c, "outdoor");
    const team = L("Al Nashama", "النشامى");
    const word = (cls = "") => `<span class="nb-w ${cls}" role="img" aria-label="${team}"></span>`;
    // the lit board around the stadium, running
    const led = () => `<div class="nb-led" aria-hidden="true"><div>${Array.from({ length: 2 }, () => `<p>${Array.from({ length: 4 }, () => `${word()}<i>${img("nb-ball.webp")}</i>${img("rm-lk1.webp", "lg")}<i>${img("nb-ball.webp")}</i>`).join("")}</p>`).join("")}</div></div>`;
    const conf = Array.from({ length: 34 }, (_, i) => `<i style="--l:${(i * 37) % 100};--t:${7 + (i * 13) % 8}s;--w:-${(i * 29) % 15}s;--c:${["#fff6e6", "#0d0d0d", "#1f7a3a", "#d3202b"][i % 4]};--s:${7 + (i * 5) % 8}"></i>`).join("");
    const crowd = Array.from({ length: 46 }, (_, i) => `<i style="--l:${(i * 53) % 100};--y:${(i * 31) % 100};--w:-${(i * 17) % 40 / 10}s"></i>`).join("");
    return `
    <article class="sh w cw w-nb" data-world="nashama">
      <header class="nb-hero" data-cp="hero">
        <div class="nb-stands" aria-hidden="true"></div>
        <div class="nb-flash" aria-hidden="true">${crowd}</div>
        <div class="nb-flood l" aria-hidden="true"><b></b></div><div class="nb-flood r" aria-hidden="true"><b></b></div>
        <div class="nb-conf" aria-hidden="true">${conf}</div>
        <svg class="nb-arc" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 470C230 60 620 -20 890 150"/></svg>
        <span class="nb-fly" aria-hidden="true">${img("nb-ball.webp")}</span>
        <div class="nb-hc">
          <p class="nb-by" data-w="up">${img("rm-lk1.webp", "", "Hamada")}</p>
          <div data-w="zoom">${word("big")}</div>
          <h2 id="sheet-t" class="sr-only">${esc(tv(c.name))}</h2>
          <p class="nb-wc" data-w="up">${L("World Cup", "كأس العالم")} <b dir="ltr">${esc(c.year || "")}</b></p>
        </div>
        ${led()}
      </header>

      <section class="nb-sec nb-sl">
        ${head(L("The slogan", "السلوغن"))}
        <div class="nb-two">
          ${draft(512, 287, pic("nb-s0.webp", 900, 287, 512), team, [1, 187, 210, 258, 407, 451, 470, 498], [1, 14, 57, 224, 242, 286], [["t", 1, 498, "10x", -68], ["t", 258, 407, "3x", -20], ["b", 1, 210, "4x"], ["b", 210, 451, "5x"], ["b", 451, 498, "1x"], ["l", 14, 286, "5.5x"], ["r", 57, 224, "3.5x"]])}
          ${draft(900, 456, pic("nb-s1.webp", 900, 456), L("Al Nashama box, enough for everyone", "بوكس النشامى بكفي الكل"), [1, 95, 210, 378, 446, 498, 554, 784, 814, 899], [1, 14, 102, 190, 286, 301, 424, 455], [["t", 1, 498, "10x"], ["t", 498, 554, "1x"], ["t", 554, 899, "7x"], ["b", 95, 378, "5.5x"], ["b", 378, 446, "1.5x"], ["b", 446, 814, "7.5x"], ["l", 14, 286, "5.5x"], ["r", 301, 455, "3x"]], "wide")}
        </div>
      </section>

      ${ph("shoot-fans.jpg", "3/2", "full", "up")}

      <section class="nb-fold" data-cp="fold">
        <div class="nb-stage">
          <div class="nb-cap">${head(L("From one flat sheet to the box", "من الداي كات لبوكس كامل"))}
            <ol class="nb-steps"><li>${L("<b>The die-cut</b>Solid lines are cut, dashed lines are folded.", "<b>الداي كات</b>الخط المتصل قص، والخط المتقطع طي.")}</li><li>${L("<b>The fold</b>The pattern wraps the sides, the logo stays on the front.", "<b>الطي</b>النقشة بتلف على الجوانب، واللوغو بضل على الواجهة.")}</li><li>${L("<b>The box</b>Al Nashama and the crest on the lid.", "<b>البوكس</b>النشامى والشعار على الغطا.")}</li></ol>
          </div>
          <div class="nb-3d" role="img" aria-label="${L("The die-cut sheet folds into the Al Nashama box", "ورقة الداي كات بتنطوي وبتصير بوكس النشامى")}"><div class="nb-shadow"></div><div class="nb-spin">${box3d}
            <span class="dmn dw" dir="ltr"><em>59 cm</em></span><span class="dmn dh" dir="ltr"><em>75.5 cm</em></span></div></div>
        </div>
      </section>

      <section class="nb-sec nb-shoot">
        ${head(L("The photoshoot", "جلسة التصوير"))}
        <div class="nb-sg">${ph("shoot-ball.jpg", "4/5", "a")}${ph("shoot-fan-box.jpg", "2/3", "b")}${ph("shoot-open-box.jpg", "4/5", "c")}</div>
      </section>

      <section class="nb-sec nb-road">
        ${head(L("Billboards", "البيلبورد"))}
        ${out.map((p, i) => `<figure class="nb-bb ${i % 2 ? "r" : "l"}" data-w="up">${fit(h, p, "4/3")}</figure>`).join("")}
      </section>

      <section class="nb-sec nb-ig">
        ${head(L("Social media", "سوشيال ميديا"))}
        <div class="hg-posts">${posts.map((p, i) => igPost(h, p, i)).join("")}</div>
        <div class="hg-stories" style="--n:${Math.min(4, st.length)}">${st.map((p, i) => igStory(h, p, i, st.length)).join("")}</div>
      </section>

      <footer class="nb-end">${img("rm-lk1.webp", "lg", "Hamada")}<div data-w="up">${img("nb-team.webp", "", L("The Nashama players celebrating, drawn in one line", "رسمة لاعبين النشامى وهم بيحتفلوا"))}</div><span role="img" aria-label="${L("We are all with Al Nashama", "كلنا مع النشامى")}"></span></footer>
      <div class="nb-score" aria-hidden="true"><div dir="ltr"><b data-min>0'</b><span class="trk"><i>${img("nb-ball.webp")}</i></span><b>90'</b></div></div>
    </article>`;
  };

  /* ======================== FROM IFTAR TO SUHOOR ======================== */
  const lampArt = (a, g, l) => `<circle cx="75" cy="12" r="11" fill="none" stroke="${a}" stroke-width="6"/><path d="M75 22c8 22 38 26 44 52H31c6-26 36-30 44-52z" fill="${a}"/><path d="M32 86h86l10 46-18 56H40l-18-56z" fill="${g}"/><path d="M54 86h42l8 46-10 56H56l-10-56z" fill="${l}"/><path d="M24 72h102a7 7 0 0 1 0 14H24a7 7 0 0 1 0-14zM40 186h70a6.500 6.500 0 0 1 0 13H40a6.500 6.500 0 0 1 0-13zM52 199h46l-9 17H61z" fill="${a}"/>`;
  const lamp = (len, a, g, l, x, i) => `<span class="rm-l2" style="--len:${len};--l:${x};--i:${i};--c:${a}"><svg viewBox="0 0 150 218" aria-hidden="true">${lampArt(a, g, l)}</svg></span>`;
  // the sleeve on the photo, as corner points: left edge, right edge (in the picture's own pixels, 994 × 730)
  const SLV = [{ l: [[159, 33], [272, 424], [271, 506]], r: [[352, 10], [474, 382], [472, 482]] }, { l: [[657, 139], [594, 612]], r: [[847, 156], [800, 618]] }];
  const ramadan = (c, h) => {
    const head = (title) => `<header class="rm-h" data-w="up"><h3>${title}</h3></header>`;
    const posts = items(c, "posts"), out = items(c, "outdoor"), scr = items(c, "screens"), pal = c.palette || [];
    const name = L("From Iftar to Suhoor, all made by us", "كله من عنا، من الفطور للسحور");
    const band = `<div class="rm-band" aria-hidden="true"></div>`;
    return `
    <article class="sh w cw w-rm" data-world="ramadan">
      <header class="rm-hero">
        <div class="rm-stg"><picture><source media="(max-aspect-ratio:3/5)" srcset="${D}rm-hero3-m.webp">${img("rm-hero3.webp", "", L("A family around the iftar table with the Hamada box", "عيلة على سفرة الفطور مع بوكس حماده"))}</picture></div>
        <div class="rm-tx">${img("rm-lk1.webp", "lg", "Hamada")}${img("rm-lk4.webp", "sg", name)}<p class="rm-meta">${L("Ramadan campaign", "حملة رمضان")} <b dir="ltr">${esc(c.year || "")}</b></p></div>
        <h2 id="sheet-t" class="sr-only">${esc(tv(c.name))}</h2>
      </header>

      <section class="rm-sec rm-name">
        ${head(L("The slogan", "السلوغن"))}
        ${draft(500, 678, pic("rm-lk6.webp", 500, 678), name, [2, 13.5, 201, 218, 310.5, 327.5, 484.5, 489], [1.5, 24.5, 81, 133, 292, 298, 433.5, 473, 631, 672], [["t", 13.5, 201, "4x"], ["t", 218, 310.5, "2x"], ["t", 327.5, 484.5, "3x"], ["b", 2, 489, "10x"], ["l", 1.5, 672, "14x"], ["r", 133, 292, "3.5x"], ["r", 298, 433.5, "3x"], ["r", 473, 631, "3x"]], "tall")}
        <div class="rm-vs">
          <figure class="rm-v r" data-w="up">${img("rm-lk5.webp", "", L("The name on Hamada red", "الاسم على الأحمر"))}</figure>
          <figure class="rm-v s" data-w="up">${img("rm-lk4.webp", "", L("The name on sand", "الاسم على الرملي"))}</figure>
        </div>
        ${pal.length ? `<div class="rm-pal" data-w="up">${pal.map((p) => `<button type="button" data-hex="${esc(p.hex)}" style="--c:${esc(p.hex)}" title="${L("Copy the colour code", "انسخ كود اللون")}"><b>${esc(tv(p.name))}</b><span dir="ltr">${esc(p.hex)}</span></button>`).join("")}</div>` : ""}
      </section>
      ${band}

      <section class="rm-sec rm-boards">
        ${head(L("Billboards", "البيلبورد"))}
        <div class="rm-bg">${out.map((p, i) => `<figure data-w="up">${fit(h, p, "1600/1240")}</figure>`).join("")}</div>
        ${scr.map((p) => `<figure class="rm-tot" data-w="up">${fit(h, p, "1900/1240")}</figure>`).join("")}
      </section>

      <section class="rm-wrap" data-cp="wrap">
        <div class="rm-ws">
          ${head(L("Kibbeh & sambousak packaging", "باكج الكبة والسمبوسك"))}
          <div class="rm-wg">
            ${[["k", L("Kibbeh label", "ليبل الكبة")], ["s", L("Sambousak label", "ليبل السمبوسك")]].map(([k, t]) => `<figure class="rm-fl ${k}">${img(`rm-flat-${k}.webp`, "", t)}<span class="v" dir="ltr"><em>65 cm</em></span><span class="h" dir="ltr"><em>8.5 cm</em></span></figure>`).join("")}
            <div class="rm-wp" role="img" aria-label="${L("The label wraps around the kibbeh and sambousak containers", "الليبل بيلف على علب الكبة والسمبوسك")}">${img("rm-open3.webp", "base")}<b class="shd"><i></i></b><b class="shd"><i></i></b>${img("rm-packs3.webp", "ov")}${img("rm-packs3.webp", "ov")}<i class="roll"></i><i class="roll"></i></div>
          </div>
        </div>
      </section>

      <section class="rm-menu" data-cp="menu">
        <div class="rm-mstage">
          ${head(L("The menu", "المنيو"))}
          <div class="rm-book" dir="ltr" role="img" aria-label="${L("The Ramadan menu opens from its cover", "منيو رمضان بينفتح من الغلاف")}"><div class="pg in-l"></div><div class="pf"><div class="pg cover"></div><div class="pg in-r"></div></div></div>
        </div>
      </section>

      <section class="rm-sec rm-soc">
        ${head(L("Social media", "سوشيال ميديا"))}
        <div class="hg-posts two">${posts.map((p, i) => igPost(h, p, i)).join("")}</div>
      </section>

      <footer class="rm-end">
        <div class="rm-ls" aria-hidden="true">${lamp(30, "#f3d2a1", "#759518", "#fff3d6", 6, 0)}${lamp(52, "#eadbbf", "#f3d2a1", "#fff3d6", 14, 1)}${lamp(18, "#f3d2a1", "#fff3d6", "#759518", 22, 2)}${lamp(22, "#f3d2a1", "#fff3d6", "#759518", 78, 3)}${lamp(46, "#eadbbf", "#759518", "#fff3d6", 86, 4)}${lamp(28, "#f3d2a1", "#f3d2a1", "#fff3d6", 94, 5)}</div>
        <div class="rm-endlk" data-w="zoom">${img("rm-lk5.webp", "", name)}</div>
        ${img("rm-lk1.webp", "rm-elg", "Hamada")}
      </footer>
    </article>`;
  };

  /* ============================== movement ============================== */
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const seg = (p, a, b) => { const x = cl((p - a) / (b - a)); return x * x * (3 - 2 * x); };
  const mount = (scroller, reduce) => {
    const root = scroller.querySelector(".cw"); if (!root) return;
    const $ = (s) => root.querySelector(s);
    const fold = $(".nb-fold"), hero = $(".nb-hero"), min = $("[data-min]"), score = $(".nb-score"), foot = $(".nb-end"), wrap = $(".rm-wrap"), base = $(".rm-wp .base"), ovs = root.querySelectorAll(".rm-wp .ov"), shd = root.querySelectorAll(".rm-wp .shd i"), rolls = root.querySelectorAll(".rm-wp .roll"), menu = $(".rm-menu"), steps = fold ? [...fold.querySelectorAll(".nb-steps li")] : [];
    const moving = hero ? hero.querySelectorAll(".nb-fly, .nb-hc") : []; let lastP;
    const prog = (el, H) => { const r = el.getBoundingClientRect(), t = scroller.getBoundingClientRect().top; return cl((t - r.top) / Math.max(1, r.height - H)); };
    const draw = () => {
      if (!root.isConnected) return end();
      const H = scroller.clientHeight, max = scroller.scrollHeight - H, g = cl(scroller.scrollTop / Math.max(1, max));
      if (score) score.style.setProperty("--g", g.toFixed(4));
      if (min) { min.textContent = `${Math.round(g * 90)}'`; score.classList.toggle("on", g > 0.015 && foot.getBoundingClientRect().top > innerHeight * 0.97); }
      if (hero && scroller.scrollTop < H * 1.4) { const p = cl(scroller.scrollTop / H).toFixed(4); if (p !== lastP) { lastP = p; moving.forEach((e) => e.style.setProperty("--p", p)); } }
      if (fold) {
        const p = reduce ? 1 : prog(fold, H);
        fold.style.setProperty("--d", (1 - seg(p, 0.05, 0.16)).toFixed(3)); fold.style.setProperty("--f", seg(p, 0.1, 0.6).toFixed(4)); fold.style.setProperty("--r", seg(p, 0.34, 0.82).toFixed(4));
        const k = p < 0.12 ? 0 : p < 0.58 ? 1 : 2; steps.forEach((s, i) => s.classList.toggle("on", i === k));
      }
      if (wrap) { // each sleeve unrolls from the back edge to the front of its container
        const p = reduce ? 1 : prog(wrap, H), k = ovs[0].parentNode.clientWidth / 994;
        SLV.forEach((s, i) => {
          const t = 0.24 + 0.76 * seg(p, 0.04 + i * 0.2, 0.5 + i * 0.22), at = (line) => { const n = line.length - 1, len = line.slice(1).map((q, j) => Math.hypot(q[0] - line[j][0], q[1] - line[j][1])), sum = len.reduce((a, b) => a + b, 0); let d = t * sum, j = 0; while (j < n - 1 && d > len[j]) d -= len[j++]; const f = Math.min(1, d / len[j]); return [[line[j][0] + (line[j + 1][0] - line[j][0]) * f, line[j][1] + (line[j + 1][1] - line[j][1]) * f], line.slice(0, j + 1)]; };
          const [a, la] = at(s.l), [b, lb] = at(s.r), pt = ([x, y]) => `${(x / 9.94).toFixed(2)}% ${(y / 7.3).toFixed(2)}%`;
          const cp = `polygon(${[...la, a, b, ...lb.slice().reverse()].map(pt).join(",")})`; ovs[i].style.clipPath = cp; shd[i].style.clipPath = cp;
          const r = rolls[i], w = Math.hypot(b[0] - a[0], b[1] - a[1]), h = 46 - 32 * t;
          r.style.cssText = `width:${(w + 6) * k}px;height:${h * k}px;opacity:${t >= 0.97 || !base.complete ? 0 : 1};transform:translate(${(a[0] - 3) * k}px,${(a[1] - h / 2) * k}px) rotate(${Math.atan2(b[1] - a[1], b[0] - a[0])}rad);transform-origin:${3 * k}px 50%;--turn:${(-t * 260).toFixed(0)}px`;
        });
        wrap.style.setProperty("--w", seg(p, 0.02, 0.8).toFixed(3));
      }
      if (menu) menu.style.setProperty("--o", (reduce ? 1 : seg(prog(menu, H), 0.08, 0.78)).toFixed(4));
    };
    let q = false;
    const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; draw(); }); } };
    const end = () => { scroller.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
    scroller.addEventListener("scroll", ask, { passive: true }); window.addEventListener("resize", ask); if (base) base.addEventListener("load", ask); draw();
  };
  window.MMCamps = { nashama, ramadan, mount };
})();
