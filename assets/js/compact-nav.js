// Kompakte Navigation: dieselbe Navigation wie im Header, nur verdichtet. Sie blendet scrollgekoppelt ein,
// während die letzten Pixel des Headers unter ihr verschwinden (keine eigene Animation). In Artikeln mit Inhaltsliste, aktuellem Abschnitt und Lesefortschritt.
// Ohne dieses Skript bleibt die Leiste hidden, die Seite funktioniert unverändert.
(() => {
  const bar = document.querySelector(".cbar");
  const head = document.querySelector(".site-header");
  if (!bar || !head) return;

  const nav = head.querySelector(".nav") || head;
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

  function update() {
    // Übergang, solange die Menüzeile des Headers (Desktop: Name und Menü, Mobil: Menü) aus dem Bild gleitet:
    // 0 = Menüzeile erreicht den oberen Rand, 1 = Header samt Verlaufslinie ist weg
    const navTop = nav.getBoundingClientRect().top;
    const span = Math.max(1, head.getBoundingClientRect().bottom - navTop);
    const k = short.matches ? 0 : Math.min(1, Math.max(0, -navTop / span));
    bar.style.setProperty("--reveal", k.toFixed(3));
    head.style.opacity = k > 0 ? Math.max(0, 1 - 2 * k).toFixed(3) : ""; // Header ist weg, bevor der Inhalt der Leiste erscheint: ein Übergang statt zwei Leisten
    bar.classList.toggle("is-visible", k > 0);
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
  addEventListener("resize", update, { passive: true });
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  update();
})();
