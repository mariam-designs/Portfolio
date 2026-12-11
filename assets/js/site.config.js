/* ==========================================================================
   SITE SETTINGS — your personal details.
   Leave a link "" (empty) to hide it. Text can be "plain" or { en, ar }.
   ========================================================================== */
window.SITE = {
  name: { en: "Mariam Mustafa", ar: "مريم مصطفى" },
  location: { en: "Amman, Jordan", ar: "عمّان، الأردن" },

  // Font for the section titles — try "Unbounded", "Urbanist" or "Syne"
  titleFont: "Unbounded",

  // Your logo (white SVG) — top bar + loading screen
  logo: "assets/img/logo.svg",

  // CV — put your PDF in assets/cv/ and set the path, e.g. "assets/cv/Mariam-Mustafa-CV.pdf"
  cv: "",

  // Your photo for the About section, e.g. "assets/profile/mariam.jpg"
  // (it gets a soft violet duotone + grain treatment automatically)
  portrait: "",

  // Contact
  email: "",
  phone: "", // e.g. "+962 7X XXX XXXX"

  // Your character for the round sticker on "Portfolio" (transparent PNG / SVG),
  // e.g. "assets/profile/character.png". Empty = illustrated placeholder.
  sticker: "",
  links: {
    behance: "https://www.behance.net/gallery/255601303/PORTFOLIO-2026",
    instagram: "",
    linkedin: "",
    whatsapp: "https://wa.me/962799753865", // 0799753865
  },

  // Experience shown in About — newest first. Empty = placeholder rows.
  // { years: "2024 — Now", role: { en: "Graphic Designer", ar: "مصممة جرافيك" },
  //   place: { en: "Studio name", ar: "اسم الشركة" }, note: { en: "What you did", ar: "شو عملتي" } },
  experience: [],
  // Education shown in About: { years, school: { en, ar }, degree: { en, ar } }
  education: [],

  // Tools shown in About
  tools: [
    { short: "Ps", name: "Photoshop" },
    { short: "Ai", name: "Illustrator" },
    { short: "Ae", name: "After Effects" },
    { short: "Pr", name: "Premiere Pro" },
    { short: "Fi", name: "Figma" },
  ],
};
