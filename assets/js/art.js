/* ==========================================================================
   SAMPLE ARTWORK — illustrated SVG mockups for fictional sample brands.
   They exist so you can see how real work will be presented.
   Any item in content.js that has a `src` (your real image) is shown
   instead of its `art`. Delete this file once everything is real.
   Usage: ART.render("hayl.cover")
   ========================================================================== */
(function () {
  let N = 0;
  const uid = (p = "g") => `${p}${++N}`;
  const F = {
    d: "Manrope, Helvetica, sans-serif",
    s: "Cormorant Garamond, Georgia, serif",
    k: "Reem Kufi, sans-serif",
  };

  /* ---------- primitives ---------- */
  const stops = (arr) => arr.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("");
  const lin = (id, x1, y1, x2, y2, s) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(s)}</linearGradient>`;
  const rad = (id, s, cx = 0.5, cy = 0.5, r = 0.5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(s)}</radialGradient>`;
  const defs = (x) => `<defs>${x}</defs>`;
  const T = (x, y, size, str, { f = "d", w = 500, fill = "#000", ls = 0, a = "middle", op = 1, style = "", extra = "" } = {}) =>
    `<text x="${x}" y="${y}" font-family="${F[f]}" font-size="${size}" font-weight="${w}" fill="${fill}" letter-spacing="${ls}" text-anchor="${a}" opacity="${op}"${f === "s" ? ' font-style="italic"' : ""}${style ? ` style="${style}"` : ""} ${extra}>${str}</text>`;
  const shadow = (cx, cy, rx, ry, o = 0.35) => { const g = uid("sh"); return defs(rad(g, [[0, "#000", o], [1, "#000", 0]])) + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${g})"/>`; };
  const bg = (w, h, s, dir = [0, 0, 0, 1]) => { const g = uid("bg"); return defs(lin(g, ...dir, s)) + `<rect width="${w}" height="${h}" fill="url(#${g})"/>`; };
  const glow = (cx, cy, r, c, o = 0.5) => { const g = uid("gl"); return defs(rad(g, [[0, c, o], [1, c, 0]])) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g})"/>`; };
  const sideShade = (x, y, w, h, rx = 0, k = 1) => { const g = uid("ss"); return defs(lin(g, 0, 0, 1, 0, [[0, "#000", 0.32 * k], [0.18, "#000", 0.06 * k], [0.4, "#fff", 0.14 * k], [0.62, "#fff", 0.02], [1, "#000", 0.38 * k]])) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${g})"/>`; };
  const svg = (w, h, body, { anim = false, label = "" } = {}) =>
    `<svg class="art${anim ? " art-anim" : ""}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const nest = (x, y, w, h, vw, vh, body) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;

  const ART = {};

  /* ======================================================================
     HAYL COFFEE ROASTERS
     ====================================================================== */
  const H = { cream: "#ece3d3", esp: "#2a1d17", cop: "#b07a4a", sand: "#dccdb5" };
  const haylMark = (x, y, s, c, sw = 4) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-34 52 V-6 A34 34 0 0 1 34 -6 V52 Z"/><path d="M0 -24 C 17 0 17 22 0 42 C -17 22 -17 0 0 -24 Z"/><path d="M0 -12 V30"/></g>`;

  function pouch(x, y, w, h, col, label) {
    const g = uid("pc");
    const d = `M${x} ${y + 24} Q${x} ${y} ${x + 24} ${y} H${x + w - 24} Q${x + w} ${y} ${x + w} ${y + 24} L${x + w + 10} ${y + h - 28} Q${x + w + 12} ${y + h} ${x + w - 16} ${y + h} H${x + 16} Q${x - 12} ${y + h} ${x - 10} ${y + h - 28} Z`;
    let crimp = "";
    for (let i = 0; i < 9; i++) crimp += `<line x1="${x + 6}" x2="${x + w - 6}" y1="${y + 12 + i * 4}" y2="${y + 12 + i * 4}" stroke="#fff" stroke-opacity=".07"/>`;
    return `${defs(`<clipPath id="${g}"><path d="${d}"/></clipPath>`)}
      <path d="${d}" fill="${col}"/>
      <g clip-path="url(#${g})">${crimp}${label}${sideShade(x - 12, y, w + 24, h, 0, 1)}
        <path d="M${x - 10} ${y + h - 46} Q${x + w / 2} ${y + h - 70} ${x + w + 10} ${y + h - 46}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="2"/></g>
      <circle cx="${x + w / 2}" cy="${y + 64}" r="9" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`;
  }
  function cup(cx, top, wt, wb, h, body, sleeve, sleeveInner = "", lid = H.esp) {
    const g = uid("cp");
    const at = (t) => wt + (wb - wt) * t;
    const d = `M${cx - wt / 2} ${top} L${cx + wt / 2} ${top} L${cx + wb / 2} ${top + h - 10} Q${cx + wb / 2} ${top + h} ${cx + wb / 2 - 12} ${top + h} L${cx - wb / 2 + 12} ${top + h} Q${cx - wb / 2} ${top + h} ${cx - wb / 2} ${top + h - 10} Z`;
    const s1 = top + h * 0.34, s2 = top + h * 0.64, w1 = at(0.34), w2 = at(0.64);
    return `${defs(`<clipPath id="${g}"><path d="${d}"/></clipPath>`)}
      <path d="${d}" fill="${body}"/>
      <g clip-path="url(#${g})">
        <path d="M${cx - w1 / 2} ${s1} L${cx + w1 / 2} ${s1} L${cx + w2 / 2} ${s2} L${cx - w2 / 2} ${s2} Z" fill="${sleeve}"/>
        ${sleeveInner.replace(/\{cy\}/g, (s1 + s2) / 2)}
        ${sideShade(cx - wt / 2, top, wt, h, 0, 0.9)}
      </g>
      <rect x="${cx - wt / 2 - 10}" y="${top - 20}" width="${wt + 20}" height="24" rx="10" fill="${lid}"/>
      <path d="M${cx - wt / 2 + 6} ${top - 20} Q${cx} ${top - 58} ${cx + wt / 2 - 6} ${top - 20} Z" fill="${lid}"/>
      ${sideShade(cx - wt / 2 - 10, top - 44, wt + 20, 48, 10, 0.8)}`;
  }
  const card = (x, y, w, h, rot, fill, inner) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
      <rect x="${x + 8}" y="${y + 14}" width="${w}" height="${h}" rx="8" fill="#000" opacity=".22"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}"/>${inner}</g>`;
  const haylFrontLabel = (cx, y0, s = 1) =>
    haylMark(cx, y0 + 150 * s, 1.15 * s, H.cream) +
    T(cx, y0 + 270 * s, 40 * s, "HAYL", { fill: H.cream, ls: 15 * s }) +
    T(cx, y0 + 312 * s, 26 * s, "هيل", { f: "k", w: 600, fill: H.cream, op: 0.85 }) +
    T(cx, y0 + 372 * s, 13 * s, "SINGLE ORIGIN — ETHIOPIA", { fill: H.cop, ls: 3 * s, w: 600 }) +
    T(cx, y0 + 420 * s, 12 * s, "250 G · WHOLE BEAN", { fill: H.cream, ls: 2 * s, op: 0.6 });
  const pod = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -22 C 14 -4 14 14 0 26 C -14 14 -14 -4 0 -22 Z" fill="#9a6a3e"/><path d="M0 -14 V18" stroke="#6e4524" stroke-width="2"/></g>`;

  ART["hayl.cover"] = () => svg(1600, 1000, `
    ${bg(1600, 1000, [[0, "#f1e9dc"], [1, "#e0d1b9"]])}
    <rect y="700" width="1600" height="300" fill="#d5c2a4" opacity=".5"/>
    ${haylMark(1240, 300, 6, H.cop, 2)}
    ${shadow(600, 742, 240, 30, 0.4)}
    ${pouch(440, 250, 320, 480, H.esp, haylFrontLabel(600, 260, 0.95))}
    ${shadow(1010, 748, 175, 24, 0.32)}
    ${cup(1010, 370, 250, 186, 370, "#f6efe4", H.esp, haylMark(1010, "{cy}", 0.55, H.cream, 5))}
    ${card(150, 790, 300, 172, -9, H.cream, haylMark(300, 868, 0.7, H.esp, 5))}
    ${card(250, 820, 300, 172, 6, H.esp, T(400, 915, 26, "HAYL", { fill: H.cream, ls: 10 }))}
    ${pod(1250, 738, 30)}${pod(1292, 760, -20)}${pod(1215, 772, 70, 0.9)}
  `, { label: "Hayl — packaging and cup" });

  ART["hayl.logo"] = () => svg(1600, 1000, `
    <rect width="1600" height="1000" fill="${H.esp}"/>
    <g fill="none" stroke="${H.cop}" stroke-opacity=".22" stroke-width="1.5">
      <circle cx="800" cy="420" r="120"/><circle cx="800" cy="420" r="200"/><circle cx="800" cy="420" r="280"/>
      <line x1="300" y1="420" x2="1300" y2="420"/><line x1="800" y1="80" x2="800" y2="760"/>
      <line x1="698" y1="80" x2="698" y2="760" stroke-dasharray="6 8"/><line x1="902" y1="80" x2="902" y2="760" stroke-dasharray="6 8"/>
    </g>
    ${haylMark(800, 400, 3, H.cream, 4)}
    ${T(800, 690, 66, "HAYL", { fill: H.cream, ls: 26 })}
    ${T(800, 755, 38, "هيل", { f: "k", w: 600, fill: H.cop })}
    ${T(80, 96, 14, "PRIMARY MARK", { fill: H.cream, ls: 4, a: "start", op: 0.6 })}
    ${T(1520, 96, 14, "HAYL COFFEE ROASTERS — IDENTITY", { fill: H.cream, ls: 4, a: "end", op: 0.6 })}
  `, { label: "Hayl — logo construction" });

  ART["hayl.bag"] = () => svg(1000, 1250, `
    ${bg(1000, 1250, [[0, "#e7dccb"], [1, "#cdb895"]])}
    ${shadow(690, 830, 200, 26, 0.3)}
    <g transform="rotate(7 690 560)">${pouch(530, 310, 320, 500, H.cream, haylMark(690, 470, 1.1, H.esp) + T(690, 590, 38, "HAYL", { fill: H.esp, ls: 14 }) + T(690, 640, 13, "HOUSE BLEND", { fill: H.cop, ls: 3, w: 600 }))}</g>
    ${shadow(420, 1000, 240, 30, 0.42)}
    ${pouch(240, 380, 360, 600, H.esp, haylFrontLabel(420, 420, 1.12))}
  `, { label: "Hayl — coffee pouches" });

  ART["hayl.cup"] = () => svg(1000, 1250, `
    ${bg(1000, 1250, [[0, "#2f221b"], [1, "#160f0b"]])}
    ${glow(500, 760, 520, H.cop, 0.28)}
    <g fill="none" stroke="${H.cream}" stroke-opacity=".22" stroke-width="5" stroke-linecap="round">
      <path d="M380 330 q-30 -50 0 -100 t0 -100"/><path d="M440 320 q-30 -50 0 -100 t0 -100"/><path d="M500 330 q-30 -50 0 -100 t0 -100"/></g>
    ${shadow(440, 932, 190, 26, 0.6)}
    ${cup(440, 470, 290, 216, 450, "#f4ece0", H.cop, haylMark(440, "{cy}", 0.65, H.esp, 5))}
    ${shadow(760, 932, 120, 18, 0.6)}
    ${cup(760, 740, 170, 132, 190, H.cream, H.esp, T(760, "{cy}", 16, "HAYL", { fill: H.cream, ls: 5, extra: 'dominant-baseline="middle"' }), H.esp)}
  `, { label: "Hayl — cups" });

  ART["hayl.cards"] = () => {
    const front = (x, y, rot) => card(x, y, 420, 240, rot, H.esp, haylMark(x + 110, y + 120, 0.95, H.cream, 4) + T(x + 290, y + 128, 34, "HAYL", { fill: H.cream, ls: 12 }) + T(x + 290, y + 166, 20, "هيل", { f: "k", fill: H.cop }));
    const back = (x, y, rot) => card(x, y, 420, 240, rot, H.cream,
      T(x + 36, y + 70, 26, "Head Roaster", { f: "s", fill: H.esp, a: "start", w: 500 }) +
      T(x + 36, y + 170, 13, "AMMAN — JORDAN", { fill: H.esp, a: "start", ls: 3, op: 0.7 }) +
      T(x + 36, y + 196, 13, "@HAYL.ROASTERS", { fill: H.cop, a: "start", ls: 3, w: 600 }) + haylMark(x + 370, y + 70, 0.45, H.esp, 5));
    return svg(1600, 1000, `${bg(1600, 1000, [[0, "#dcccb2"], [1, "#c9b393"]])}
      ${front(240, 190, -12)}${back(720, 150, 8)}${back(400, 540, 4)}${front(900, 520, -6)}`, { label: "Hayl — business cards" });
  };

  ART["hayl.pattern"] = () => {
    const p = uid("pt");
    return svg(1600, 1000, `${defs(`<pattern id="${p}" width="120" height="120" patternUnits="userSpaceOnUse">
        <path d="M60 28 C 74 46 74 64 60 82 C 46 64 46 46 60 28 Z" fill="none" stroke="${H.cop}" stroke-width="2.5"/>
        <path d="M0 100 C 14 112 14 120 0 132" fill="none" stroke="${H.cop}" stroke-width="2.5"/>
        <path d="M120 100 C 106 112 106 120 120 132" fill="none" stroke="${H.cop}" stroke-width="2.5"/></pattern>`)}
      <rect width="1600" height="1000" fill="${H.esp}"/><rect width="1600" height="1000" fill="url(#${p})" opacity=".55"/>
      <circle cx="800" cy="500" r="190" fill="${H.cream}"/>
      ${haylMark(800, 470, 1.6, H.esp, 4)}${T(800, 600, 22, "SPECIALTY COFFEE", { fill: H.esp, ls: 6, w: 600 })}`, { label: "Hayl — brand pattern" });
  };

  ART["hayl.post"] = () => svg(1000, 1000, `
    ${bg(1000, 1000, [[0, "#2f221b"], [1, "#150e0a"]])}${glow(500, 640, 420, H.cop, 0.3)}
    ${T(500, 170, 88, "Slow mornings", { f: "s", w: 400, fill: H.cream })}
    ${T(500, 230, 20, "START WITH HAYL", { fill: H.cop, ls: 8, w: 600 })}
    ${shadow(500, 900, 170, 22, 0.6)}
    ${cup(500, 470, 270, 204, 430, "#f4ece0", H.cop, haylMark(500, "{cy}", 0.62, H.esp, 5))}
  `, { label: "Hayl — social post" });

  /* ======================================================================
     SAMRA CHOCOLATE
     ====================================================================== */
  const S = { cacao: "#3b211b", cream: "#f2e6d8", terra: "#b8613e", gold: "#c9a36a", dark: "#22120e" };
  function bar(x, y, w, h, col, flavor, rot = 0, { ink = S.cream, band = S.cream, bandInk = S.cacao } = {}) {
    const pat = uid("sp"), fo = uid("fo"), cl = uid("bc"), g = uid("bs");
    return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
      ${defs(`<pattern id="${pat}" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M0 56 A28 28 0 0 1 56 56 M14 56 A14 14 0 0 1 42 56" fill="none" stroke="${ink}" stroke-width="2"/></pattern>
        ${lin(fo, 0, 0, 1, 1, [[0, "#e6d3a8"], [0.5, S.gold], [1, "#8c6a3a"]])}${lin(g, 0, 0, 0, 1, [[0, "#fff", 0.16], [0.3, "#fff", 0], [1, "#000", 0.25]])}<clipPath id="${cl}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath>`)}
      <rect x="${x + 12}" y="${y + 22}" width="${w}" height="${h}" rx="8" fill="#000" opacity=".25"/>
      <g clip-path="url(#${cl})">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${pat})" opacity=".28"/>
        <rect x="${x}" y="${y}" width="${w * 0.12}" height="${h}" fill="url(#${fo})"/>
        ${[0.2, 0.45, 0.7].map((t) => `<path d="M${x + 6} ${y + h * t} l${w * 0.04} 8 l${w * 0.05} -6" stroke="#fff" stroke-opacity=".35" fill="none"/>`).join("")}
        <rect x="${x + w * 0.34}" y="${y}" width="${w * 0.4}" height="${h}" fill="${band}"/>
        ${T(x + w * 0.54, y + h * 0.42, h * 0.22, "Samra", { f: "s", w: 500, fill: S.terra === col ? S.cacao : S.terra })}
        ${T(x + w * 0.54, y + h * 0.6, h * 0.1, "سمراء", { f: "k", w: 600, fill: bandInk })}
        ${T(x + w * 0.54, y + h * 0.8, h * 0.05, flavor, { fill: bandInk, ls: h * 0.012, w: 700 })}
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>
      </g></g>`;
  }
  const square = (x, y, s, rot) => `<g transform="rotate(${rot} ${x} ${y})"><rect x="${x - s / 2 + 6}" y="${y - s / 2 + 10}" width="${s}" height="${s}" rx="8" fill="#000" opacity=".25"/><rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="8" fill="#4a2a20"/><rect x="${x - s / 2 + 10}" y="${y - s / 2 + 10}" width="${s - 20}" height="${s - 20}" rx="5" fill="none" stroke="#2a1510" stroke-width="3"/><rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s / 3}" rx="8" fill="#fff" opacity=".07"/></g>`;

  ART["samra.cover"] = () => svg(1600, 1000, `
    ${bg(1600, 1000, [[0, "#f3e8da"], [1, "#e3cfb8"]])}
    ${T(1540, 940, 300, "سمراء", { f: "k", w: 700, fill: S.cacao, op: 0.05, a: "end" })}
    ${bar(260, 300, 640, 290, S.cacao, "DARK 72%", -14)}
    ${bar(520, 420, 640, 290, S.terra, "DATE & SESAME", -4, { ink: S.cream })}
    ${bar(760, 540, 640, 290, "#ead9c5", "ORANGE BLOSSOM", 8, { ink: S.cacao, band: S.cacao, bandInk: S.cream })}
    ${square(1430, 280, 110, 18)}${square(1340, 180, 90, -12)}
  `, { label: "Samra — chocolate bars" });

  ART["samra.box"] = () => {
    let pr = "";
    const g = uid("pr");
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const cx = 440 + c * 144, cy = 300 + r * 142;
      pr += `<circle cx="${cx + 4}" cy="${cy + 8}" r="54" fill="#000" opacity=".35"/><circle cx="${cx}" cy="${cy}" r="54" fill="url(#${g})"/>
        <ellipse cx="${cx - 16}" cy="${cy - 20}" rx="18" ry="10" fill="#fff" opacity=".12"/>
        ${(r + c) % 3 === 0 ? `<path d="M${cx - 34} ${cy - 6} q12 -14 24 0 t24 0 t24 0" fill="none" stroke="${S.gold}" stroke-width="4" stroke-linecap="round"/>` : (r + c) % 3 === 1 ? `<circle cx="${cx}" cy="${cy}" r="10" fill="${S.cream}" opacity=".85"/>` : `<path d="M${cx - 20} ${cy + 18} L${cx + 20} ${cy - 18}" stroke="${S.terra}" stroke-width="6" stroke-linecap="round"/>`}`;
    }
    return svg(1600, 1000, `${defs(rad(g, [[0, "#6d3d2b"], [0.7, "#3a1f16"], [1, "#24120c"]], 0.38, 0.35, 0.7))}
      ${bg(1600, 1000, [[0, "#e9dccb"], [1, "#d6c0a3"]])}
      <rect x="350" y="200" width="920" height="650" rx="16" fill="#000" opacity=".25" transform="translate(16 24)"/>
      <rect x="330" y="180" width="940" height="640" rx="16" fill="${S.cacao}"/>
      <rect x="356" y="206" width="888" height="588" rx="10" fill="${S.dark}"/>${pr}
      <rect x="1180" y="180" width="26" height="640" fill="${S.gold}" opacity=".9"/>
      ${card(120, 690, 300, 180, -8, S.cream, T(270, 775, 52, "Samra", { f: "s", w: 500, fill: S.terra }) + T(270, 815, 12, "SELECTION OF 24", { fill: S.cacao, ls: 3, w: 700 }))}
    `, { label: "Samra — praline box" });
  };

  ART["samra.bars"] = () => svg(1000, 1250, `
    ${bg(1000, 1250, [[0, "#3a2019"], [1, "#160b08"]])}
    ${glow(500, 640, 520, S.terra, 0.25)}
    ${shadow(500, 1060, 400, 34, 0.6)}
    <g transform="rotate(-90 260 700)">${bar(-80, 580, 680, 250, "#ead9c5", "ORANGE BLOSSOM", 0, { ink: S.cacao, band: S.cacao, bandInk: S.cream })}</g>
    <g transform="rotate(-90 500 680)">${bar(160, 555, 680, 250, S.terra, "DATE & SESAME", 0)}</g>
    <g transform="rotate(-90 740 700)">${bar(400, 580, 680, 250, "#5a3328", "DARK 72%", 0)}</g>
  `, { label: "Samra — flavour range" });

  ART["samra.pattern"] = () => {
    const row = (y, col, fl, ink, band, bandInk) => `${T(150, y + 108, 13, fl, { fill: S.cacao, a: "start", ls: 3, w: 700, op: 0.7 })}
      ${bar(400, y, 1060, 200, col, fl, 0, { ink, band, bandInk })}
      <line x1="${400 + 1060 * 0.34}" x2="${400 + 1060 * 0.34}" y1="${y - 14}" y2="${y + 214}" stroke="${S.cacao}" stroke-dasharray="6 6" opacity=".35"/>
      <line x1="${400 + 1060 * 0.74}" x2="${400 + 1060 * 0.74}" y1="${y - 14}" y2="${y + 214}" stroke="${S.cacao}" stroke-dasharray="6 6" opacity=".35"/>`;
    return svg(1600, 1000, `${bg(1600, 1000, [[0, "#ece0cf"], [1, "#e0ccb2"]])}
      ${T(150, 110, 14, "WRAPPER SYSTEM — 3 FLAVOURS", { fill: S.cacao, a: "start", ls: 4, w: 700 })}
      ${row(170, S.cacao, "01 / DARK 72%", S.cream, S.cream, S.cacao)}${row(430, S.terra, "02 / DATE & SESAME", S.cream, S.cream, S.cacao)}${row(690, "#ead9c5", "03 / ORANGE BLOSSOM", S.cacao, S.cacao, S.cream)}`, { label: "Samra — wrapper system" });
  };

  /* ======================================================================
     LUNE SKIN
     ====================================================================== */
  const L = { lilac: "#e4dcef", plum: "#3b2b4b", white: "#faf8fc", lav: "#b9a6d8", deep: "#221a2c" };
  const crescent = (cx, cy, r, c, op = 1) => `<path d="M${cx} ${cy - r} A${r} ${r} 0 1 0 ${cx} ${cy + r} A${r * 1.2} ${r * 1.2} 0 0 1 ${cx} ${cy - r} Z" fill="${c}" opacity="${op}"/>`;
  function dropper(cx, base, w, h, { label = true } = {}) {
    const g = uid("gl"), m = uid("mt");
    const bx = cx - w / 2, by = base - h * 0.66, bw = w, bh = h * 0.66;
    return `${defs(lin(g, 0, 0, 1, 0, [[0, "#cdbfe0"], [0.35, "#f7f3fb"], [0.6, "#e9e1f3"], [1, "#b7a6cf"]]) + lin(m, 0, 0, 1, 0, [[0, "#9c94a8"], [0.5, "#f1eef5"], [1, "#8a8296"]]))}
      <rect x="${cx - w * 0.17}" y="${base - h}" width="${w * 0.34}" height="${h * 0.27}" rx="${w * 0.1}" fill="${L.plum}"/>
      ${sideShade(cx - w * 0.17, base - h, w * 0.34, h * 0.27, w * 0.1, 0.8)}
      <rect x="${cx - w * 0.23}" y="${base - h * 0.74}" width="${w * 0.46}" height="${h * 0.09}" rx="4" fill="url(#${m})"/>
      <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${w * 0.14}" fill="url(#${g})"/>
      ${label ? `<rect x="${cx - w * 0.36}" y="${by + bh * 0.28}" width="${w * 0.72}" height="${bh * 0.46}" rx="6" fill="#fff" opacity=".8"/>
        ${crescent(cx, by + bh * 0.4, w * 0.06, L.plum)}
        ${T(cx, by + bh * 0.57, w * 0.15, "lune", { f: "s", w: 500, fill: L.plum })}
        ${T(cx, by + bh * 0.67, w * 0.045, "NIGHT SERUM", { fill: L.plum, ls: w * 0.012, w: 700 })}` : ""}
      <rect x="${bx + w * 0.12}" y="${by + 14}" width="${w * 0.06}" height="${bh - 40}" rx="4" fill="#fff" opacity=".55"/>`;
  }
  function jar(cx, base, w, h) {
    const g = uid("jr");
    return `${defs(lin(g, 0, 0, 1, 0, [[0, "#d9cfe6"], [0.4, "#fbfafd"], [1, "#c4b6d6"]]))}
      <rect x="${cx - w / 2}" y="${base - h * 0.68}" width="${w}" height="${h * 0.68}" rx="${w * 0.08}" fill="url(#${g})"/>
      <rect x="${cx - w / 2 - 6}" y="${base - h}" width="${w + 12}" height="${h * 0.34}" rx="${w * 0.06}" fill="${L.plum}"/>
      ${sideShade(cx - w / 2 - 6, base - h, w + 12, h * 0.34, w * 0.06, 0.8)}
      ${crescent(cx, base - h * 0.42, w * 0.05, L.plum)}${T(cx, base - h * 0.24, w * 0.14, "lune", { f: "s", w: 500, fill: L.plum })}`;
  }
  function tube(cx, base, w, h) {
    const g = uid("tb");
    return `${defs(lin(g, 0, 0, 1, 0, [[0, "#cbbcdc"], [0.45, "#f8f5fb"], [1, "#b9a8cf"]]))}
      <path d="M${cx - w / 2} ${base - h} L${cx + w / 2} ${base - h} L${cx + w * 0.32} ${base - h * 0.16} L${cx - w * 0.32} ${base - h * 0.16} Z" fill="url(#${g})"/>
      <rect x="${cx - w / 2 - 2}" y="${base - h - 10}" width="${w + 4}" height="16" rx="3" fill="#d7cce4"/>
      <rect x="${cx - w * 0.26}" y="${base - h * 0.16}" width="${w * 0.52}" height="${h * 0.16}" rx="8" fill="${L.plum}"/>
      ${T(cx, base - h * 0.55, w * 0.24, "lune", { f: "s", w: 500, fill: L.plum })}${T(cx, base - h * 0.45, w * 0.06, "DAY CREAM", { fill: L.plum, ls: 2, w: 700 })}`;
  }
  function phone(x, y, w, h, rot, screen) {
    const c = uid("ph"), sx = x + 12, sy = y + 12, sw = w - 24, sh = h - 24;
    return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
      ${defs(`<clipPath id="${c}"><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${w * 0.11}"/></clipPath>`)}
      <rect x="${x + 14}" y="${y + 26}" width="${w}" height="${h}" rx="${w * 0.14}" fill="#000" opacity=".3"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.14}" fill="#141018"/>
      <g clip-path="url(#${c})">${screen(sx, sy, sw, sh)}</g>
      <rect x="${x + w / 2 - w * 0.14}" y="${y + 22}" width="${w * 0.28}" height="${w * 0.07}" rx="${w * 0.035}" fill="#141018"/></g>`;
  }
  const story1 = (x, y, w, h) => (() => { const g = uid("st"); return defs(lin(g, 0, 0, 0, 1, [[0, L.lilac], [1, L.white]])) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>`; })() +
    T(x + w / 2, y + h * 0.2, w * 0.15, "Glow, quietly.", { f: "s", w: 400, fill: L.plum }) + shadow(x + w / 2, y + h * 0.84, w * 0.3, 12, 0.25) + dropper(x + w / 2, y + h * 0.84, w * 0.4, h * 0.52) +
    `<rect x="${x + w * 0.28}" y="${y + h * 0.9}" width="${w * 0.44}" height="${h * 0.05}" rx="${h * 0.025}" fill="${L.plum}"/>` + T(x + w / 2, y + h * 0.934, w * 0.045, "DISCOVER", { fill: L.white, ls: 3, w: 700 });
  const story2 = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${L.plum}"/>${crescent(x + w * 0.7, y + h * 0.3, w * 0.42, L.lav, 0.35)}
    ${T(x + w * 0.1, y + h * 0.56, w * 0.14, "Skin that", { f: "s", w: 400, fill: L.white, a: "start" })}${T(x + w * 0.1, y + h * 0.63, w * 0.14, "rests at night.", { f: "s", w: 400, fill: L.white, a: "start" })}
    ${T(x + w * 0.1, y + h * 0.86, w * 0.045, "NIGHT SERUM — 30 ML", { fill: L.lav, ls: 2, w: 700, a: "start" })}`;
  const story3 = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${L.lav}"/>
    ${glow(x + w / 2, y + h * 0.45, w * 0.5, "#fff", 0.6)}<circle cx="${x + w / 2}" cy="${y + h * 0.45}" r="${w * 0.22}" fill="#fff" opacity=".9"/>
    <circle cx="${x + w * 0.44}" cy="${y + h * 0.42}" r="${w * 0.05}" fill="#fff"/>
    ${T(x + w / 2, y + h * 0.75, w * 0.12, "a new ritual", { f: "s", w: 400, fill: L.plum })}${T(x + w / 2, y + h * 0.9, w * 0.05, "↑  SWIPE UP", { fill: L.plum, ls: 2, w: 700 })}`;
  const tile = (x, y, s, v) => {
    const c = uid("tl");
    const inner = [
      () => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${L.lilac}"/>${dropper(x + s / 2, y + s * 0.9, s * 0.3, s * 0.7, { label: false })}`,
      () => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${L.plum}"/>${T(x + s / 2, y + s * 0.6, s * 0.32, "rest.", { f: "s", w: 400, fill: L.white })}`,
      () => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${L.white}"/>${crescent(x + s / 2, y + s / 2, s * 0.26, L.plum)}`,
      () => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${L.lav}"/><circle cx="${x + s * 0.4}" cy="${y + s * 0.45}" r="${s * 0.2}" fill="#fff" opacity=".85"/><circle cx="${x + s * 0.68}" cy="${y + s * 0.66}" r="${s * 0.09}" fill="#fff" opacity=".7"/>`,
      () => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${L.lilac}"/>${T(x + s / 2, y + s * 0.47, s * 0.12, "Your skin", { f: "s", w: 400, fill: L.plum })}${T(x + s / 2, y + s * 0.6, s * 0.12, "keeps time.", { f: "s", w: 400, fill: L.plum })}`,
      () => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${L.white}"/>${jar(x + s / 2, y + s * 0.78, s * 0.46, s * 0.44)}`,
    ][v % 6]();
    return defs(`<clipPath id="${c}"><rect x="${x}" y="${y}" width="${s}" height="${s}"/></clipPath>`) + `<g clip-path="url(#${c})">${inner}</g>`;
  };

  ART["lune.logo"] = () => svg(1600, 1000, `
    ${bg(1600, 1000, [[0, "#3b2b4b"], [1, "#1f1628"]])}
    <g fill="none" stroke="${L.lav}" stroke-opacity=".2"><circle cx="800" cy="440" r="160"/><circle cx="800" cy="440" r="260"/><line x1="380" y1="440" x2="1220" y2="440"/></g>
    ${crescent(800, 330, 70, L.lav)}
    ${T(800, 610, 220, "lune", { f: "s", w: 400, fill: L.white })}
    ${T(800, 690, 18, "SKIN FOR THE NIGHT", { fill: L.lav, ls: 10, w: 600 })}
    ${T(80, 96, 14, "PRIMARY LOGO", { fill: L.white, ls: 4, a: "start", op: 0.6 })}
    ${T(1520, 96, 14, "LUNE SKIN — IDENTITY", { fill: L.white, ls: 4, a: "end", op: 0.6 })}
  `, { label: "Lune — logo" });

  ART["lune.cover"] = () => svg(1600, 1000, `
    ${bg(1600, 1000, [[0, "#3b2b4b"], [1, "#1f1628"]])}
    ${crescent(1250, 380, 420, L.lav, 0.08)}
    ${phone(300, 230, 300, 620, -6, story1)}${phone(650, 160, 300, 620, 0, story2)}${phone(1000, 230, 300, 620, 6, story3)}
  `, { label: "Lune — Instagram stories" });

  ART["lune.grid"] = () => {
    let t = "";
    const s = 250, gap = 10, x0 = 800 - (s * 3 + gap * 2) / 2, y0 = 500 - (s * 3 + gap * 2) / 2;
    [0, 1, 2, 3, 4, 5, 2, 0, 1].forEach((v, i) => { t += tile(x0 + (i % 3) * (s + gap), y0 + Math.floor(i / 3) * (s + gap), s, v); });
    return svg(1600, 1000, `${bg(1600, 1000, [[0, "#ece6f4"], [1, "#d9cfe7"]])}
      <rect x="${x0 + 16}" y="${y0 + 26}" width="${s * 3 + gap * 2}" height="${s * 3 + gap * 2}" fill="#3b2b4b" opacity=".15"/>${t}
      ${T(x0 - 50, y0 + 10, 14, "@lune.skin", { fill: L.plum, a: "end", ls: 2, w: 700 })}${T(x0 - 50, y0 + 36, 13, "GLOW SEASON — FEED", { fill: L.plum, a: "end", ls: 2, op: 0.6 })}`, { label: "Lune — Instagram feed" });
  };

  ART["lune.post"] = () => {
    const g = uid("lp");
    return svg(1000, 1250, `${defs(rad(g, [[0, "#ffffff"], [0.6, L.lilac], [1, "#cfc2e2"]], 0.5, 0.55, 0.7))}
      <rect width="1000" height="1250" fill="url(#${g})"/>
      ${T(500, 230, 130, "Glow, quietly.", { f: "s", w: 400, fill: L.plum })}
      ${crescent(860, 120, 26, L.plum)}
      ${shadow(500, 1060, 220, 26, 0.25)}${dropper(500, 1060, 300, 700)}
      ${T(500, 1170, 18, "LUNE — NIGHT SERUM", { fill: L.plum, ls: 6, w: 700 })}`, { label: "Lune — campaign post" });
  };

  ART["lune.products"] = () => svg(1600, 1000, `
    ${bg(1600, 1000, [[0, "#e9e2f2"], [1, "#d3c7e3"]])}
    ${crescent(260, 220, 90, L.lav, 0.4)}${crescent(1370, 170, 50, L.lav, 0.4)}
    <rect x="280" y="700" width="340" height="300" fill="#f4f0f9"/><rect x="620" y="560" width="360" height="440" fill="#ddd2ea"/><rect x="980" y="640" width="340" height="360" fill="#f4f0f9"/>
    ${shadow(450, 702, 120, 12, 0.2)}${jar(450, 702, 200, 190)}
    ${shadow(800, 562, 100, 12, 0.2)}${dropper(800, 562, 170, 420)}
    ${shadow(1150, 642, 90, 10, 0.2)}${tube(1150, 642, 130, 330)}
  `, { label: "Lune — product family" });

  ART["lune.pattern"] = () => {
    const p = uid("lpt");
    return svg(1600, 1000, `${defs(`<pattern id="${p}" width="140" height="140" patternUnits="userSpaceOnUse">${crescent(40, 40, 16, L.lav, 0.5)}${crescent(110, 110, 10, L.lav, 0.3)}<circle cx="110" cy="40" r="2" fill="${L.lav}"/></pattern>`)}
      <rect width="1600" height="1000" fill="${L.plum}"/><rect width="1600" height="1000" fill="url(#${p})"/>
      <circle cx="800" cy="500" r="200" fill="${L.lilac}"/>${T(800, 545, 140, "lune", { f: "s", w: 400, fill: L.plum })}`, { label: "Lune — pattern" });
  };

  ART["lune.story1"] = () => svg(1080, 1920, story1(0, 0, 1080, 1920), { label: "Lune — story" });
  ART["lune.story2"] = () => svg(1080, 1920, story2(0, 0, 1080, 1920), { label: "Lune — story" });
  ART["lune.story3"] = () => svg(1080, 1920, story3(0, 0, 1080, 1920), { label: "Lune — story" });
  ART["lune.tile1"] = () => svg(1000, 1000, tile(0, 0, 1000, 1), { label: "Lune — post" });
  ART["lune.tile4"] = () => svg(1000, 1000, tile(0, 0, 1000, 4), { label: "Lune — post" });
  [0, 2, 3, 5].forEach((v) => { ART["lune.tile" + v] = () => svg(1000, 1000, tile(0, 0, 1000, v), { label: "Lune — post" }); });

  /* ======================================================================
     WADI WATER — posters & advertising
     ====================================================================== */
  const W = { sand: "#e8d5b7", sand2: "#cfb18a", indigo: "#1d1a3a", night: "#2e2a57", aqua: "#a9dbe0" };
  const drop = (cx, cy, r, fill) => `<path d="M${cx} ${cy - 1.45 * r} C ${cx + 0.35 * r} ${cy - 0.85 * r} ${cx + r} ${cy - 0.35 * r} ${cx + r} ${cy + 0.1 * r} A ${r} ${r} 0 1 1 ${cx - r} ${cy + 0.1 * r} C ${cx - r} ${cy - 0.35 * r} ${cx - 0.35 * r} ${cy - 0.85 * r} ${cx} ${cy - 1.45 * r} Z" fill="${fill}"/>`;
  const dunes = (w, h, y) => `<path d="M0 ${y} C ${w * 0.2} ${y - h * 0.08} ${w * 0.35} ${y + h * 0.04} ${w * 0.55} ${y - h * 0.02} S ${w * 0.85} ${y - h * 0.1} ${w} ${y - h * 0.03} V ${h} H0 Z" fill="#b8936a"/>
     <path d="M0 ${y + h * 0.08} C ${w * 0.25} ${y + h * 0.02} ${w * 0.45} ${y + h * 0.14} ${w * 0.7} ${y + h * 0.06} S ${w * 0.95} ${y + h * 0.08} ${w} ${y + h * 0.1} V ${h} H0 Z" fill="${W.sand2}"/>
     <path d="M0 ${y + h * 0.2} C ${w * 0.3} ${y + h * 0.13} ${w * 0.6} ${y + h * 0.26} ${w} ${y + h * 0.17} V ${h} H0 Z" fill="${W.sand}"/>`;
  const skyGrad = (w, h) => bg(w, h, [[0, W.indigo], [0.55, W.night], [0.85, "#8a6f7e"], [1, "#d1a88a"]]);
  function poster1(w, h) {
    const g = uid("dg");
    return `${skyGrad(w, h)}${defs(lin(g, 0, 0, 0, 1, [[0, "#e4f6f7"], [1, W.aqua]]))}
      ${glow(w / 2, h * 0.58, w * 0.5, W.aqua, 0.4)}${drop(w / 2, h * 0.6, w * 0.2, `url(#${g})`)}
      ${dunes(w, h, h * 0.68)}
      ${T(w * 0.08, h * 0.13, w * 0.11, "DRINK THE", { fill: W.sand, w: 700, a: "start" })}
      ${T(w * 0.08, h * 0.24, w * 0.11, "HORIZON.", { fill: W.sand, w: 700, a: "start" })}
      ${T(w * 0.08, h * 0.94, w * 0.024, "WADI — NATURAL MINERAL WATER", { fill: W.indigo, ls: 3, w: 700, a: "start" })}
      ${T(w * 0.92, h * 0.945, w * 0.05, "وادي", { f: "k", w: 700, fill: W.indigo, a: "end" })}`;
  }
  function poster2(w, h) {
    let lines = "";
    for (let i = 0; i < 16; i++) { const y = h * 0.42 + i * h * 0.03; lines += `<path d="M0 ${y} C ${w * 0.25} ${y - 30 + i * 2} ${w * 0.55} ${y + 40 - i * 2} ${w} ${y - 10}" fill="none" stroke="${W.indigo}" stroke-width="${1.2 + i * 0.12}" opacity="${0.25 + i * 0.04}"/>`; }
    return `<rect width="${w}" height="${h}" fill="${W.sand}"/>${lines}${drop(w * 0.74, h * 0.28, w * 0.05, W.indigo)}
      ${T(w * 0.08, h * 0.15, w * 0.085, "EVERY DUNE", { fill: W.indigo, w: 700, a: "start" })}
      ${T(w * 0.08, h * 0.24, w * 0.085, "REMEMBERS RAIN.", { fill: W.indigo, w: 700, a: "start" })}
      ${T(w * 0.08, h * 0.94, w * 0.024, "WADI — NATURAL MINERAL WATER", { fill: W.indigo, ls: 3, w: 700, a: "start" })}`;
  }
  function wbottle(cx, base, w, h) {
    const g = uid("wb");
    const d = `M${cx - w * 0.16} ${base - h} H${cx + w * 0.16} V${base - h * 0.86} C ${cx + w * 0.16} ${base - h * 0.78} ${cx + w / 2} ${base - h * 0.72} ${cx + w / 2} ${base - h * 0.6} V${base - 20} Q${cx + w / 2} ${base} ${cx + w / 2 - 20} ${base} H${cx - w / 2 + 20} Q${cx - w / 2} ${base} ${cx - w / 2} ${base - 20} V${base - h * 0.6} C ${cx - w / 2} ${base - h * 0.72} ${cx - w * 0.16} ${base - h * 0.78} ${cx - w * 0.16} ${base - h * 0.86} Z`;
    return `${defs(lin(g, 0, 0, 1, 0, [[0, "#7fb8c0", 0.9], [0.35, "#e6f7f8", 0.85], [0.6, "#bfe6ea", 0.8], [1, "#6ea7b0", 0.9]]))}
      <rect x="${cx - w * 0.18}" y="${base - h - h * 0.07}" width="${w * 0.36}" height="${h * 0.08}" rx="6" fill="${W.indigo}"/>
      <path d="${d}" fill="url(#${g})"/>
      <rect x="${cx - w / 2}" y="${base - h * 0.45}" width="${w}" height="${h * 0.22}" fill="${W.sand}"/>
      ${T(cx, base - h * 0.33, w * 0.2, "WADI", { fill: W.indigo, w: 700, ls: w * 0.03 })}${T(cx, base - h * 0.265, w * 0.1, "وادي", { f: "k", w: 600, fill: W.indigo })}
      <rect x="${cx - w * 0.36}" y="${base - h * 0.62}" width="${w * 0.07}" height="${h * 0.5}" rx="4" fill="#fff" opacity=".45"/>`;
  }
  function poster3(w, h) {
    let stars = "";
    for (let i = 0; i < 40; i++) stars += `<circle cx="${(i * 137) % w}" cy="${(i * 89) % (h * 0.6)}" r="${1 + (i % 3)}" fill="#fff" opacity="${0.3 + (i % 5) * 0.1}"/>`;
    return `${bg(w, h, [[0, W.indigo], [1, W.night]])}${stars}${glow(w / 2, h * 0.62, w * 0.42, W.aqua, 0.35)}
      ${dunes(w, h, h * 0.78)}${wbottle(w / 2, h * 0.82, w * 0.26, h * 0.42)}
      ${T(w * 0.08, h * 0.15, w * 0.1, "AN OASIS", { fill: W.sand, w: 700, a: "start" })}
      ${T(w * 0.08, h * 0.24, w * 0.1, "TO GO.", { fill: W.sand, w: 700, a: "start" })}`;
  }
  ART["wadi.cover"] = () => {
    const w = 1600, h = 1000, g = uid("dg");
    return svg(w, h, `${skyGrad(w, h)}${defs(lin(g, 0, 0, 0, 1, [[0, "#e4f6f7"], [1, W.aqua]]))}
      ${glow(1100, 600, 520, W.aqua, 0.35)}${drop(1100, 620, 220, `url(#${g})`)}${dunes(w, h, 700)}
      ${T(110, 300, 140, "DRINK THE", { fill: W.sand, w: 700, a: "start" })}
      ${T(110, 450, 140, "HORIZON.", { fill: W.sand, w: 700, a: "start" })}
      ${T(114, 940, 16, "WADI — NATURAL MINERAL WATER · CAMPAIGN", { fill: W.indigo, ls: 4, w: 700, a: "start" })}`, { label: "Wadi — billboard" });
  };
  ART["wadi.posters"] = () => {
    const P = (x, fn) => `<rect x="${x + 10}" y="230" width="380" height="540" fill="#000" opacity=".22"/>${nest(x, 210, 380, 540, 600, 850, fn(600, 850))}`;
    return svg(1600, 1000, `${bg(1600, 1000, [[0, "#d9cdba"], [1, "#c4b49b"]])}<rect y="860" width="1600" height="140" fill="#b19d80" opacity=".5"/>
      ${P(170, poster1)}${P(610, poster2)}${P(1050, poster3)}`, { label: "Wadi — poster series" });
  };
  ART["wadi.poster"] = () => svg(600, 850, poster1(600, 850), { label: "Wadi — Drink the horizon" });
  ART["wadi.poster2"] = () => svg(600, 850, poster2(600, 850), { label: "Wadi — Every dune remembers rain" });
  ART["wadi.poster3"] = () => svg(600, 850, poster3(600, 850), { label: "Wadi — An oasis to go" });

  /* ======================================================================
     NABD FESTIVAL — animated
     ====================================================================== */
  const B = { black: "#0b0a10", lav: "#b49cff", white: "#f5f2ff", deep: "#1a1330" };
  ART["nabd.cover"] = () => svg(1600, 1000, `
    ${bg(1600, 1000, [[0, B.deep], [1, B.black]])}${glow(800, 430, 520, B.lav, 0.22)}
    ${[0, 0.75, 1.5, 2.25].map((d) => `<circle class="a-pulse" style="animation-delay:${d}s" cx="800" cy="430" r="170" fill="none" stroke="${B.lav}" stroke-width="2"/>`).join("")}
    <polyline class="a-ecg" points="80,430 560,430 620,430 650,360 690,540 730,300 770,470 800,430 1520,430" fill="none" stroke="${B.lav}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    ${T(800, 760, 120, "NABD", { fill: B.white, w: 200, ls: 44 })}${T(800, 850, 58, "نبض", { f: "k", w: 600, fill: B.lav })}
    ${T(80, 90, 14, "MUSIC & ARTS FESTIVAL — 2026", { fill: B.white, a: "start", ls: 4, op: 0.6 })}${T(1520, 90, 14, "LOGO ANIMATION · LOOP", { fill: B.white, a: "end", ls: 4, op: 0.6 })}
  `, { anim: true, label: "Nabd — animated logo" });
  ART["nabd.kinetic"] = () => {
    const row = (y, outline, dir, dur) => `<g class="a-slide${dir}" style="animation-duration:${dur}s">${T(0, y, 140, "FEEL THE PULSE — FEEL THE PULSE — FEEL THE PULSE — FEEL THE PULSE — ", { fill: outline ? "none" : B.white, w: 800, a: "start", style: outline ? `stroke:${B.lav};stroke-width:1.5` : "" })}</g>`;
    return svg(1600, 1000, `<rect width="1600" height="1000" fill="${B.black}"/>
      ${row(190, true, "L", 22)}${row(370, false, "R", 26)}${row(550, true, "L", 18)}${row(730, false, "R", 24)}${row(910, true, "L", 20)}`, { anim: true, label: "Nabd — kinetic typography" });
  };
  const eqBars = (x0, yBase, n, gap, wBar, g) => {
    let bars = "";
    for (let i = 0; i < n; i++) {
      const hh = 120 + ((i * 53) % 260);
      bars += `<rect class="a-eq" style="animation-delay:${((i * 0.13) % 0.9).toFixed(2)}s;animation-duration:${(0.6 + (i % 5) * 0.12).toFixed(2)}s" x="${x0 + i * gap}" y="${yBase - hh}" width="${wBar}" height="${hh}" rx="${wBar / 2}" fill="url(#${g})"/>`;
    }
    return bars;
  };
  ART["nabd.eq"] = () => {
    const g = uid("eq");
    return svg(1000, 1250, `${defs(lin(g, 0, 0, 0, 1, [[0, B.white], [1, B.lav]]))}<rect width="1000" height="1250" fill="${B.black}"/>${glow(500, 1000, 500, B.lav, 0.2)}
      ${T(90, 300, 240, "NABD", { fill: B.white, w: 200, a: "start", ls: 10 })}${T(96, 390, 70, "نبض", { f: "k", w: 600, fill: B.lav, a: "start" })}
      ${T(96, 470, 22, "12 — 14 SEP · AMMAN", { fill: B.white, a: "start", ls: 5, op: 0.75 })}${eqBars(110, 1100, 22, 36, 22, g)}`, { anim: true, label: "Nabd — animated poster" });
  };
  ART["nabd.story"] = () => {
    const g = uid("eq");
    return svg(1080, 1920, `${defs(lin(g, 0, 0, 0, 1, [[0, B.white], [1, B.lav]]))}<rect width="1080" height="1920" fill="${B.black}"/>${glow(540, 1500, 700, B.lav, 0.22)}
      ${[0, 1, 2].map((d) => `<circle class="a-pulse" style="animation-delay:${d}s" cx="540" cy="620" r="220" fill="none" stroke="${B.lav}" stroke-width="2"/>`).join("")}
      ${T(540, 660, 150, "NABD", { fill: B.white, w: 200, ls: 30 })}${T(540, 780, 80, "نبض", { f: "k", w: 600, fill: B.lav })}
      ${T(540, 900, 28, "12 — 14 SEP · AMMAN", { fill: B.white, ls: 6, op: 0.75 })}
      ${eqBars(130, 1700, 24, 34, 20, g)}`, { anim: true, label: "Nabd — story" });
  };
  ART["nabd.logo"] = () => svg(1000, 1000, `
    <rect width="1000" height="1000" fill="${B.deep}"/>${glow(500, 470, 420, B.lav, 0.2)}
    <circle class="a-draw" cx="500" cy="470" r="250" fill="none" stroke="${B.lav}" stroke-width="3" transform="rotate(-90 500 470)"/>
    ${["N", "A", "B", "D"].map((ch, i) => `<g class="a-rise" style="animation-delay:${i * 0.12}s">${T(335 + i * 110, 520, 130, ch, { fill: B.white, w: 200 })}</g>`).join("")}
    ${T(500, 830, 20, "LOGO REVEAL", { fill: B.white, ls: 6, op: 0.5 })}
  `, { anim: true, label: "Nabd — logo reveal" });
  ART["nabd.count"] = () => svg(1000, 1000, `
    <rect width="1000" height="1000" fill="${B.lav}"/>
    ${["3", "2", "1"].map((n, i) => `<g class="a-count" style="animation-delay:${i}s">${T(500, 660, 520, n, { fill: B.black, w: 200 })}</g>`).join("")}
    <g class="a-count" style="animation-delay:3s">${T(500, 590, 240, "NOW", { fill: B.black, w: 700 })}</g>
    ${T(500, 900, 22, "DAYS TO NABD FESTIVAL", { fill: B.black, ls: 6, w: 700 })}
  `, { anim: true, label: "Nabd — countdown post" });
  ART["nabd.pattern"] = () => {
    let rings = "";
    for (let i = 1; i < 14; i++) rings += `<circle cx="800" cy="500" r="${i * 60}" fill="none" stroke="${B.lav}" stroke-opacity="${0.5 - i * 0.03}" stroke-width="${i % 3 === 0 ? 3 : 1}"/>`;
    return svg(1600, 1000, `<rect width="1600" height="1000" fill="${B.black}"/>${rings}${T(800, 540, 110, "NABD", { fill: B.white, w: 200, ls: 40 })}`, { label: "Nabd — graphic system" });
  };

  /* ======================================================================
     SAMRA & WADI — logos + patterns for their brand boards
     ====================================================================== */
  ART["samra.logo"] = () => svg(1600, 1000, `
    <rect width="1600" height="1000" fill="${S.cream}"/>
    <g fill="none" stroke="${S.terra}" stroke-opacity=".25" stroke-width="1.5">
      <path d="M560 420 A240 240 0 0 1 1040 420"/><path d="M620 420 A180 180 0 0 1 980 420"/><path d="M680 420 A120 120 0 0 1 920 420"/>
      <line x1="400" y1="420" x2="1200" y2="420"/><line x1="800" y1="120" x2="800" y2="820"/>
    </g>
    <path d="M740 300 A60 60 0 0 1 860 300 M760 300 A40 40 0 0 1 840 300" fill="none" stroke="${S.terra}" stroke-width="5"/>
    ${T(800, 560, 230, "Samra", { f: "s", w: 500, fill: S.cacao })}
    ${T(800, 650, 64, "سمراء", { f: "k", w: 600, fill: S.terra })}
    ${T(800, 720, 18, "BEAN TO BAR — AMMAN", { fill: S.cacao, ls: 8, w: 700, op: 0.7 })}
    ${T(80, 96, 14, "PRIMARY LOGO", { fill: S.cacao, ls: 4, a: "start", op: 0.6 })}${T(1520, 96, 14, "SAMRA CHOCOLATE — IDENTITY", { fill: S.cacao, ls: 4, a: "end", op: 0.6 })}
  `, { label: "Samra — logo" });

  ART["samra.arches"] = () => {
    const p = uid("sa");
    return svg(1600, 1000, `${defs(`<pattern id="${p}" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M0 120 A60 60 0 0 1 120 120 M24 120 A36 36 0 0 1 96 120 M48 120 A12 12 0 0 1 72 120" fill="none" stroke="${S.gold}" stroke-width="3"/></pattern>`)}
      <rect width="1600" height="1000" fill="${S.cacao}"/><rect width="1600" height="1000" fill="url(#${p})" opacity=".6"/>
      <rect x="560" y="360" width="480" height="280" rx="6" fill="${S.cream}"/>${T(800, 520, 110, "Samra", { f: "s", w: 500, fill: S.terra })}${T(800, 590, 16, "ARCH PATTERN", { fill: S.cacao, ls: 6, w: 700 })}`, { label: "Samra — pattern" });
  };

  ART["wadi.logo"] = () => {
    const g = uid("wd");
    return svg(1600, 1000, `${bg(1600, 1000, [[0, W.indigo], [1, W.night]])}${defs(lin(g, 0, 0, 0, 1, [[0, "#e4f6f7"], [1, W.aqua]]))}
      <g fill="none" stroke="${W.aqua}" stroke-opacity=".18"><circle cx="800" cy="330" r="150"/><circle cx="800" cy="330" r="230"/><line x1="400" y1="330" x2="1200" y2="330"/></g>
      ${drop(800, 360, 90, `url(#${g})`)}
      ${T(800, 640, 120, "WADI", { fill: W.sand, w: 700, ls: 40 })}
      ${T(800, 730, 56, "وادي", { f: "k", w: 600, fill: W.aqua })}
      ${T(800, 800, 18, "NATURAL MINERAL WATER", { fill: W.sand, ls: 8, w: 600, op: 0.7 })}
      ${T(80, 96, 14, "PRIMARY LOGO", { fill: W.sand, ls: 4, a: "start", op: 0.6 })}${T(1520, 96, 14, "WADI WATER — IDENTITY", { fill: W.sand, ls: 4, a: "end", op: 0.6 })}`, { label: "Wadi — logo" });
  };

  ART["wadi.dunes"] = () => {
    let l = "";
    for (let i = 0; i < 34; i++) { const y = 40 + i * 28; l += `<path d="M0 ${y} C 300 ${y - 40 + (i % 5) * 10} 700 ${y + 50 - (i % 4) * 12} 1000 ${y} S 1400 ${y - 30} 1600 ${y + 10}" fill="none" stroke="${W.indigo}" stroke-width="${1 + (i % 3) * 0.6}" opacity="${0.25 + (i % 4) * 0.12}"/>`; }
    return svg(1600, 1000, `<rect width="1600" height="1000" fill="${W.sand}"/>${l}${drop(1240, 300, 46, W.indigo)}`, { label: "Wadi — dune pattern" });
  };

  /* ======================================================================
     ATLAS TRAVEL — digital brand
     ====================================================================== */
  const A = { paper: "#f2efe8", ink: "#141821", teal: "#1f5350", tealL: "#3d7a73", sand: "#d9c3a0", grey: "#9aa0a6" };
  function land(x, y, w, h, r = 14) {
    const c = uid("ld");
    return `${defs(`<clipPath id="${c}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>`)}<g clip-path="url(#${c})">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e6dfd0"/><circle cx="${x + w * 0.68}" cy="${y + h * 0.36}" r="${h * 0.15}" fill="${A.sand}"/>
      <path d="M${x} ${y + h * 0.72} L${x + w * 0.22} ${y + h * 0.4} L${x + w * 0.38} ${y + h * 0.6} L${x + w * 0.6} ${y + h * 0.3} L${x + w * 0.86} ${y + h * 0.62} L${x + w} ${y + h * 0.5} V${y + h} H${x} Z" fill="${A.tealL}"/>
      <path d="M${x} ${y + h * 0.82} C ${x + w * 0.3} ${y + h * 0.7} ${x + w * 0.6} ${y + h * 0.9} ${x + w} ${y + h * 0.76} V${y + h} H${x} Z" fill="${A.teal}"/></g>`;
  }
  const lines = (x, y, w, n, gap = 14, c = A.grey) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${i === n - 1 ? w * 0.6 : w}" height="6" rx="3" fill="${c}" opacity=".45"/>`).join("");
  function browser(x, y, w, h) {
    const c = uid("br"), k = w / 1160;
    return `<rect x="${x + 18}" y="${y + 30}" width="${w}" height="${h}" rx="16" fill="#000" opacity=".3"/>
      ${defs(`<clipPath id="${c}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16"/></clipPath>`)}<g clip-path="url(#${c})">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${A.paper}"/><rect x="${x}" y="${y}" width="${w}" height="${44 * k}" fill="#e2ddd2"/>
      ${[0, 1, 2].map((i) => `<circle cx="${x + (24 + i * 20) * k}" cy="${y + 22 * k}" r="${6 * k}" fill="#c9c2b4"/>`).join("")}
      <rect x="${x + w / 2 - 160 * k}" y="${y + 11 * k}" width="${320 * k}" height="${22 * k}" rx="${11 * k}" fill="#f5f2ec"/>${T(x + w / 2, y + 27 * k, 12 * k, "atlas.travel", { fill: A.grey })}
      ${T(x + 50 * k, y + 100 * k, 22 * k, "ATLAS", { fill: A.ink, ls: 8 * k, w: 700, a: "start" })}
      ${["Destinations", "Journal", "Stories"].map((s, i) => T(x + (620 + i * 120) * k, y + 98 * k, 14 * k, s, { fill: A.ink, op: 0.6, a: "start" })).join("")}
      <rect x="${x + 990 * k}" y="${y + 78 * k}" width="${120 * k}" height="${36 * k}" rx="${18 * k}" fill="${A.teal}"/>${T(x + 1050 * k, y + 101 * k, 14 * k, "Book", { fill: A.paper, w: 700 })}
      ${T(x + 50 * k, y + 230 * k, 62 * k, "Go where the", { fill: A.ink, w: 500, a: "start" })}${T(x + 50 * k, y + 304 * k, 62 * k, "map ends.", { fill: A.ink, w: 500, a: "start" })}
      ${lines(x + 52 * k, y + 350 * k, 380 * k, 3, 18 * k)}
      <rect x="${x + 50 * k}" y="${y + 430 * k}" width="${170 * k}" height="${50 * k}" rx="${25 * k}" fill="${A.teal}"/>${T(x + 135 * k, y + 461 * k, 15 * k, "Plan a trip  →", { fill: A.paper, w: 700 })}
      ${land(x + 560 * k, y + 150 * k, 560 * k, 360 * k, 18 * k)}
      ${[0, 1, 2].map((i) => land(x + (50 + i * 360) * k, y + 560 * k, 330 * k, 200 * k, 12 * k)).join("")}</g>`;
  }
  const appHome = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${A.paper}"/>
    ${T(x + w * 0.08, y + h * 0.12, w * 0.07, "Good morning,", { fill: A.grey, a: "start" })}${T(x + w * 0.08, y + h * 0.18, w * 0.1, "Where to?", { fill: A.ink, a: "start", w: 700 })}
    <rect x="${x + w * 0.08}" y="${y + h * 0.22}" width="${w * 0.84}" height="${h * 0.07}" rx="${h * 0.035}" fill="#e6e1d6"/>${T(x + w * 0.15, y + h * 0.265, w * 0.05, "Search destinations", { fill: A.grey, a: "start" })}
    ${land(x + w * 0.08, y + h * 0.33, w * 0.84, h * 0.3, 16)}${T(x + w * 0.08, y + h * 0.68, w * 0.065, "Wadi Rum, Jordan", { fill: A.ink, a: "start", w: 700 })}
    ${land(x + w * 0.08, y + h * 0.72, w * 0.4, h * 0.18, 12)}${land(x + w * 0.52, y + h * 0.72, w * 0.4, h * 0.18, 12)}`;
  const appDetail = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${A.paper}"/>${land(x, y, w, h * 0.5, 0)}
    ${T(x + w * 0.08, y + h * 0.58, w * 0.1, "Petra", { fill: A.ink, a: "start", w: 700 })}${T(x + w * 0.08, y + h * 0.62, w * 0.05, "3 days · Guided", { fill: A.grey, a: "start" })}
    ${lines(x + w * 0.08, y + h * 0.66, w * 0.84, 4, 16)}
    <rect x="${x + w * 0.08}" y="${y + h * 0.86}" width="${w * 0.84}" height="${h * 0.07}" rx="${h * 0.035}" fill="${A.teal}"/>${T(x + w / 2, y + h * 0.905, w * 0.055, "Book this trip", { fill: A.paper, w: 700 })}`;
  const appMap = (x, y, w, h) => {
    let grid = "";
    for (let i = 0; i < 12; i++) grid += `<path d="M${x} ${y + i * h / 11} L${x + w} ${y + i * h / 11 + 30}" stroke="${A.sand}" opacity=".5"/>`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ebe6da"/>${grid}
      <path d="M${x + w * 0.2} ${y + h * 0.78} C ${x + w * 0.5} ${y + h * 0.6} ${x + w * 0.2} ${y + h * 0.4} ${x + w * 0.7} ${y + h * 0.25}" fill="none" stroke="${A.teal}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
      ${[[0.2, 0.78], [0.42, 0.55], [0.7, 0.25]].map(([a, b]) => `<circle cx="${x + w * a}" cy="${y + h * b}" r="14" fill="${A.teal}"/><circle cx="${x + w * a}" cy="${y + h * b}" r="5" fill="${A.paper}"/>`).join("")}
      <rect x="${x + w * 0.06}" y="${y + h * 0.84}" width="${w * 0.88}" height="${h * 0.12}" rx="18" fill="${A.paper}"/>${T(x + w * 0.12, y + h * 0.9, w * 0.055, "Amman → Petra", { fill: A.ink, a: "start", w: 700 })}${T(x + w * 0.12, y + h * 0.935, w * 0.042, "3h 10m · 236 km", { fill: A.grey, a: "start" })}`;
  };
  const atlasMark = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="3"><circle r="46"/><path d="M0 -62 L10 -10 L62 0 L10 10 L0 62 L-10 10 L-62 0 L-10 -10 Z" fill="${c}" stroke="none"/></g>`;

  ART["atlas.cover"] = () => {
    let grid = "";
    for (let i = 0; i < 17; i++) grid += `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="1000" stroke="#fff" opacity=".05"/>`;
    for (let i = 0; i < 11; i++) grid += `<line x1="0" y1="${i * 100}" x2="1600" y2="${i * 100}" stroke="#fff" opacity=".05"/>`;
    return svg(1600, 1000, `${bg(1600, 1000, [[0, "#1d4644"], [1, "#0f2827"]])}${grid}${browser(170, 130, 1160, 720)}${phone(1170, 380, 270, 560, 0, appHome)}`, { label: "Atlas — website and app" });
  };
  ART["atlas.phones"] = () => svg(1600, 1000, `${bg(1600, 1000, [[0, "#efebe2"], [1, "#ddd6c8"]])}
    ${phone(280, 200, 300, 620, -4, appHome)}${phone(650, 160, 300, 620, 0, appDetail)}${phone(1020, 200, 300, 620, 4, appMap)}`, { label: "Atlas — app screens" });
  ART["atlas.ui"] = () => {
    const chip = (x, c, n) => `<rect x="${x}" y="200" width="150" height="150" rx="14" fill="${c}" stroke="#000" stroke-opacity=".08"/>${T(x, 380, 13, n, { fill: A.ink, a: "start", ls: 1, w: 700 })}`;
    return svg(1600, 1000, `<rect width="1600" height="1000" fill="${A.paper}"/>
      ${T(120, 120, 14, "ATLAS — DESIGN SYSTEM", { fill: A.ink, a: "start", ls: 4, w: 700 })}
      ${chip(120, A.teal, "TEAL  #1F5350")}${chip(290, A.ink, "INK  #141821")}${chip(460, A.sand, "SAND  #D9C3A0")}${chip(630, "#e6dfd0", "STONE  #E6DFD0")}
      ${T(980, 360, 260, "Aa", { fill: A.ink, a: "start", w: 500 })}${T(990, 420, 16, "MANROPE — 500 / 300", { fill: A.grey, a: "start", ls: 2 })}
      <rect x="120" y="470" width="220" height="60" rx="30" fill="${A.teal}"/>${T(230, 507, 17, "Plan a trip", { fill: A.paper, w: 700 })}
      <rect x="360" y="470" width="220" height="60" rx="30" fill="none" stroke="${A.ink}"/>${T(470, 507, 17, "Explore", { fill: A.ink, w: 700 })}
      <rect x="120" y="560" width="460" height="60" rx="30" fill="#e6e1d6"/>${T(150, 597, 16, "Search destinations…", { fill: A.grey, a: "start" })}
      ${land(700, 470, 360, 260, 18)}${T(700, 770, 20, "Wadi Rum", { fill: A.ink, a: "start", w: 700 })}${T(700, 798, 14, "From 120 JD", { fill: A.grey, a: "start" })}
      ${land(1100, 470, 360, 260, 18)}${T(1100, 770, 20, "Dead Sea", { fill: A.ink, a: "start", w: 700 })}${T(1100, 798, 14, "From 90 JD", { fill: A.grey, a: "start" })}`, { label: "Atlas — UI kit" });
  };
  ART["atlas.logo"] = () => svg(1600, 1000, `<rect width="1600" height="1000" fill="${A.paper}"/>
    <g fill="none" stroke="${A.teal}" stroke-opacity=".2"><circle cx="800" cy="360" r="120"/><circle cx="800" cy="360" r="200"/><line x1="400" y1="360" x2="1200" y2="360"/><line x1="800" y1="80" x2="800" y2="640"/></g>
    ${atlasMark(800, 360, 1.6, A.teal)}
    ${T(800, 650, 110, "ATLAS", { fill: A.ink, w: 700, ls: 44 })}${T(800, 720, 18, "SLOW TRAVEL ACROSS JORDAN", { fill: A.teal, ls: 8, w: 600 })}
    ${T(80, 96, 14, "PRIMARY LOGO", { fill: A.ink, ls: 4, a: "start", op: 0.6 })}${T(1520, 96, 14, "ATLAS TRAVEL — IDENTITY", { fill: A.ink, ls: 4, a: "end", op: 0.6 })}`, { label: "Atlas — logo" });
  ART["atlas.map"] = () => {
    let l = "";
    for (let i = 1; i < 16; i++) l += `<ellipse cx="${520 + (i % 3) * 12}" cy="${480 - (i % 2) * 10}" rx="${i * 46}" ry="${i * 30}" fill="none" stroke="${A.teal}" stroke-opacity="${0.5 - i * 0.025}" transform="rotate(${-8 + i} 520 480)"/>`;
    for (let i = 1; i < 9; i++) l += `<ellipse cx="1260" cy="300" rx="${i * 34}" ry="${i * 24}" fill="none" stroke="${A.teal}" stroke-opacity="${0.45 - i * 0.04}"/>`;
    return svg(1600, 1000, `<rect width="1600" height="1000" fill="${A.paper}"/>${l}${atlasMark(1260, 300, 0.5, A.teal)}
      <path d="M520 480 C 760 420 980 520 1260 300" fill="none" stroke="${A.ink}" stroke-width="3" stroke-dasharray="4 12" stroke-linecap="round"/>`, { label: "Atlas — topographic pattern" });
  };

  window.ART = { has: (k) => !!ART[k], render: (k) => (ART[k] ? ART[k]() : "") };
})();
