// Schwebender Nach-oben-Link: sichtbar ab etwa einer Bildschirmhöhe unter dem Header,
// weg, sobald der Footer im Bild ist (dort steht „Nach oben“ schon).
(() => {
  const b = document.querySelector(".to-top"), h = document.querySelector(".site-header"), f = document.querySelector(".site-footer");
  if (!b || !h || !f || !("IntersectionObserver" in window)) return;
  const s = {};
  const o = new IntersectionObserver((es) => {
    es.forEach((e) => { s[e.target === h ? "h" : "f"] = e.isIntersecting; });
    b.hidden = !!(s.h || s.f);
  }, { rootMargin: "100% 0px 0px 0px" });
  o.observe(h); o.observe(f);
})();

// Kompakte Navigation: dieselbe Navigation wie im Header, nur verdichtet. Scrollgekoppelt (keine eigene Animation):
// Elemente, die bleiben (Name, Menü, Suche), rutschen von ihrer Stelle im Header an ihre Stelle in der Leiste,
// alles andere blendet aus bzw. ein. In Artikeln mit Inhaltsliste, aktuellem Abschnitt und Lesefortschritt.
// Ohne dieses Skript bleibt die Leiste hidden, die Seite funktioniert unverändert.
(() => {
  const bar = document.querySelector(".cbar");
  const head = document.querySelector(".site-header");
  if (!bar || !head) return;

  const nav = head.querySelector(".nav") || head;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)"); // dann nur Überblenden, keine Bewegung
  const short = matchMedia("(max-height: 500px)"); // Querformat, starker Zoom: Leiste bleibt aus
  const btn = bar.querySelector(".cbar__toc");
  const panel = document.getElementById("cbar-toc");
  const current = bar.querySelector(".cbar__current");
  const progress = bar.querySelector(".cbar__progress");
  const article = document.querySelector(".article");
  const h2s = btn ? [...document.querySelectorAll(".prose h2[id]")] : [];
  let links = [];
  let shown = false;

  const isOpen = () => !!btn && btn.getAttribute("aria-expanded") === "true";
  function close(returnFocus) {
    if (!isOpen()) return;
    btn.setAttribute("aria-expanded", "false");
    panel.hidden = true;
    if (returnFocus) btn.focus();
  }
  function show(on) {
    if (on === shown) return;
    shown = on;
    bar.classList.toggle("is-shown", on);
    bar.inert = !on; // unsichtbar heißt auch: nicht per Tastatur oder Screenreader erreichbar
    if (!on) close(false);
  }

  if (btn) {
    // Liste: Einleitung plus alle H2 des Artikels, Texte als textContent (kein HTML aus dem Artikel)
    const ol = panel.querySelector("ol");
    const items = [{ id: article.id, text: btn.dataset.intro }].concat(h2s.map((h) => ({ id: h.id, text: h.textContent.trim() })));
    for (const it of items) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + it.id;
      const mark = document.createElement("span");
      mark.className = "cbar__mark";
      mark.setAttribute("aria-hidden", "true");
      a.append(mark, it.text);
      li.append(a);
      ol.append(li);
    }
    links = [...ol.querySelectorAll("a")];

    btn.addEventListener("click", () => {
      if (isOpen()) return close(false);
      btn.setAttribute("aria-expanded", "true");
      panel.hidden = false;
    });
    panel.addEventListener("click", (e) => { if (e.target.closest("a")) close(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) close(true); });
    document.addEventListener("click", (e) => { if (isOpen() && !panel.contains(e.target) && !btn.contains(e.target)) close(false); });
  }

  // Paare aus Header-Element und Gegenstück in der Leiste. Die Leiste ist fixiert, ihre Zielpositionen ändern sich
  // nur bei Größenänderung oder wenn die Schrift geladen ist.
  const shows = (el) => !!el && el.getClientRects().length > 0;
  let pairs = [];
  let faders = [];
  function measure() {
    for (const p of pairs) p.b.style.transform = "";
    const barLinks = bar.querySelectorAll(".cbar__nav a");
    const candidates = [
      [head.querySelector(".site-title"), bar.querySelector(".cbar__name")],
      ...[...head.querySelectorAll(".nav a")].map((a, i) => [a, barLinks[i]]),
      [[...document.querySelectorAll(".meta-bar .icon-link--search, .site-header .icon-link--search")].find(shows), bar.querySelector(".cbar__actions .cbar__btn")],
    ];
    pairs = candidates.filter(([h, b]) => shows(h) && shows(b)).map(([h, b]) => ({
      h, b, r: b.getBoundingClientRect(),
      s: parseFloat(getComputedStyle(h).fontSize) / parseFloat(getComputedStyle(b).fontSize),
    }));
    const paired = new Set(pairs.map((p) => p.b));
    faders = [...bar.querySelectorAll(".cbar__inner > :not(.cbar__nav):not(.cbar__actions), .cbar__nav a, .cbar__actions > *, .cbar__progress")].filter((el) => !paired.has(el));
  }

  function update() {
    // Übergang, solange die Menüzeile des Headers (Desktop: Name und Menü, Mobil: Menü) aus dem Bild gleitet:
    // 0 = Menüzeile erreicht den oberen Rand, 1 = Header samt Verlaufslinie ist weg
    const navTop = nav.getBoundingClientRect().top;
    const span = Math.max(1, head.getBoundingClientRect().bottom - navTop);
    const k = short.matches ? 0 : Math.min(1, Math.max(0, -navTop / span));
    bar.style.setProperty("--reveal", k.toFixed(3));
    bar.classList.toggle("is-visible", k > 0);
    head.style.opacity = k > 0 ? (1 - k).toFixed(3) : ""; // was verschwindet, blendet mit dem Header aus
    for (const { h, b, r, s } of pairs) {
      if (reduce.matches) { // ohne Bewegung: Gegenstücke blenden über wie der Rest
        h.style.opacity = "";
        b.style.transform = "";
        b.style.opacity = k < 1 ? k.toFixed(3) : "";
        continue;
      }
      h.style.opacity = k > 0 ? "0" : ""; // ab hier übernimmt das Gegenstück in der Leiste
      b.style.opacity = "";
      if (k > 0 && k < 1) {
        const hr = h.getBoundingClientRect();
        const dx = hr.left + hr.width / 2 - (r.left + r.width / 2);
        const dy = hr.top + hr.height / 2 - (r.top + r.height / 2);
        b.style.transform = `translate(${(dx * (1 - k)).toFixed(1)}px, ${(dy * (1 - k)).toFixed(1)}px) scale(${(1 + (s - 1) * (1 - k)).toFixed(3)})`;
      } else b.style.transform = "";
    }
    for (const el of faders) el.style.opacity = k < 1 ? k.toFixed(3) : "";
    show(k >= 0.5);

    if (!btn) return;
    const top = bar.offsetHeight + 24;
    let i = 0;
    h2s.forEach((h, k) => { if (h.getBoundingClientRect().top < top) i = k + 1; });
    current.textContent = links[i].textContent;
    links.forEach((a, k) => (k === i ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));
    const r = article.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    progress.style.transform = `scaleX(${p})`;
  }

  bar.hidden = false;
  bar.inert = true;
  measure();
  document.fonts?.ready.then(() => { measure(); update(); });
  addEventListener("resize", () => { measure(); update(); }, { passive: true });
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  update();
})();
