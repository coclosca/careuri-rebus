/* PlayLudiq · Lecții animate · page logic: list of lessons, one lesson view, quiz, progress.
   Lessons come from LESSONS (lectii.data.js); simulations from SIMS (lectii.sims.js).
   Routes: #lista (default) and #<lesson id>, for example #u1-l4. */
(function () {
  "use strict";
  const STORE = "lectii.v1"; // listed in cookies.html
  const root = document.getElementById("lx");
  if (!root || typeof LESSONS === "undefined") return;
  const COURSE = LESSONS;
  let cleanup = [];

  function load() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function save(p) { try { localStorage.setItem(STORE, JSON.stringify(p)); } catch (e) { /* private mode: progress is not kept */ } }
  let progress = load();

  const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  // Lesson HTML comes only from our own data file (bold, italics, sub/sup, line breaks).
  const rich = (tag, cls, html) => { const e = h(tag, cls); e.innerHTML = html; return e; };
  const icon = (id) => '<svg class="icon" aria-hidden="true"><use href="assets/icons/icons.svg#' + id + '"/></svg>';

  /* Read-aloud for small children: uses the phone's own Romanian voice (no outside service).
     Buttons appear only when the device has a Romanian voice. */
  const KID = !!COURSE.kid;
  if (KID) root.classList.add("lx-kid");
  const synth = window.speechSynthesis;
  let roVoice = null;
  function findVoice() { try { roVoice = synth.getVoices().find((v) => /^ro(-|_|$)/i.test(v.lang)) || null; } catch (e) { roVoice = null; } document.querySelectorAll(".lx-say").forEach((b) => { b.hidden = !roVoice; }); }
  if (KID && synth) { findVoice(); try { synth.addEventListener("voiceschanged", findVoice); } catch (e) { /* old browsers */ } }
  function say(text) { if (!roVoice || !text) return; try { synth.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = roVoice.lang; u.voice = roVoice; u.rate = 0.85; synth.speak(u); } catch (e) { /* no speech */ } }
  window.LX_SAY = say;

  /* Class I mascot: a small dog that wags its tail for a right answer and looks sad for a wrong one. */
  let mascotEl = null, mascotTimer = 0;
  const DOG = '<svg viewBox="0 0 160 120" aria-hidden="true">' +
    '<g class="k-tail"><path d="M118 70 q22 -10 26 -34" stroke-width="10" stroke-linecap="round" fill="none" class="s-wood-st"/></g>' +
    '<ellipse cx="92" cy="80" rx="34" ry="22" class="s-wood"/>' +
    '<rect x="68" y="88" width="10" height="24" rx="5" class="s-wood"/><rect x="104" y="88" width="10" height="24" rx="5" class="s-wood"/>' +
    '<g class="k-head"><circle cx="56" cy="52" r="26" class="s-wood"/>' +
    '<g class="k-ear k-ear-l"><ellipse class="s-dark" cx="31" cy="50" rx="9" ry="19" transform="rotate(18 31 50)"/></g><g class="k-ear k-ear-r"><ellipse class="s-dark" cx="81" cy="50" rx="9" ry="19" transform="rotate(-18 81 50)"/></g><ellipse cx="56" cy="62" rx="13" ry="10" class="s-light"/>' +
    '<circle cx="47" cy="47" r="4" class="s-ink"/><circle cx="65" cy="47" r="4" class="s-ink"/><ellipse cx="56" cy="58" rx="5" ry="4" class="s-ink"/>' +
    '<path class="k-smile" d="M48 65 q8 8 16 0" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse class="k-smile k-tongue" cx="58" cy="71" rx="4" ry="5"/>' +
    '<path class="k-frown" d="M48 70 q8 -7 16 0" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path class="k-tear s-water" d="M44 54 q-4 8 0 11 q4 -3 0 -11z"/></g></svg>';
  function mascot(good) {
    if (!KID) return;
    if (!mascotEl || !mascotEl.isConnected) { mascotEl = h("div", "k-mascot"); mascotEl.setAttribute("aria-hidden", "true"); mascotEl.innerHTML = DOG + '<span class="k-mascot-txt"></span>'; root.appendChild(mascotEl); }
    clearTimeout(mascotTimer);
    mascotEl.classList.remove("happy", "sad", "show"); void mascotEl.offsetWidth;
    mascotEl.classList.add(good ? "happy" : "sad", "show");
    mascotEl.querySelector(".k-mascot-txt").textContent = good ? "Bravo!" : "Mai încearcă!";
    mascotTimer = setTimeout(() => mascotEl.classList.remove("show"), 1700);
  }
  window.LX_MASCOT = mascot;
  const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html || ""; return d.textContent.replace(/\s+/g, " ").trim(); };
  function sayBtn(getText, label) { const b = h("button", "lx-say"); b.type = "button"; b.innerHTML = icon("play") + " " + (label || "Ascultă"); b.hidden = !roVoice; b.addEventListener("click", () => say(getText())); return b; }

  function stopAll() {
    try { if (synth) synth.cancel(); } catch (e) { /* no speech */ } cleanup.forEach((fn) => { try { fn(); } catch (e) { /* already stopped */ } }); cleanup = []; }

  function list() {
    document.title = COURSE.title + " · PlayLudiq";
    root.innerHTML = "";
    const head = h("div", "lx-head");
    head.append(h("small", null, COURSE.subtitle), h("h1", null, COURSE.title));
    head.append(rich("p", "lx-intro", COURSE.intro));
    root.append(head);
    const units = h("div", "lx-units");
    COURSE.units.forEach((u) => {
      const box = h("section", "lx-unit");
      box.append(h("h2", null, "Unitatea " + u.n + ": " + u.title), h("p", null, u.about));
      const ul = h("div", "lx-list");
      u.lessons.forEach((id) => {
        const L = COURSE.lessons.find((x) => x.id === id);
        const title = L ? L.title : ((COURSE.titles && COURSE.titles[id]) || id);
        const a = h(L ? "a" : "div", "lx-item" + (progress[id] ? " done" : "") + (L ? "" : " lx-soon"));
        if (L) a.href = "#" + id;
        const num = h("span", "lx-num", progress[id] ? "✓" : String(id.split("-l")[1]));
        const txt = h("span"); txt.append(document.createTextNode(title));
        const sj = COURSE.subjects && COURSE.subjects[id];
        if (sj) a.classList.add(sj === "Matematică" ? "lx-math" : "lx-read");
        txt.append(h("small", null, (sj ? sj + " · " : "") + (L ? (progress[id] ? "Terminată · " + progress[id].s + "/" + progress[id].n + " la verificare" : "Pagina " + L.pages + " din manual") : "în curând")));
        a.append(num, txt); ul.append(a);
      });
      box.append(ul); units.append(box);
    });
    root.append(units);
    root.append(rich("p", "lx-src", COURSE.source));
  }

  function lesson(L) {
    document.title = L.title + " · " + COURSE.short + " · PlayLudiq";
    root.innerHTML = "";
    const back = h("a", "back-link"); back.href = "#lista"; back.innerHTML = icon("arrow-left") + " Toate lecțiile";
    const head = h("div", "lx-head");
    head.append(h("small", null, COURSE.short + (L.subj ? " · " + L.subj : "") + " · Unitatea " + L.unit + " · Lecția " + L.n + (KID && L.pages ? " · manual pag. " + L.pages : "")), h("h1", null, L.title));
    head.append(rich("p", "lx-intro", L.intro));
    if (KID) head.append(sayBtn(() => L.title + ". " + plain(L.intro)));
    root.append(back, head);
    let step = 0;
    L.blocks.forEach((b) => {
      const card = h("section", "lx-card");
      if (b.tag !== false) card.append(h("span", "lx-tag", b.tag || ++step + " · " + ({ text: "Află", sim: "Încearcă", facts: "Știai că?" }[b.t] || "Află")));
      if (b.h) card.append(h("h2", null, b.h));
      if (b.html) card.append(rich("div", null, b.html));
      if (b.key) card.append(rich("div", "lx-key", b.key));
      if (b.t === "facts") {
        const f = h("div", "lx-facts");
        b.items.forEach(([big, small]) => { const d = h("div"); d.append(h("b", null, big), document.createTextNode(small)); f.append(d); });
        card.append(f);
      }
      if (b.t === "sim" && SIMS[b.sim]) {
        const box = h("div");
        card.append(box);
        const stop = SIMS[b.sim](box, b.opt || {});
        if (typeof stop === "function") cleanup.push(stop);
      }
      if (b.after) card.append(rich("div", null, b.after));
      if (KID && (b.say || b.html || b.key)) card.insertBefore(sayBtn(() => b.say || [b.h, plain(b.html), plain(b.key)].filter(Boolean).join(". ")), card.children[b.h ? 2 : 1] || null);
      root.append(card);
    });
    root.append(quiz(L));
    const nav = h("div", "lx-nav");
    const all = COURSE.lessons, i = all.indexOf(L);
    if (i > 0) { const a = h("a", "btn"); a.href = "#" + all[i - 1].id; a.innerHTML = icon("arrow-left") + " Lecția anterioară"; nav.append(a); }
    if (i < all.length - 1) { const a = h("a", "btn primary"); a.href = "#" + all[i + 1].id; a.innerHTML = "Lecția următoare " + icon("arrow-right"); nav.append(a); }
    root.append(nav);
    root.append(rich("p", "lx-src", COURSE.source));
  }

  function quiz(L) {
    const card = h("section", "lx-card");
    card.append(h("span", "lx-tag", "Verifică"), h("h2", null, L.quiz.length + " întrebări"));
    let score = 0, answered = 0;
    const out = h("div", "lx-score"); out.setAttribute("aria-live", "polite");
    L.quiz.forEach((q, i) => {
      const qd = rich("div", "lx-q", (i + 1) + ". " + q.q);
      if (KID) qd.append(sayBtn(() => q.say || plain(q.q), "Ascultă întrebarea"));
      card.append(qd);
      const box = h("div", "lx-opts"), ex = h("div", "lx-ex");
      // options are shown shuffled; q.c is the index of the correct one in q.o
      const order = q.o.map((_, j) => j).sort(() => Math.random() - 0.5);
      order.forEach((j) => {
        const b = h("button", null); b.type = "button"; b.innerHTML = q.o[j];
        b.addEventListener("click", () => {
          if (box.dataset.done) return; box.dataset.done = "1"; answered++;
          const good = j === q.c; if (good) score++;
          [...box.children].forEach((x, k) => { if (order[k] === q.c) x.classList.add("ok"); });
          if (!good) b.classList.add("no");
          ex.innerHTML = (good ? "<b>Corect!</b> " : "<b>Nu chiar.</b> ") + q.e;
          if (KID) { say((good ? "Bravo! " : "Mai încearcă data viitoare. ") + plain(q.e)); mascot(good); }
          if (answered === L.quiz.length) {
            out.textContent = "Ai " + score + " din " + L.quiz.length + ". " + (score === L.quiz.length ? "Excelent!" : score >= L.quiz.length * 0.6 ? (KID ? "Bine! Mai joacă-te o dată sus." : "Bine! Mai citește o dată ce e pe galben.") : (KID ? "Mai încearcă: ascultă lecția de la început." : "Reia lecția de sus, pas cu pas."));
            progress = load(); progress[L.id] = { s: score, n: L.quiz.length }; save(progress);
          }
        });
        box.append(b);
      });
      card.append(box, ex);
    });
    card.append(out);
    return card;
  }

  const shellBack = document.querySelector(".wrap > .back-link");
  function route() {
    stopAll();
    const id = location.hash.slice(1);
    const L = COURSE.lessons.find((x) => x.id === id);
    if (shellBack) shellBack.hidden = !!L;
    if (L) lesson(L); else list();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
