/* ==========================================================================
   LANGUAGES — every interface text in English and Arabic.
   ========================================================================== */
(function () {
  const STR = {
    en: {
      "nav.branding": "Branding", "nav.social": "Social", "nav.packaging": "Packaging", "nav.print": "Print",
      "nav.motion": "Motion", "nav.about": "About", "nav.contact": "Contact",
      "nav.cv": "CV", "nav.menu": "Menu", "nav.close": "Close", "nav.lang": "عربي", "nav.langLabel": "التبديل إلى العربية",
      "skip": "Skip to content",

      "loader.label": "Loading portfolio",

      "hero.role": "Graphic & Multimedia Designer",
      "hero.sub": "Selected work · 2026",
      "hero.tagline": "Designing <em>ideas</em> into visual experiences — identities, campaigns and stories with a point of view.",
      "hero.layer": "Type layer",
      "hero.swatches": "Swatches",
      "hero.scroll": "Scroll to explore",
      "hero.explore": "Explore the work",

      "tools": ["Move", "Pen", "Type", "Shape", "Brush", "Eyedropper", "Hand"],

      "sec.branding": "Branding", "sec.brandingT": "Brand <em>identities</em>",
      "sec.brandingA": "Open a brand to see the whole system — logo, construction, colour, typography, mockups and pattern.",
      "brand.sample": "Sample brand",
      "brand.logo": "Logo", "brand.colour": "Colour palette", "brand.type": "Typography", "brand.apps": "Applications", "brand.pattern": "Pattern & graphics", "brand.story": "Brand story", "brand.visual": "Visual direction", "brand.mock": "Mockups", "brand.arabic": "Arabic", "brand.english": "English", "brand.materials": "Materials & textures",
      "brand.industry": "Industry", "brand.year": "Year",

      "sec.social": "Social media", "sec.socialT": "Social media <em>design</em>",
      "sec.socialA": "Feed grids, posts, carousels and stories.",
      "social.all": "View all social media designs", "brand.all": "View all branding", "brand.allT": "All <em>brands</em>", "social.allT": "Social media <em>designs</em>",
      "clients.title": "Previous clients", "clients.note": "Sample names",
      "brand.view": "View brand", "brand.kind": "Brand identity",
      "pk.view": "View packaging", "pk.kind": "Packaging",
      "sheet.close": "Close", "sheet.prev": "Previous", "sheet.next": "Next", "sheet.items": "designs",
      "social.story": "Story", "social.post": "Post", "social.square": "Post",
      "social.prev": "Previous", "social.next": "Next",
      "so.all": "All", "so.posts": "Posts", "so.stories": "Stories", "so.grids": "Feed grids", "so.postsN": "posts", "social.grid": "Feed grid", "social.row": "Row", "social.carousel": "Carousel", "so.carousels": "Carousels", "so.slides": "slides", "so.single": "Single posts", "so.gridsRows": "Feed grids & rows", "so.gridsT": "Grid designs", "so.g9": "9-post grids · 3 × 3", "so.g6": "6-post grids · 3 × 2", "so.all.grids": "View all grids", "so.all.rows": "View all rows", "so.all.posts": "View all posts", "so.all.carousels": "View all carousels", "so.all.stories": "View all stories", "so.rowsT": "Row designs", "so.singleT": "Single post designs", "so.rows": "Rows", "so.featured": "Featured post designs", "so.other": "More designs",

      "sec.packaging": "Packaging", "sec.packagingT": "Packaging <em>design</em>",
      "sec.packagingA": "Objects people hold — structure, labels, finish and the first unboxing moment.",

      "print.all": "View all print designs", "print.allT": "All print designs", "sec.print": "Print & Advertising", "sec.printT": "Posters & <em>campaigns</em>",
      "sec.printA": "One idea, many surfaces — from a poster series to the billboard.",

      "sec.motion": "Motion", "sec.motionT": "Things that <em>move</em>",
      "sec.motionA": "Logo animation, kinetic type and animated content. Hover to play.",

      "sec.about": "About", "about.title": "Hello, I’m <em>Mariam.</em>",
      "about.lead": "I turn ideas into visual stories.",
      "about.p": "Creative graphic designer with nearly two years of experience in branding, social media, and advertising campaigns. I focus on creating eye-catching designs that blend creativity with attention to detail, while reflecting each brand’s identity in a unique and engaging way.", "about.edu": "Education",
      "about.exp": "Experience", "about.expV": "~2 years",
      "about.based": "Based in", "about.basedV": "Amman, Jordan",
      "about.now": "Exploring", "about.nowV": "Motion & After Effects",
      "about.tools": "Tools",
      "xp.role": "Your role", "xp.place": "Company / studio", "xp.note": "A line about what you did there.", "xp.sample": "Placeholder — add your real experience",
      "about.photo": "Your photo goes here",
      "st.script": "Designer", "hd.by": "By",
      "badge.hi": "HELLO!", "badge.name": "Name:", "badge.role": "Role:", "badge.roleV": "Graphic &amp; Multimedia Designer",
      "bye.ty": "Thank You,", "bye.s": "bye!", "bye.cta": "Message me on WhatsApp", "bye.p": "Don’t forget to contact me.<br>Hope to see you later!",

      "sec.contact": "Contact",
      "contact.title": "Have a project <em>in mind?</em>",
      "contact.sub": "Let’s create something worth remembering.",
      "contact.email": "Email", "contact.missing": "Add your email in site.config.js",
      "contact.phone": "Phone", "contact.cta": "Start a project", "contact.add": "Add this link in site.config.js",
      "contact.kick": "Let’s work together", "contact.band": "Let’s create something worth remembering",
      "sec.printT2": "Print <em>design</em>", "sec.printA2": "Posters, stationery and printed pieces — made to be held.",
      "sec.campaigns": "Campaigns", "sec.campaignsT": "Creative <em>campaigns</em>", "sec.campaignsA": "One idea carried across every surface — from billboard to feed.",
      "camp.deliv": "Deliverables", "clients.title2": "Previous clients",

      "cv.title": "Curriculum Vitae",
      "cv.empty": "Your CV will live here. Put the PDF in <code>assets/cv/</code> and set <code>cv</code> in <code>site.config.js</code> — it will appear in this window, ready to view and download.",
      "cv.download": "Download PDF", "cv.close": "Close",

      "footer.top": "Back to top", "footer.rights": "All rights reserved",
      "zoom.close": "Close",
      "cursor.view": "View", "cursor.drag": "Drag", "cursor.play": "Play",
    },
    ar: {
      "nav.branding": "الهوية", "nav.social": "السوشال", "nav.packaging": "التغليف", "nav.print": "المطبوعات",
      "nav.motion": "الموشن", "nav.about": "عنّي", "nav.contact": "تواصل",
      "nav.cv": "السيرة الذاتية", "nav.menu": "القائمة", "nav.close": "إغلاق", "nav.lang": "EN", "nav.langLabel": "Switch to English",
      "skip": "انتقل إلى المحتوى",

      "loader.label": "جاري تحميل المعرض",

      "hero.role": "مصممة جرافيك وملتيميديا",
      "hero.sub": "أعمال مختارة · ٢٠٢٦",
      "hero.tagline": "أحوّل <em>الأفكار</em> إلى تجارب بصرية — هويات وحملات وقصص لها شخصيتها.",
      "hero.layer": "طبقة نص",
      "hero.swatches": "الألوان",
      "hero.scroll": "مرّر للاستكشاف",
      "hero.explore": "استكشف الأعمال",

      "tools": ["تحريك", "القلم", "النص", "الأشكال", "الفرشاة", "القطّارة", "اليد"],

      "sec.branding": "الهوية البصرية", "sec.brandingT": "هويات <em>بصرية</em>",
      "sec.brandingA": "افتحي أي علامة لتري النظام كاملاً — الشعار وبناؤه والألوان والخطوط والموك أب والنقش.",
      "brand.sample": "علامة تجريبية",
      "brand.logo": "الشعار", "brand.colour": "الألوان", "brand.type": "الخطوط", "brand.apps": "التطبيقات", "brand.pattern": "النقش والعناصر", "brand.story": "قصة البراند", "brand.visual": "التوجه البصري", "brand.mock": "الموك أب", "brand.arabic": "الخطوط العربية", "brand.english": "الخطوط الإنجليزية", "brand.materials": "الخامات والملامس",
      "brand.industry": "المجال", "brand.year": "السنة",

      "sec.social": "السوشال ميديا", "sec.socialT": "تصاميم <em>السوشال ميديا</em>",
      "sec.socialA": "جريد حسابات، بوستات، كاروسيل وستوريز.",
      "social.all": "شاهد كل تصاميم السوشال ميديا", "brand.all": "شاهد كل البراندات", "brand.allT": "كل <em>البراندات</em>", "social.allT": "تصاميم <em>السوشال ميديا</em>",
      "clients.title": "عملاء عملت معهم", "clients.note": "أسماء تجريبية",
      "brand.view": "استعرض الهوية", "brand.kind": "هوية بصرية",
      "pk.view": "استعرض التغليف", "pk.kind": "تغليف",
      "sheet.close": "إغلاق", "sheet.prev": "السابق", "sheet.next": "التالي", "sheet.items": "تصميم",
      "social.story": "ستوري", "social.post": "منشور", "social.square": "منشور",
      "social.prev": "السابق", "social.next": "التالي",
      "so.all": "الكل", "so.posts": "بوستات", "so.stories": "ستوريز", "so.grids": "جريد الحساب", "so.postsN": "منشورات", "social.grid": "جريد الحساب", "social.row": "صف", "social.carousel": "كاروسيل", "so.carousels": "كاروسيل", "so.slides": "سلايدات", "so.single": "بوست منفرد", "so.gridsRows": "جريد الحساب والصفوف", "so.gridsT": "تصاميم الجريد", "so.g9": "جريد 9 بوستات · 3 × 3", "so.g6": "جريد 6 بوستات · 3 × 2", "so.all.grids": "عرض كل الجريدات", "so.all.rows": "عرض كل الصفوف", "so.all.posts": "عرض كل البوستات", "so.all.carousels": "عرض كل الكاروسيلات", "so.all.stories": "عرض كل الستوريز", "so.rowsT": "تصاميم الصفوف", "so.singleT": "تصاميم البوست المنفرد", "so.rows": "رو", "so.featured": "تصاميم بوستات مميّزة", "so.other": "تصاميم أخرى",

      "sec.packaging": "التغليف", "sec.packagingT": "تصميم <em>التغليف</em>",
      "sec.packagingA": "أشياء يحملها الناس بأيديهم — الشكل والملصقات والتشطيب ولحظة الفتح الأولى.",

      "print.all": "عرض كل تصاميم الطباعة", "print.allT": "كل تصاميم الطباعة", "sec.print": "المطبوعات والإعلانات", "sec.printT": "بوسترات <em>وحملات</em>",
      "sec.printA": "فكرة واحدة بأشكال كثيرة — من سلسلة بوسترات إلى اللوحة الإعلانية.",

      "sec.motion": "الموشن", "sec.motionT": "أشياء <em>تتحرك</em>",
      "sec.motionA": "تحريك شعارات وتايبوغرافي ومحتوى متحرك. مرّر الماوس للتشغيل.",

      "sec.about": "عنّي", "about.title": "أهلاً، أنا <em>مريم.</em>",
      "about.lead": "أحوّل الأفكار إلى قصص بصرية.",
      "about.p": "مصممة جرافيك مبدعة بخبرة قرابة سنتين في الهوية البصرية والسوشال ميديا والحملات الإعلانية. أركّز على تصاميم لافتة تجمع بين الإبداع والاهتمام بالتفاصيل، وتعكس هوية كل علامة تجارية بطريقة فريدة وجذّابة.", "about.edu": "التعليم",
      "about.exp": "الخبرة", "about.expV": "حوالي سنتين",
      "about.based": "المكان", "about.basedV": "عمّان، الأردن",
      "about.now": "أستكشف", "about.nowV": "الموشن و After Effects",
      "about.tools": "البرامج",
      "xp.role": "المسمى الوظيفي", "xp.place": "اسم الشركة / الاستوديو", "xp.note": "سطر عن الشغل اللي عملتيه هناك.", "xp.sample": "مثال — أضيفي خبرتك الحقيقية",
      "about.photo": "صورتك هنا",
      "st.script": "مصممة", "hd.by": "بواسطة",
      "badge.hi": "أهلاً!", "badge.name": "الاسم:", "badge.role": "المسمّى:", "badge.roleV": "مصممة جرافيك وملتيميديا",
      "bye.ty": "شكراً،", "bye.s": "باي!", "bye.cta": "راسلني على واتساب", "bye.p": "لا تنسَ التواصل معي.<br>أتمنى أشوفك قريباً!",

      "sec.contact": "تواصل",
      "contact.title": "عندك مشروع <em>في بالك؟</em>",
      "contact.sub": "خلّينا نصنع شيئاً يستحق أن يُتذكّر.",
      "contact.email": "البريد", "contact.missing": "أضيفي بريدك في site.config.js",
      "contact.phone": "الهاتف", "contact.cta": "لنبدأ مشروعاً", "contact.add": "أضيفي هذا الرابط في site.config.js",
      "contact.kick": "لنعمل معاً", "contact.band": "خلّينا نصنع شيئاً يستحق أن يُتذكّر",
      "sec.printT2": "تصميم <em>المطبوعات</em>", "sec.printA2": "بوسترات ومطبوعات وقطع تُمسك باليد.",
      "sec.campaigns": "الحملات", "sec.campaignsT": "حملات <em>إبداعية</em>", "sec.campaignsA": "فكرة واحدة تنتقل عبر كل وسيلة — من اللوحة الإعلانية إلى الحساب.",
      "camp.deliv": "المخرجات", "clients.title2": "عملاء سابقون",

      "cv.title": "السيرة الذاتية",
      "cv.empty": "سيرتك الذاتية ستكون هنا. ضعي ملف PDF في <code>assets/cv/</code> واكتبي مساره في <code>cv</code> داخل <code>site.config.js</code> — وسيظهر في هذه النافذة جاهزاً للعرض والتحميل.",
      "cv.download": "تحميل PDF", "cv.close": "إغلاق",

      "footer.top": "للأعلى", "footer.rights": "جميع الحقوق محفوظة",
      "zoom.close": "إغلاق",
      "cursor.view": "عرض", "cursor.drag": "اسحب", "cursor.play": "تشغيل",
    },
  };

  const lang = document.documentElement.lang === "ar" ? "ar" : "en";
  const AR = "٠١٢٣٤٥٦٧٨٩";
  window.I18N = {
    strings: STR,   // the dashboard can override any text
    lang,
    isAr: lang === "ar",
    t: (k) => STR[lang][k] ?? STR.en[k] ?? k,
    tv: (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] || v.en || "" : v ?? ""),
    num: (s) => (lang === "ar" ? String(s).replace(/\d/g, (d) => AR[d]) : String(s)),
  };
})();
