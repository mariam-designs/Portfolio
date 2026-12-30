/* ==========================================================================
   CONTENT — everything shown in the work sections lives here.

   ⚠️ Clients and brands below are SAMPLES (fictional) so you can see how
   your work will be presented. Replace them before publishing.

   IMAGES — every image is an object:
     { art: "hayl.bag" }                         → built-in sample illustration
     { src: "assets/work/hayl/bag.jpg" }        → YOUR image (wins over art)
     { video: "assets/work/x/clip.mp4" }        → a looping video
   TEXT — "plain" or { en: "…", ar: "…" }
   ========================================================================== */

window.CONTENT = {

  /* First screen — small work cards floating along the bottom (moodboard) */
  heroCards: [
    { art: "lune.post" },
    { art: "hayl.bag" },
    { art: "nabd.eq" },
    { art: "samra.bars" },
  ],

  /* PREVIOUS CLIENTS — ⚠️ sample names
     style: serif | caps | bold | script | thin | arabic
     glyph: arch | moon | drop | star | ring | leaf | none
     or a logo file: { name: "...", src: "assets/clients/x.svg" } */
  clients: [
    { name: "Hayl", style: "caps", glyph: "arch" },
    { name: "Lune", style: "script", glyph: "moon" },
    { name: "NABD", style: "thin", glyph: "ring" },
    { name: "Samra", style: "serif", glyph: "none" },
    { name: "Wadi", style: "bold", glyph: "drop" },
    { name: "Atlas Travel", style: "caps", glyph: "none" },
    { name: "زيتون", style: "arabic", glyph: "leaf" },
    { name: "Maison Rula", style: "serif", glyph: "none" },
    { name: "Bloom & Co.", style: "script", glyph: "star" },
    { name: "ORBIT", style: "bold", glyph: "ring" },
    { name: "Qamar Studio", style: "thin", glyph: "moon" },
    { name: "Dara Beauty", style: "serif", glyph: "none" },
    { name: "Nomad Coffee", style: "caps", glyph: "none" },
    { name: "نور", style: "arabic", glyph: "star" },
    { name: "Jasmine Spa", style: "script", glyph: "leaf" },
    { name: "KARMA", style: "bold", glyph: "none" },
    { name: "Sahra Hotel", style: "thin", glyph: "arch" },
    { name: "Mira Jewelry", style: "serif", glyph: "star" },
  ],

  /* BRANDING — a card on the page (teaser); clicking opens the full brand:
     cover → logo & construction → colours → typography → mockups → pattern */
  branding: [
    {
      id: "hayl", sample: true, name: "Hayl Coffee Roasters",
      industry: { en: "Specialty coffee", ar: "قهوة مختصة" }, year: 2026, accent: "#c08a57",
      tagline: { en: "A quiet, warm identity built around the arch of an old Amman doorway and a single cardamom pod.", ar: "هوية هادئة ودافئة مبنية على قوس باب عمّاني قديم وحبة هيل واحدة." },
      teaser: { art: "hayl.bag" }, cover: { art: "hayl.cover" }, logo: { art: "hayl.logo" },
      palette: [
        { hex: "#2A1D17", name: { en: "Espresso", ar: "إسبريسو" } }, { hex: "#ECE3D3", name: { en: "Oat milk", ar: "حليب الشوفان" } },
        { hex: "#B07A4A", name: { en: "Copper", ar: "نحاسي" } }, { hex: "#DCCDB5", name: { en: "Sand", ar: "رملي" } },
      ],
      fonts: [
        { family: "Manrope", css: "Manrope, sans-serif", weight: 500, spacing: ".3em", sample: "HAYL", role: { en: "Wordmark", ar: "الشعار النصي" } },
        { family: "Reem Kufi", css: "'Reem Kufi', sans-serif", weight: 600, sample: "هيل", role: { en: "Arabic", ar: "العربي" } },
      ],
      applications: [
        { art: "hayl.bag", label: { en: "Coffee pouches", ar: "أكياس القهوة" } },
        { art: "hayl.cup", label: { en: "Cups", ar: "الأكواب" } },
        { art: "hayl.cards", label: { en: "Business cards", ar: "بطاقات العمل" } },
      ],
      pattern: { art: "hayl.pattern" },
    },
    {
      id: "lune", sample: true, name: "Lune Skin",
      industry: { en: "Skincare", ar: "عناية بالبشرة" }, year: 2026, accent: "#b9a6d8",
      tagline: { en: "Night-time skincare that speaks softly — lilac light, slow serif type and a moon that keeps time.", ar: "عناية ليلية بالبشرة تتحدث بهدوء — ضوء ليلكي، وخط ناعم، وقمر يضبط الوقت." },
      teaser: { art: "lune.post" }, cover: { art: "lune.products" }, logo: { art: "lune.logo" },
      palette: [
        { hex: "#3B2B4B", name: { en: "Midnight plum", ar: "برقوقي ليلي" } }, { hex: "#E4DCEF", name: { en: "Lilac mist", ar: "ضباب ليلكي" } },
        { hex: "#B9A6D8", name: { en: "Lavender", ar: "لافندر" } }, { hex: "#FAF8FC", name: { en: "Moonlight", ar: "ضوء القمر" } },
      ],
      fonts: [
        { family: "Cormorant Garamond", css: "'Cormorant Garamond', serif", weight: 400, italic: true, sample: "Glow, quietly.", role: { en: "Display", ar: "العناوين" } },
        { family: "Manrope", css: "Manrope, sans-serif", weight: 600, spacing: ".25em", sample: "NIGHT SERUM", role: { en: "Labels", ar: "الملصقات" } },
      ],
      applications: [
        { art: "lune.post", label: { en: "Campaign key visual", ar: "الصورة الرئيسية" } },
        { art: "lune.grid", label: { en: "Instagram feed", ar: "حساب إنستغرام" } },
        { art: "lune.cover", label: { en: "Stories", ar: "الستوريز" } },
      ],
      pattern: { art: "lune.pattern" },
    },
    {
      id: "nabd", sample: true, name: "Nabd Festival",
      industry: { en: "Music & arts festival", ar: "مهرجان موسيقى وفنون" }, year: 2026, accent: "#b49cff",
      tagline: { en: "An identity that moves to a heartbeat — every ring, letter and sound bar shares one pulse.", ar: "هوية تتحرك على إيقاع نبض القلب — كل دائرة وحرف وعمود صوت يتشارك النبضة نفسها." },
      teaser: { art: "nabd.eq" }, cover: { art: "nabd.cover" }, logo: { art: "nabd.logo" },
      palette: [
        { hex: "#0B0A10", name: { en: "Stage black", ar: "أسود المسرح" } }, { hex: "#B49CFF", name: { en: "Pulse violet", ar: "بنفسجي النبض" } },
        { hex: "#F5F2FF", name: { en: "Spotlight", ar: "الإضاءة" } }, { hex: "#1A1330", name: { en: "Night", ar: "الليل" } },
      ],
      fonts: [
        { family: "Manrope ExtraLight", css: "Manrope, sans-serif", weight: 200, spacing: ".35em", sample: "NABD", role: { en: "Wordmark", ar: "الشعار النصي" } },
        { family: "Reem Kufi", css: "'Reem Kufi', sans-serif", weight: 600, sample: "نبض", role: { en: "Arabic", ar: "العربي" } },
      ],
      applications: [
        { art: "nabd.eq", label: { en: "Animated poster", ar: "بوستر متحرك" } },
        { art: "nabd.kinetic", label: { en: "Kinetic type", ar: "تايبوغرافي متحرك" } },
        { art: "nabd.count", label: { en: "Social countdown", ar: "عدّ تنازلي للسوشال" } },
      ],
      pattern: { art: "nabd.pattern" },
    },
    {
      id: "samra", sample: true, name: "Samra Chocolate",
      industry: { en: "Bean-to-bar chocolate", ar: "شوكولاتة حِرفية" }, year: 2025, accent: "#c46a43",
      tagline: { en: "Arches stacked like a tiled wall — the pattern stays, the colour tells the flavour.", ar: "أقواس متراكبة كجدار من البلاط — النقش ثابت، واللون يحكي النكهة." },
      teaser: { art: "samra.bars" }, cover: { art: "samra.cover" }, logo: { art: "samra.logo" },
      palette: [
        { hex: "#3B211B", name: { en: "Cacao", ar: "كاكاو" } }, { hex: "#F2E6D8", name: { en: "Cream", ar: "كريمي" } },
        { hex: "#B8613E", name: { en: "Terracotta", ar: "تيراكوتا" } }, { hex: "#C9A36A", name: { en: "Gold foil", ar: "ذهبي" } },
      ],
      fonts: [
        { family: "Cormorant Garamond", css: "'Cormorant Garamond', serif", weight: 500, italic: true, sample: "Samra", role: { en: "Wordmark", ar: "الشعار النصي" } },
        { family: "Reem Kufi", css: "'Reem Kufi', sans-serif", weight: 600, sample: "سمراء", role: { en: "Arabic", ar: "العربي" } },
      ],
      applications: [
        { art: "samra.box", label: { en: "Gift box", ar: "علبة الهدايا" } },
        { art: "samra.bars", label: { en: "Flavour range", ar: "مجموعة النكهات" } },
        { art: "samra.pattern", label: { en: "Wrapper system", ar: "نظام الأغلفة" } },
      ],
      pattern: { art: "samra.arches" },
    },
    {
      id: "wadi", sample: true, name: "Wadi Water",
      industry: { en: "Mineral water", ar: "مياه معدنية" }, year: 2025, accent: "#a9dbe0",
      tagline: { en: "A desert water brand that sells the view, not the bottle — every sunset becomes a drop.", ar: "علامة مياه صحراوية تبيع المنظر لا الزجاجة — كل غروب يصبح قطرة." },
      teaser: { art: "wadi.poster3" }, cover: { art: "wadi.cover" }, logo: { art: "wadi.logo" },
      palette: [
        { hex: "#1D1A3A", name: { en: "Desert night", ar: "ليل الصحراء" } }, { hex: "#E8D5B7", name: { en: "Sand", ar: "رمل" } },
        { hex: "#A9DBE0", name: { en: "Spring water", ar: "ماء النبع" } }, { hex: "#CFB18A", name: { en: "Dune", ar: "كثيب" } },
      ],
      fonts: [
        { family: "Manrope Bold", css: "Manrope, sans-serif", weight: 700, spacing: ".3em", sample: "WADI", role: { en: "Wordmark", ar: "الشعار النصي" } },
        { family: "Reem Kufi", css: "'Reem Kufi', sans-serif", weight: 600, sample: "وادي", role: { en: "Arabic", ar: "العربي" } },
      ],
      applications: [
        { art: "wadi.posters", label: { en: "Poster series", ar: "سلسلة البوسترات" } },
        { art: "wadi.poster", label: { en: "Key visual", ar: "الصورة الرئيسية" } },
        { art: "wadi.poster2", label: { en: "Campaign poster", ar: "بوستر الحملة" } },
      ],
      pattern: { art: "wadi.dunes" },
    },
    {
      id: "atlas", sample: true, name: "Atlas Travel",
      industry: { en: "Travel · digital", ar: "سفر · رقمي" }, year: 2026, accent: "#3d7a73",
      tagline: { en: "A calm booking experience for slow travel across Jordan — editorial pages and one clear button.", ar: "تجربة حجز هادئة للسفر البطيء في الأردن — صفحات تحريرية وزر واحد واضح." },
      teaser: { art: "atlas.phones" }, cover: { art: "atlas.cover" }, logo: { art: "atlas.logo" },
      palette: [
        { hex: "#141821", name: { en: "Ink", ar: "حبر" } }, { hex: "#F2EFE8", name: { en: "Paper", ar: "ورق" } },
        { hex: "#1F5350", name: { en: "Deep teal", ar: "تركوازي داكن" } }, { hex: "#D9C3A0", name: { en: "Sandstone", ar: "حجر رملي" } },
      ],
      fonts: [
        { family: "Manrope", css: "Manrope, sans-serif", weight: 700, spacing: ".3em", sample: "ATLAS", role: { en: "Wordmark", ar: "الشعار النصي" } },
        { family: "Manrope", css: "Manrope, sans-serif", weight: 500, sample: "Go where the map ends.", role: { en: "Interface", ar: "الواجهة" } },
      ],
      applications: [
        { art: "atlas.phones", label: { en: "App screens", ar: "شاشات التطبيق" } },
        { art: "atlas.ui", label: { en: "Design system", ar: "نظام التصميم" } },
        { art: "atlas.cover", label: { en: "Website", ar: "الموقع" } },
      ],
      pattern: { art: "atlas.map" },
    },
  ],

  /* SOCIAL MEDIA — two moving rows on the page; "View all" opens every design.
     format: "story" (9:16) | "post" (4:5) | "square" (1:1) */
  social: [
    { art: "lune.post", format: "post", brand: "Lune Skin" },
    { art: "hayl.post", format: "square", brand: "Hayl Coffee" },
    { art: "nabd.story", format: "story", brand: "Nabd Festival" },
    { art: "samra.box", format: "square", brand: "Samra Chocolate" },
    { art: "wadi.poster", format: "post", brand: "Wadi Water" },
    { art: "lune.tile1", format: "square", brand: "Lune Skin" },
    { art: "atlas.phones", format: "post", brand: "Atlas Travel" },
    { art: "lune.story1", format: "story", brand: "Lune Skin" },
    { art: "nabd.count", format: "square", brand: "Nabd Festival" },
    { art: "samra.bars", format: "post", brand: "Samra Chocolate" },
    { art: "lune.story2", format: "story", brand: "Lune Skin" },
    { art: "lune.story3", format: "story", brand: "Lune Skin" },
    { art: "wadi.poster2", format: "post", brand: "Wadi Water" },
    { art: "lune.tile4", format: "square", brand: "Lune Skin" },
    { art: "hayl.cup", format: "post", brand: "Hayl Coffee" },
    // more single-post placeholders (swap for real work)
    { art: "hayl.bag", format: "post", brand: "Hayl Coffee" },
    { art: "hayl.cards", format: "square", brand: "Hayl Coffee" },
    { art: "hayl.pattern", format: "post", brand: "Hayl Coffee" },
    { art: "hayl.logo", format: "square", brand: "Hayl Coffee" },
    { art: "samra.cover", format: "post", brand: "Samra Chocolate" },
    { art: "samra.pattern", format: "square", brand: "Samra Chocolate" },
    { art: "samra.arches", format: "post", brand: "Samra Chocolate" },
    { art: "lune.products", format: "post", brand: "Lune Skin" },
    { art: "lune.pattern", format: "square", brand: "Lune Skin" },
    { art: "lune.tile2", format: "square", brand: "Lune Skin" },
    { art: "lune.tile5", format: "post", brand: "Lune Skin" },
    { art: "wadi.poster3", format: "post", brand: "Wadi Water" },
    { art: "wadi.dunes", format: "square", brand: "Wadi Water" },
    { art: "nabd.kinetic", format: "post", brand: "Nabd Festival" },
    { art: "nabd.eq", format: "square", brand: "Nabd Festival" },
    { art: "nabd.pattern", format: "post", brand: "Nabd Festival" },
    { art: "atlas.ui", format: "post", brand: "Atlas Travel" },
  ],

  /* SOCIAL FEED GRIDS — a whole Instagram profile planned as one picture.
     tiles: 3, 6 or 9 images, in feed order (top-left first). */
  socialGrids: [
    { brand: "Lune Skin", tiles: ["lune.tile1", "lune.tile2", "lune.tile4", "lune.tile3", "lune.tile0", "lune.tile5", "lune.tile2", "lune.tile4", "lune.tile1"] },
    { brand: "Hayl Coffee", tiles: ["hayl.post", "hayl.cup", "hayl.bag", "hayl.pattern", "hayl.logo", "hayl.cards", "hayl.cup", "hayl.post", "hayl.bag"] },
    { brand: "Samra Chocolate", tiles: ["samra.box", "samra.bars", "samra.pattern", "samra.cover", "samra.box", "samra.bars", "samra.pattern", "samra.cover", "samra.box"] },
    // 6-post grids (3 × 2) — placeholders
    { brand: "Lune Skin", tiles: ["lune.tile0", "lune.tile3", "lune.tile1", "lune.tile5", "lune.tile2", "lune.tile4"] },
    { brand: "Hayl Coffee", tiles: ["hayl.cup", "hayl.logo", "hayl.bag", "hayl.cards", "hayl.post", "hayl.pattern"] },
    { brand: "Samra Chocolate", tiles: ["samra.cover", "samra.pattern", "samra.bars", "samra.box", "samra.cover", "samra.pattern"] },
  ],

  /* SOCIAL ROWS — one row of 3 posts that reads as one picture.
     Use art/src for one wide image (it gets split in 3), or tiles: [3 images]. */
  socialRows: [
    { brand: "Nabd Festival", art: "nabd.cover" },
    { brand: "Wadi Water", art: "wadi.cover" },
    { brand: "Lune Skin", tiles: ["lune.tile3", "lune.tile0", "lune.tile5"] },
    { brand: "Hayl Coffee", tiles: ["hayl.cup", "hayl.logo", "hayl.bag"] },
    { brand: "Samra Chocolate", tiles: ["samra.bars", "samra.box", "samra.pattern"] },
    { brand: "Atlas Travel", tiles: ["atlas.ui", "atlas.map", "atlas.phones"] },
  ],

  /* SOCIAL CAROUSELS — swipeable posts. slides: images in order (4:5). */
  socialCarousels: [
    { brand: "Lune Skin", slides: ["lune.post", "lune.tile1", "lune.tile4", "lune.tile2", "lune.tile5"] },
    { brand: "Hayl Coffee", slides: ["hayl.post", "hayl.cup", "hayl.bag", "hayl.cards"] },
    { brand: "Samra Chocolate", slides: ["samra.bars", "samra.box", "samra.pattern"] },
  ],

  /* PRINT — posters, stationery, printed matter */
  print: {
    posters: [
      { art: "wadi.poster", name: "Wadi Water", label: { en: "Drink the horizon", ar: "اشرب الأفق" } },
      { art: "wadi.poster2", name: "Wadi Water", label: { en: "Every dune remembers rain", ar: "كل كثيب يتذكر المطر" } },
      { art: "wadi.poster3", name: "Wadi Water", label: { en: "An oasis to go", ar: "واحة على الطريق" } },
    ],
    more: [
      { art: "hayl.cards", name: "Hayl Coffee", label: { en: "Business cards", ar: "بطاقات العمل" } },
      { art: "samra.pattern", name: "Samra Chocolate", label: { en: "Printed wrappers", ar: "أغلفة مطبوعة" } },
    ],
  },

  /* CAMPAIGNS — one block per campaign: a big key visual + 2 supporting images */
  campaigns: [
    {
      sample: true, name: "Wadi — Drink the Horizon", client: "Wadi Water", year: 2025,
      idea: { en: "The sun over the dunes becomes a drop of water — a commodity turned into a place.", ar: "الشمس فوق الكثبان تتحول إلى قطرة ماء — سلعة عادية تصبح مكاناً." },
      deliverables: { en: "Billboards · Posters · Social", ar: "لوحات إعلانية · بوسترات · سوشال" },
      main: { art: "wadi.cover" },
      more: [{ art: "wadi.posters" }, { art: "wadi.poster" }],
    },
    {
      sample: true, name: "Lune — Glow Season", client: "Lune Skin", year: 2026,
      idea: { en: "Glow, quietly — a launch told in whispers, where every post is a moment before sleep.", ar: "توهّج بهدوء — إطلاق يُروى همساً، وكل منشور لحظة قبل النوم." },
      deliverables: { en: "Launch campaign · Stories · Feed", ar: "حملة إطلاق · ستوريز · منشورات" },
      main: { art: "lune.cover" },
      more: [{ art: "lune.grid" }, { art: "lune.post" }],
    },
  ],
};

/* The print section on the home page: the names and their pictures (edited in the dashboard: content.print.cover) */
window.PRINT_COVER = [
  { src: "images/2026-12/print/c-meat.webp", name: "Meat Me", kind: { en: "Sleeve packaging", ar: "تغليف وداي كات" } },
  { src: "images/2026-12/print/c-jarwan.webp", name: "Jarwan", kind: { en: "Coffee stickers", ar: "استيكرات أكياس القهوة" } },
  { src: "images/2026-12/print/c-kow.webp", name: "KOW CO.", kind: { en: "New items menu", ar: "منيو الأصناف الجديدة" } },
  { src: "images/2026-12/print/c-error.webp", name: "Error", kind: { en: "Folded menu", ar: "منيو مطوي" } },
  { src: "images/2026-12/print/s-hungry.webp", name: "B Hungry", kind: { en: "Restaurant menu", ar: "منيو المطعم" } },
  { src: "images/2026-12/print/s-pollo.webp", name: "Pollo", kind: { en: "In-store screens", ar: "شاشات داخل المحل" } },
];
