(function () {
  "use strict";

  const SITE = window.SITE || { name: "", galleries: [] };
  const sizes = window.PHOTO_SIZES || {};
  const pageId = document.body.dataset.page || "home";
  const gallery = SITE.galleries.find(g => g.id === pageId);
  const perfMode = new URLSearchParams(location.search).has("perf");

  // All photos, with paths to the web copies made by tools/build_photos.py.
  const allItems = (window.PHOTOS || []).filter(p => p && p.file).map(p => {
    const file = encodeURIComponent(p.file);
    const [w, h] = sizes[p.file] || [];
    return Object.assign({ tags: [] }, p, {
      thumb: "images/thumb/" + file,
      full: "images/full/" + file,
      w, h,
    });
  });

  const el = (tag, props, children) => {
    const e = Object.assign(document.createElement(tag), props || {});
    (children || []).forEach(c => e.append(c));
    return e;
  };

  // ---------------------------------------------------------------------------
  // Header, menu and footer (the same on every page)
  // ---------------------------------------------------------------------------
  document.title = (gallery ? gallery.title + " | " : "") + SITE.name + (SITE.tagline ? " " + SITE.tagline : "");

  const header = document.getElementById("site-header");
  const titleLink = el("a", { href: "index.html", className: "site-title-link", textContent: SITE.name });
  header.append(
    el(pageId === "home" ? "h1" : "p", { className: "site-title" }, [titleLink]),
    el("p", { className: "site-tagline", textContent: SITE.tagline || "" })
  );

  const nav = el("nav", { className: "site-nav" });
  nav.setAttribute("aria-label", "Main");
  [{ id: "home", title: "Home" }].concat(SITE.galleries).forEach(g => {
    const a = el("a", { href: g.id === "home" ? "index.html" : g.id + ".html", textContent: g.title });
    if (g.id === pageId) a.setAttribute("aria-current", "page");
    nav.append(a);
  });
  header.append(nav);

  document.getElementById("site-footer").append(
    el("p", { textContent: "\u00a9 " + new Date().getFullYear() + " " + SITE.name + ". All rights reserved." })
  );

  const main = document.getElementById("main");

  // ---------------------------------------------------------------------------
  // Home page: one card per gallery, showing its cover photo
  // ---------------------------------------------------------------------------
  if (pageId === "home") {
    const cards = el("div", { className: "cards" });
    SITE.galleries.forEach(g => {
      const photos = allItems.filter(p => p.gallery === g.id);
      const cover = photos.find(p => p.cover) || photos[0];
      const card = el("a", { className: "card", href: g.id + ".html" });
      if (cover) card.append(el("img", { src: cover.thumb, alt: "", decoding: "async" }));
      else card.classList.add("empty");
      card.append(el("span", { className: "card-label" }, [
        el("span", { className: "card-title", textContent: g.title }),
        el("span", { className: "card-count", textContent: photos.length ? photos.length + " photos" : "Coming soon" }),
      ]));
      cards.append(card);
    });
    main.append(cards);
    return; // nothing else to do on the home page
  }

  // ---------------------------------------------------------------------------
  // Gallery page
  // ---------------------------------------------------------------------------
  const items = allItems.filter(p => p.gallery === pageId);
  items.forEach((item, i) => { item.index = i; });

  main.append(el("h1", { className: "page-title", textContent: gallery ? gallery.title : "" }));
  const filtersEl = el("nav", { className: "filters" });
  filtersEl.setAttribute("aria-label", "Filter photos");
  const grid = el("div", { className: "grid" });
  main.append(filtersEl, grid);

  if (!items.length) {
    main.append(el("p", { className: "empty-note", textContent: "Photos coming soon." }));
  }

  // ---------------------------------------------------------------------------
  // Load-time tracking (?perf)
  // ---------------------------------------------------------------------------
  const perf = { start: performance.now(), times: [], errors: 0, first: null, fallbacks: 0 };
  const perfEl = document.getElementById("perf");
  if (perfMode) perfEl.hidden = false;

  function renderPerf() {
    if (!perfMode) return;
    const t = perf.times.slice().sort((a, b) => a - b);
    const avg = t.length ? t.reduce((a, b) => a + b, 0) / t.length : 0;
    const med = t.length ? t[Math.floor(t.length / 2)] : 0;
    const max = t.length ? t[t.length - 1] : 0;
    const ms = n => Math.round(n) + " ms";
    perfEl.textContent =
      "loaded     " + t.length + " / " + items.length + "\n" +
      "errors     " + perf.errors + "\n" +
      "fallbacks  " + perf.fallbacks + "  (thumb failed, used full)\n" +
      "first img  " + (perf.first == null ? "-" : ms(perf.first)) + "\n" +
      "avg        " + ms(avg) + "\n" +
      "median     " + ms(med) + "\n" +
      "max        " + ms(max);
  }
  renderPerf();

  // ---------------------------------------------------------------------------
  // Grid
  // ---------------------------------------------------------------------------
  const tiles = items.map(item => {
    const btn = el("button", { className: "tile", type: "button" });
    btn.setAttribute("aria-label", item.title ? "Open " + item.title : "Open photo " + (item.index + 1));
    if (item.w && item.h) btn.style.setProperty("--ar", item.w / item.h);

    const img = el("img", { alt: item.title || "", decoding: "async" });
    btn.append(img);
    btn.addEventListener("click", () => openLightbox(item.index));
    grid.append(btn);
    return { btn, img, item };
  });

  function loadTile(tile) {
    const { btn, img, item } = tile;
    const t0 = performance.now();
    let usedFallback = false;

    img.onload = () => {
      const dt = performance.now() - t0;
      btn.classList.add("loaded");
      perf.times.push(dt);
      if (perf.first == null) perf.first = performance.now() - perf.start;
      if (perfMode) console.log("[perf] #" + item.index, Math.round(dt) + "ms",
        img.naturalWidth + "x" + img.naturalHeight, usedFallback ? "(full)" : "(thumb)", item.file);
      renderPerf();
    };
    img.onerror = () => {
      if (!usedFallback) {
        usedFallback = true;
        perf.fallbacks++;
        img.src = item.full;
        return;
      }
      btn.classList.add("error");
      perf.errors++;
      console.warn("Failed to load photo", item.file);
      renderPerf();
    };
    img.src = item.thumb;
  }

  // Lazy-load: start fetching a tile shortly before it scrolls into view.
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        loadTile(tiles.find(t => t.btn === e.target));
      });
    }, { rootMargin: "600px 0px" });
    tiles.forEach(t => io.observe(t.btn));
  } else {
    tiles.forEach(loadTile);
  }

  // ---------------------------------------------------------------------------
  // Tag filters (only shown if any photo on this page has tags)
  // ---------------------------------------------------------------------------
  const allTags = [...new Set(items.flatMap(i => i.tags))].sort();

  function applyFilter(tag) {
    tiles.forEach(t => { t.btn.hidden = !!tag && !t.item.tags.includes(tag); });
    filtersEl.querySelectorAll("button").forEach(b => {
      b.setAttribute("aria-pressed", String((b.dataset.tag || null) === tag));
    });
  }

  if (allTags.length) {
    [null, ...allTags].forEach(tag => {
      const b = el("button", { type: "button", textContent: tag || "All" });
      if (tag) b.dataset.tag = tag;
      b.addEventListener("click", () => applyFilter(tag));
      filtersEl.append(b);
    });
    applyFilter(null);
  }

  // ---------------------------------------------------------------------------
  // Lightbox
  // ---------------------------------------------------------------------------
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCaption = document.getElementById("lb-caption");
  let current = -1;
  let lastFocus = null;

  function visibleIndexes() {
    return tiles.filter(t => !t.btn.hidden).map(t => t.item.index);
  }

  function show(index) {
    const item = items[index];
    current = index;
    lbImg.classList.add("loading");
    lbImg.onload = () => lbImg.classList.remove("loading");
    lbImg.onerror = () => lbImg.classList.remove("loading");
    lbImg.src = item.full;
    lbImg.alt = item.title || "";
    lbCaption.textContent = item.title || "";

    // Preload neighbours so next/prev feel instant.
    const vis = visibleIndexes();
    const pos = vis.indexOf(index);
    [vis[pos + 1], vis[pos - 1]].forEach(i => {
      if (i != null) new Image().src = items[i].full;
    });
  }

  function step(dir) {
    const vis = visibleIndexes();
    if (!vis.length) return;
    const pos = vis.indexOf(current);
    show(vis[(pos + dir + vis.length) % vis.length]);
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    show(index);
    document.getElementById("lb-close").focus();
  }

  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = "";
    lbImg.removeAttribute("src");
    if (lastFocus) lastFocus.focus();
  }

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => step(-1));
  document.getElementById("lb-next").addEventListener("click", () => step(1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });

  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });

  // Swipe on touch screens.
  let touchX = null;
  lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });
})();
