/* Renders the site from data/content.js. You shouldn't need to edit this
   file to add content; edit data/content.js instead. */
(function () {
  "use strict";
  const S = window.SITE;
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Image helper: shows a tidy placeholder if a file is missing ---------- */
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

  const P = S.profile;

  /* ---------- Name / brand ---------- */
  document.querySelectorAll("[data-name]").forEach(el => (el.innerHTML = `${esc(P.firstName)} <em>${esc(P.lastName)}</em>`));
  document.title = `${P.name} · ${P.roles[0]}`;
  $("#year").textContent = `© ${new Date().getFullYear()} · ${P.location}`;

  /* ---------- Hero ---------- */
  $("#heroRoles").innerHTML = P.roles.map(r => `<span>${esc(r)}</span>`).join("");
  $("#heroName").innerHTML = `${esc(P.firstName)}<em>${esc(P.lastName)}</em>`;
  $("#heroTagline").textContent = P.tagline;

  function contactButtons(primaryHref, primaryLabel) {
    const b = [`<a class="btn btn-primary" href="${primaryHref}">${primaryLabel}</a>`];
    b.push(`<a class="btn btn-ghost" href="mailto:${esc(P.email)}">${icons.mail}Email</a>`);
    if (P.linkedin) b.push(`<a class="btn btn-ghost" href="${esc(P.linkedin)}" target="_blank" rel="noopener">${icons.linkedin}LinkedIn</a>`);
    if (P.instagram) b.push(`<a class="btn btn-ghost" href="${esc(P.instagram)}" target="_blank" rel="noopener">${icons.instagram}Instagram</a>`);
    if (P.resume) b.push(`<a class="btn btn-ghost" href="${esc(P.resume)}" target="_blank" rel="noopener">${icons.doc}Résumé</a>`);
    return b.join("");
  }
  $("#heroActions").innerHTML = contactButtons("#projects", "View projects");
  $("#contactActions").innerHTML = contactButtons(`mailto:${esc(P.email)}`, "Say hello").replace(/<a class="btn btn-ghost" href="mailto:[^>]*>.*?<\/a>/, "");

  // Hero slideshow
  const frame = $("#heroFrame");
  frame.innerHTML = P.heroImages.map((src, i) => img(src, "", i === 0 ? "on" : "", i === 0)).join("") +
    `<div class="hero-dots">${P.heroImages.map((_, i) => `<button aria-label="Show image ${i + 1}" class="${i === 0 ? "on" : ""}"></button>`).join("")}</div>`;
  const slides = frame.querySelectorAll(".img"), dots = frame.querySelectorAll(".hero-dots button");
  let cur = 0, timer;
  function show(n) {
    slides[cur].classList.remove("on"); dots[cur].classList.remove("on");
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add("on"); dots[cur].classList.add("on");
  }
  function play() { clearInterval(timer); timer = setInterval(() => show(cur + 1), 4200); }
  dots.forEach((d, i) => d.addEventListener("click", () => { show(i); play(); }));
  if (slides.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) play();

  $("#stats").innerHTML = S.stats.map(s => `<div><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`).join("");

  /* ---------- Highlights ---------- */
  $("#highlightsGrid").innerHTML = S.highlights.map(h => `
    <article class="hl reveal">
      <span class="hl-tag">${esc(h.tag || "")}</span>
      <div class="hl-metric">${esc(h.metric)}</div>
      <h3>${esc(h.title)}</h3>
      <p>${esc(h.text)}</p>
      ${h.project ? `<a class="hl-link" href="#project/${esc(h.project)}">See project ${icons.arrow}</a>` : ""}
    </article>`).join("");

  /* ---------- Projects ---------- */
  const projects = [...S.projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const cats = ["All", ...new Set(projects.map(p => p.category))];
  let activeCat = "All";

  function renderFilters(el, list, active, counts, onPick) {
    el.innerHTML = list.map(c => `<button class="filter" role="tab" aria-selected="${c === active}" data-v="${esc(c)}">${esc(c)}${counts ? `<span class="count">${counts(c)}</span>` : ""}</button>`).join("");
    el.onclick = e => { const b = e.target.closest(".filter"); if (b) onPick(b.dataset.v); };
  }
  function renderProjects() {
    renderFilters($("#projectFilters"), cats, activeCat,
      c => (c === "All" ? projects.length : projects.filter(p => p.category === c).length),
      c => { activeCat = c; renderProjects(); });
    const list = projects.filter(p => activeCat === "All" || p.category === activeCat);
    $("#projectsGrid").innerHTML = list.map((p, i) => `
      <button class="project${p.featured ? " featured" : ""}" data-id="${esc(p.id)}" style="animation-delay:${i * 50}ms">
        <div class="thumb">${p.featured ? '<span class="badge">Featured</span>' : ""}${img(p.cover, p.title, p.bright ? "bright" : "")}</div>
        <div class="body">
          <span class="meta">${esc(p.category)} · ${esc(p.type)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
        </div>
      </button>`).join("");
  }
  $("#projectsGrid").addEventListener("click", e => {
    const card = e.target.closest(".project");
    if (card) location.hash = "project/" + card.dataset.id;
  });
  renderProjects();

  $("#bajaGrid").innerHTML = S.bajaWork.map(b => `<div class="mini reveal"><h4>${esc(b.title)}</h4><p>${esc(b.text)}</p></div>`).join("");

  /* ---------- Project modal (deep-linkable: #project/<id>) ---------- */
  const modal = $("#projectModal");
  function openProject(id) {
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
      const lb = e.target.closest("[data-lb]");
      if (lb) openLightbox(pics.map(src => ({ src, title: p.title })), +lb.dataset.lb);
    };
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  function closeProject() {
    if (modal.open) modal.close();
  }
  modal.addEventListener("close", () => {
    if (location.hash.startsWith("#project/")) history.replaceState(null, "", "#projects");
  });
  function route() {
    const m = location.hash.match(/^#project\/(.+)$/);
    if (m) openProject(decodeURIComponent(m[1])); else closeProject();
  }
  window.addEventListener("hashchange", route);

  /* ---------- Experience ---------- */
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
  $("#skills").innerHTML = S.skills.map(g => `
    <div class="card skill reveal"><h4>${esc(g.group)}</h4><div class="chips">${g.items.map(i => `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");

  /* ---------- About ---------- */
  $("#aboutText").innerHTML = S.about.map(p => `<p>${esc(p)}</p>`).join("");
  $("#interests").innerHTML = S.interests.map(i => `<span>${esc(i)}</span>`).join("");
  $("#education").innerHTML = S.education.map(e => `
    <li><span class="lvl">${esc(e.level)}</span><span class="sch">${esc(e.school)}</span>${e.detail ? `<span class="det">${esc(e.detail)}</span>` : ""}</li>`).join("");

  /* ---------- Gallery ---------- */
  const groups = S.gallery;
  let activeGroup = groups[0] && groups[0].name;
  let shown = [];
  function renderGallery() {
    renderFilters($("#galleryFilters"), groups.map(g => g.name), activeGroup, n => groups.find(g => g.name === n).items.length,
      n => { activeGroup = n; renderGallery(); });
    shown = groups.find(g => g.name === activeGroup).items;
    $("#galleryGrid").innerHTML = shown.map((it, i) => `
      <button class="shot" data-i="${i}" style="animation-delay:${i * 40}ms" aria-label="Open ${esc(it.title || activeGroup + " photo " + (i + 1))}">
        ${img(it.src, it.title || activeGroup)}
        ${it.title || it.caption ? `<span class="cap">${esc([it.title, it.caption].filter(Boolean).join(" · "))}</span>` : ""}
      </button>`).join("");
  }
  $("#galleryGrid").addEventListener("click", e => {
    const s = e.target.closest(".shot");
    if (s) openLightbox(shown.map(it => ({ src: it.src, title: [it.title, it.caption].filter(Boolean).join(" · ") || activeGroup })), +s.dataset.i);
  });
  if (groups.length) renderGallery();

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
  $("#lbPrev").onclick = () => lbShow(lbI - 1);
  $("#lbNext").onclick = () => lbShow(lbI + 1);
  lb.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") lbShow(lbI - 1);
    if (e.key === "ArrowRight") lbShow(lbI + 1);
  });

  // Close buttons and backdrop clicks for both dialogs
  [modal, lb].forEach(d => d.addEventListener("click", e => {
    if (e.target === d || e.target.closest("[data-close]")) d.close();
  }));

  /* ---------- Nav: scroll state, mobile menu, active section ---------- */
  const nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", open);
    links.classList.toggle("open", open);
    nav.classList.toggle("menu-open", open);
  });
  links.addEventListener("click", e => {
    if (e.target.closest("a")) { toggle.setAttribute("aria-expanded", "false"); links.classList.remove("open"); nav.classList.remove("menu-open"); }
  });

  const navAnchors = [...links.querySelectorAll("a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main > section[id]").forEach(s => spy.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const rev = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(el => rev.observe(el));

  route();
})();
