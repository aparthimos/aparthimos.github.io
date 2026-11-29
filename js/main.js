/* Renders every page from data/content.js. To add content, edit
   data/content.js; you shouldn't need to touch this file. Each block
   below only runs if its container exists on the current page. */
(function () {
  "use strict";
  const S = window.SITE, P = S.profile;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page;

  /* ---------- Image helper: a tidy placeholder if a file is missing ---------- */
  window.__imgFail = function (img) {
    const box = img.parentElement;
    box.classList.add("missing");
    box.dataset.label = img.getAttribute("data-file") || "";
    img.remove();
  };
  function img(src, alt = "", cls = "", eager = false) {
    const file = src.split("/").pop();
    return `<div class="img ${cls}"><img src="${esc(encodeURI(src))}" alt="${esc(alt)}" data-file="${esc(file)}" ${eager ? "" : 'loading="lazy"'} decoding="async" onerror="__imgFail(this)"></div>`;
  }
  const icons = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14h6M9 18h4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  const nameHTML = `${esc(P.firstName)} <em>${esc(P.lastName)}</em>`;

  /* ---------- Shared nav + footer ---------- */
  const pages = [["home", "index.html", "Home"], ["about", "about.html", "About"], ["experience", "experience.html", "Experience"]];
  $("#nav").innerHTML = `
    <div class="nav-inner">
      <a class="brand" href="index.html">${nameHTML}</a>
      <nav aria-label="Pages">
        <ul class="nav-links" id="navLinks">
          ${pages.map(([id, href, label]) => `<li><a href="${href}"${id === page ? ' class="active" aria-current="page"' : ""}>${label}</a></li>`).join("")}
          <li><a class="nav-cta" href="#contact">Contact</a></li>
        </ul>
      </nav>
      <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span></button>
    </div>`;
  $("#footer").innerHTML = `<div class="wrap footer-inner"><span>${nameHTML}</span><span class="muted">© ${new Date().getFullYear()} · ${esc(P.location)}</span></div>`;

  const nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks");
  const setMenu = open => { toggle.setAttribute("aria-expanded", open); links.classList.toggle("open", open); nav.classList.toggle("menu-open", open); };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

  function contactButtons(primary) {
    const b = [primary];
    if (!primary.includes("mailto:")) b.push(`<a class="btn btn-ghost" href="mailto:${esc(P.email)}">${icons.mail}Email</a>`);
    if (P.linkedin) b.push(`<a class="btn btn-ghost" href="${esc(P.linkedin)}" target="_blank" rel="noopener">${icons.linkedin}LinkedIn</a>`);
    if (P.instagram) b.push(`<a class="btn btn-ghost" href="${esc(P.instagram)}" target="_blank" rel="noopener">${icons.instagram}Instagram</a>`);
    if (P.resume) b.push(`<a class="btn btn-ghost" href="${esc(P.resume)}" target="_blank" rel="noopener">${icons.doc}Résumé</a>`);
    return b.join("");
  }
  if ($("#contactActions")) $("#contactActions").innerHTML = contactButtons(`<a class="btn btn-primary" href="mailto:${esc(P.email)}">${icons.mail}Say hello</a>`);

  /* ---------- Home: intro ---------- */
  if ($("#intro")) {
    $("#introBg").innerHTML = img(P.heroImage, "", "", true);
    $("#heroRoles").innerHTML = P.roles.map(r => `<span>${esc(r)}</span>`).join("");
    $("#heroName").innerHTML = `${esc(P.firstName)}<em>${esc(P.lastName)}</em>`;
    $("#heroTagline").textContent = P.tagline;
    $("#heroActions").innerHTML = contactButtons(`<a class="btn btn-primary" href="#story">See highlights</a>`);
  }

  /* ---------- Home: scroll story ---------- */
  const steps = $("#storySteps");
  let storyUpdate = null;
  if (steps) {
    const H = S.highlights, n = H.length, pad = k => String(k).padStart(2, "0");
    $("#stageMedia").innerHTML = H.map((h, i) => `
      <div class="layer${i === 0 ? " on" : ""}${h.image ? "" : " type-only"}${h.fit === "contain" ? " contain-layer" : ""}">
        ${h.image ? img(h.image, h.title, h.fit === "contain" ? "contain" : "", i < 2) : ""}
        <div class="layer-metric">${esc(h.metric)}</div>
      </div>`).join("");
    steps.innerHTML = H.map((h, i) => `
      <article class="step${i === 0 ? " on" : ""}" data-i="${i}">
        <div class="step-inner">
          <div class="step-mobile-media">${h.image ? img(h.image, h.title, h.fit === "contain" ? "contain" : "") : `<div class="layer-metric">${esc(h.metric)}</div>`}</div>
          <span class="kicker">${pad(i + 1)} · ${esc(h.tag || "")}</span>
          <h2>${esc(h.title)}</h2>
          <p>${esc(h.text)}</p>
          ${h.project ? `<a class="hl-link" href="#project/${esc(h.project)}">See the project ${icons.arrow}</a>` : ""}
        </div>
      </article>`).join("");

    const layers = $$("#stageMedia .layer"), stepEls = $$(".step", steps), bar = $("#stageBar"), count = $("#stageCount"), story = $("#story");
    let active = -1;
    function setActive(i) {
      if (i === active) return;
      active = i;
      layers.forEach((l, k) => l.classList.toggle("on", k === i));
      stepEls.forEach((s, k) => { s.classList.toggle("on", k === i); if (k <= i) s.classList.add("seen"); });
      count.textContent = `${pad(i + 1)} / ${pad(n)}`;
    }
    storyUpdate = () => {
      const mid = innerHeight / 2;
      let best = 0, bestD = Infinity;
      stepEls.forEach((s, k) => {
        const r = s.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestD) { bestD = d; best = k; }
      });
      setActive(best);
      const r = story.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      bar.style.transform = `scaleX(${p})`;
    };
    setActive(0);
  }

  /* ---------- Home: stats ---------- */
  if ($("#stats")) $("#stats").innerHTML = S.stats.map(s => `<div class="reveal"><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`).join("");

  /* ---------- Filters (shared) ---------- */
  function renderFilters(el, list, active, counts, onPick) {
    el.innerHTML = list.map(c => `<button class="filter" role="tab" aria-selected="${c === active}" data-v="${esc(c)}">${esc(c)}<span class="count">${counts(c)}</span></button>`).join("");
    el.onclick = e => { const b = e.target.closest(".filter"); if (b) onPick(b.dataset.v); };
  }

  /* ---------- Home: projects + detail dialog (#project/<id>) ---------- */
  const projects = [...S.projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  if ($("#projectsGrid")) {
    const cats = ["All", ...new Set(projects.map(p => p.category))];
    let activeCat = "All";
    const render = () => {
      renderFilters($("#projectFilters"), cats, activeCat,
        c => (c === "All" ? projects.length : projects.filter(p => p.category === c).length),
        c => { activeCat = c; render(); });
      $("#projectsGrid").innerHTML = projects.filter(p => activeCat === "All" || p.category === activeCat).map((p, i) => `
        <button class="project" data-id="${esc(p.id)}" style="animation-delay:${i * 50}ms">
          <div class="thumb">${p.featured ? '<span class="badge">Featured</span>' : ""}${img(p.cover, p.title, p.bright ? "bright" : "")}</div>
          <div class="body">
            <span class="meta">${esc(p.category)} · ${esc(p.type)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
          </div>
        </button>`).join("");
    };
    $("#projectsGrid").addEventListener("click", e => {
      const c = e.target.closest(".project");
      if (c) location.hash = "project/" + c.dataset.id;
    });
    render();
  }

  const modal = $("#projectModal");
  if (modal) {
    const open = id => {
      const i = projects.findIndex(p => p.id === id);
      if (i < 0) return;
      const p = projects[i], prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
      const pics = p.gallery && p.gallery.length ? p.gallery : [p.cover];
      $("#modalBody").innerHTML = `
        <div class="m-media">${pics.map((src, k) => `<button data-lb="${k}" aria-label="Enlarge image ${k + 1}">${img(src, p.title, p.bright ? "bright" : "", true)}</button>`).join("")}</div>
        <div class="m-text">
          <div class="meta">${esc(p.category)} · ${esc(p.type)}</div>
          <h3 id="modalTitle">${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <ul>${p.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
          <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
          <div class="m-nav">
            <button data-go="${esc(prev.id)}">&larr; ${esc(prev.title)}</button>
            <button data-go="${esc(next.id)}">${esc(next.title)} &rarr;</button>
          </div>
        </div>`;
      $("#modalBody").onclick = e => {
        const go = e.target.closest("[data-go]");
        if (go) return (location.hash = "project/" + go.dataset.go);
        const b = e.target.closest("[data-lb]");
        if (b) openLightbox(pics.map(src => ({ src, title: p.title })), +b.dataset.lb);
      };
      if (!modal.open) modal.showModal();
      modal.scrollTop = 0;
    };
    modal.addEventListener("close", () => {
      if (location.hash.startsWith("#project/")) history.replaceState(null, "", location.pathname + location.search);
    });
    const route = () => {
      const m = location.hash.match(/^#project\/(.+)$/);
      if (m) open(decodeURIComponent(m[1])); else if (modal.open) modal.close();
    };
    addEventListener("hashchange", route);
    route();
  }

  /* ---------- About ---------- */
  if ($("#aboutText")) {
    $("#aboutText").innerHTML = S.about.map(p => `<p class="reveal">${esc(p)}</p>`).join("");
    $("#interests").innerHTML = S.interests.map(i => `<span>${esc(i)}</span>`).join("");
    $("#education").innerHTML = S.education.map(e => `
      <li><span class="lvl">${esc(e.level)}</span><span class="sch">${esc(e.school)}</span>${e.detail ? `<span class="det">${esc(e.detail)}</span>` : ""}</li>`).join("");
  }
  if ($("#bajaGrid")) $("#bajaGrid").innerHTML = S.bajaWork.map(b => `<div class="mini reveal"><h4>${esc(b.title)}</h4><p>${esc(b.text)}</p></div>`).join("");

  if ($("#galleryGrid") && S.gallery.length) {
    const groups = S.gallery;
    let activeGroup = groups[0].name, shown = [];
    const render = () => {
      renderFilters($("#galleryFilters"), groups.map(g => g.name), activeGroup, n => groups.find(g => g.name === n).items.length,
        n => { activeGroup = n; render(); });
      shown = groups.find(g => g.name === activeGroup).items;
      $("#galleryGrid").innerHTML = shown.map((it, i) => `
        <button class="shot" data-i="${i}" style="animation-delay:${i * 40}ms" aria-label="Open ${esc(it.title || activeGroup + " photo " + (i + 1))}">
          ${img(it.src, it.title || activeGroup)}
          ${it.title || it.caption ? `<span class="cap">${esc([it.title, it.caption].filter(Boolean).join(" · "))}</span>` : ""}
        </button>`).join("");
    };
    $("#galleryGrid").addEventListener("click", e => {
      const s = e.target.closest(".shot");
      if (s) openLightbox(shown.map(it => ({ src: it.src, title: [it.title, it.caption].filter(Boolean).join(" · ") || activeGroup })), +s.dataset.i);
    });
    render();
  }

  /* ---------- Experience ---------- */
  if ($("#timeline")) {
    const fmt = ym => {
      if (!ym) return "Present";
      const [y, m] = ym.split("-").map(Number);
      return new Date(y, m - 1).toLocaleString("en", { month: "short", year: "numeric" });
    };
    const exp = [...S.experience].sort((a, b) => (b.end || "9999").localeCompare(a.end || "9999") || b.start.localeCompare(a.start));
    $("#timeline").innerHTML = exp.map(e => `
      <li class="tl reveal${e.end ? "" : " current"}">
        <div class="tl-date">${fmt(e.start)} – ${fmt(e.end)}${e.end ? "" : '<br><span class="now">● Current</span>'}</div>
        <div><h3>${esc(e.role)}</h3><div class="org">${esc(e.org)}</div><p>${esc(e.text)}</p></div>
      </li>`).join("");
  }
  if ($("#skills")) $("#skills").innerHTML = S.skills.map(g => `
    <div class="card skill reveal"><h4>${esc(g.group)}</h4><div class="chips">${g.items.map(i => `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  let lbItems = [], lbI = 0;
  function lbShow(i) {
    lbI = (i + lbItems.length) % lbItems.length;
    $("#lbImg").src = encodeURI(lbItems[lbI].src);
    $("#lbImg").alt = lbItems[lbI].title || "";
    $("#lbCap").textContent = `${lbItems[lbI].title || ""}  ${lbI + 1} / ${lbItems.length}`;
    $("#lbPrev").hidden = $("#lbNext").hidden = lbItems.length < 2;
  }
  function openLightbox(items, i) { lbItems = items; lbShow(i); lb.showModal(); }
  if (lb) {
    $("#lbPrev").onclick = () => lbShow(lbI - 1);
    $("#lbNext").onclick = () => lbShow(lbI + 1);
    lb.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") lbShow(lbI - 1);
      if (e.key === "ArrowRight") lbShow(lbI + 1);
    });
  }
  [modal, lb].filter(Boolean).forEach(d => d.addEventListener("click", e => {
    if (e.target === d || e.target.closest("[data-close]")) d.close();
  }));

  /* ---------- Scroll-driven effects ---------- */
  const progress = $("#scrollProgress"), intro = $("#intro");
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 10);
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (intro && !reduced) {
      const p = Math.min(1, y / intro.offsetHeight);
      intro.style.setProperty("--p", p.toFixed(3));
    }
    if (storyUpdate) storyUpdate();
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  const rev = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach(el => rev.observe(el));
})();
