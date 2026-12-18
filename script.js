(() => {
  const S = window.SITE || {};
  const GAMES = window.GAMES || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const storeUrl = (id) => `https://play.google.com/store/apps/details?id=${encodeURIComponent(id)}`;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  const heroPlay = $("#heroPlay");
  if (heroPlay) heroPlay.href = GAMES[0] ? storeUrl(GAMES[0].packageId) : S.developerUrl || "#";

  /* ---------- Game showcase cards ---------- */
  const list = $("#gameList");
  if (list) {
    let html = GAMES.map((g, gi) => `
      <article class="showcase reveal" style="--accent:${esc(g.accent || "#ffc83d")}" data-game="${gi}">
        <div class="sc-cover" style="background-image:url('${esc(g.cover || "")}')"></div>
        <div class="sc-border"></div>

        <div class="sc-head">
          <img class="sc-icon" src="${esc(g.icon)}" alt="${esc(g.name)} app icon" width="104" height="104" loading="lazy" />
          <div class="sc-title">
            <span class="sc-status${g.comingSoon ? " soon" : ""}"><i></i>${esc(g.status || "On Google Play")}</span>
            <h3>${esc(g.name)}${g.subtitle ? `<span>${esc(g.subtitle)}</span>` : ""}</h3>
            <ul class="sc-tags">${(g.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          </div>
          <div class="sc-get">
            ${storeBadge(g)}
            ${g.note ? `<small>${esc(g.note)}</small>` : ""}
          </div>
        </div>

        <div class="sc-body">
          <div class="sc-info">
            <p class="sc-tagline">“${esc(g.tagline)}”</p>
            <p class="sc-desc">${esc(g.description)}</p>
            <ul class="sc-features">
              ${(g.features || []).map((f) => `
                <li><span class="f-ic">${icon(f.icon)}</span><div><b>${esc(f.title)}</b><span>${esc(f.text)}</span></div></li>`).join("")}
            </ul>
            ${g.page ? `<a class="btn-line sc-more" href="${esc(g.page)}">More about ${esc(g.name)} <span aria-hidden="true">→</span></a>` : ""}
          </div>

          <div class="sc-gallery">
            <div class="rail" tabindex="0" aria-label="${esc(g.name)} screenshots">
              ${(g.screenshots || []).map((src, i) => `
                <button class="shot" data-shot="${i}" aria-label="Open screenshot ${i + 1}">
                  <img src="${esc(src)}" alt="${esc(g.name)} screenshot ${i + 1}" loading="lazy" width="540" height="960" />
                </button>`).join("")}
            </div>
            <div class="rail-ctrl">
              <div class="rail-progress"><i></i></div>
              <button class="rc-btn" data-dir="-1" aria-label="Previous screenshots">←</button>
              <button class="rc-btn" data-dir="1" aria-label="Next screenshots">→</button>
            </div>
          </div>
        </div>

        <dl class="sc-facts">
          ${(g.facts || []).map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}
        </dl>
      </article>`).join("");

    if (S.showComingSoon) {
      html += `
      <article class="next-card reveal">
        <div class="next-stack" aria-hidden="true">
          <span class="nb b-blue"></span><span class="nb b-cyan"></span><span class="nb b-yellow"></span><span class="nb b-orange"></span><span class="nb b-pink"></span>
        </div>
        <div class="next-copy">
          <span class="sec-num">Next up</span>
          <h3>A new game is under construction.</h3>
          <p>We're stacking the first blocks of our next title. Follow our developer page on Google Play to be the first to play it.</p>
          <a class="btn-line" href="${esc(S.developerUrl || "#")}" target="_blank" rel="noopener">Follow on Google Play ↗</a>
        </div>
      </article>`;
    }
    list.innerHTML = html;

    $$(".showcase", list).forEach((card) => {
      bindRail(card, GAMES[+card.dataset.game].screenshots);
      // Spotlight follows cursor
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  // Galleries written directly in a page (game pages)
  $$("[data-gallery]").forEach((el) => bindRail(el, $$(".shot img", el).map((i) => i.getAttribute("src"))));

  // Rails: buttons, progress, drag
  function bindRail(card, shots) {
    const rail = $(".rail", card), bar = $(".rail-progress i", card);
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      if (!rail.clientWidth) return; // hidden language block
      const vis = rail.clientWidth / rail.scrollWidth;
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

  /* ---------- Hero phone ---------- */
  const g0 = GAMES[0];
  const slides = $("#heroSlides"), dots = $("#heroDots"), chip = $("#heroGameChip");
  if (g0 && slides) {
    const shots = g0.gameplay?.length ? g0.gameplay : g0.screenshots || [];
    slides.innerHTML = shots.map((s, i) => `<img src="${esc(s)}" alt="" class="${i === 0 ? "on" : ""}" ${i ? 'loading="lazy"' : ""} />`).join("");
    dots.innerHTML = shots.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("");
    chip.innerHTML = `<img src="${esc(g0.icon)}" alt="" /><span><b>${esc(g0.name)}</b><small>${esc(g0.status || "On Google Play")}</small></span>`;
    let cur = 0;
    const imgs = $$("img", slides), ds = $$("i", dots);
    if (!reduced && imgs.length > 1) setInterval(() => {
      imgs[cur].classList.remove("on"); ds[cur].classList.remove("on");
      cur = (cur + 1) % imgs.length;
      imgs[cur].classList.add("on"); ds[cur].classList.add("on");
    }, 3200);
  }
  const clock = $("#clock");
  if (clock) { const d = new Date(); clock.textContent = `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`; }

  // Parallax tilt on phone
  const stage = $(".hero-stage"), phone = $("#heroPhone");
  if (stage && phone && !reduced && matchMedia("(hover: hover)").matches) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      phone.style.setProperty("--ry", `${x * 14}deg`);
      phone.style.setProperty("--rx", `${-y * 10}deg`);
    });
    stage.addEventListener("pointerleave", () => { phone.style.setProperty("--ry", "-8deg"); phone.style.setProperty("--rx", "4deg"); });
  }

  /* ---------- Starfield ---------- */
  const cv = $("#stars");
  if (cv) {
    const ctx = cv.getContext("2d");
    let stars = [], w, h, dpr;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr;
      cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
      const n = Math.round((innerWidth * innerHeight) / 6500);
      stars = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: (Math.random() * 1.1 + 0.3) * dpr, p: Math.random() * Math.PI * 2, s: 0.4 + Math.random() * 1.2 }));
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const off = (scrollY * 0.15 * dpr) % h;
      for (const s of stars) {
        const a = reduced ? 0.6 : 0.35 + 0.45 * Math.sin(t / 1000 * s.s + s.p) ** 2;
        let y = s.y - off; if (y < 0) y += h;
        ctx.globalAlpha = a; ctx.fillStyle = "#fff";
        ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 7); ctx.fill();
      }
      if (!reduced) requestAnimationFrame(draw);
    };
    size(); addEventListener("resize", size); requestAnimationFrame(draw);
    if (reduced) addEventListener("scroll", () => requestAnimationFrame(draw), { passive: true });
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

  /* ---------- Reveal ---------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
  } else $$(".reveal").forEach((el) => el.classList.add("in"));

  /* ---------- Nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav?.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#navToggle")?.addEventListener("click", () => nav.classList.toggle("open"));
  $("#navLinks")?.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });
})();
