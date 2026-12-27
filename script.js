(() => {
  const S = window.SITE || {};
  const GAMES = window.GAMES || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Ad links carry utm_* tags; pass them on so Play Console can show which ad brought the install
  const utm = [...new URLSearchParams(location.search)].filter(([k]) => k.startsWith("utm_"));
  const referrer = utm.length ? `&referrer=${encodeURIComponent(new URLSearchParams(utm))}` : "";
  const storeUrl = (id) => `https://play.google.com/store/apps/details?id=${encodeURIComponent(id)}${referrer}`;

  /* ---------- Icons ---------- */
  const P = {
    tap: '<circle cx="12" cy="9" r="3"/><path d="M12 12v8m-4-4 4 4 4-4M6 9a6 6 0 0 1 12 0"/>',
    flame: '<path d="M12 21c-3.9 0-7-2.8-7-6.5 0-3 2-5 3.5-6.5.3 1.6 1.2 2.7 2.5 3C11 7.5 12.5 4.5 15 3c-.3 3 1.2 4.6 2.6 6.2A7.3 7.3 0 0 1 19 14.5C19 18.2 15.9 21 12 21Z"/>',
    map: '<path d="m9 4-6 2.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5L9 4Zm0 0v13.5m6-11V20"/>',
    car: '<path d="M5 16h14M5 16v2.5M19 16v2.5M3.5 12.5 6 7.5h12l2.5 5v3.5h-17v-3.5ZM3.5 12.5h17"/><circle cx="7.5" cy="14" r=".6"/><circle cx="16.5" cy="14" r=".6"/>',
    bolt: '<path d="M13 3 5 13.5h6L10 21l8.5-11H13l1-7Z"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
    offline: '<path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 4-2.4m6 0A10 10 0 0 1 19 13M2 9.5a15 15 0 0 1 4.5-2.8M12 6c3.8 0 7.3 1.3 10 3.5"/><circle cx="12" cy="20" r=".8"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
    factory: '<path d="M3 20V10l5 3.5V10l5 3.5V10l3 2V4h4v16H3Zm4-3h2m3 0h2"/>',
    ship: '<path d="M3 15h18l-2.5 5h-13L3 15Zm3 0v-4h5v4m0 0V7h5v8M8 11V8"/>',
    deal: '<path d="M6 3h9l4 4v14H6V3Zm9 0v4h4M9.5 12h6M9.5 16h3.5"/>',
    chart: '<path d="M4 4v16h16M8 16v-4m4 4V8m4 8v-6"/>',
    gift: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C10 3 7 4 7.5 5.8 8 7 12 7 12 7Zm0 0c2-4 5-3 4.5-1.2C16 7 12 7 12 7Z"/>',
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.star}</svg>`;
  const playLogo = '<svg viewBox="0 0 28 30" aria-hidden="true"><path fill="#00d7fe" d="M1.1.7C.8 1 .6 1.6.6 2.3v25.4c0 .7.2 1.3.5 1.6l.1.1L15.4 15.2v-.4L1.2.6l-.1.1Z"/><path fill="#ffce00" d="m20.1 20-4.7-4.8v-.4l4.7-4.7.1.1 5.6 3.2c1.6.9 1.6 2.4 0 3.3l-5.6 3.2-.1.1Z"/><path fill="#ff3a44" d="M20.2 19.9 15.4 15 1.1 29.3c.5.6 1.4.6 2.4.1l16.7-9.5"/><path fill="#00f076" d="M20.2 10.1 3.5.6C2.5 0 1.6.1 1.1.7L15.4 15l4.8-4.9Z"/></svg>';

  // Store badge: a link once the game is live, a plain "coming soon" badge before that
  const storeBadge = (g, tr) => g.comingSoon
    ? `<span class="gp-badge soon">${playLogo}<span><small>${tr ? "YAKINDA" : "COMING SOON TO"}</small>Google Play</span></span>`
    : `<a class="gp-badge" href="${storeUrl(g.packageId)}" target="_blank" rel="noopener">${playLogo}<span><small>${tr ? "HEMEN İNDİR" : "GET IT ON"}</small>Google Play</span></a>`;
  $$("[data-store]").forEach((el) => {
    const g = GAMES.find((x) => x.packageId === el.dataset.store);
    if (g) el.innerHTML = storeBadge(g, !!el.closest('[data-l="tr"]'));
  });

  /* ---------- Simple bindings ---------- */
  $$("[data-bind]").forEach((el) => (el.textContent = S[el.dataset.bind] || ""));
  $$("#year").forEach((el) => (el.textContent = new Date().getFullYear()));
  const mail = $("#mailLink"); if (mail) mail.href = `mailto:${S.email}`;
  const dev = $("#devLink"); if (dev) dev.href = S.developerUrl || "#";

  const facts = (g) => (g.facts || []).map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("");
  const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-");

  /* ---------- Ad landing page (/oyna, /oyna?oyun=sky-stack) ---------- */
  const ad = $("#ad");
  if (ad) {
    const tr = (navigator.language || "tr").toLowerCase().startsWith("tr"), l = tr ? "tr" : "en";
    const games = GAMES.filter((g) => g.ad), want = new URLSearchParams(location.search).get("oyun");
    const main = games.find((g) => slug(g.name) === want) || games[0];
    const t = main.ad[l];
    const about = (g) => g.page ? `${g.page}${location.search}${tr ? "#tr" : ""}` : "";
    const get = (g) => `<div class="ad-get">${storeBadge(g, tr)}${g.comingSoon && g.page ? `<a class="btn" href="${esc(about(g))}">${tr ? "Oyunu incele" : "See the game"}</a>` : ""}</div>`;
    const shots = main.ad.screens?.[l] || main.screenshots || [];
    document.documentElement.lang = l;
    document.title = `${t.title}: ${t.sub} | Sarac Studio`;
    ad.innerHTML = `
      <div class="ad-art" style="background-image:url('${esc(main.ad.image)}')"></div>
      <div class="ad-col">
        <a class="brand" href="/"><img src="assets/brand/logo.png?v=2" alt="" width="34" height="34" /><span class="wordmark"><b>Sarac</b> Studio</span></a>
        <div class="ad-run">
          <div class="belt" aria-hidden="true"><i></i></div>
          <section class="ad-main">
            <img class="ad-icon" src="${esc(main.icon)}" alt="" width="112" height="112" />
            <h1>${esc(t.title)}<span>${esc(t.sub)}</span></h1>
            <p class="ad-genre">${esc(t.genre)}</p>
            <p class="ad-pitch">${esc(t.pitch)}</p>
            ${get(main)}
            <p class="ad-note">${esc(t.note)}</p>
          </section>
          <div class="ad-rail"><div class="rail" tabindex="0" role="region" aria-label="${tr ? "Ekran görüntüleri" : "Screenshots"}">
            ${shots.map((s, i) => `<button class="shot" data-shot="${i}" aria-label="${tr ? "Ekran görüntüsünü aç" : "Open screenshot"} ${i + 1}"><img src="${esc(s)}" alt="" loading="lazy" width="720" height="1280" /></button>`).join("")}
          </div></div>
          <section class="ad-more">
            <h2>${tr ? "Diğer oyunlarımız" : "More from us"}</h2>
            ${games.filter((g) => g !== main).map((g) => `
            <article class="ad-row">
              <img src="${esc(g.icon)}" alt="" width="72" height="72" loading="lazy" />
              <div><h3>${esc(g.ad[l].title)}: ${esc(g.ad[l].sub)}</h3><p>${esc(g.ad[l].short)}</p>${get(g)}</div>
            </article>`).join("")}
          </section>
        </div>
        <footer class="ad-foot">
          <span>© ${new Date().getFullYear()} Sarac Studio</span><a href="/">sarac.studio</a><a href="${main.page ? `${main.page}/privacy${tr ? "#tr" : ""}` : "/privacy"}">${tr ? "Gizlilik" : "Privacy"}</a><a href="mailto:${esc(S.email)}">${tr ? "İletişim" : "Contact"}</a>
          <p>${tr ? "Google Play ve Google Play logosu Google LLC'nin ticari markalarıdır." : "Google Play and the Google Play logo are trademarks of Google LLC."}</p>
        </footer>
      </div>`;
    bindRail($(".ad-rail", ad), shots);
    // The crate rides the belt as you scroll
    const belt = $(".belt", ad), ride = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      belt.style.setProperty("--p", max > 0 ? Math.min(1, scrollY / max) : 0);
      belt.style.setProperty("--h", `${belt.clientHeight}px`);
    };
    addEventListener("scroll", ride, { passive: true }); addEventListener("resize", ride); addEventListener("load", ride); ride();
  }

  /* ---------- Featured game: the first one in config.js ---------- */
  const [star, ...others] = GAMES;
  const heroFacts = $("#heroFacts");
  if (heroFacts && star) heroFacts.innerHTML = facts(star);
  const feat = $("#mega-factory");
  if (feat && star) {
    const [day, night] = star.dayNight || [];
    feat.innerHTML = `
      <div class="container feature" style="--accent:${esc(star.accent || "#ffb52e")}">
        <div class="feature-copy">
          <h2>${esc(star.headline || star.name)}</h2>
          <p>${esc(star.description)}</p>
          <ul class="feature-list">
            ${(star.features || []).map((f) => `<li><span class="f-ic">${icon(f.icon)}</span><b>${esc(f.title)}</b><span>${esc(f.text)}</span></li>`).join("")}
          </ul>
          ${star.page ? `<a class="btn-line" href="${esc(star.page)}">More about ${esc(star.name)}</a>` : ""}
        </div>
        ${day && night ? `
        <div class="feature-phone">
          <div class="mf-phone"><div class="mf-bezel"><div class="mf-scr mf-daynight">
            <img src="${esc(day)}" alt="The factory by day" width="720" height="1061" loading="lazy" />
            <img class="night" src="${esc(night)}" alt="The same factory at night" width="720" height="1061" loading="lazy" />
            <div class="mf-knob"></div>
            <input type="range" min="4" max="96" value="50" aria-label="Slide between day and night" />
          </div></div></div>
          <p>Drag to switch between day and night</p>
        </div>` : ""}
      </div>
      <div class="feature-rail">
        <div class="rail" tabindex="0" role="region" aria-label="${esc(star.name)} screenshots">
          ${(star.screenshots || []).map((src, i) => `<button class="shot" data-shot="${i}" aria-label="Open screenshot ${i + 1}"><img src="${esc(src)}" alt="${esc(star.name)} screenshot ${i + 1}" loading="lazy" width="720" height="1280" /></button>`).join("")}
        </div>
        <div class="container rail-ctrl">
          <div class="rail-progress"><i></i></div>
          <button class="rc-btn" data-dir="-1" aria-label="Previous screenshots">←</button>
          <button class="rc-btn" data-dir="1" aria-label="Next screenshots">→</button>
        </div>
      </div>`;
    bindRail($(".feature-rail", feat), star.screenshots || []);
  }

  /* ---------- Other games: one panel each ---------- */
  const list = $("#gameList");
  if (list) {
    list.innerHTML = others.map((g, i) => `
      <article class="game" id="${slug(g.name)}" data-game="${i}" style="background:${esc(g.heroBg || "var(--ink-2)")}">
        <div class="game-copy">
          <div class="game-title">
            <img src="${esc(g.icon)}" alt="" width="84" height="84" loading="lazy" />
            <h2>${esc(g.name)}${g.subtitle ? `<small>${esc(g.subtitle)}</small>` : ""}</h2>
          </div>
          <p class="game-tag">${esc(g.tagline)}</p>
          <p>${esc(g.description)}</p>
          <dl class="facts">${facts(g)}</dl>
          <div class="game-get">${storeBadge(g)}${g.note ? `<small>${esc(g.note)}</small>` : ""}</div>
        </div>
        <div class="game-screens">
          ${(g.hero || g.screenshots || []).slice(0, 2).map((src) => `<button class="game-screen" aria-label="Open ${esc(g.name)} screenshots"><img src="${esc(src)}" alt="${esc(g.name)} gameplay" loading="lazy" width="540" height="776" /></button>`).join("")}
        </div>
      </article>`).join("") + (S.showComingSoon ? `
      <article class="next-card">
        <h2>A new game is in the works</h2>
        <p>Follow our developer page on Google Play to be the first to play it.</p>
        <a class="btn-line" href="${esc(S.developerUrl || "#")}" target="_blank" rel="noopener">Follow on Google Play</a>
      </article>` : "");
    $$(".game", list).forEach((el) => $$(".game-screen", el).forEach((b, i) =>
      b.addEventListener("click", () => openLightbox(others[+el.dataset.game].screenshots || [], i))));
  }

  // The sections above are drawn after load, so jump to a linked one again (/#sky-stack)
  if (feat && location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });

  // Galleries written directly in a page (game pages)
  $$("[data-gallery]").forEach((el) => bindRail(el, $$(".shot img", el).map((i) => i.getAttribute("src"))));

  // Rails: buttons, progress, drag
  function bindRail(card, shots) {
    const rail = $(".rail", card), bar = $(".rail-progress i", card);
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      if (!rail.clientWidth) return; // hidden language block
      const vis = rail.clientWidth / rail.scrollWidth;
      if (!bar) return;
      bar.style.width = `${vis * 100}%`;
      bar.style.transform = `translateX(${max ? (rail.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0}%)`;
    };
    rail.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update); addEventListener("langchange", update); setTimeout(update, 50);
    $$(".rc-btn", card).forEach((b) => b.addEventListener("click", () => {
      rail.scrollBy({ left: +b.dataset.dir * rail.clientWidth * 0.8, behavior: "smooth" });
    }));

    let down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
    addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4 && !moved) { moved = true; rail.classList.add("drag"); } rail.scrollLeft = sl - dx; });
    addEventListener("pointerup", () => { down = false; rail.classList.remove("drag"); });
    rail.addEventListener("click", (e) => {
      const shot = e.target.closest(".shot"); if (!shot) return;
      if (moved) { e.preventDefault(); return; }
      openLightbox(shots, +shot.dataset.shot);
    });
  }

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCount = $("#lbCount");
  let lbList = [], lbIdx = 0;
  const lbShow = () => { lbImg.src = lbList[lbIdx]; lbCount.textContent = `${lbIdx + 1} / ${lbList.length}`; };
  function openLightbox(arr, i) { if (!lb) return; lbList = arr; lbIdx = i; lbShow(); lb.showModal(); }
  if (lb) {
    lb.addEventListener("click", (e) => {
      const a = e.target.dataset.lb;
      if (a === "close" || e.target === lb) lb.close();
      if (a === "prev") { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; lbShow(); }
      if (a === "next") { lbIdx = (lbIdx + 1) % lbList.length; lbShow(); }
    });
    addEventListener("keydown", (e) => {
      if (!lb.open) return;
      if (e.key === "ArrowLeft") { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; lbShow(); }
      if (e.key === "ArrowRight") { lbIdx = (lbIdx + 1) % lbList.length; lbShow(); }
    });
  }

  /* ---------- Bilingual game pages: [data-l="en|tr"] blocks, #tr in the URL ---------- */
  if ($("[data-l]")) {
    const root = document.documentElement;
    const setLang = (l) => {
      $$("[data-l]").forEach((el) => (el.hidden = el.dataset.l !== l));
      $$(".lang-switch button").forEach((b) => { b.classList.toggle("on", b.dataset.lang === l); b.setAttribute("aria-pressed", b.dataset.lang === l); });
      $$("a[data-keep-lang]").forEach((a) => a.setAttribute("href", a.getAttribute("href").split("#")[0] + (l === "tr" ? "#tr" : "")));
      root.lang = l;
      document.title = root.dataset[l === "tr" ? "titleTr" : "titleEn"] || document.title;
      dispatchEvent(new Event("langchange"));
    };
    $$(".lang-switch button").forEach((b) => b.addEventListener("click", () => { setLang(b.dataset.lang); history.replaceState(null, "", "#" + b.dataset.lang); }));
    const fromHash = () => setLang(location.hash === "#tr" ? "tr" : "en");
    addEventListener("hashchange", fromHash); fromHash();
    $$(".js-mail").forEach((a) => (a.href = `mailto:${S.email}`));
  }

  // Day / night comparison slider
  $$(".mf-daynight input").forEach((r) => {
    const f = () => r.parentElement.style.setProperty("--x", `${r.value}%`);
    r.addEventListener("input", f); f();
  });

  /* ---------- Nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav?.classList.toggle("scrolled", scrollY > 10 || !$(".hero"));
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#navToggle")?.addEventListener("click", () => nav.classList.toggle("open"));
  $("#navLinks")?.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });
})();
