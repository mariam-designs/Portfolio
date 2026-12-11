/* =====================================================================
   YOUR UPLOADS
   Everything you add in the dashboard (app.pagescms.org) is saved in
   data/posts.json, grids.json, rows.json, carousels.json, stories.json.
   This file reads them before the site is drawn.
   As soon as a section has at least one real upload, that section shows
   your real work instead of the sample placeholders.
   ===================================================================== */
(() => {
  const C = window.CONTENT || (window.CONTENT = {});
  const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []);
  const img = (v) => (typeof v === "string" ? v : v && (v.image || v.src || v.path)) || "";
  const pics = (v) => arr(v).map(img).filter(Boolean).map((src) => ({ src }));
  const get = (name) =>
    fetch(`data/${name}.json`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => arr(d))
      .catch(() => []);

  let started = false;
  const start = () => {
    if (started) return; started = true;
    const s = document.createElement("script");
    s.src = "assets/js/main.js";
    document.body.appendChild(s);
  };
  setTimeout(start, 3000);   // never keep the site waiting

  Promise.all(["posts", "grids", "rows", "carousels", "stories"].map(get))
    .then(([posts, grids, rows, cars, stories]) => {
      posts = posts.filter((p) => img(p.image));
      stories = stories.filter((p) => img(p.image));
      const old = C.social || [];
      if (posts.length || stories.length) {
        C.social = [
          ...(posts.length
            ? posts.map((p) => ({ src: img(p.image), format: p.size === "square" ? "square" : "post", brand: p.client || "" }))
            : old.filter((s) => s.format !== "story")),
          ...(stories.length
            ? stories.map((p) => ({ src: img(p.image), format: "story", brand: p.client || "" }))
            : old.filter((s) => s.format === "story")),
        ];
      }
      const g = grids.map((x) => ({ brand: x.client || "", tiles: pics(x.images) })).filter((x) => x.tiles.length);
      if (g.length) C.socialGrids = g;
      const r = rows.map((x) => ({ brand: x.client || "", tiles: pics(x.images).slice(0, 3) })).filter((x) => x.tiles.length);
      if (r.length) C.socialRows = r;
      const c = cars.map((x) => ({ brand: x.client || "", slides: pics(x.slides) })).filter((x) => x.slides.length);
      if (c.length) C.socialCarousels = c;
    })
    .finally(start);
})();
