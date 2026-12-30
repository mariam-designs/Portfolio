/* =====================================================================
   ADMIN DASHBOARD — edit the whole portfolio and publish it to GitHub.
   • Sign in with a GitHub access token (it stays in this browser only).
   • Every change is kept as a draft until you press "Save & publish".
   • Pictures are uploaded to  images/  in your repository.
   • Everything is saved in  data/site.json  — the site reads it on load.
   Open with  ?demo  to try it without signing in (nothing is saved).
   ===================================================================== */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const clone = (v) => JSON.parse(JSON.stringify(v ?? null));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k in n && typeof v !== "string") n[k] = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    kids.flat(9).forEach((c) => c != null && c !== false && n.append(c.nodeType ? c : document.createTextNode(String(c))));
    return n;
  };

  /* ---------------------------------------------------------- state */
  const LS = "mm-admin-v1";
  const DEMO = new URLSearchParams(location.search).has("demo");
  let cfg = JSON.parse(localStorage.getItem(LS) || "{}");
  cfg.repo = cfg.repo || "mariam-designs/Portfolio";
  const STR = (window.I18N && window.I18N.strings) || { en: {}, ar: {} };
  const DEF = { site: clone(window.SITE || {}), content: clone(window.CONTENT || {}) };
  let D = null, dirty = false, view = "live", sub = "posts", saving = false;
  const previews = new Map();         // uploaded path → local preview url
  const demoFiles = new Map();

  /* ---------------------------------------------------------- toast */
  let toastT = 0;
  const toast = (msg, kind = "", ms = 3200) => {
    const t = $("#toast"); t.textContent = msg; t.className = `toast show ${kind}`;
    clearTimeout(toastT); if (ms) toastT = setTimeout(() => (t.className = "toast"), ms);
  };

  /* ---------------------------------------------------------- confirm popup (in the site's style) */
  // await ask("Delete this?")  → true / false
  const ask = (msg, { ok = "Yes", cancel = "Cancel", danger = false } = {}) => new Promise((res) => {
    const prev = document.activeElement;
    const done = (v) => { wrap.classList.remove("in"); removeEventListener("keydown", key, true); setTimeout(() => wrap.remove(), 220); try { prev && prev.focus(); } catch (_) {} res(v); };
    const key = (e) => { if (e.key === "Escape") { e.preventDefault(); done(false); } };
    const yes = el("button", { class: `btn ${danger ? "danger solid" : "primary"}`, type: "button", onclick: () => done(true) }, ok);
    const wrap = el("div", { class: "ask", role: "dialog", "aria-modal": "true", onclick: (e) => { if (e.target === wrap) done(false); } },
      el("div", { class: "ask-card" },
        el("span", { class: `ask-ic${danger ? " bad" : ""}`, "aria-hidden": "true" }, danger ? "!" : "?"),
        el("p", { class: "ask-t" }, msg),
        el("div", { class: "ask-btns" }, cancel ? el("button", { class: "btn", type: "button", onclick: () => done(false) }, cancel) : null, yes)));
    document.body.append(wrap); addEventListener("keydown", key, true);
    requestAnimationFrame(() => { wrap.classList.add("in"); yes.focus(); });
  });
  const DEL = { ok: "Delete", danger: true };

  /* ---------------------------------------------------------- dropdown (in the site's style) */
  const dropdown = (options, value, onPick) => {
    let cur = value;
    const label = el("span", { class: "dd-v" }, cur);
    const btn = el("button", { class: "dd-btn", type: "button", "aria-haspopup": "listbox", "aria-expanded": "false" }, label, el("i", { class: "dd-ar", "aria-hidden": "true" }));
    const list = el("div", { class: "dd-list", role: "listbox" });
    const box = el("div", { class: "dd" }, btn, list);
    const shut = () => { box.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); removeEventListener("pointerdown", out, true); removeEventListener("keydown", keys, true); };
    const out = (e) => { if (!box.contains(e.target)) shut(); };
    const keys = (e) => {
      const items = [...list.children], i = items.indexOf(document.activeElement);
      if (e.key === "Escape") { e.preventDefault(); shut(); btn.focus(); }
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const n = items[Math.max(0, Math.min(items.length - 1, (i < 0 ? items.findIndex((x) => x.classList.contains("on")) : i) + (e.key === "ArrowDown" ? 1 : -1)))]; if (n) n.focus(); }
    };
    const pick = (o) => { cur = o; label.textContent = o; [...list.children].forEach((c) => c.classList.toggle("on", c.dataset.v === o)); shut(); btn.focus(); onPick(o); };
    options.forEach((o) => list.append(el("button", { type: "button", role: "option", class: o === cur ? "on" : "", "data-v": o, onclick: () => pick(o) }, o)));
    btn.addEventListener("click", () => {
      if (box.classList.contains("open")) return shut();
      box.classList.add("open"); btn.setAttribute("aria-expanded", "true");
      const r = btn.getBoundingClientRect(); box.classList.toggle("up", innerHeight - r.bottom < 240 && r.top > 240);
      addEventListener("pointerdown", out, true); addEventListener("keydown", keys, true);
      const on = list.querySelector(".on") || list.firstChild; if (on) on.focus();
    });
    return box;
  };

  /* ---------------------------------------------------------- automatic translation (Claude) */
  // Your Claude or OpenAI API key is kept only in this browser (like the GitHub key) — never in the website or the repository.
  const AI_LS = "mm-ai-key";
  const aiKey = () => { try { return localStorage.getItem(AI_LS) || ""; } catch (_) { return ""; } };
  const TR_SYS = {
    ar: "You translate short texts for a graphic designer's bilingual English/Arabic portfolio website. Translate the user's text into Arabic: natural, warm, professional Modern Standard Arabic as used in Jordan. If (and only if) the text contains HTML tags such as <em>, <b> or <br>, keep them around the matching words; never add tags, markdown or formatting that are not in the original. Keep brand, company and software names (e.g. Photoshop, Behance) as they are. Translate month names and words like 'Present' in dates, and write the numbers in Arabic-Indic digits. Reply with the translation only — no quotes, notes or explanations.",
    en: "You translate short texts for a graphic designer's bilingual English/Arabic portfolio website. Translate the user's text into English: natural, warm, professional wording. If (and only if) the text contains HTML tags such as <em>, <b> or <br>, keep them around the matching words; never add tags, markdown or formatting that are not in the original. Keep brand, company and software names as they are. Translate month names and words like 'الآن' in dates and use Western digits. Reply with the translation only — no quotes, notes or explanations.",
  };
  // Which service the key belongs to: Claude keys start with "sk-ant-", anything else is treated as an OpenAI key.
  const isOpenAI = () => !/^sk-ant-/.test(aiKey());
  const OA_MODELS = ["gpt-5-mini", "gpt-4.1-mini", "gpt-4o-mini", "gpt-5", "gpt-4.1", "gpt-4o"];
  const OA_LS = "mm-ai-model";
  // OpenAI hides its error replies from the browser on the chat endpoint, but its model list answers clearly:
  // use it to check the key and to pick a model this account can use.
  const pickOpenAIModel = async () => {
    let r;
    try { r = await fetch("https://api.openai.com/v1/models", { headers: { authorization: `Bearer ${aiKey()}` } }); }
    catch (_) { throw new Error("could not reach OpenAI — check your internet"); }
    if (r.status === 401) throw new Error("the OpenAI key is not valid");
    if (!r.ok) throw new Error(`OpenAI error ${r.status}`);
    const ids = new Set(((await r.json()).data || []).map((m) => m.id));
    const model = OA_MODELS.find((m) => ids.has(m)) || [...ids].filter((m) => /^gpt-[\d.]+(-mini)?$/.test(m)).sort().pop();
    if (!model) throw new Error("this OpenAI key has no chat model available");
    try { localStorage.setItem(OA_LS, model); } catch (_) {}
    return model;
  };
  const translateOpenAI = async (text, to) => {
    let model = ""; try { model = localStorage.getItem(OA_LS) || ""; } catch (_) {}
    if (!model) model = await pickOpenAIModel();
    let r;
    try {
      r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${aiKey()}` },
        body: JSON.stringify({ model, messages: [{ role: "system", content: TR_SYS[to] }, { role: "user", content: text }] }),
      });
    } catch (_) {
      try { localStorage.removeItem(OA_LS); } catch (_) {}
      throw new Error("OpenAI did not answer — check that the account has credit (platform.openai.com → Billing)");
    }
    let j = null; try { j = await r.json(); } catch (_) {}
    if (!r.ok) {
      const e = (j && j.error) || {};
      if (r.status === 404 || e.code === "model_not_found") { try { localStorage.removeItem(OA_LS); } catch (_) {} }
      if (r.status === 401) throw new Error("the OpenAI key is not valid");
      if (r.status === 429) throw new Error(e.code === "insufficient_quota" ? "the OpenAI account has no credit left" : "too many requests — wait a moment");
      throw new Error(e.message || `OpenAI error ${r.status}`);
    }
    const c = j && j.choices && j.choices[0] && j.choices[0].message;
    if (c && c.refusal) throw new Error("OpenAI declined this text");
    return String((c && c.content) || "").trim();
  };
  // never let the translation add tags the original did not have
  const translate = async (text, to) => {
    const out = await translateAny(text, to);
    return /<[a-z\/]/i.test(text) ? out : out.replace(/<\/?[a-z][^>]*>/gi, "").replace(/\*\*|__/g, "").trim();
  };
  const translateAny = async (text, to) => {
    if (isOpenAI()) return translateOpenAI(text, to);
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": aiKey(), "anthropic-version": "2026-10-21", "anthropic-beta": "server-side-fallback-2026-07-01", "anthropic-dangerous-direct-browser-access": "true" },
      body: JSON.stringify({ model: "claude-opus-5-5", max_tokens: 2000, output_config: { effort: "low" }, fallbacks: "default", system: TR_SYS[to], messages: [{ role: "user", content: text }] }),
    });
    let j = null; try { j = await r.json(); } catch (_) {}
    if (!r.ok) { const m = (j && j.error && j.error.message) || `error ${r.status}`; throw new Error(r.status === 401 ? "the Claude key is not valid" : m); }
    if (j.stop_reason === "refusal") throw new Error("Claude declined this text");
    return (j.content || []).filter((b) => b.type === "text").map((b) => b.text).join("").trim();
  };
  // which language you wrote by hand in this session — the translation never overwrites it
  const hand = new Map();
  const touch = (id, l) => { const s = hand.get(id) || {}; s[l] = true; hand.set(id, s); };
  const touched = (id, l) => !!(hand.get(id) || {})[l];
  const trT = new Map();
  let trBusy = 0;
  const trPill = () => { const p = $("#trpill"); if (p) { p.hidden = !trBusy; p.textContent = "⇄ Translating…"; } };
  // after you stop typing in one language, fill the other one (unless you typed that one yourself)
  const autoFill = (id, from, get, put, { force = false, now = false } = {}) => {
    const to = from === "en" ? "ar" : "en";
    if (!aiKey() || (!force && touched(id, to))) return;
    clearTimeout(trT.get(id));
    trT.set(id, setTimeout(async () => {
      const src = String(get(from) || "").trim(); if (!src) return;
      trBusy++; trPill();
      try { const out = await translate(src, to); if (out && (force || !touched(id, to)) && String(get(from) || "").trim() === src) { put(to, out); dirty = true; updatePill(); } }
      catch (e) { toast(`Translation failed: ${e.message}`, "bad", 6000); }
      finally { trBusy--; trPill(); }
    }, now ? 0 : 1100));
  };
  // English + Arabic boxes that fill each other
  const biPair = ({ id, get, set, long = false, onSet }) => {
    const box = {};
    const put = (l, v) => { set(l, v); if (box[l]) box[l].value = v; onSet && onSet(l); };
    ["en", "ar"].forEach((l) => { box[l] = input(get(l) ?? "", (x) => { set(l, x); touch(id, l); onSet && onSet(l); autoFill(id, l, get, put); }, { long, dir: l === "ar" ? "rtl" : undefined }); });
    const tr = (from) => aiKey() ? el("button", { class: "tr-btn", type: "button", title: from === "en" ? "Translate the English into Arabic" : "Translate the Arabic into English", onclick: () => autoFill(id, from, get, put, { force: true, now: true }) }, from === "en" ? "⇄ to Arabic" : "⇄ to English") : null;
    return el("div", { class: "bi" },
      el("div", {}, el("div", { class: "lang" }, "ENGLISH", tr("en")), box.en),
      el("div", { class: "ar" }, el("div", { class: "lang" }, "العربي", tr("ar")), box.ar));
  };
  // the box where you paste the key (you paste it yourself; it stays in this browser)
  const trLabel = () => $$("[data-tr]").forEach((b) => { const lb = b.querySelector(".lb"); if (lb) lb.textContent = aiKey() ? "Translation ✓" : "Translation"; else b.textContent = aiKey() ? "⇄ Translation ✓" : "⇄ Translation"; });
  const aiSettings = () => {
    const inp = el("input", { type: "password", placeholder: "sk-…", autocomplete: "off", value: aiKey() });
    const msg = el("p", { class: "ask-t", style: "margin:6px 0 0;font-size:12.5px;color:var(--muted)" }, aiKey() ? "Automatic translation is on." : "Paste your OpenAI or Claude API key to turn on automatic English ⇄ Arabic translation.");
    const close = () => { wrap.classList.remove("in"); setTimeout(() => wrap.remove(), 200); };
    const save = async () => {
      const k = inp.value.trim();
      try { localStorage.removeItem("mm-ai-model"); if (k) localStorage.setItem(AI_LS, k); else localStorage.removeItem(AI_LS); } catch (_) {}
      if (!k) { msg.textContent = "Key removed — automatic translation is off."; trLabel(); render(); return; }
      msg.textContent = "Checking the key…";
      try { const out = await translate("Hello, welcome to my portfolio.", "ar"); msg.textContent = `It works ✓  “${out}”`; trLabel(); render(); }
      catch (e) { msg.textContent = `That didn't work: ${e.message}`; }
    };
    const wrap = el("div", { class: "ask", role: "dialog", "aria-modal": "true", onclick: (e) => { if (e.target === wrap) close(); } },
      el("div", { class: "ask-card", style: "text-align:start" },
        el("p", { class: "ask-t", style: "margin:0 0 4px;font-weight:700" }, "⇄ Automatic translation"),
        el("p", { class: "ask-t", style: "margin:0 0 12px;font-size:12.5px;color:var(--muted)" }, "Write in one language and the other fills itself. Your key is saved only in this browser — it never goes on the website or into GitHub."),
        el("div", { class: "f" }, el("label", {}, "OpenAI or Claude API key"), inp), msg,
        el("div", { class: "ask-btns", style: "margin-top:14px" }, el("button", { class: "btn", type: "button", onclick: close }, "Close"), el("button", { class: "btn primary", type: "button", onclick: save }, "Save"))));
    document.body.append(wrap); requestAnimationFrame(() => { wrap.classList.add("in"); inp.focus(); });
  };

  /* ---------------------------------------------------------- voice typing in the dashboard */
  // focus any text box → a 🎤 appears at its end; it listens in the box's language (Chrome / Edge / Safari)
  (() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return;
    const b = el("button", { class: "dash-mic", type: "button", title: "Type with your voice" }, "🎤");
    let target = null, rec = null, on = false, hideT = 0;
    const place = () => { if (!target || !b.isConnected) return; const r = target.getBoundingClientRect(); const rtl = target.dir === "rtl"; b.style.left = `${Math.round(rtl ? r.left + 6 : r.right - 34)}px`; b.style.top = `${Math.round(r.top + Math.min(r.height, 44) / 2 - 14)}px`; requestAnimationFrame(place); };
    const stop = () => { on = false; b.classList.remove("on"); try { rec && rec.stop(); } catch (_) {} };
    b.addEventListener("pointerdown", (e) => e.preventDefault());
    b.addEventListener("click", () => {
      if (on) return stop(); if (!target) return;
      rec = new SR(); rec.lang = target.dir === "rtl" ? "ar-JO" : "en-US"; rec.continuous = true; rec.interimResults = false;
      rec.onresult = (e) => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { const t = e.results[i][0].transcript.trim(), v = target.value, s = target.selectionStart ?? v.length; const sp = s > 0 && !/\s$/.test(v.slice(0, s)) ? " " : ""; target.setRangeText(sp + t, s, target.selectionEnd ?? s, "end"); target.dispatchEvent(new Event("input", { bubbles: true })); } };
      rec.onerror = (e) => { stop(); if (e.error === "not-allowed") toast("Allow the microphone for this page to type with your voice", "bad", 6000); };
      rec.onend = () => { if (on) stop(); };
      on = true; b.classList.add("on"); rec.start();
    });
    addEventListener("focusin", (e) => {
      const t = e.target; if (!t.matches || !t.matches('textarea, input[type="text"], input:not([type])')) return;
      clearTimeout(hideT); if (target !== t && on) stop(); target = t; if (!b.isConnected) document.body.append(b); place();
    });
    addEventListener("focusout", () => { hideT = setTimeout(() => { if (on) return; b.remove(); target = null; }, 200); });
  })();

  /* ---------------------------------------------------------- the dashboard as an app (PWA) */
  if ("serviceWorker" in navigator && location.protocol !== "file:") addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let installEvt = null;
  const paintInstall = () => $$("[data-install]").forEach((b) => (b.hidden = standalone() || !(installEvt || isIOS)));
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; paintInstall(); });
  addEventListener("appinstalled", () => { installEvt = null; paintInstall(); toast("Dashboard installed ✓ — open it from your apps", "ok", 5000); });
  const installApp = async () => {
    if (installEvt) { installEvt.prompt(); const { outcome } = await installEvt.userChoice; if (outcome === "accepted") installEvt = null; paintInstall(); return; }
    if (isIOS) ask("On iPhone / iPad: tap the Share button (□↑) in Safari, then “Add to Home Screen”.", { ok: "OK", cancel: "" });
  };

  /* ---------------------------------------------------------- GitHub */
  const b64enc = (str) => { const b = new TextEncoder().encode(str); let s = ""; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(s); };
  const b64dec = (b) => new TextDecoder().decode(Uint8Array.from(atob(String(b).replace(/\s/g, "")), (c) => c.charCodeAt(0)));
  const blobB64 = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1] || ""); r.onerror = rej; r.readAsDataURL(blob); });
  const encPath = (p) => p.split("/").map(encodeURIComponent).join("/");

  const gh = async (path, opt = {}) => {
    const r = await fetch(`https://api.github.com/repos/${cfg.repo}${path}`, {
      ...opt, cache: "no-store",
      headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${cfg.token}`, "X-GitHub-Api-Version": "2022-11-28", ...(opt.body ? { "Content-Type": "application/json" } : {}) },
    });
    if (!r.ok) { const e = new Error(`GitHub ${r.status}`); e.status = r.status; try { e.msg = (await r.json()).message; } catch (_) {} throw e; }
    return r.status === 204 ? null : r.json();
  };
  const getFile = async (path) => {
    if (DEMO) return demoFiles.has(path) ? { text: demoFiles.get(path), sha: "demo" } : null;
    try { const j = await gh(`/contents/${encPath(path)}?ref=${encodeURIComponent(cfg.branch)}`); return { text: b64dec(j.content || ""), sha: j.sha }; }
    catch (e) { if (e.status === 404) return null; throw e; }
  };
  const putFile = async (path, b64, message, sha) => {
    if (DEMO) { demoFiles.set(path, b64.length < 200000 ? (() => { try { return b64dec(b64); } catch (_) { return ""; } })() : ""); return; }
    await gh(`/contents/${encPath(path)}`, { method: "PUT", body: JSON.stringify({ message, content: b64, branch: cfg.branch, ...(sha ? { sha } : {}) }) });
  };

  /* ---------------------------------------------------------- images */
  const isPath = (v) => typeof v === "string" && (/[\/]/.test(v) || /\.(png|jpe?g|webp|gif|svg|avif|mp4|webm|mov|pdf)$/i.test(v));
  const srcURL = (p) => previews.get(p) || (DEMO ? `../${p}` : `https://raw.githubusercontent.com/${cfg.repo}/${cfg.branch}/${encPath(p)}`);
  const asImg = (v) => (typeof v === "string" ? (isPath(v) ? { src: v } : { art: v }) : v || {});
  const thumbHTML = (v) => {
    const o = asImg(v);
    if (o.video) return `<video src="${esc(srcURL(o.video))}" muted playsinline></video>`;
    if (o.src) return `<img src="${esc(srcURL(o.src))}" alt="" loading="lazy">`;
    if (o.art && window.ART && window.ART.has(o.art)) return window.ART.render(o.art);
    return `<span class="empty">No image</span>`;
  };
  const thumb = (v, cls = "thumb") => el("div", { class: cls, html: thumbHTML(v) });

  const prepare = async (file) => {
    const ext0 = (file.name.split(".").pop() || "bin").toLowerCase();
    if (/^image\/(jpeg|png|webp)$/.test(file.type) && window.createImageBitmap) {
      try {
        const bmp = await createImageBitmap(file);
        const max = 2400, k = Math.min(1, max / Math.max(bmp.width, bmp.height));
        if (k < 1 || file.size > 1.6e6) {
          const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
          c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
          const type = file.type === "image/jpeg" ? "image/jpeg" : "image/webp";      // webp keeps transparency
          const blob = await new Promise((r) => c.toBlob(r, type, 0.88));
          if (blob) return { blob, ext: type === "image/jpeg" ? "jpg" : "webp" };
        }
      } catch (_) {}
    }
    return { blob: file, ext: ext0 };
  };
  /* a client logo, ready for the clients frame: its background taken away, the empty edges cut off,
     every colour turned white (like all the other client logos) and made big and sharp */
  const whiteLogo = async (file, { solid = false } = {}) => {   // solid: full white (a profile picture), else a soft 75% white (previous clients)
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      let w = img.naturalWidth || 800, h = img.naturalHeight || 400;
      const k0 = Math.min(1600 / Math.max(w, h), /svg/.test(file.type) ? 8 : 4); w = Math.max(1, Math.round(w * k0)); h = Math.max(1, Math.round(h * k0));
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h);
      const im = x.getImageData(0, 0, w, h), p = im.data;
      // the background: the colour all around the edge, if the edge is solid
      let n = 0, solid = 0, r = 0, g = 0, b = 0;
      const look = (i) => { n++; if (p[i + 3] > 200) { solid++; r += p[i]; g += p[i + 1]; b += p[i + 2]; } };
      for (let X = 0; X < w; X += 2) { look(X * 4); look(((h - 1) * w + X) * 4); }
      for (let Y = 0; Y < h; Y += 2) { look(Y * w * 4); look((Y * w + w - 1) * 4); }
      const bg = solid > n * 0.6 ? [r / solid, g / solid, b / solid] : null;
      const N = w * h;
      // 1) take the background away
      if (bg) for (let j = 0, i = 0; j < N; j++, i += 4) { const d = Math.hypot(p[i] - bg[0], p[i + 1] - bg[1], p[i + 2] - bg[2]); p[i + 3] = Math.round(p[i + 3] * Math.max(0, Math.min(1, (d - 24) / 70))); }

      // 2) a logo sitting inside a filled shape (a circle, a square, a card…): empty the shape, keep the things inside it,
      //    and keep only a thin outline of the shape so the logo still reads as itself
      const ring = new Uint8Array(N);
      {
        let opq = 0; const bins = new Map();
        for (let j = 0, i = 0; j < N; j++, i += 4) if (p[i + 3] > 200) { opq++; const k = ((p[i] >> 4) << 8) | ((p[i + 1] >> 4) << 4) | (p[i + 2] >> 4); bins.set(k, (bins.get(k) || 0) + 1); }
        if (opq > 200) {
          let top = 0, best = -1; bins.forEach((v, k) => { if (v > best) { best = v; top = k; } });
          const c0 = [((top >> 8) & 15) * 16 + 8, ((top >> 4) & 15) * 16 + 8, (top & 15) * 16 + 8];
          let sr = 0, sg = 0, sb = 0, sn = 0;
          for (let i = 0; i < N * 4; i += 4) if (p[i + 3] > 200 && Math.hypot(p[i] - c0[0], p[i + 1] - c0[1], p[i + 2] - c0[2]) < 40) { sr += p[i]; sg += p[i + 1]; sb += p[i + 2]; sn++; }
          const D = sn ? [sr / sn, sg / sn, sb / sn] : c0;
          const dist = new Float32Array(N); let nD = 0, nO = 0;
          for (let j = 0, i = 0; j < N; j++, i += 4) { dist[j] = Math.hypot(p[i] - D[0], p[i + 1] - D[1], p[i + 2] - D[2]); if (p[i + 3] > 200) { if (dist[j] < 50) nD++; else if (dist[j] > 80) nO++; } }
          // what can be reached from outside without crossing the shape's colour is NOT inside it
          const out = new Uint8Array(N), q = new Int32Array(N); let qh = 0, qt = 0;
          const pass = (j) => !(p[j * 4 + 3] > 200 && dist[j] < 50);
          const seed = (j) => { if (!out[j] && pass(j)) { out[j] = 1; q[qt++] = j; } };
          for (let X = 0; X < w; X++) { seed(X); seed((h - 1) * w + X); }
          for (let Y = 0; Y < h; Y++) { seed(Y * w); seed(Y * w + w - 1); }
          while (qh < qt) { const j = q[qh++], X = j % w; if (X > 0) seed(j - 1); if (X < w - 1) seed(j + 1); if (j >= w) seed(j - w); if (j < N - w) seed(j + w); }
          let enclosed = 0; for (let j = 0; j < N; j++) if (p[j * 4 + 3] > 200 && dist[j] > 80 && !out[j]) enclosed++;
          const shape = nD > opq * 0.35 && enclosed > opq * 0.015 && enclosed > nO * 0.6;
          if (shape) {
            // distance (in px) from the outside, to keep a thin outline along the shape's edge
            const dt = new Float32Array(N); for (let j = 0; j < N; j++) dt[j] = p[j * 4 + 3] > 100 ? 1e9 : 0;
            for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) { const j = Y * w + X; if (!dt[j]) continue; let v = dt[j]; if (X > 0) v = Math.min(v, dt[j - 1] + 1); if (Y > 0) v = Math.min(v, dt[j - w] + 1); if (X > 0 && Y > 0) v = Math.min(v, dt[j - w - 1] + 1.414); if (X < w - 1 && Y > 0) v = Math.min(v, dt[j - w + 1] + 1.414); dt[j] = v; }
            for (let Y = h - 1; Y >= 0; Y--) for (let X = w - 1; X >= 0; X--) { const j = Y * w + X; if (!dt[j]) continue; let v = dt[j]; if (X < w - 1) v = Math.min(v, dt[j + 1] + 1); if (Y < h - 1) v = Math.min(v, dt[j + w] + 1); if (X < w - 1 && Y < h - 1) v = Math.min(v, dt[j + w + 1] + 1.414); if (X > 0 && Y < h - 1) v = Math.min(v, dt[j + w - 1] + 1.414); dt[j] = v; }
            let bx0 = w, by0 = h, bx1 = 0, by1 = 0; for (let j = 0; j < N; j++) if (p[j * 4 + 3] > 100) { const X = j % w, Y = (j / w) | 0; if (X < bx0) bx0 = X; if (X > bx1) bx1 = X; if (Y < by0) by0 = Y; if (Y > by1) by1 = Y; }
            const RW = Math.max(2, Math.round(Math.min(bx1 - bx0, by1 - by0) * 0.022));
            for (let j = 0, i = 0; j < N; j++, i += 4) {
              const a = p[i + 3]; if (!a) continue;
              const inner = Math.max(0, Math.min(1, (dist[j] - 35) / 50));            // 0 = the shape's colour, 1 = something inside it
              const edge = dt[j] <= RW ? 1 : dt[j] <= RW + 1.5 ? (RW + 1.5 - dt[j]) / 1.5 : 0;
              p[i + 3] = Math.round(a * Math.max(inner, edge)); if (edge > inner) ring[j] = 1;
            }
          }
        }
      }

      // 3) note how light each part of what is left is, and where it is
      let x0 = w, y0 = h, x1 = -1, y1 = -1;
      const lum = new Float32Array(N); let lo = 255, hi = 0, sum = 0, wt = 0;
      for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) {
        const j = Y * w + X, i = j * 4, a = p[i + 3];
        lum[j] = 0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2];
        if (a > 60 && !ring[j]) { lo = Math.min(lo, lum[j]); hi = Math.max(hi, lum[j]); sum += lum[j] * a; wt += a; }
        if (a > 16) { if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
      }
      // 2) white logo that keeps its details: the main colour becomes white, the other parts soft lighter / greyer whites,
      //    and the whole logo a little see-through (like the other client logos)
      // the range from the solid parts only (the soft edges blend with the old background and would skew it)
      const hist = new Float64Array(256); let tot = 0;
      for (let j = 0; j < w * h; j++) if (p[j * 4 + 3] > 200 && !ring[j]) { hist[Math.round(lum[j])]++; tot++; }
      if (tot > 50) { let acc = 0; lo = 0; for (; lo < 255 && (acc += hist[lo]) < tot * 0.02; lo++); acc = 0; hi = 255; for (; hi > 0 && (acc += hist[hi]) < tot * 0.02; hi--); if (hi < lo) hi = lo; }
      const span = Math.max(1, hi - lo), darkMain = wt && (sum / wt - lo) < span / 2, OP = solid ? 1 : 0.75;
      for (let j = 0, i = 0; j < w * h; j++, i += 4) {
        const t = (lum[j] - lo) / span, k = darkMain ? 1 - t : t;         // 1 = the logo's main tone
        const v = ring[j] || hi - lo < 18 ? 255 : Math.round(150 + 105 * Math.max(0, Math.min(1, k)));
        p[i] = p[i + 1] = p[i + 2] = v; p[i + 3] = Math.round(p[i + 3] * OP);
      }
      if (x1 < 0) throw new Error("This picture looks empty");
      x.putImageData(im, 0, 0);
      const cw = x1 - x0 + 1, ch = y1 - y0 + 1, s = 900 / Math.max(cw, ch), pad = 6;
      const o = document.createElement("canvas"); o.width = Math.round(cw * s) + pad * 2; o.height = Math.round(ch * s) + pad * 2;
      const ox = o.getContext("2d"); ox.imageSmoothingQuality = "high"; ox.drawImage(c, x0, y0, cw, ch, pad, pad, o.width - pad * 2, o.height - pad * 2);
      const blob = await new Promise((res) => o.toBlob(res, "image/png"));
      if (!blob) throw new Error("Could not prepare the logo");
      return { blob, ext: "png" };
    } finally { URL.revokeObjectURL(url); }
  };
  let queue = Promise.resolve(), pending = 0;
  const upload = (file, { logo = false, solid = false } = {}) => {
    pending++;
    const job = queue.then(async () => {
      if (file.size > 45e6) throw new Error(`${file.name} is too big (max 45 MB)`);
      const { blob, ext } = logo && /^image\//.test(file.type) ? await whiteLogo(file, { solid }) : await prepare(file);
      const d = new Date(), base = (file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40)) || "image";
      const path = `images/${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}/${base}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
      toast(`Uploading ${file.name}…`, "", 0);
      await putFile(path, await blobB64(blob), `Upload ${path}`);
      previews.set(path, URL.createObjectURL(blob));
      return path;
    });
    queue = job.catch(() => {});
    return job.finally(() => { pending--; if (!pending) toast("Uploaded ✓ — press “Save & publish” when you are done", "ok"); });
  };
  const pickFiles = ({ multiple = false, accept = "image/*" } = {}) => new Promise((res) => {
    const i = el("input", { type: "file", accept, multiple, style: "display:none" });
    i.addEventListener("change", () => { res([...i.files]); i.remove(); });
    document.body.append(i); i.click();
  });
  // files go up in name order (1, 2, 3 … 10), not in the order the computer lists them
  const byName = (files) => [...files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" }));
  const uploadMany = async (files) => {
    const out = [];
    for (const f of byName(files)) { try { out.push(await upload(f)); } catch (e) { toast(`Upload failed: ${e.msg || e.message}`, "bad", 6000); } }
    return out;
  };
  // add previous clients straight from their logos: pick one or more pictures — each becomes a client, white and sized for the frame
  const addClientLogos = async () => {
    const files = await pickFiles({ multiple: true, accept: "image/*" }); if (!files.length) return 0;
    let n = 0;
    for (const f of byName(files)) { try { const p = await upload(f, { logo: true }); D.content.clients.push({ name: "", logo: p }); n++; markDirty(); render(); } catch (e) { toast(`Upload failed: ${e.msg || e.message}`, "bad", 6000); } }
    return n;
  };

  /* ---------------------------------------------------------- drag & drop */
  // Any item in a list or a board can be dragged to its new place. apply(from, to) updates the data.
  // Mouse: press anywhere on the item and drag. Phone: hold the item a moment, then drag (or drag its ⠿ at once).
  // zone = the part of the item that can be grabbed (its title bar, when the rest of it is a form).
  const NO_DRAG = "input,select,textarea,button,a,[contenteditable]";
  let dragEnd = 0, touchDrag = false;
  addEventListener("click", (e) => { if (performance.now() - dragEnd < 350) { e.preventDefault(); e.stopPropagation(); } }, true);   // letting go is not a click
  addEventListener("touchmove", (e) => { if (touchDrag) e.preventDefault(); }, { passive: false });
  const scrollerOf = (n) => { for (let p = n.parentElement; p && p !== document.body; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight + 4) return p; return document.scrollingElement; };
  const sortable = (box, sel, apply, zone) => {
    box.classList.add("can-sort");
    box.addEventListener("dragstart", (e) => { if (!e.target.matches || !e.target.matches("input,textarea")) e.preventDefault(); });   // no browser picture-drag
    box.addEventListener("pointerdown", (e) => {
      if (e.button > 0 || !e.isPrimary) return;
      const it = e.target.closest(sel); if (!it || it.parentElement !== box) return;
      const onGrip = !!e.target.closest(".grip");
      if (!onGrip) {
        if (e.target.closest(NO_DRAG)) return;
        if (zone) { const z = e.target.closest(zone); if (!z || z.closest(sel) !== it) return; }
      }
      const items = () => [...box.children].filter((c) => c.matches(sel) && !c.classList.contains("ghost"));
      const touch = e.pointerType !== "mouse", hold = touch && !onGrip, sx = e.clientX, sy = e.clientY, from = items().indexOf(it);
      let drag = false, ghost = null, raf = 0, holdT = 0, lastX = sx, lastY = sy, last = null, sc = null;
      const place = () => {
        let over = document.elementFromPoint(lastX, lastY); while (over && !(over.parentElement === box && over.matches(sel))) over = over.parentElement;
        if (!over || over === it) { last = null; return; }
        if (over === last) return; last = over;      // items of different heights: no jumping back and forth
        const list = [...box.children]; box.insertBefore(it, list.indexOf(it) < list.indexOf(over) ? over.nextSibling : over);
      };
      const auto = () => {
        if (!drag) return;
        const pg = sc === document.scrollingElement, r = pg ? { top: 0, bottom: innerHeight } : sc.getBoundingClientRect(), edge = 80;
        const d = lastY < r.top + edge ? lastY - r.top - edge : lastY > r.bottom - edge ? lastY - r.bottom + edge : 0;
        if (d) { sc.scrollBy({ top: Math.max(-18, Math.min(18, d / 4)), behavior: "instant" }); place(); }
        raf = requestAnimationFrame(auto);
      };
      const begin = () => {
        drag = true; touchDrag = touch; sc = scrollerOf(box); const r = it.getBoundingClientRect();
        ghost = it.cloneNode(true); ghost.classList.add("ghost");
        Object.assign(ghost.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
        document.body.append(ghost); it.classList.add("placeholder"); document.body.classList.add("dragging"); raf = requestAnimationFrame(auto);
        follow();
      };
      const follow = () => { ghost.style.transform = `translate(${lastX - sx}px, ${lastY - sy}px) rotate(1.2deg) scale(1.02)`; };
      const move = (ev) => {
        if (ev.pointerId !== e.pointerId) return;
        lastX = ev.clientX; lastY = ev.clientY;
        if (!drag) {
          const far = Math.hypot(lastX - sx, lastY - sy);
          if (hold) { if (far > 10) stop(); return; }       // a swipe scrolls the page as usual
          if (far < 6) return;
          begin();
        }
        ev.preventDefault(); follow(); place();
      };
      const stop = () => {
        clearTimeout(holdT); cancelAnimationFrame(raf); touchDrag = false;
        removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", cancel); removeEventListener("keydown", esc, true); removeEventListener("contextmenu", noMenu, true);
        if (ghost) ghost.remove(); it.classList.remove("placeholder"); document.body.classList.remove("dragging");
      };
      const up = (ev) => {
        if (ev.pointerId !== e.pointerId) return;
        const was = drag; stop(); if (!was) return;
        dragEnd = performance.now();
        const to = items().indexOf(it);
        if (to !== from && to > -1) { apply(from, to); markDirty(); }
        render();
      };
      const cancel = (ev) => { if (ev && ev.pointerId != null && ev.pointerId !== e.pointerId) return; const was = drag; stop(); drag = false; if (was) { dragEnd = performance.now(); render(); } };
      const esc = (ev) => { if (ev.key === "Escape" && drag) { ev.preventDefault(); ev.stopPropagation(); cancel(); } };
      const noMenu = (ev) => { if (touch) ev.preventDefault(); };
      addEventListener("pointermove", move, { passive: false }); addEventListener("pointerup", up); addEventListener("pointercancel", cancel); addEventListener("keydown", esc, true); addEventListener("contextmenu", noMenu, true);
      if (hold) holdT = setTimeout(begin, 300);
    });
  };
  const moveItem = (arr, from, to) => arr.splice(to, 0, arr.splice(from, 1)[0]);
  // the clients inside one list follow the given order of names; each client's own items keep their order
  const orderClients = (all, test, names) => {
    const nm = (x) => ((x && x.brand) || "").trim(), rank = (x) => { const r = names.indexOf(nm(x)); return r < 0 ? names.length : r; };
    const slots = all.map((x, i) => (test(x) ? i : -1)).filter((i) => i >= 0);
    const items = slots.map((i, k) => [all[i], k]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]);
    slots.forEach((i, k) => (all[i] = items[k][0]));
  };
  // drop picture files from the computer onto a box
  const fileDrop = (node, onFiles) => {
    node.addEventListener("dragover", (e) => { if ([...(e.dataTransfer?.types || [])].includes("Files")) { e.preventDefault(); e.stopPropagation(); node.classList.add("drop"); } });
    node.addEventListener("dragleave", (e) => { if (!node.contains(e.relatedTarget)) node.classList.remove("drop"); });
    node.addEventListener("drop", (e) => { if (!e.dataTransfer?.files?.length) return; e.preventDefault(); e.stopPropagation(); node.classList.remove("drop"); onFiles([...e.dataTransfer.files]); });
  };
  const replaceIn = async (arr, i, files) => {
    const f = files && files[0] ? files[0] : (await pickFiles())[0]; if (!f) return;
    try { const p = await upload(f); const cur = arr[i]; if (cur && typeof cur === "object" && "format" in cur) { delete cur.art; delete cur.video; cur.src = p; } else arr[i] = { src: p }; markDirty(); render(); }
    catch (e) { toast(`Upload failed: ${e.msg || e.message}`, "bad", 6000); }
  };

  /* ---------------------------------------------------------- draft */
  let onDirty = null;                 // the live preview listens for changes
  const markDirty = () => { dirty = true; updatePill(); if (onDirty) onDirty(); };
  const updatePill = () => {
    const p = $("#pill"), bar = $("#savebar"); if (!p) return;
    p.textContent = DEMO ? "Demo · changes are not saved" : "You have unsaved changes";
    if (bar) { const show = dirty || saving; if (show && bar.hidden) { bar.hidden = false; requestAnimationFrame(() => bar.classList.add("in")); } else if (!show) { bar.classList.remove("in"); bar.hidden = true; } }
  };
  // Ctrl+S / ⌘S = Save & publish
  addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && $("#save")) { e.preventDefault(); if (dirty && !saving) save(); } });
  addEventListener("beforeunload", (e) => { if (dirty && !DEMO) { e.preventDefault(); e.returnValue = ""; } });

  const cleanText = () => {
    const out = { en: {}, ar: {} };
    ["en", "ar"].forEach((l) => Object.entries(D.text[l] || {}).forEach(([k, v]) => { if (typeof v === "string" && v !== STR[l]?.[k]) out[l][k] = v; }));
    return out;
  };
  // Something else changed the site while this dashboard was open (another tab, another device, Claude):
  // both sets of changes are kept. base = what this dashboard opened with, m = what is here now, t = what is on the site now
  let BASE = null, baseText = "";
  const sameV = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const plainO = (v) => v && typeof v === "object" && !Array.isArray(v);
  const merge3 = (b, m, t) => {
    if (sameV(m, t) || sameV(t, b)) return m;
    if (sameV(m, b)) return t;
    if (plainO(m) && plainO(t)) {
      const o = {}, B = plainO(b) ? b : {};
      [...new Set([...Object.keys(m), ...Object.keys(t)])].forEach((k) => { const v = merge3(B[k], m[k], t[k]); if (v !== undefined) o[k] = v; });
      return o;
    }
    if (Array.isArray(m) && Array.isArray(t) && [...m, ...t].every(plainO)) {
      const S = (a) => new Set((Array.isArray(a) ? a : []).map((x) => JSON.stringify(x))), inB = S(b), inT = S(t), inM = S(m);
      const id = (x) => x.src || x.logo || x.id || "", mine = new Set(m.map(id).filter(Boolean));
      const was = new Set((Array.isArray(b) ? b : []).map(id).filter(Boolean));
      const byId = new Map(t.filter(id).map((x) => [id(x), x]));
      // untouched here: gone if it was deleted there, or as it was edited there
      const out = m.map((x) => (!inB.has(JSON.stringify(x)) || inT.has(JSON.stringify(x)) ? x : byId.get(id(x)) || null)).filter(Boolean);
      // added there: next to the one it follows there
      t.forEach((x, i) => {
        const j = JSON.stringify(x); if (inB.has(j) || inM.has(j) || (id(x) && (mine.has(id(x)) || was.has(id(x))))) return;
        const p = i ? out.findIndex((y) => sameV(y, t[i - 1])) : -1; out.splice(p + 1, 0, x);
      });
      return out;
    }
    return m;
  };
  const save = async () => {
    if (saving) return;
    if (pending) { toast("Wait for the uploads to finish…"); return; }
    saving = true; const b = $("#save"); if (b) { b.disabled = true; b.textContent = "Publishing…"; }
    try {
      const cur = await getFile("data/site.json");
      if (cur && cur.text && baseText && cur.text !== baseText) {
        let there = null; try { there = normal(JSON.parse(cur.text)); } catch (_) {}
        if (there) { const all = merge3(BASE, clone(D), there); D.site = all.site; D.content = all.content; D.text = all.text; toast("The site had newer changes — they were kept together with yours ✓", "ok", 7000); render(); }
      }
      const json = JSON.stringify({ updated: new Date().toISOString(), site: D.site, content: D.content, text: cleanText() }, null, 2) + "\n";
      await putFile("data/site.json", b64enc(json), "Update site from admin", cur && cur.sha);
      baseText = json; BASE = clone(D);
      dirty = false; updatePill(); if (view === "live") LIVE.show();
      toast(DEMO ? "Demo: this would be published now (nothing was saved)" : "Published ✓ — your site updates in about a minute", "ok", 6000);
    } catch (e) {
      toast(e.status === 401 || e.status === 403 ? "Your access key can’t write to the repository — sign in again" : `Could not publish: ${e.msg || e.message}`, "bad", 8000);
    } finally { saving = false; if (b) { b.disabled = false; b.innerHTML = '<span class="save-l">Save &amp; publish</span><span class="save-s">Save</span>'; } updatePill(); }
  };

  /* ---------------------------------------------------------- labels */
  const LABEL = {
    name: "Name", industry: "Industry", year: "Year", accent: "Accent colour", tagline: "Short description", teaser: "Card image (on the page)",
    cover: "Cover image", logo: "Logo", palette: "Colours", hex: "Colour", fonts: "Fonts", family: "Font name", css: "Font (CSS)", weight: "Weight",
    spacing: "Letter spacing", italic: "Italic", role: "Role", applications: "Mockups", label: "Caption", pattern: "Pattern image",
    posters: "Posters", more: "More images", client: "Client", idea: "The idea", deliverables: "Deliverables", main: "Main image",
    style: "Text style", glyph: "Small icon", brand: "Client", format: "Size", years: "Years", place: "Company / studio", note: "What you did",
    short: "Short (2 letters)", location: "Location", titleFont: "Font for section titles", cv: "CV (PDF file)", portrait: "Your photo", aboutPhoto: "About photo (wide)",
    email: "Email", phone: "Phone", sticker: "Sticker on “Portfolio”", links: "Links", behance: "Behance", instagram: "Instagram",
    linkedin: "LinkedIn", whatsapp: "WhatsApp link", experience: "Experience", education: "Education", school: "University / school", degree: "Degree", tools: "Tools", id: "ID (no spaces)", kind: "What it is (the small line)",
  };
  const HINT = {
    aboutPhoto: "The wide picture at the top of About — you on one side, the intro text on the empty side. Empty = the one already there.",
    email: "Leave empty to hide it from the site.", phone: "Leave empty to hide it.", whatsapp: "Format: https://wa.me/9627XXXXXXXX",
    id: "Short, lowercase, unique — e.g. hayl", accent: "The colour used on this brand’s card", css: "Usually the same as the font name",
    cv: "Upload your CV as PDF — the CV button on the site opens it.", tiles: "",
  };
  const SELECT = {
    style: ["serif", "caps", "bold", "script", "thin", "arabic"], glyph: ["none", "arch", "moon", "drop", "star", "ring", "leaf"],
    titleFont: ["Unbounded", "Urbanist", "Syne"], format: ["post", "square", "story"],
  };
  const IMG_STR = new Set(["portrait", "aboutPhoto", "sticker", "logo"]);     // site settings that hold a picture path
  const HIDE = new Set(["respectReducedMotion", "map", "updated"]);
  const human = (k) => LABEL[k] || String(k).replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
  const isBi = (v) => v && typeof v === "object" && !Array.isArray(v) && ("en" in v || "ar" in v) && Object.keys(v).every((k) => k === "en" || k === "ar");
  const isImgObj = (v) => v && typeof v === "object" && !Array.isArray(v) && ("art" in v || "src" in v || "video" in v);
  const titleOf = (v, i) => {
    if (v && typeof v === "object") { const n = v.name || v.brand || v.client || v.family || v.hex || v.place || v.school || v.years || v.short; if (n) return (typeof n === "object" ? n.en || n.ar : n) || `Item ${i + 1}`; if (v.label) return typeof v.label === "object" ? v.label.en || v.label.ar : v.label; }
    return typeof v === "string" ? v : `Item ${i + 1}`;
  };
  const blankLike = (v) => {
    if (Array.isArray(v)) return [];
    if (isImgObj(v)) { const o = { src: "" }; Object.keys(v).forEach((k) => { if (!["art", "src", "video"].includes(k)) o[k] = blankLike(v[k]); }); return o; }
    if (isBi(v)) return { en: "", ar: "" };
    if (v && typeof v === "object") { const o = {}; Object.keys(v).forEach((k) => (o[k] = blankLike(v[k]))); return o; }
    if (typeof v === "number") return v;
    if (typeof v === "boolean") return false;
    return "";
  };
  const TEMPLATE = {
    experience: () => ({ years: { en: "", ar: "" }, place: { en: "", ar: "" }, role: { en: "", ar: "" } }),
    education: () => ({ years: { en: "", ar: "" }, school: { en: "", ar: "" }, degree: { en: "", ar: "" } }),
    tools: () => ({ short: "", name: "" }),
    clients: () => ({ name: "", logo: "" }),
    menus: () => ({ name: "", src: "" }),
    posters: () => ({ name: "", src: "" }),
    packaging: () => ({ name: "", src: "" }),
    more: () => ({ name: "", src: "" }),
    heroCards: () => ({ src: "" }),
    palette: () => ({ hex: "#7c3aed", name: { en: "", ar: "" } }),
    applications: () => ({ src: "", label: { en: "", ar: "" } }),
    posters: () => ({ src: "", name: "", label: { en: "", ar: "" } }),
    more: () => ({ src: "" }),
    cover: () => ({ src: "", name: "", kind: { en: "", ar: "" } }),
  };

  /* ---------------------------------------------------------- generic editors */
  const imgPicker = (get, set, { accept = "image/*,video/mp4", allowVideo = true, logo = false } = {}) => {
    const box = el("div", { class: "pick" });
    const draw = () => {
      const v = get(), o = asImg(v);
      box.replaceChildren(
        thumb(v),
        el("div", { class: "acts" },
          el("button", { class: "btn small", type: "button", onclick: async () => {
            const [f] = await pickFiles({ accept }); if (!f) return;
            try { const p = await upload(f, { logo }); set(f.type.startsWith("video/") && allowVideo ? { video: p } : { src: p }); markDirty(); draw(); } catch (e) { toast(`Upload failed: ${e.msg || e.message}`, "bad", 6000); }
          } }, o.src || o.video ? "Replace" : "Upload"),
          (o.src || o.video || o.art) ? el("button", { class: "btn small danger", type: "button", onclick: () => { set(null); markDirty(); draw(); } }, "Remove") : null,
          o.art && !o.src ? el("span", { class: "path" }, "Sample illustration") : el("span", { class: "path" }, o.src || o.video || ""),
        ),
      );
    };
    draw(); return box;
  };
  const input = (val, onIn, { long = false, dir } = {}) => {
    const n = el(long ? "textarea" : "input", long ? { dir } : { type: "text", dir });
    n.value = val ?? ""; n.addEventListener("input", () => { onIn(n.value); markDirty(); });
    return n;
  };

  // edit obj[key] in place
  const edit = (obj, key, path = []) => {
    const v = obj[key], label = human(key), hint = HINT[key];
    if (HIDE.has(key)) return null;
    const wrap = (...kids) => el("div", { class: "f" }, el("label", {}, label), ...kids, hint ? el("span", { class: "hint" }, hint) : null);

    if (IMG_STR.has(key) && (typeof v === "string" || v == null))
      return wrap(imgPicker(() => (obj[key] ? { src: obj[key] } : null), (o) => (obj[key] = o ? o.src || o.video || "" : ""), { allowVideo: false, logo: key === "logo" && (D.content.clients || []).includes(obj) }));
    if (key === "cv")
      return wrap(el("div", { class: "pick" },
        el("span", { class: "path" }, obj.cv || "No CV uploaded yet"),
        el("button", { class: "btn small", type: "button", onclick: async () => { const [f] = await pickFiles({ accept: "application/pdf" }); if (!f) return; try { obj.cv = await upload(f); markDirty(); render(); } catch (e) { toast(`Upload failed: ${e.msg || e.message}`, "bad"); } } }, obj.cv ? "Replace PDF" : "Upload PDF"),
        obj.cv ? el("button", { class: "btn small danger", type: "button", onclick: () => { obj.cv = ""; markDirty(); render(); } }, "Remove") : null));
    if (SELECT[key] && (typeof v === "string" || v == null)) {
      return wrap(dropdown(SELECT[key], v || SELECT[key][0], (x) => { obj[key] = x; markDirty(); }));
    }
    if (typeof v === "boolean")
      return el("label", { class: "check" }, el("input", { type: "checkbox", checked: v, onchange: (e) => { obj[key] = e.target.checked; markDirty(); } }), key === "sample" ? "Show the “Sample” tag" : label);
    if (typeof v === "number") {
      const n = el("input", { type: "number", value: String(v) }); n.addEventListener("input", () => { obj[key] = n.value === "" ? 0 : +n.value; markDirty(); });
      return wrap(n);
    }
    if (typeof v === "string" || v == null) {
      if (/^#[0-9a-f]{6}$/i.test(v || "")) {
        const c = el("input", { type: "color", value: v }), t = input(v, (x) => { obj[key] = x; if (/^#[0-9a-f]{6}$/i.test(x)) c.value = x; });
        c.addEventListener("input", () => { obj[key] = c.value; t.value = c.value; markDirty(); });
        return wrap(el("div", { class: "color" }, c, t));
      }
      return wrap(input(v, (x) => (obj[key] = x), { long: (v || "").length > 70 }));
    }
    if (isBi(v)) {
      const long = ((v.en || "") + (v.ar || "")).length > 70;
      return wrap(biPair({ id: v, get: (l) => v[l], set: (l, x) => (v[l] = x), long }));
    }
    if (Array.isArray(v)) return listEditor(v, key, label);
    if (isImgObj(v)) {
      const g = el("div", { class: "group" }, el("span", { class: "lbl" }, label));
      g.append(el("div", { class: "f" }, imgPicker(() => v, (o) => { delete v.art; delete v.src; delete v.video; if (o) Object.assign(v, o); else v.src = ""; })));
      Object.keys(v).forEach((k2) => { if (!["art", "src", "video"].includes(k2)) { const e = edit(v, k2, [...path, key]); if (e) g.append(e); } });
      return g;
    }
    if (v && typeof v === "object") {
      const g = el("div", { class: "group" }, el("span", { class: "lbl" }, label));
      Object.keys(v).forEach((k2) => { const e = edit(v, k2, [...path, key]); if (e) g.append(e); });
      return g;
    }
    return null;
  };
  const itemBody = (arr, i) => {
    const it = arr[i], body = el("div", { class: "body" });
    if (isImgObj(it)) {
      body.append(el("div", { class: "f" }, imgPicker(() => it, (o) => { delete it.art; delete it.src; delete it.video; if (o) Object.assign(it, o); else it.src = ""; })));
      Object.keys(it).forEach((k2) => { if (!["art", "src", "video"].includes(k2)) { const e = edit(it, k2); if (e) body.append(e); } });
    } else if (it && typeof it === "object") Object.keys(it).forEach((k2) => { const e = edit(it, k2); if (e) body.append(e); });
    else body.append(edit(arr, i));
    return body;
  };
  const delBtn = (arr, i, what = "item") => el("button", { class: "btn icon danger", type: "button", title: "Delete", onclick: async (e) => { e.preventDefault(); e.stopPropagation(); if (await ask(`Delete this ${what}?`, DEL)) { arr.splice(i, 1); markDirty(); render(); } } }, "✕");
  const grip = () => el("span", { class: "grip", title: "Hold and drag to move" }, "⠿");
  const openSet = new Set();
  const listEditor = (arr, key, label, { open = false } = {}) => {
    const g = el("div", { class: "group" }, el("span", { class: "lbl" }, `${label} (${arr.length})`));
    const box = el("div", { class: "sortlist" });
    arr.forEach((it, i) => {
      const id = `${key}:${i}`;
      const d = el("details", { class: "item", open: open || openSet.has(id), ontoggle: () => (d.open ? openSet.add(id) : openSet.delete(id)) },
        el("summary", {}, grip(), el("span", { class: "chev" }, "›"), el("span", { class: "num" }, String(i + 1).padStart(2, "0")), el("span", { class: "t" }, titleOf(it, i)), delBtn(arr, i)),
        itemBody(arr, i));
      box.append(d);
    });
    sortable(box, "details.item", (a, b) => { moveItem(arr, a, b); openSet.clear(); }, "summary");
    g.append(box, el("div", { class: "list-add" }, el("button", { class: "btn small", type: "button", onclick: () => {
      const t = TEMPLATE[key] ? TEMPLATE[key]() : arr.length ? blankLike(arr[arr.length - 1]) : "";
      if (t && typeof t === "object" && "year" in t) t.year = new Date().getFullYear();
      arr.push(t); openSet.add(`${key}:${arr.length - 1}`); markDirty(); render();
    } }, `+ Add ${label.toLowerCase().replace(/s$/, "")}`)));
    return g;
  };

  /* ---------------------------------------------------------- social editors */
  // a set of pictures (grid tiles, row tiles, carousel slides): hold & drag to reorder,
  // click a picture to replace it, drop files from the computer to add them
  const gallery = (arr, { cols3 = false, addLabel = "Add images" } = {}) => {
    const g = el("div", { class: `gal${cols3 ? " c3" : ""}` });
    arr.forEach((v, i) => {
      const t = el("div", { class: "tile", title: "Hold and drag to move · click to replace" }, thumb(v), el("span", { class: "n" }, i + 1),
        el("div", { class: "bar" },
          el("button", { type: "button", class: "rep", title: "Replace this picture", onclick: (e) => { e.stopPropagation(); replaceIn(arr, i); } }, "↺ Replace"),
          el("button", { type: "button", class: "x", title: "Remove", onclick: (e) => { e.stopPropagation(); arr.splice(i, 1); markDirty(); render(); } }, "✕")));
      fileDrop(t, (files) => replaceIn(arr, i, files));
      g.append(t);
    });
    sortable(g, ".tile", (a, b) => moveItem(arr, a, b));
    const add = async (files) => { (await uploadMany(files)).forEach((p) => arr.push({ src: p })); markDirty(); render(); };
    g.append(el("button", { class: "addtile", type: "button", onclick: async () => { const files = await pickFiles({ multiple: true }); if (files.length) add(files); } },
      el("big", {}, "+"), addLabel, el("small", {}, "or drop files here")));
    fileDrop(g, add);
    return g;
  };
  const clientInput = (o, key = "brand") => { const n = input(o[key], (x) => (o[key] = x)); n.placeholder = "Client name"; return n; };
  const setCard = (arr, i, bodyFn) => el("div", { class: "card" },
    el("div", { class: "card-head" }, grip(), el("span", { class: "num" }, String(i + 1).padStart(2, "0")), el("div", { class: "grow" }, clientInput(arr[i])), delBtn(arr, i)),
    bodyFn(arr[i]));
  const setCards = (arr, bodyFn) => { const box = el("div", { class: "sortlist" }, arr.map((_, i) => setCard(arr, i, bodyFn))); sortable(box, ".card", (a, b) => moveItem(arr, a, b), ".card-head"); return box; };
  const newSetBtn = (arr, label, make) => el("button", { class: "btn primary", type: "button", onclick: () => { arr.unshift(make()); markDirty(); render(); scrollTo({ top: 0, behavior: "smooth" }); } }, label);
  const dragTip = el("p", { class: "tip" }, "Tip: hold a picture and drag it to its place · click ↺ to swap a picture · drop files from your computer straight onto a set.");

  // sets (grids, rows, carousels) shown under their client; drag reorders within a client
  const byClientIdx = (arr) => { const m = new Map(); arr.forEach((x, i) => { const k = ((x && x.brand) || "").trim(); if (!m.has(k)) m.set(k, []); m.get(k).push(i); }); return [...m]; };
  // each client's logo (Social): shows next to the client name on the site and inside its stories ring
  const logoBtn = (name) => {
    const key = (name || "").trim(); if (!key) return null;
    const SL = D.content.socialLogos || (D.content.socialLogos = {}), cur = SL[key];
    const pick = async () => { const f = await pickFiles(); if (!f.length) return; const [p] = await uploadMany(f); if (p) { SL[key] = p; markDirty(); render(); } };
    return el("span", { class: "lg-wrap" },
      el("button", { class: `lg-btn${cur ? " has" : ""}`, type: "button", title: cur ? "Change this client’s logo" : "Add this client’s logo — it shows next to the name and in the stories ring", onclick: pick },
        cur ? el("img", { src: srcURL(cur), alt: "" }) : el("span", {}, "+"), "Logo"),
      cur ? el("button", { class: "btn icon danger lg-x", type: "button", title: "Remove the logo", onclick: () => { delete SL[key]; markDirty(); render(); } }, "✕") : null);
  };
  // the clients of one list, one under the other: drag a client by its title bar to move all of it
  const clientsBox = (all, test, names, sections) => {
    const box = el("div", { class: "clients-box" }, sections);
    sortable(box, ".client", (a, b) => { moveItem(names, a, b); orderClients(all, test, names); }, ".client-h");
    return [box];
  };
  const clientHead = (name, n, what) => el("div", { class: "client-h" }, grip(), logoBtn(name), el("b", {}, name || "No client name yet"), el("span", {}, `${n} ${what}`));
  const setCardsByClient = (arr, bodyFn, what) => clientsBox(arr, () => true, byClientIdx(arr).map(([name]) => name), byClientIdx(arr).map(([name, list]) => {
    const box = el("div", { class: "sortlist" }, list.map((i) => setCard(arr, i, bodyFn)));
    sortable(box, ".card", (a, b) => { const sub = list.map((i) => arr[i]); moveItem(sub, a, b); list.forEach((i, j) => (arr[i] = sub[j])); }, ".card-head");
    return el("section", { class: "client" }, clientHead(name, list.length, what), box);
  }));

  // a row: one wide picture split in 3, or 3 separate pictures
  const rowBody = (r) => {
    if (r.art || r.src) return el("div", {},
      el("div", { class: "f" }, el("span", { class: "lbl" }, "Wide image (split in 3 on the site)"),
        imgPicker(() => ({ art: r.art, src: r.src }), (o) => { delete r.art; delete r.src; if (o && o.src) r.src = o.src; else r.tiles = r.tiles || []; }, { allowVideo: false })),
      el("button", { class: "btn small", type: "button", onclick: () => { delete r.art; delete r.src; r.tiles = []; markDirty(); render(); } }, "Use 3 separate images instead"));
    return gallery(r.tiles || (r.tiles = []), { cols3: true });
  };
  const SOCIAL = {
    posts: { label: "Single posts", count: () => D.content.social.filter((s) => s.format !== "story").length, lead: "Single posts in Instagram’s portrait size, 1080 × 1350 (4:5). The 3 featured posts show on the home page; all posts show under their client in “View all”, 4 in a row.", draw: () => postsEditor(false) },
    grids: {
      label: "Grids", count: () => D.content.socialGrids.length,
      lead: "A whole Instagram feed planned as one picture. Upload 6 or 9 posts at 1080 × 1350 (4:5) — they line up by file name (1, 2, 3…) — then drag to fine-tune. Grids show under their client name.",
      draw: () => {
        const arr = D.content.socialGrids;
        return [el("div", { class: "toolbar" }, newSetBtn(arr, "+ New grid", () => ({ brand: "", tiles: [] }))), dragTip.cloneNode(true),
          ...setCardsByClient(arr, (g) => gallery(g.tiles || (g.tiles = []), { cols3: true }), "grids")];
      },
    },
    rows: {
      label: "Rows", count: () => D.content.socialRows.length,
      lead: "Three posts that read as one picture. Upload the 3 posts left to right at 1080 × 1350 (4:5) each — or one wide 3240 × 1350 image that gets split in 3. Rows show under their client name.",
      draw: () => {
        const arr = D.content.socialRows;
        return [el("div", { class: "toolbar" }, newSetBtn(arr, "+ New row", () => ({ brand: "", tiles: [] }))), dragTip.cloneNode(true),
          ...setCardsByClient(arr, rowBody, "rows")];
      },
    },
    carousels: {
      label: "Carousels", count: () => D.content.socialCarousels.length,
      lead: "Swipeable posts. Upload the slides — they line up by file name — the first slide is the cover. On the site up to 3 carousels sit beside each other: a client with one takes one place, and a client with more keeps them side by side.",
      draw: () => {
        const arr = D.content.socialCarousels;
        return [el("div", { class: "toolbar" }, newSetBtn(arr, "+ New carousel", () => ({ brand: "", slides: [] }))), dragTip.cloneNode(true),
          ...setCardsByClient(arr, (c) => gallery(c.slides || (c.slides = []), { addLabel: "Add slides" }), "carousels")];
      },
    },
    stories: { label: "Stories", count: () => D.content.social.filter((s) => s.format === "story").length, lead: "Vertical 9:16 stories, shown under their client name.", draw: () => postsEditor(true) },
  };
  // featured posts carry a rank (1–3) — the home page shows them in that order
  const featList = () => D.content.social.filter((s) => s.format !== "story" && s.featured).sort((a, b) => (+a.featured || 1) - (+b.featured || 1));
  const reRank = (list) => list.forEach((s, j) => (s.featured = j + 1));
  const toggleFeat = (s) => {
    const list = featList();
    if (s.featured) { delete s.featured; reRank(featList()); }
    else if (list.length >= 3) { toast("Only 3 posts can be featured — remove one first (★).", "bad"); return; }
    else s.featured = list.length + 1;
    markDirty(); render();
  };
  let newClient = "";
  const postsEditor = (story) => {
    const all = D.content.social, idx = all.map((s, i) => [s, i]).filter(([s]) => (s.format === "story") === story).map(([, i]) => i);
    const addFiles = async (files, brand, after) => {
      const paths = await uploadMany(files);
      const items = paths.map((p) => ({ src: p, format: story ? "story" : "post", brand: brand || "" }));
      const pos = after != null ? after + 1 : idx.length ? idx[0] : all.length;
      all.splice(pos, 0, ...items); markDirty(); render();
    };
    const card = (ai) => {
      const s = all[ai];
      const c = el("div", { class: `postcard${story ? " story" : ""}${s.featured ? " is-feat" : ""}`, title: "Hold the picture and drag to move" },
        el("div", { class: "pthumb" }, thumb(s),
          el("button", { type: "button", class: "rep", title: "Replace this picture", onclick: (e) => { e.stopPropagation(); replaceIn(all, ai); } }, "↺ Replace"),
          story ? null : el("button", { type: "button", class: `star${s.featured ? " on" : ""}`, title: s.featured ? "Remove from the home page" : "Feature on the home page", onclick: (e) => { e.stopPropagation(); toggleFeat(s); } }, s.featured ? `★ ${s.featured}` : "☆")),
        el("div", { class: "pb" },
          clientInput(s),
          el("div", { class: "row" },
            el("span", { class: "grow fmt" }, story ? "Story · 1080 × 1920" : "Post 4:5 · 1080 × 1350"),
            el("button", { class: "btn icon danger", type: "button", title: "Delete", onclick: async () => { if (await ask("Delete this design?", DEL)) { all.splice(ai, 1); markDirty(); render(); } } }, "✕"))));
      fileDrop(c, (files) => replaceIn(all, ai, files));
      return c;
    };
    const out = [];
    if (!story) {
      const fl = featList(), fbox = el("div", { class: "postcards c4 feat-cards" }, fl.map((s) => card(all.indexOf(s))));
      sortable(fbox, ".postcard", (a, b) => { moveItem(fl, a, b); reRank(fl); });
      out.push(el("section", { class: "client feat" },
        el("div", { class: "client-h" }, el("b", {}, "★ Featured on the home page"), el("span", {}, `${fl.length} / 3 · drag to change the order · ★ removes · ☆ on any post below adds it`)),
        fl.length ? fbox : el("p", { class: "tip" }, "No featured posts yet — tap ☆ on a post below.")));
    }
    // a new client: type the name, then add the designs
    const cl = input(newClient, (x) => (newClient = x)); cl.placeholder = "New client name";
    out.push(el("div", { class: "toolbar" }, el("div", { class: "grow" }, cl),
      el("button", { class: "btn primary", type: "button", onclick: async () => { const files = await pickFiles({ multiple: true }); if (files.length) addFiles(files, newClient); } }, story ? "+ Add stories for a new client" : "+ Add posts for a new client")));
    out.push(el("p", { class: "tip" }, "Tip: change a client’s name once at the top of its group · drag a design to its place · drag a client by its title bar ⠿ to move the whole client · ↺ swaps the picture · drop files on a client to add them there."));
    // one group per client, 4 in a row — just like the site
    const groups = new Map(); idx.forEach((i) => { const k = (all[i].brand || "").trim(); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); });
    const secs = [];
    groups.forEach((list, name) => {
      let was = name;   // a renamed client keeps its logo
      const nameIn = input(name, (x) => { list.forEach((i) => (all[i].brand = x)); const SL = D.content.socialLogos; if (SL && SL[was.trim()] && x.trim()) { SL[x.trim()] = SL[was.trim()]; delete SL[was.trim()]; } was = x; }); nameIn.placeholder = "Client name (shows on the website)";
      const grid = el("div", { class: `postcards c4${story ? " story" : ""}` }, list.map(card));
      sortable(grid, ".postcard", (a, b) => { const sub = list.map((i) => all[i]); moveItem(sub, a, b); list.forEach((i, j) => (all[i] = sub[j])); });
      fileDrop(grid, (files) => addFiles(files, name, list[list.length - 1]));
      secs.push(el("section", { class: "client" },
        el("div", { class: "client-h" }, grip(), logoBtn(name), el("div", { class: "grow" }, nameIn), el("span", {}, `${list.length} ${story ? "stories" : "posts"}`),
          el("button", { class: "btn small", type: "button", onclick: async () => { const files = await pickFiles({ multiple: true }); if (files.length) addFiles(files, name, list[list.length - 1]); } }, story ? "+ Add stories" : "+ Add posts")),
        grid));
    });
    out.push(...clientsBox(all, (s) => (s.format === "story") === story, [...groups.keys()], secs));
    return out;
  };

  /* ---------------------------------------------------------- branding */
  // The brand list is a board of cards (cover, logo, name, colours). Open a card to edit
  // that one brand on its own page, grouped as: details · images · colours · fonts · mockups.
  let brandOpen = -1;
  const pad2 = (n) => String(n).padStart(2, "0");
  const biText = (v) => (v && typeof v === "object" ? v.en || v.ar || "" : v || "");
  const okHex = (h) => /^#[0-9a-f]{6}$/i.test(h || "");
  const accentOf = (b) => (okHex(b.accent) ? b.accent : "#7c3aed");
  const newBrand = () => ({ id: "", sample: false, name: "", industry: { en: "", ar: "" }, year: new Date().getFullYear(), accent: "#7c3aed",
    tagline: { en: "", ar: "" }, teaser: { src: "" }, cover: { src: "" }, logo: { src: "" }, palette: [], fonts: [], applications: [], pattern: { src: "" } });
  const hasImg = (v) => { const o = asImg(v); return !!(o.src || o.video || o.art); };
  const openBrand = (i) => { brandOpen = i; render(true); };

  const brandCard = (arr, i) => {
    const b = arr[i], pal = Array.isArray(b.palette) ? b.palette : [], apps = Array.isArray(b.applications) ? b.applications.length : 0;
    const meta = [biText(b.industry), b.year].filter(Boolean).join(" · ");
    const card = el("article", { class: "bcard", style: `--acc:${accentOf(b)}`, tabindex: "0", title: "Click to edit · drag to move",
      onclick: (e) => { if (!e.target.closest(".grip,button")) openBrand(i); },
      onkeydown: (e) => { if (e.key === "Enter") openBrand(i); } },
      el("div", { class: "bcover", html: hasImg(b.teaser) ? thumbHTML(b.teaser) : hasImg(b.cover) ? thumbHTML(b.cover) : `<span class="empty">No card image yet</span>` },
        el("span", { class: "bnum" }, pad2(i + 1)), grip(), b.sample ? el("span", { class: "btag" }, "Sample") : null),
      el("div", { class: "binfo" },
        el("div", { class: "blogo", html: hasImg(b.logo) ? thumbHTML(b.logo) : `<span>${esc((b.name || "?").trim().charAt(0) || "?")}</span>` }),
        el("div", { class: "bt" }, el("b", {}, b.name || "New brand"), el("span", {}, meta || "Add the industry and year"))),
      el("div", { class: "bfoot" },
        el("div", { class: "bdots" }, pal.slice(0, 6).map((c) => el("i", { style: `background:${okHex(c.hex) ? c.hex : "#333"}`, title: c.hex || "" }))),
        el("span", { class: "bcount" }, `${apps} mockup${apps === 1 ? "" : "s"}`),
        el("span", { class: "bgo" }, "Edit →")));
    return card;
  };

  const brandView = () => {
    const arr = D.content.branding;
    if (brandOpen >= 0 && arr[brandOpen]) return brandEditor(arr, brandOpen);
    brandOpen = -1;
    const grid = el("div", { class: "bgrid" }, arr.map((_, i) => brandCard(arr, i)));
    sortable(grid, ".bcard", (a, b) => moveItem(arr, a, b));
    return [...head("Branding", "Each brand is a card on the site. Open a brand to change its pictures, texts, colours, fonts and mockups."),
      el("div", { class: "toolbar" },
        el("span", { class: "grow bsum" }, `${arr.length} brand${arr.length === 1 ? "" : "s"} · shown on the site in this order`),
        el("button", { class: "btn primary", type: "button", onclick: () => { arr.unshift(newBrand()); markDirty(); openBrand(0); } }, "+ New brand")),
      el("p", { class: "tip" }, "Tip: click a brand to edit it · press a brand and drag it to its place (on the phone: hold it a moment first)."),
      arr.length ? grid : el("div", { class: "bempty" }, "No brands yet — press “+ New brand”.")];
  };

  const brandEditor = (arr, i) => {
    const b = arr[i];
    ["palette", "fonts", "applications"].forEach((k) => { if (!Array.isArray(b[k])) b[k] = []; });
    ["teaser", "cover", "logo", "pattern"].forEach((k) => { if (!b[k] || typeof b[k] !== "object") b[k] = { src: typeof b[k] === "string" ? b[k] : "" }; });
    const acc = accentOf(b);
    const title = el("h2", {}, b.name || "New brand");
    const sub = el("p", { class: "bmeta" }, [biText(b.industry), b.year].filter(Boolean).join(" · "));
    const logoBox = el("div", { class: "blogo lg", html: hasImg(b.logo) ? thumbHTML(b.logo) : `<span>${esc((b.name || "?").trim().charAt(0) || "?")}</span>` });
    const go = (j) => { brandOpen = j; render(true); };
    const hero = el("div", { class: "bhero", style: `--acc:${acc}` },
      el("div", { class: "bhero-bar" },
        el("button", { class: "btn small", type: "button", onclick: () => go(-1) }, "← All brands"),
        el("span", { class: "grow" }),
        el("button", { class: "btn icon", type: "button", title: "Previous brand", disabled: i === 0, onclick: () => go(i - 1) }, "‹"),
        el("span", { class: "bpos" }, `${pad2(i + 1)} / ${pad2(arr.length)}`),
        el("button", { class: "btn icon", type: "button", title: "Next brand", disabled: i >= arr.length - 1, onclick: () => go(i + 1) }, "›"),
        el("button", { class: "btn small danger", type: "button", onclick: async () => { if (await ask(`Delete “${b.name || "this brand"}”?`, DEL)) { arr.splice(i, 1); markDirty(); go(-1); } } }, "Delete brand")),
      el("div", { class: "bhero-in" }, logoBox, el("div", { class: "grow" }, el("span", { class: "bkick" }, "Brand identity"), title, sub)));

    const sec = (t, lead, ...kids) => el("section", { class: "bsec" }, el("div", { class: "bsec-h" }, el("h3", {}, t), lead ? el("p", {}, lead) : null), ...kids);
    const field = (k) => (k in b ? edit(b, k) : null);

    // details
    const nameIn = input(b.name, (x) => { b.name = x; title.textContent = x || "New brand"; });
    nameIn.placeholder = "Brand name";
    const details = el("div", { class: "bform" },
      el("div", { class: "f" }, el("label", {}, "Name"), nameIn),
      field("year"), field("industry"), field("accent"),
      el("div", { class: "span2" }, field("tagline")),
      el("div", { class: "span2 brow" }, field("sample"), field("id")));

    // images
    const imgSlot = (k, label, hint) => el("div", { class: `bimg bimg-${k}` },
      el("div", { class: "bimg-h" }, el("b", {}, label), hint ? el("span", {}, hint) : null),
      imgPicker(() => b[k], (o) => { const cur = b[k]; delete cur.art; delete cur.src; delete cur.video; if (o) Object.assign(cur, o); else cur.src = "";
        if (k === "logo") logoBox.innerHTML = hasImg(b.logo) ? thumbHTML(b.logo) : `<span>${esc((b.name || "?").trim().charAt(0) || "?")}</span>`; }));
    const images = el("div", { class: "bimgs" },
      imgSlot("teaser", "Card image", "On the Branding section"), imgSlot("cover", "Cover", "Top of the brand page"),
      imgSlot("logo", "Logo", "PNG or SVG"), imgSlot("pattern", "Pattern", "Wide image"));

    // colours
    const pal = b.palette, palBox = el("div", { class: "bpal" });
    pal.forEach((c, j) => {
      if (c.name == null || typeof c.name !== "object") c.name = { en: typeof c.name === "string" ? c.name : "", ar: "" };
      const sw = el("div", { class: "bsw" });
      const setC = (h) => sw.style.setProperty("--c", okHex(h) ? h : "#2a2233");
      const col = el("input", { type: "color", value: okHex(c.hex) ? c.hex.toLowerCase() : "#7c3aed", title: "Pick a colour" });
      const hx = input(c.hex, (x) => { c.hex = x; if (okHex(x)) col.value = x.toLowerCase(); setC(x); }); hx.placeholder = "#000000"; hx.className = "hex";
      col.addEventListener("input", () => { c.hex = col.value.toUpperCase(); hx.value = c.hex; setC(c.hex); markDirty(); });
      const en = input(c.name.en, (x) => (c.name.en = x)); en.placeholder = "Colour name";
      const ar = input(c.name.ar, (x) => (c.name.ar = x), { dir: "rtl" }); ar.placeholder = "اسم اللون";
      setC(c.hex);
      sw.append(el("label", { class: "bsw-c" }, col), el("div", { class: "bsw-f" }, el("div", { class: "bsw-top" }, grip(), hx, delBtn(pal, j, "colour")), en, ar));
      palBox.append(sw);
    });
    sortable(palBox, ".bsw", (a, c) => moveItem(pal, a, c), ".bsw-top");
    palBox.append(el("button", { class: "bsw-add", type: "button", onclick: () => { pal.push({ hex: "#7C3AED", name: { en: "", ar: "" } }); markDirty(); render(); } }, el("big", {}, "+"), "Add colour"));

    // mockups — pictures with a caption under each
    const apps = b.applications, appBox = el("div", { class: "bapps" });
    const replaceApp = async (j, files) => {
      const f = files && files[0] ? files[0] : (await pickFiles())[0]; if (!f) return;
      try { const p = await upload(f); const m = apps[j]; delete m.art; delete m.video; m.src = p; markDirty(); render(); }
      catch (e) { toast(`Upload failed: ${e.msg || e.message}`, "bad", 6000); }
    };
    apps.forEach((m, j) => {
      if (!m.label || typeof m.label !== "object") m.label = { en: typeof m.label === "string" ? m.label : "", ar: "" };
      const en = input(m.label.en, (x) => (m.label.en = x)); en.placeholder = "Caption";
      const ar = input(m.label.ar, (x) => (m.label.ar = x), { dir: "rtl" }); ar.placeholder = "الوصف";
      const card = el("div", { class: "bapp" },
        el("div", { class: "bapp-img" }, thumb(m), el("span", { class: "n" }, j + 1), grip(),
          el("div", { class: "bar" },
            el("button", { type: "button", class: "rep", title: "Replace this picture", onclick: (e) => { e.stopPropagation(); replaceApp(j); } }, "↺ Replace"),
            el("button", { type: "button", class: "x", title: "Remove", onclick: async (e) => { e.stopPropagation(); if (await ask("Remove this mockup?", { ok: "Remove", danger: true })) { apps.splice(j, 1); markDirty(); render(); } } }, "✕"))),
        el("div", { class: "bapp-cap" }, en, ar));
      fileDrop(card, (files) => replaceApp(j, files));
      appBox.append(card);
    });
    sortable(appBox, ".bapp", (a, c) => moveItem(apps, a, c), ".bapp-img");
    const addApps = async (files) => { (await uploadMany(files)).forEach((p) => apps.push({ src: p, label: { en: "", ar: "" } })); markDirty(); render(); };
    appBox.append(el("button", { class: "addtile", type: "button", onclick: async () => { const files = await pickFiles({ multiple: true }); if (files.length) addApps(files); } },
      el("big", {}, "+"), "Add mockups", el("small", {}, "or drop files here")));
    fileDrop(appBox, addApps);

    // anything else this brand holds stays editable
    const known = new Set(["id", "sample", "name", "industry", "year", "accent", "tagline", "teaser", "cover", "logo", "palette", "fonts", "applications", "pattern"]);
    const extra = Object.keys(b).filter((k) => !known.has(k)).map((k) => edit(b, k)).filter(Boolean);

    return [hero,
      sec("Details", "Name, industry, year and the short description shown on the brand page.", details),
      sec("Images", "Click Upload or Replace. The card image is what visitors see first.", images),
      sec("Colours", "The palette shown on the brand page — pick a colour or type its hex code.", palBox),
      sec("Fonts", "Typefaces used in this identity.", listEditor(b.fonts, "fonts", "Fonts")),
      sec("Mockups", "Logo in use — packaging, cups, cards… Drag to reorder.", appBox),
      extra.length ? sec("More", "", ...extra) : null];
  };


  /* ---------------------------------------------------------- live preview */
  // The real site in a frame, in "edit mode": it shows the unsaved draft and puts edit buttons on it.
  // A button asks this dashboard to edit. The frame does NOT refresh by itself: the changes pile up and
  // show in the preview by themselves a moment later; nothing goes live until "Save & publish".
  const SET_BODY = {
    grids: (g) => gallery(g.tiles || (g.tiles = []), { cols3: true }),
    rows: (r) => rowBody(r),
    carousels: (c) => gallery(c.slides || (c.slides = []), { addLabel: "Add slides" }),
  };
  const SET_ARR = () => ({ grids: D.content.socialGrids, rows: D.content.socialRows, carousels: D.content.socialCarousels });
  const LIVE = (() => {
    let root = null, frame = null, stage = null, dev = null, side = null, panelFn = null, pending = false;
    let device = innerWidth < 860 ? "phone" : "laptop", lng = (() => { try { return localStorage.getItem("mm-lang") === "ar" ? "ar" : "en"; } catch (_) { return "en"; } })();
    // what the frame is showing: the buttons on it point at these items, even after the lists change here
    let snap = {};
    const LISTS = () => ({ social: D.content.social, clients: D.content.clients, branding: D.content.branding, campaigns: D.content.campaigns,
      grids: D.content.socialGrids, rows: D.content.socialRows, carousels: D.content.socialCarousels, menus: D.content.print.menus, posters: D.content.print.posters, packaging: D.content.print.packaging, more: D.content.print.more, cover: D.content.print.cover });
    const takeSnap = () => { snap = {}; Object.entries(LISTS()).forEach(([k2, a]) => (snap[k2] = a.slice())); };
    const ref = (list, i) => {
      const o = snap[list] && snap[list][i];
      if (!o || LISTS()[list].indexOf(o) < 0) { toast("That one was just changed — try again in a second", "bad", 5000); return null; }
      return o;
    };
    const at = (list, o) => LISTS()[list].indexOf(o);

    const draft = () => ({ site: D.site, content: D.content, text: cleanText() });
    const post = (m) => { try { frame && frame.contentWindow && frame.contentWindow.postMessage(m, location.origin); } catch (_) {} };
    const show = () => { pending = false; paintPending(); post({ type: "mm-reload" }); };
    // a deleted design leaves the preview at once (by its place in the preview as it was drawn)
    const gone = (list, o) => { const i = snap[list] ? snap[list].indexOf(o) : -1; if (i >= 0) post({ type: "mm-remove", list, i }); };
    // every change shows in the preview by itself a moment later — no button to press
    let autoT = 0;
    const typingThere = () => { try { const a = frame.contentDocument.activeElement; return !!(a && (a.isContentEditable || /^(INPUT|TEXTAREA)$/.test(a.tagName))); } catch (_) { return false; } };
    const typingHere = () => { const a = document.activeElement; return !!(a && (a.isContentEditable || /^(TEXTAREA|SELECT)$/.test(a.tagName) || (a.tagName === "INPUT" && !/^(file|checkbox|radio|button|color)$/.test(a.type)))); };
    const autoShow = () => { clearTimeout(autoT); autoT = setTimeout(() => { if (!pending || !frame || view !== "live") return; if (typingThere() || typingHere()) return; show(); }, 900); };
    const paintPending = () => { const b = root && root.querySelector(".lv-show"); if (b) { b.classList.toggle("pending", pending); b.textContent = pending ? "✓ Done — show my changes" : "↻"; b.title = pending ? "Show the changes you made in the preview" : "Refresh the preview"; } };
    const fit = () => {
      if (!stage || !frame) return;
      const W = stage.clientWidth - 24, H = stage.clientHeight - 24;
      const fw = device === "phone" ? 390 : 1280, fh = device === "phone" ? 844 : Math.max(600, H * (1280 / Math.max(320, W)));
      const k = Math.min(1, W / fw, device === "phone" ? H / fh : 1);
      Object.assign(frame.style, { width: `${fw}px`, height: `${device === "phone" ? fh : H / k}px`, transform: `scale(${k})` });
      Object.assign(dev.style, { width: `${fw * k}px`, height: `${(device === "phone" ? fh : H / k) * k}px` });
    };
    const load = () => { pending = false; paintPending(); frame.src = `../index.html?edit=1&lang=${lng}&t=${Date.now()}`; };
    const seg = (opts, cur, on) => el("div", { class: "seg" }, opts.map(([k2, label]) => el("button", { type: "button", class: k2 === cur ? "on" : "", onclick: () => on(k2) }, label)));
    const makeBar = () => el("div", { class: "lv-bar" },
      el("div", { class: "grow" }, el("b", {}, "Live preview"), el("span", {}, "Click the buttons on the site to edit · every change shows here right away · nothing goes live until “Save & publish”")),
      seg([["laptop", "💻 Laptop"], ["phone", "📱 Phone"]], device, (k2) => { device = k2; dev.className = `lv-dev ${device}`; root.replaceChild(makeBar(), root.firstChild); paintPending(); fit(); }),
      seg([["en", "EN"], ["ar", "عربي"]], lng, (k2) => { lng = k2; root.replaceChild(makeBar(), root.firstChild); load(); }),
      el("button", { class: "btn small lv-show", type: "button", title: "Refresh the preview", onclick: show }, "↻"));
    const build = () => {
      frame = el("iframe", { title: "Live preview of your site", allow: "microphone" });
      dev = el("div", { class: `lv-dev ${device}` }, frame);
      stage = el("div", { class: "lv-stage" }, dev);
      side = el("aside", { class: "lv-side" });
      root = el("div", { class: "live" }, makeBar(), el("div", { class: "lv-body" }, stage, side));
      new ResizeObserver(fit).observe(stage);
      load();
    };
    // the side panel
    const drawPanel = () => {
      if (!side) return;
      const y = side.scrollTop;
      side.classList.toggle("open", !!panelFn);
      side.replaceChildren(...(panelFn ? panelFn().flat(9).filter(Boolean) : []));
      side.scrollTop = y;
    };
    const open = (title, body, { wide = false } = {}) => {
      side.classList.toggle("wide", wide); side.scrollTop = 0;
      panelFn = () => [el("div", { class: "lp-head" }, el("b", {}, title), el("button", { class: "btn small", type: "button", onclick: close }, "Done ✓")), body()];
      drawPanel();
    };
    // Done ✓: the panel closes and the preview shows what was changed in it
    const close = () => { panelFn = null; drawPanel(); if (pending) show(); };
    const note = (s) => el("p", { class: "tip", html: s });
    const delBtnFor = (list, o, what) => el("button", { class: "btn danger", type: "button", style: "margin-top:14px", onclick: async () => {
      const j = at(list, o); if (j < 0) return;
      if (!(await ask(`Delete this ${what}?`, { ok: "Delete", danger: true }))) return;
      gone(list, o); LISTS()[list].splice(j, 1); if (o.featured) reRank(featList()); markDirty(); close(); render(); setTimeout(show, 260);
    } }, `Delete ${what}`);
    const delNow = async (list, i, what) => {
      const o = ref(list, i); if (!o) return;
      if (!(await ask(`Delete this ${what}?`, { ok: "Delete", danger: true }))) return;
      const j = at(list, o); if (j < 0) return;
      gone(list, o); LISTS()[list].splice(j, 1); if (o.featured) reRank(featList()); markDirty(); render(); setTimeout(show, 260);
    };

    // ---- what each button on the site does
    const posts = (story) => D.content.social.map((s, i) => [s, i]).filter(([s]) => (s.format === "story") === story);
    const addSocial = async (story, brand) => {
      const files = await pickFiles({ multiple: true }); if (!files.length) return;
      const paths = await uploadMany(files); if (!paths.length) return;
      const all = D.content.social, mine = posts(story).filter(([s]) => (s.brand || "").trim() === (brand || "").trim()).map(([, i]) => i);
      const kind = posts(story).map(([, i]) => i);
      const pos = mine.length ? mine[mine.length - 1] + 1 : kind.length ? kind[0] : all.length;
      all.splice(pos, 0, ...paths.map((p) => ({ src: p, format: story ? "story" : "post", brand: brand || "" })));
      markDirty(); render();
      toast(`${paths.length} added ✓`, "ok", 3000);
    };
    const openSetObj = (list, s) => open(list === "grids" ? "Grid" : list === "rows" ? "Row" : "Carousel", () => {
      if (at(list, s) < 0) return [note("This one was deleted.")];
      return [el("div", { class: "f" }, el("label", {}, "Client name"), clientInput(s)), SET_BODY[list](s), delBtnFor(list, s, list === "carousels" ? "carousel" : list === "rows" ? "row" : "grid")];
    });
    const renameIn = (kind, from) => {
      const list = kind === "posts" || kind === "stories" ? posts(kind === "stories").map(([s]) => s) : SET_ARR()[kind];
      let cur = from;
      open("Client name", () => {
        const n = input(cur, (x) => { list.forEach((s) => { if ((s.brand || "").trim() === cur.trim()) s.brand = x; }); cur = x; });
        n.placeholder = "Client name (shows on the website)";
        return [el("div", { class: "f" }, el("label", {}, "Name"), n), note("It changes for every design of this client.")];
      });
    };
    const replaceObj = async (o) => {
      const f = (await pickFiles())[0]; if (!f) return;
      try { const p = await upload(f); delete o.art; delete o.video; o.src = p; markDirty(); render(); }
      catch (e) { toast(`Upload failed: ${e.msg || e.message}`, "bad", 6000); }
    };
    const ACT = {
      "client-add": () => addClientLogos(),
      "client-edit": ({ i }) => { const c = ref("clients", i); if (c) editClient(c); },
      "post-feat": ({ si }) => { const s = ref("social", si); if (s) toggleFeat(s); },
      "post-replace": ({ si }) => { const s = ref("social", si); if (s) replaceObj(s); },
      "post-del": ({ si }) => delNow("social", si, "design"),
      // dragged on the site: it already sits in its new place there — move it in the data and give it its new client
      "post-move": ({ si, to, after, client }) => {
        const s = ref("social", si); if (!s) return;
        const all = D.content.social, story = s.format === "story", name = (client || "").trim();
        const t = to != null ? ref("social", to) : null; if (to != null && !t) return;
        const same = (x) => (x.format === "story") === story, nm = (x) => (x.brand || "").trim();
        const order = []; all.forEach((x) => { if (same(x) && !order.includes(nm(x))) order.push(nm(x)); });   // the clients' order stays as it was
        all.splice(at("social", s), 1); s.brand = name;
        if (t) { const j = at("social", t); all.splice(after ? j + 1 : j, 0, s); }
        else {
          const mine = all.map((x, i) => [x, i]).filter(([x]) => (x.format === "story") === story && (x.brand || "").trim() === name);
          all.splice(mine.length ? mine[mine.length - 1][1] + 1 : all.length, 0, s);
        }
        const slots = all.map((x, i) => (same(x) ? i : -1)).filter((i) => i >= 0);
        const items = slots.map((i, k) => [all[i], k]).sort((a, b) => (order.indexOf(nm(a[0])) - order.indexOf(nm(b[0]))) || a[1] - b[1]);
        slots.forEach((i, k) => (all[i] = items[k][0]));
        markDirty(); render(); toast(name ? `Moved to “${name}” ✓` : "Moved ✓", "ok", 2500);
      },
      "post-edit": ({ si }) => {
        const s = ref("social", si); if (!s) return;
        open("Design", () => {
          if (at("social", s) < 0) return [note("This design was deleted.")];
          return [thumb(s, "thumb lp-thumb"), el("div", { class: "f" }, el("label", {}, "Client name"), clientInput(s)),
            s.format === "story" ? null : el("button", { class: "btn", type: "button", onclick: () => toggleFeat(s) }, s.featured ? `★ Featured (${s.featured}) — remove` : "☆ Feature on the home page"),
            el("button", { class: "btn", type: "button", onclick: () => replaceObj(s) }, "↺ Replace picture"), delBtnFor("social", s, "design")];
        });
      },
      "set-edit": ({ list, i }) => { const s = ref(list, i); if (s) openSetObj(list, s); },
      "set-del": ({ list, i }) => delNow(list, i, list === "carousels" ? "carousel" : list === "rows" ? "row" : "grid"),
      "group-add": ({ kind, client }) => {
        if (kind === "posts" || kind === "stories") return addSocial(kind === "stories", client);
        const arr = SET_ARR()[kind], mine = arr.map((s, i) => [s, i]).filter(([s]) => (s.brand || "").trim() === (client || "").trim()).map(([, i]) => i);
        const pos = mine.length ? mine[mine.length - 1] + 1 : arr.length;
        const s = kind === "carousels" ? { brand: client, slides: [] } : { brand: client, tiles: [] };
        arr.splice(pos, 0, s); markDirty(); openSetObj(kind, s); render();
      },
      "group-rename": ({ kind, client }) => renameIn(kind, client),
      "story-order": ({ order }) => {   // the stories circles were dragged: the clients' stories follow that order
        orderClients(D.content.social, (x) => x.format === "story", (order || []).map((x) => String(x).trim()));
        markDirty(); render(); toast("Order changed ✓", "ok", 2000);
      },
      // dragged on the site: a brand, a grid, a campaign… next to another one of its list
      "list-move": ({ list, from, to, after }) => {
        const o = ref(list, from), t = ref(list, to); if (!o || !t || o === t) return;
        const arr = LISTS()[list], openB = D.content.branding[brandOpen];
        arr.splice(at(list, o), 1); const j = at(list, t); arr.splice(after ? j + 1 : j, 0, o);
        if (openB) brandOpen = D.content.branding.indexOf(openB);
        markDirty(); render(); toast("Moved ✓", "ok", 2000);
      },
      // a whole client, before / after another client of the same kind
      "group-move": ({ kind, client, to, after }) => {
        const soc = kind === "posts" || kind === "stories", all = soc ? D.content.social : SET_ARR()[kind]; if (!all) return;
        const test = (x) => !soc || (x.format === "story") === (kind === "stories"), names = [];
        all.forEach((x) => { const n = (x.brand || "").trim(); if (test(x) && !names.includes(n)) names.push(n); });
        const f = names.indexOf(String(client).trim()); if (f < 0 || client === to) return;
        const n = names.splice(f, 1)[0], j = names.indexOf(String(to).trim()); if (j < 0) return;
        names.splice(after ? j + 1 : j, 0, n); orderClients(all, test, names);
        markDirty(); render(); toast("Moved ✓", "ok", 2000);
      },
      "feat-order": ({ order }) => {
        const l = (order || []).map((i) => ref("social", i)); if (l.some((s) => !s)) return;
        reRank(l); markDirty(); render(); toast("Order changed ✓", "ok", 2000);
      },
      "row-move": ({ list, from, to, after }) => {
        const arr = D.site[list] || [], o = arr[from], t = arr[to]; if (!o || !t || o === t) return;
        arr.splice(from, 1); const j = arr.indexOf(t); arr.splice(after ? j + 1 : j, 0, o);
        quiet(); post({ type: "mm-site", site: D.site }); toast("Moved ✓", "ok", 2000);
      },
      "soc-mark": async ({ client }) => {   // grids and rows: the client's logo turned white, on a purple circle
        const key = (client || "").trim(); if (!key) return toast("Give this client a name first.", "bad");
        const SM = D.content.socialMarks || (D.content.socialMarks = {});
        const [f] = await pickFiles(); if (!f) return;
        try { const p = await upload(f, { logo: true, solid: true }); SM[key] = p; markDirty(); render(); } catch (e) { toast(`Upload failed: ${e.msg || e.message}`, "bad", 6000); }
      },
      "soc-logo": async ({ client }) => {   // a client's picture: the Instagram profile picture on its sets and its stories circle
        const key = (client || "").trim(); if (!key) return toast("Give this client a name first.", "bad");
        const SL = D.content.socialLogos || (D.content.socialLogos = {});
        const f = await pickFiles(); if (!f.length) return;
        const [p] = await uploadMany(f); if (p) { SL[key] = p; markDirty(); render(); }
      },
      "cover-new": () => { const o = TEMPLATE.cover(); D.content.print.cover.push(o); markDirty(); editCover(o); },
      "group-new": ({ kind }) => {
        // from the home page: which kind first
        if (!kind) return choose("New client", "What do you want to add for this client?", [["posts", "Single posts"], ["stories", "Stories"], ["grids", "Feed grid"], ["rows", "Row"], ["carousels", "Carousel"]], (k2) => ACT["group-new"]({ kind: k2 }));
        let name = "";
        open("New client", () => {
          const n = input(name, (x) => (name = x)); n.placeholder = "Client name";
          const story = kind === "stories", set = !(kind === "posts" || story);
          return [el("div", { class: "f" }, el("label", {}, "Client name"), n),
            el("button", { class: "btn primary", type: "button", onclick: () => { if (!name.trim()) { toast("Write the client name first.", "bad"); return; } close(); ACT["group-add"]({ kind, client: name.trim() }); } },
              set ? `+ Create a ${kind === "rows" ? "row" : kind === "grids" ? "grid" : "carousel"}` : story ? "+ Upload stories" : "+ Upload posts")];
        });
      },
      text: ({ key }) => {
        if (!key) return;
        open("Text", () => {
          const send = () => post({ type: "mm-text", key, en: D.text.en[key] ?? STR.en[key] ?? "", ar: D.text.ar[key] ?? STR.ar[key] ?? "" });
          return [el("code", { class: "lp-key" }, key),
            el("div", { class: "f" }, biPair({ id: `t:${key}`, get: (l) => D.text[l][key] ?? STR[l]?.[key] ?? "", set: (l, x) => { D.text[l][key] = x; }, long: true, onSet: send })),
            note("Words like <em>this</em> show in the accent style — keep the &lt;em&gt;&lt;/em&gt; around them."),
            el("button", { class: "btn small", type: "button", onclick: () => { delete D.text.en[key]; delete D.text.ar[key]; markDirty(); send(); drawPanel(); } }, "Back to the original text")];
        });
      },
      // whole sections open their full editor in a wide panel
      sec: ({ k }) => {
        if (!DRAW[k]) return;
        if (k === "branding") brandOpen = -1;
        const label = (VIEWS.find((v) => v.k === k) || {}).label || "Edit";
        open(label, () => DRAW[k]().flat(9).filter((n) => n && n.tagName !== "H2"), { wide: true });
      },
      "brand-edit": ({ i }) => { const b = ref("branding", i); if (!b) return; brandOpen = at("branding", b); open("Brand", () => DRAW.branding(), { wide: true }); },
      "brand-new": () => { D.content.branding.unshift(newBrand()); markDirty(); brandOpen = 0; open("Brand", () => DRAW.branding(), { wide: true }); },
      "print-edit": ({ list, i }) => {
        const p = ref(list, i); if (!p) return;
        if (list === "cover") return editCover(p);
        open("Print", () => { const j = at(list, p); if (j < 0) return [note("This one was deleted.")]; return [itemBody(LISTS()[list], j), delBtnFor(list, p, "design")]; });
      },
      "print-del": ({ list, i }) => delNow(list, i, "design"),
      "print-replace": ({ list, i }) => { const p = ref(list, i); if (p) replaceObj(p); },
      "print-add": async ({ list, name = "" }) => {   // designs for a client (its name given) — they go right after that client's other designs
        const arr = LISTS()[list]; if (!arr) return;
        const files = await pickFiles({ multiple: true }); if (!files.length) return;
        const paths = await uploadMany(files); if (!paths.length) return;
        const nm = String(name || "").trim(), items = paths.map((p) => ({ name: nm, src: p }));
        let at = -1; if (nm) arr.forEach((p, i) => { if (String(p.name || "").trim() === nm) at = i; });
        if (at >= 0) arr.splice(at + 1, 0, ...items); else arr.push(...items);
        markDirty(); render();
        toast(`${paths.length} added ✓`, "ok", 3000);
      },
      "print-new-client": ({ list }) => {
        if (!list) return choose("New client", "What kind of print design is it?", [["menus", "Menus"], ["posters", "Posters"], ["packaging", "Packaging"]], (k2) => ACT["print-new-client"]({ list: k2 }));
        //   // a new client in Menus / Posters / Packaging: its name, then its designs
        let name = "";
        open("New client", () => {
          const n = input(name, (x) => (name = x)); n.placeholder = "Client name";
          return [el("div", { class: "f" }, el("label", {}, "Client name"), n),
            el("button", { class: "btn primary", type: "button", onclick: () => { if (!name.trim()) { toast("Write the client name first.", "bad"); return; } close(); ACT["print-add"]({ list, name: name.trim() }); } }, "+ Add the designs")];
        });
      },
      "print-rename": ({ list, name = "" }) => {   // rename a client in one print kind
        const arr = LISTS()[list]; if (!arr) return;
        const old = String(name || "").trim(); let nv = old;
        open("Client name", () => {
          const n = input(nv, (x) => (nv = x)); n.placeholder = "Client name";
          return [el("div", { class: "f" }, el("label", {}, "Client name"), n),
            el("button", { class: "btn primary", type: "button", onclick: () => { arr.forEach((p) => { if (String(p.name || "").trim() === old) p.name = nv.trim(); }); markDirty(); close(); render(); } }, "Save the name")];
        });
      },
      "print-move": ({ from, to, after, list, whole }) => {   // dragged in the preview: to another place, or into another kind
        const [fl, fi] = String(from).split(":"), o = ref(fl, +fi); if (!o) return;
        let t = null; if (to) { const [tl, ti] = String(to).split(":"); t = ref(tl, +ti); if (!t) return; }
        const dest = LISTS()[list]; if (!dest) return;
        const pn = (p) => String(p.name || "").trim();
        if (whole && t && pn(t) !== pn(o)) {     // beside another client: all of this client's designs go there together
          const mine = dest.filter((p) => pn(p) === pn(o)), rest = dest.filter((p) => pn(p) !== pn(o)), theirs = rest.map((p, i) => (pn(p) === pn(t) ? i : -1)).filter((i) => i >= 0);
          rest.splice(after ? theirs[theirs.length - 1] + 1 : theirs[0], 0, ...mine); dest.splice(0, dest.length, ...rest);
          markDirty(); render(); toast("Moved ✓", "ok", 2000); return;
        }
        LISTS()[fl].splice(at(fl, o), 1);
        if (t) { const j = dest.indexOf(t); dest.splice(after ? j + 1 : j, 0, o); } else dest.push(o);
        markDirty(); render(); setTimeout(show, 250); toast("Moved ✓", "ok", 2000);
      },
      "camp-edit": ({ i }) => { const c = ref("campaigns", i); if (c) editCamp(c); },
      "camp-del": ({ i }) => delNow("campaigns", i, "campaign"),
      "camp-new": () => {
        const arr = D.content.campaigns, t = arr.length ? blankLike(arr[arr.length - 1]) : { name: "", client: "", year: "", idea: { en: "", ar: "" }, deliverables: { en: "", ar: "" }, main: { src: "" }, more: [] };
        if (t && typeof t === "object") { if ("year" in t) t.year = new Date().getFullYear(); if ("sample" in t) t.sample = false; }
        arr.push(t); markDirty(); editCamp(t);
      },
      loaded: () => {},

      /* ---- edited in place on the site (already visible there, so no "Show my changes" needed) */
      field: ({ path, value, lang }) => {
        // "c:" = a plain field in the content (e.g. a carousel's client name typed on its frame)
        if (String(path || "").startsWith("c:")) {
          const ks = path.slice(2).split("."), lk = ks.pop(), o = ks.reduce((x, k2) => (x == null ? x : x[k2]), D.content);
          if (o && typeof o === "object") { o[lk] = String(value || "").trim(); quiet(); }
          return;
        }
        const keys = String(path || "").split("."), last = keys.pop();
        const obj = keys.reduce((o, k2) => (o == null ? o : o[k2]), D.site); if (!obj || typeof obj !== "object") return;
        const cur = obj[last];
        if (isBi(cur) || BI_F.test(last)) {
          const v = isBi(cur) ? cur : (obj[last] = { en: String(cur || ""), ar: String(cur || "") });
          v[lang] = value; touch(v, lang);
          autoFill(v, lang, (l) => v[l], (l, x) => { v[l] = x; });
        } else obj[last] = value;
        quiet();
      },
      textkey: ({ key, html, lang }) => {
        if (!key || !D.text[lang]) return;
        D.text[lang][key] = html; touch(`t:${key}`, lang);
        autoFill(`t:${key}`, lang, (l) => D.text[l][key] ?? STR[l]?.[key] ?? "", (l, x) => { D.text[l][key] = x; });
        quiet();
      },
      "row-add": ({ list }) => {
        const arr = D.site[list] = D.site[list] || [];
        const row = list === "education" ? { years: { en: "", ar: "" }, school: { en: "", ar: "" }, degree: { en: "", ar: "" } } : { years: { en: "", ar: "" }, place: { en: "", ar: "" }, role: { en: "", ar: "" } };
        arr.unshift(row); quiet();
        post({ type: "mm-site", site: D.site, focus: `${list}.0.${list === "education" ? "school" : "place"}` });
      },
      "row-del": async ({ list, i }) => {
        const arr = D.site[list] || [], x = arr[i]; if (!x) return;
        const name = [x.place, x.school, x.role].map((v) => (isBi(v) ? v.en || v.ar : v)).find(Boolean) || "this line";
        if (!(await ask(`Delete “${name}”?`, DEL))) return;
        arr.splice(i, 1); quiet();
        post({ type: "mm-site", site: D.site });
      },
      img: async ({ key, file }) => {
        if (!file || !["portrait", "aboutPhoto", "cv"].includes(key)) return;
        try { const p = await upload(file); D.site[key] = p; quiet(); post({ type: "mm-img", key, url: previews.get(p) }); }
        catch (err) { post({ type: "mm-img", key }); toast(`Upload failed: ${err.msg || err.message}`, "bad", 6000); }
      },
    };
    const BI_F = /^(name|location|years|place|role|school|degree)$/;
    // the change is already on the preview: mark it unsaved without asking for "Show my changes"
    const quiet = () => { const was = pending; markDirty(); pending = was; paintPending(); if (side && side.classList.contains("open")) drawPanel(); };
    const editClient = (c) => open("Client", () => {
      const j = at("clients", c); if (j < 0) return [note("This client was deleted.")];
      return [itemBody(D.content.clients, j), note("Upload the logo — the site shows the logo only. The name is used when there is no logo."), delBtnFor("clients", c, "client")];
    });
    const editCover = (o) => open("Print — home page", () => {
      const j = at("cover", o); if (j < 0) return [note("This one was deleted.")];
      return [itemBody(D.content.print.cover, j), note("When the name is the same as a client in the print page, tapping it opens that design."), delBtnFor("cover", o, "name")];
    });
    const choose = (title, q, opts, pick) => open(title, () => [note(q), el("div", { class: "list-add", style: "display:grid;gap:10px" }, opts.map(([k2, label]) => el("button", { class: "btn", type: "button", onclick: () => pick(k2) }, label)))]);
    const editCamp = (c) => open("Campaign", () => {
      const j = at("campaigns", c); if (j < 0) return [note("This campaign was deleted.")];
      return [itemBody(D.content.campaigns, j), delBtnFor("campaigns", c, "campaign")];
    }, { wide: true });

    addEventListener("message", (e) => {
      if (e.origin !== location.origin || !frame || e.source !== frame.contentWindow || !e.data) return;
      const m = e.data;
      if (m.type === "mm-ready") { takeSnap(); pending = false; paintPending(); post({ type: "mm-draft", data: draft(), previews: Object.fromEntries(previews) }); }
      if (m.type === "mm-act" && ACT[m.act]) Promise.resolve(ACT[m.act](m)).catch((err) => toast(err.message || String(err), "bad"));
    });
    return {
      root: () => { if (!root) build(); return root; },
      refresh: () => drawPanel(),
      // while typing in the panel the preview stays still (no refresh on every letter): it updates on Done ✓ or the ↻ button;
      // other changes (a picture added, a design deleted…) still show by themselves
      changed: () => { pending = true; paintPending(); if (!typingHere()) autoShow(); },
      show,
      fit,
    };
  })();
  onDirty = () => { if (view === "live") LIVE.changed(); };

  /* ---------------------------------------------------------- views */
  const VIEWS = [
    { k: "live", ic: "◐", label: "Live preview ✦" },
    { h: "Work" },
    { k: "social", ic: "▦", label: "Social media" },
    { k: "branding", ic: "◈", label: "Branding" },
    { k: "print", ic: "▤", label: "Print" },
    { k: "campaigns", ic: "◉", label: "Campaigns" },
    { h: "Site" },
    { k: "clients", ic: "✦", label: "Previous clients" },
    { k: "home", ic: "⌂", label: "Home screen" },
    { k: "about", ic: "☺", label: "About & contact" },
    { k: "cv", ic: "▤", label: "Upload CV" },
    { k: "texts", ic: "Aa", label: "Texts (EN / AR)" },
  ];
  // the CV: one big box — press it to pick the PDF from the computer or the phone, or drop the file on it
  const cvBox = () => {
    const s = D.site, name = s.cv ? decodeURIComponent(String(s.cv).split("/").pop()) : "";
    const put = async (files) => {
      const f = files && files[0]; if (!f) return;
      if (!/\.pdf$/i.test(f.name) && f.type !== "application/pdf") { toast("The CV must be a PDF file.", "bad", 5000); return; }
      if (f.size > 20 * 1048576) { toast("This PDF is too big (over 20 MB) — export a smaller one.", "bad", 6000); return; }
      box.classList.add("busy");
      try { s.cv = await upload(f); markDirty(); toast("CV uploaded ✓ — press Save & publish", "ok", 5000); } catch (e) { toast(`Upload failed: ${e.msg || e.message}`, "bad", 6000); }
      render();
    };
    const pick = async () => put(await pickFiles({ accept: "application/pdf,.pdf" }));
    const box = el("div", { class: `cvbox${s.cv ? " has" : ""}` },
      el("button", { class: "cvdrop", type: "button", onclick: pick }, svgI(NAV_IC.cv), el("b", {}, s.cv ? "Upload a new CV" : "Upload CV"), el("span", {}, "Press to choose the PDF, or drop it here")),
      el("div", { class: "cvnow" }, el("span", { class: "cvn" }, s.cv ? name : "No CV uploaded yet"),
        s.cv ? el("a", { class: "btn small", href: srcURL(s.cv), target: "_blank", rel: "noopener" }, "Open") : null,
        s.cv ? el("button", { class: "btn small danger", type: "button", onclick: async () => { if (await ask("Remove the CV from the site?", { ok: "Remove", danger: true })) { s.cv = ""; markDirty(); render(); } } }, "Remove") : null));
    fileDrop(box, put);
    return box;
  };
  const head = (t, lead) => [el("h2", {}, t), lead ? el("p", { class: "lead" }, lead) : null];
  const DRAW = {
    social: () => [
      ...head("Social media", SOCIAL[sub].lead),
      el("div", { class: "tabs" }, Object.entries(SOCIAL).map(([k2, s]) => el("button", { class: k2 === sub ? "on" : "", type: "button", onclick: () => { sub = k2; render(true); } }, s.label, el("b", {}, s.count())))),
      ...SOCIAL[sub].draw(),
    ],
    live: () => [LIVE.root()],
    branding: () => brandView(),
    print: () => [...head("Print", "Menus, posters and packaging — each design is just the client’s name and its picture. Drag one to change its place."), el("p", { class: "tip" }, "“Home page names” is what people see first: a name, a small line and one picture. The three lists under it are the designs themselves."), listEditor(D.content.print.cover, "cover", "Home page names"), listEditor(D.content.print.menus, "menus", "Menus"), listEditor(D.content.print.posters, "posters", "Posters"), listEditor(D.content.print.packaging, "packaging", "Packaging")],
    campaigns: () => [...head("Campaigns", "One block per campaign: a main visual and supporting images."), listEditor(D.content.campaigns, "campaigns", "Campaigns")],
    clients: () => [...head("Previous clients", "The logos that fall into the frame. Just pick the logo pictures — each one is turned white, trimmed and sized for the frame by itself. A name is optional (used when there is no logo, and for Google / screen readers)."), el("div", { class: "list-add" }, el("button", { class: "btn", type: "button", onclick: addClientLogos }, "＋ Add client logos")), listEditor(D.content.clients, "clients", "Clients")],
    home: () => [...head("Home screen", "The small work cards that float on the first screen."), listEditor(D.content.heroCards, "heroCards", "Cards", { open: true })],
    about: () => {
      const s = D.site;
      s.links = s.links || {}; s.experience = s.experience || []; s.education = s.education || []; s.tools = s.tools || [];
      ["cv", "portrait", "aboutPhoto", "email", "phone", "sticker"].forEach((k2) => { if (s[k2] == null) s[k2] = ""; });
      const card = (title, keys) => el("div", { class: "card" }, el("div", { class: "card-head" }, el("b", {}, title)), keys.map((k2) => edit(s, k2)));
      return [...head("About & contact", "Your details, photo, CV, links, experience and tools."),
        card("You", ["name", "location", "portrait", "aboutPhoto", "cv"]),
        card("Contact", ["phone", "email", "links"]),
        listEditor(s.education, "education", "Education"),
        listEditor(s.experience, "experience", "Experience"),
        listEditor(s.tools, "tools", "Tools"),
        card("Look", ["titleFont", "logo", "sticker"])];
    },
    cv: () => [...head("Your CV", "The CV button on the site opens this file. Upload a new PDF any time — it takes the place of the old one."), cvBox(), el("p", { class: "tip" }, "After uploading, press “Save & publish” so it shows on the site.")],
    texts: () => {
      let q = "";
      const keys = Object.keys(STR.en).filter((k2) => typeof STR.en[k2] === "string");
      const box = el("div", {});
      const draw = () => {
        box.replaceChildren(...keys.filter((k2) => !q || k2.toLowerCase().includes(q) || (STR.en[k2] || "").toLowerCase().includes(q) || (STR.ar[k2] || "").includes(q) || (D.text.en[k2] || "").toLowerCase().includes(q)).map((k2) => {
          const changed = k2 in D.text.en || k2 in D.text.ar;
          const row = el("div", { class: `txt${changed ? " changed" : ""}` }, el("code", {}, k2),
            biPair({ id: `t:${k2}`, get: (l) => D.text[l][k2] ?? STR[l]?.[k2] ?? "", set: (l, x) => { D.text[l][k2] = x; }, long: true, onSet: () => row.classList.add("changed") }),
            el("button", { class: "btn small", type: "button", title: "Back to the original text", onclick: () => { delete D.text.en[k2]; delete D.text.ar[k2]; markDirty(); draw(); } }, "Reset"));
          return row;
        }));
      };
      const s = el("input", { type: "search", placeholder: "Search a text… (e.g. contact, about, thank)" });
      s.addEventListener("input", () => { q = s.value.trim().toLowerCase(); draw(); });
      draw();
      return [...head("Texts", "Every sentence on the site, in English and Arabic. Words like <em>this</em> show in the accent style — keep the <em></em> around them."), el("div", { class: "toolbar" }, el("div", { class: "grow" }, s)), box];
    },
  };

  /* ---------------------------------------------------------- render */
  const render = (toTop = false) => {
    const main = $(".main"); if (!main) return;
    const y = scrollY;
    document.body.classList.toggle("is-live", view === "live");
    // the preview frame is kept (moving it would reload the site); only the side panel is redrawn
    if (view === "live") { const r = LIVE.root(); if (r.parentNode !== main) main.replaceChildren(r); else LIVE.refresh(); $$(".side button[data-v]").forEach((b) => b.classList.toggle("on", b.dataset.v === view)); requestAnimationFrame(LIVE.fit); return; }
    main.replaceChildren(...DRAW[view]().flat().filter(Boolean));
    $$(".side button[data-v]").forEach((b) => b.classList.toggle("on", b.dataset.v === view));
    scrollTo(0, toTop ? 0 : y);
  };
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // side menu icons (line icons, drawn here so they stay sharp at any size)
  const svgI = (d) => el("span", { class: "ic", html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>` });
  const NAV_IC = {
    live: '<rect x="3" y="4" width="18" height="13" rx="2.5"/><path d="M8 21h8M12 17v4"/><path d="M10.5 8.3v5.4l4.3-2.7z"/>',
    social: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    branding: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
    print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    campaigns: '<path d="M3 10.5v3a1 1 0 0 0 1 1h2.5l5 4.5v-14l-5 4.5H4a1 1 0 0 0-1 1z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>',
    clients: '<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    about: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    cv: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 18v-6"/><path d="M9.5 14.2L12 11.7l2.5 2.5"/>',
    texts: '<path d="M4 7V5h11v2"/><path d="M9.5 5v14"/><path d="M7 19h5"/><path d="M14 13v-2h7v2"/><path d="M17.5 11v8"/><path d="M16 19h3"/>',
  };
  const FOOT_IC = {
    tr: '<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8"/><path d="M11 5c0 3.5-2.5 7-7 9"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
    install: '<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    site: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l5-5-5-5"/><path d="M15 12H4"/>',
  };
  // phone: the menu slides in from the side
  const drawer = (open) => {
    const s = $(".side"); if (!s) return;
    s.classList.toggle("open", open); document.body.classList.toggle("nav-open", open);
    const b = $(".menu-btn"); if (b) b.setAttribute("aria-expanded", String(open));
  };
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".side.open")) drawer(false); });
  const signOut = async () => { if (dirty && !(await ask("You have unsaved changes. Sign out anyway?", { ok: "Sign out", danger: true }))) return; localStorage.removeItem(LS); location.reload(); };
  const shell = () => {
    const go = (v) => { drawer(false); view = v.k; if (v.k === "branding") brandOpen = -1; render(true); };
    const foot = (ic, label, props) => el(props.href ? "a" : "button", { class: "side-x", type: props.href ? null : "button", ...props }, svgI(FOOT_IC[ic]), el("span", { class: "lb" }, label));
    const demoTag = () => (DEMO ? el("span", { class: "demo-tag" }, "Demo") : null);
    $("#app").replaceChildren(
      // phone only: a slim bar with the menu (on a laptop everything lives in the side menu)
      el("header", { class: "top" },
        el("button", { class: "menu-btn", type: "button", "aria-label": "Menu", "aria-expanded": "false", onclick: () => drawer(true), html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>' }),
        el("div", { class: "logo" }, el("img", { src: "../assets/img/logo.svg", alt: "" }), el("span", { class: "logo-t" }, "Dashboard"), demoTag())),
      // Save & publish shows up only when there is something to save
      el("div", { id: "savebar", class: "savebar", hidden: true, role: "status", "aria-live": "polite" },
        el("span", { class: "sb-dot", "aria-hidden": "true" }),
        el("span", { id: "pill", class: "sb-t" }),
        el("button", { id: "save", class: "btn primary", type: "button", title: "Save & publish (Ctrl+S)", onclick: save }, el("span", { class: "save-l" }, "Save & publish"), el("span", { class: "save-s" }, "Save"))),
      el("span", { id: "trpill", class: "pill tr", hidden: true }),
      el("div", { class: "shell" },
        el("nav", { class: "side", "aria-label": "Sections", onclick: (e) => { if (e.target.classList.contains("side")) drawer(false); } },
          el("div", { class: "side-in" },
            el("div", { class: "side-head" }, el("span", { class: "ic sh-logo" }, el("img", { src: "../assets/img/logo.svg", alt: "" })), el("span", { class: "lb" }, el("b", {}, "Dashboard"), demoTag()), el("button", { class: "side-close", type: "button", "aria-label": "Close menu", onclick: () => drawer(false) }, "✕")),
            VIEWS.map((v) => v.h ? el("h6", {}, el("span", { class: "lb" }, v.h)) : el("button", { type: "button", "data-v": v.k, title: v.label, onclick: () => go(v) }, NAV_IC[v.k] ? svgI(NAV_IC[v.k]) : el("span", { class: "ic" }, v.ic), el("span", { class: "lb" }, v.label))),
            el("div", { class: "side-foot" },
              foot("tr", aiKey() ? "Translation ✓" : "Translation", { "data-tr": "", onclick: () => { drawer(false); aiSettings(); } }),
              foot("install", "Install app", { "data-install": "", hidden: true, onclick: () => { drawer(false); installApp(); } }),
              foot("site", "View site", { href: "../", target: "_blank", rel: "noopener" }),
              DEMO ? null : foot("out", "Sign out", { onclick: () => { drawer(false); signOut(); } })))),
        el("main", { class: "main" })));
    updatePill(); paintInstall(); render(true);
  };

  /* ---------------------------------------------------------- start */
  const loginScreen = (err = "") => {
    const tok = el("input", { type: "password", placeholder: "github_pat_…", autocomplete: "off" });
    const repo = el("input", { type: "text", value: cfg.repo });
    const msg = el("p", { class: "err" }, err);
    const go = async () => {
      cfg.token = tok.value.trim(); cfg.repo = repo.value.trim() || cfg.repo;
      if (!cfg.token) { msg.textContent = "Paste your access key first."; return; }
      msg.textContent = "Checking…";
      try { await boot(); localStorage.setItem(LS, JSON.stringify({ token: cfg.token, repo: cfg.repo })); }
      catch (e) { msg.textContent = e.status === 401 ? "That key is not valid." : e.status === 404 ? "Repository not found — check the key has access to it." : `Could not sign in (${e.msg || e.message}).`; }
    };
    tok.addEventListener("keydown", (e) => e.key === "Enter" && go());
    $("#app").replaceChildren(el("div", { class: "login" }, el("div", { class: "login-card" },
      el("h1", {}, "Portfolio dashboard"),
      el("p", {}, "Sign in with your GitHub access key. It is saved only in this browser."),
      el("ol", { html: "<li>Open <b>github.com/settings/personal-access-tokens/new</b></li><li>Name it <b>Portfolio admin</b>, choose an expiry</li><li>Repository access: <b>Only select repositories → Portfolio</b></li><li>Permissions → <b>Contents: Read and write</b></li><li><b>Generate token</b>, copy it and paste it below</li>" }),
      el("div", { class: "f" }, el("label", {}, "Access key"), tok),
      el("button", { class: "btn primary", type: "button", style: "width:100%", onclick: go }, "Sign in"), msg,
      el("details", {}, el("summary", {}, "Advanced"), el("div", { class: "f", style: "margin-top:10px" }, el("label", {}, "Repository"), repo)))));
    tok.focus();
  };
  // what is read from the site, in the shape the dashboard works with
  const normal = (remote) => {
    const D = {
      site: { ...clone(DEF.site), ...(remote && remote.site) },
      content: { ...clone(DEF.content), ...(remote && remote.content) },
      text: { en: { ...(remote && remote.text && remote.text.en) }, ar: { ...(remote && remote.text && remote.text.ar) } },
    };
    ["social", "socialGrids", "socialRows", "socialCarousels", "branding", "campaigns", "clients", "heroCards"].forEach((k2) => { if (!Array.isArray(D.content[k2])) D.content[k2] = []; });
    if (!D.content.socialLogos || typeof D.content.socialLogos !== "object" || Array.isArray(D.content.socialLogos)) D.content.socialLogos = {};
    if (!D.content.socialMarks || typeof D.content.socialMarks !== "object" || Array.isArray(D.content.socialMarks)) D.content.socialMarks = {};
    // clients: just a name and an optional small logo
    D.content.clients = D.content.clients.map((c) => (typeof c === "string" ? { name: c, logo: "" } : { name: c.name || "", logo: c.logo || c.src || "" }));
    // every single post is 4:5 now (1080 × 1350)
    D.content.social.forEach((x) => { if (x && x.format === "square") x.format = "post"; });
    // featured posts: the first 3 posts until some are picked
    const posts = D.content.social.filter((x) => x && x.format !== "story");
    if (!posts.some((x) => x.featured)) posts.slice(0, 3).forEach((x, j) => (x.featured = j + 1));
    D.content.print = D.content.print || {}; ["menus", "posters", "packaging", "more"].forEach((k2) => { if (!Array.isArray(D.content.print[k2])) D.content.print[k2] = []; });
    // print designs keep just the client's name and the picture (the old caption is dropped)
    ["menus", "posters", "packaging", "more"].forEach((k2) => D.content.print[k2].forEach((p) => { if (p && typeof p === "object") { delete p.label; if (typeof p.name !== "string") p.name = p.name && typeof p.name === "object" ? p.name.en || p.name.ar || "" : ""; } }));
    // the names on the print section of the home page
    if (!Array.isArray(D.content.print.cover) || !D.content.print.cover.length) D.content.print.cover = JSON.parse(JSON.stringify(window.PRINT_COVER || []));
    return D;
  };
  const boot = async () => {
    if (!DEMO) { const r = await gh(""); cfg.branch = r.default_branch || "main"; if (r.permissions && !r.permissions.push) { const e = new Error("no write"); e.msg = "This key can only read — give it Contents: Read and write"; throw e; } }
    else cfg.branch = "main";
    let remote = null;
    try { const f = await getFile("data/site.json"); if (f && f.text.trim()) { remote = JSON.parse(f.text); baseText = f.text; } }
    catch (e) { if (e instanceof SyntaxError) toast("data/site.json could not be read — starting from the site defaults", "bad", 8000); else throw e; }
    if (!remote && DEMO) { try { const r = await fetch("../data/site.json", { cache: "no-store" }); if (r.ok) remote = await r.json(); } catch (_) {} }
    D = normal(remote); BASE = clone(D);
    shell();
  };
  addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && D) { e.preventDefault(); save(); } });

  if (DEMO) { window.__admin = { get D() { return D; }, files: demoFiles }; boot().catch((e) => toast(e.message, "bad")); }
  else if (cfg.token) boot().catch((e) => loginScreen(e.status === 401 ? "Your access key expired — paste a new one." : `Could not connect (${e.msg || e.message}).`));
  else loginScreen();
})();
