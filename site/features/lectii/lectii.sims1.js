/* PlayLudiq · Lecții animate · games for class I (reading and maths).
   Adds to SIMS from lectii.sims.js. Pictures are emoji inside the lesson content;
   colours come only from CSS classes. LX_SAY (from lectii.game.js) reads text aloud. */
(function () {
  "use strict";
  if (typeof SIMS === "undefined" || !SIMS._h) return;
  const { reduce, div, button } = SIMS._h;
  const say = (t) => { if (window.LX_SAY) window.LX_SAY(t); };
  const mascot = (g) => { if (window.LX_MASCOT) window.LX_MASCOT(g); };
  const markRight = (row, val) => [...row.children].forEach((c) => { if (c.textContent === String(val)) c.classList.add("ok"); });
  const el = (tag, cls, text, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; };
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  /* word with the lesson letter highlighted */
  const mark = (parent, word, letter) => { const w = el("span", "k-word", null, parent); const lo = (letter || "").toLowerCase(); let i = 0; if (!lo) { w.textContent = word; return w; }
    while (i < word.length) { if (word.slice(i, i + lo.length).toLowerCase() === lo) { el("b", null, word.slice(i, i + lo.length), w); i += lo.length; } else { w.append(document.createTextNode(word[i])); i++; } } return w; };

  /* The letter, big, with words and pictures. opt: {L, U, words:[[word, pic]], sound} */
  SIMS.litera = (box, o) => {
    const top = el("button", "k-letter", null, box); top.type = "button";
    el("span", null, o.U, top); el("span", null, o.lo || o.L, top);
    top.addEventListener("click", () => say(o.sound || ("Litera " + o.L)));
    el("p", "k-hint", "Atinge litera sau o poză ca s-o auzi.", box);
    const g = el("div", "k-words", null, box);
    o.words.forEach(([w, pic]) => { const b = el("button", "k-card", null, g); b.type = "button"; el("span", "k-pic", pic, b); mark(b, w, o.L); b.addEventListener("click", () => { say(w); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }); });
  };

  /* Where do you hear the sound? opt: {L, words:[[word, pic, pos 0|1|2]]} */
  SIMS.unde = (box, o) => {
    const pics = el("div", "k-ask", null, box); const out = div(box, "lx-out"); const row = el("div", "k-choices", null, box);
    const labels = ["la început", "la mijloc", "la sfârșit"];
    let list = shuffle(o.words), i = 0, score = 0;
    const show = () => { pics.innerHTML = ""; row.innerHTML = "";
      if (i >= list.length) { out.textContent = "Gata! Ai ghicit " + score + " din " + list.length + "."; say(out.textContent); const b = button(row, "Joacă din nou", true); b.addEventListener("click", () => { list = shuffle(o.words); i = 0; score = 0; show(); }); return; }
      const [w, pic, pos] = list[i]; el("span", "k-pic big", pic, pics); const wb = el("button", "k-say-word", w, pics); wb.type = "button"; wb.addEventListener("click", () => say(w));
      out.textContent = "Unde auzi " + (o.L.length > 1 ? "grupul " : "sunetul ") + o.L + " în cuvântul „" + w + "”?";
      labels.forEach((l, k) => { const b = el("button", "k-pos", null, row); b.type = "button"; const dots = el("span", "k-dots", null, b); for (let d = 0; d < 3; d++) el("i", d === k ? "on" : null, null, dots); el("span", null, l, b);
        b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = k === pos; if (good) score++; b.classList.add(good ? "ok" : "no"); mascot(good); if (!good) row.children[pos].classList.add("ok"); say(good ? "Bravo!" : o.L + " este " + labels[pos]); setTimeout(() => { delete row.dataset.done; i++; show(); }, reduce ? 300 : 1400); }); });
      say(w); };
    show();
  };

  /* Build syllables: consonant + vowel. opt: {C, V:[...], words:[[syllables, word, pic]]} */
  SIMS.silabe = (box, o) => {
    /* o.C fixed + choose a vowel from o.V, or (o.fixV) choose a consonant from o.Cs + fixed vowel o.fixV */
    const fixV = o.fixV;
    const stageEl = el("div", "k-syl", null, box); const c = el("span", "k-tile k-cons", fixV ? "?" : o.C, stageEl); el("span", "k-plus", "+", stageEl); const v = el("span", "k-tile", fixV || "?", stageEl); el("span", "k-plus", "=", stageEl); const r = el("span", "k-tile k-res", "", stageEl);
    el("p", "k-hint", fixV ? "Alege o consoană:" : "Alege o vocală:", box); const row = el("div", "k-choices", null, box);
    (fixV ? o.Cs : o.V).forEach((x) => { const b = el("button", "k-tile k-btn", x, row); b.type = "button"; b.addEventListener("click", () => { const syl = fixV ? x + fixV : o.C + x; if (fixV) c.textContent = x; else v.textContent = x; r.textContent = syl; r.classList.remove("pop"); void r.offsetWidth; r.classList.add("pop"); say(syl); }); });
    if (o.words) { el("p", "k-hint", "Acum citește cuvintele pe silabe:", box); const g = el("div", "k-words", null, box);
      o.words.forEach(([syl, w, pic]) => { const b = el("button", "k-card", null, g); b.type = "button"; el("span", "k-pic", pic, b); el("span", "k-word", syl, b); b.addEventListener("click", () => say(syl.split("-").join(", ") + ". " + w)); }); }
  };

  /* Find all the letters in a grid. opt: {L, U, n} */
  SIMS.cauta = (box, o) => {
    const others = "abcdefghijlnoprstuvz".replace(o.L, "").split("");
    const out = div(box, "lx-out"); const g = el("div", "k-grid", null, box); const row = el("div", "lx-row", null, box);
    const make = () => { g.innerHTML = ""; const n = o.n || 24; let cells = []; const k = 6 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) cells.push(i < k ? (i % 2 ? o.U : o.L) : others[Math.floor(Math.random() * others.length)]);
      cells = shuffle(cells); let found = 0;
      cells.forEach((ch) => { const b = el("button", "k-cell", ch, g); b.type = "button"; b.addEventListener("click", () => { if (b.classList.contains("ok")) return;
        if (ch.toLowerCase() === o.L) { b.classList.add("ok"); found++; out.textContent = "Ai găsit " + found + " din " + k + "."; if (found === k) { out.textContent = "Bravo! Le-ai găsit pe toate " + k + "!"; say(out.textContent); mascot(true); } }
        else { b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 500); } }); });
      out.textContent = "Atinge toate literele " + o.U + " și " + o.L + ". Sunt " + k + "."; };
    button(row, "Alt joc", true).addEventListener("click", make); make();
  };

  /* Choose the missing letters: opt {items:[[before, after, answer, pic]], choices:[...]} */
  SIMS.alege = (box, o) => {
    const ask = el("div", "k-ask", null, box); const row = el("div", "k-choices", null, box); const out = div(box, "lx-out");
    let list = shuffle(o.items), i = 0, score = 0;
    const show = () => { ask.innerHTML = ""; row.innerHTML = "";
      if (i >= list.length) { out.textContent = "Gata! " + score + " din " + list.length + " corecte."; say(out.textContent); const b = button(row, "Joacă din nou", true); b.addEventListener("click", () => { list = shuffle(o.items); i = 0; score = 0; show(); }); return; }
      const [a, z, ans, pic] = list[i]; el("span", "k-pic big", pic, ask); const w = el("span", "k-say-word", null, ask); w.append(document.createTextNode(a)); const gap = el("b", "k-gap", "_", w); w.append(document.createTextNode(z));
      out.textContent = "Ce lipsește?";
      o.choices.forEach((c) => { const b = el("button", "k-tile k-btn", c, row); b.type = "button"; b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = c === ans; if (good) score++; gap.textContent = ans; b.classList.add(good ? "ok" : "no"); mascot(good); if (!good) markRight(row, ans); say((good ? "Bravo! " : "Se scrie cu " + ans + ". ") + a + ans + z); setTimeout(() => { delete row.dataset.done; i++; show(); }, reduce ? 300 : 1500); }); }); };
    show();
  };

  /* Count the words of a sentence: opt {items:[[sentence, pic]]} */
  SIMS.propozitie = (box, o) => {
    const ask = el("div", "k-ask", null, box); const words = el("div", "k-sent", null, box); const row = el("div", "k-choices", null, box); const out = div(box, "lx-out");
    let list = shuffle(o.items), i = 0;
    const show = () => { ask.innerHTML = ""; words.innerHTML = ""; row.innerHTML = "";
      if (i >= list.length) { out.textContent = "Bravo! Ai numărat toate propozițiile."; say(out.textContent); const b = button(row, "Încă o dată", true); b.addEventListener("click", () => { list = shuffle(o.items); i = 0; show(); }); return; }
      const [t, pic] = list[i]; const ws = t.replace(/[.!?]$/, "").split(" "); el("span", "k-pic big", pic, ask);
      ws.forEach((w, k) => { const b = el("button", "k-wtile", w + (k === ws.length - 1 ? t.slice(-1) : ""), words); b.type = "button"; b.addEventListener("click", () => { b.classList.add("on"); say(w); }); });
      out.textContent = "Câte cuvinte are propoziția? Atinge fiecare cuvânt."; say(t);
      [ws.length - 1, ws.length, ws.length + 1].filter((n) => n > 0).forEach((n) => { const b = el("button", "k-tile k-btn", String(n), row); b.type = "button"; b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = n === ws.length; b.classList.add(good ? "ok" : "no"); mascot(good); if (!good) markRight(row, ws.length); say(good ? "Bravo! " + ws.length + " cuvinte." : "Are " + ws.length + " cuvinte."); setTimeout(() => { delete row.dataset.done; i++; show(); }, reduce ? 300 : 1500); }); }); };
    show();
  };

  /* Clap the syllables: opt {items:[[syllables "ma-ma", pic]]} */
  SIMS.palme = (box, o) => {
    const ask = el("div", "k-ask", null, box); const claps = el("div", "k-sent", null, box); const row = el("div", "k-choices", null, box); const out = div(box, "lx-out");
    let list = shuffle(o.items), i = 0, score = 0;
    const show = () => { ask.innerHTML = ""; claps.innerHTML = ""; row.innerHTML = "";
      if (i >= list.length) { out.textContent = "Gata! " + score + " din " + list.length + "."; say(out.textContent); const b = button(row, "Joacă din nou", true); b.addEventListener("click", () => { list = shuffle(o.items); i = 0; score = 0; show(); }); return; }
      const [syl, pic] = list[i]; const parts = syl.split("-"); const word = parts.join(""); el("span", "k-pic big", pic, ask); const wb = el("button", "k-say-word", word, ask); wb.type = "button"; wb.addEventListener("click", () => say(word));
      out.textContent = "Bate din palme pentru fiecare silabă. Câte silabe are „" + word + "”?"; say(word);
      [1, 2, 3, 4].forEach((n) => { const b = el("button", "k-tile k-btn", String(n), row); b.type = "button"; b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = n === parts.length; if (good) score++; b.classList.add(good ? "ok" : "no"); mascot(good); if (!good) markRight(row, parts.length);
        parts.forEach((p, k) => setTimeout(() => { el("span", "k-wtile on", p, claps); }, reduce ? 0 : 450 * k)); say(parts.join(", ")); setTimeout(() => { delete row.dataset.done; i++; show(); }, reduce ? 300 : 900 + 450 * parts.length); }); }); };
    show();
  };

  /* The whole alphabet: tap to hear; then "what comes next?" */
  SIMS.alfabet = (box) => {
    const A = "a ă â b c d e f g h i î j k l m n o p q r s ș t ț u v w x y z".split(" ");
    const g = el("div", "k-grid k-abc", null, box);
    A.forEach((c) => { const b = el("button", "k-cell", c.toUpperCase() + " " + c, g); b.type = "button"; b.addEventListener("click", () => say(c)); });
    el("p", "k-hint", "Ce literă urmează?", box); const ask = el("div", "k-eq", null, box); const row = el("div", "k-choices", null, box); let score = 0, n = 0;
    const next = () => { row.innerHTML = ""; const k = Math.floor(Math.random() * (A.length - 1)); ask.textContent = A[k].toUpperCase() + "  →  ?"; const opts = shuffle([A[k + 1], A[(k + 5) % A.length], A[(k + 9) % A.length]]);
      opts.forEach((c) => { const b = el("button", "k-tile k-btn", c, row); b.type = "button"; b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; n++; const good = c === A[k + 1]; if (good) score++; b.classList.add(good ? "ok" : "no"); mascot(good); if (!good) markRight(row, A[k + 1]); say(good ? "Bravo!" : "După " + A[k] + " vine " + A[k + 1]); setTimeout(() => { delete row.dataset.done; next(); }, reduce ? 300 : 1100); }); }); };
    next();
  };

  /* generic multi-round quiz game. opt: {items:[[question, pic, answer, [wrong...]]], label} */
  const rounds = (box, items, render) => {
    const ask = el("div", "k-ask", null, box); const row = el("div", "k-choices", null, box); const out = div(box, "lx-out");
    let list = shuffle(items), i = 0, score = 0;
    const show = () => { ask.innerHTML = ""; row.innerHTML = "";
      if (i >= list.length) { out.textContent = "Gata! " + score + " din " + list.length + " corecte."; say(out.textContent); const b = button(row, "Joacă din nou", true); b.addEventListener("click", () => { list = shuffle(items); i = 0; score = 0; show(); }); return; }
      const it = list[i]; const r = render(ask, it, out); const opts = shuffle([r.answer].concat(r.wrong));
      opts.forEach((x) => { const b = el("button", "k-tile k-btn", String(x), row); b.type = "button"; b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = String(x) === String(r.answer); if (good) score++; b.classList.add(good ? "ok" : "no"); mascot(good); if (!good) [...row.children].forEach((c) => { if (c.textContent === String(r.answer)) c.classList.add("ok"); }); say(good ? "Bravo!" : (r.explain || ("Răspunsul corect: " + r.answer))); setTimeout(() => { delete row.dataset.done; i++; show(); }, reduce ? 300 : 1500); }); });
      if (r.speak) say(r.speak); };
    show();
  };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const near = (x, lo, hi) => { const s = new Set(); while (s.size < 2) { const y = x + rnd(-3, 3); if (y !== x && y >= lo && y <= hi) s.add(y); } return [...s]; };

  SIMS.intrebari = (box, o) => rounds(box, o.items, (ask, [q, pic, ans, wrong, ex]) => { if (pic) el("span", "k-pic big", pic, ask); el("p", "k-q", q, ask); return { answer: ans, wrong, speak: q, explain: ex }; });

  /* Read the word (no picture help), then pick its picture. opt: {items:[[word, pic]]} */
  SIMS.citeste = (box, o) => { const pics = o.items.map((x) => x[1]);
    rounds(box, o.items.slice(0, o.n || 8), (ask, [w, pic]) => { el("div", "k-read", w, ask); el("p", "k-q", "Citește cuvântul. Ce poză se potrivește?", ask);
      const wrong = shuffle(pics.filter((p) => p !== pic)).slice(0, 2); return { answer: pic, wrong, explain: "Scrie " + w }; }); };

  /* Put the syllables in order. opt: {items:[["ca-să", pic]]} */
  SIMS.ordine = (box, o) => {
    const ask = el("div", "k-ask", null, box); const built = el("div", "k-sent", null, box); const row = el("div", "k-choices", null, box); const out = div(box, "lx-out");
    let list = shuffle(o.items), i = 0, score = 0;
    const show = () => { ask.innerHTML = ""; built.innerHTML = ""; row.innerHTML = "";
      if (i >= list.length) { out.textContent = "Gata! " + score + " din " + list.length + " din prima încercare."; say(out.textContent); const b = button(row, "Joacă din nou", true); b.addEventListener("click", () => { list = shuffle(o.items); i = 0; score = 0; show(); }); return; }
      const [syl, pic] = list[i]; const parts = syl.split("-"); let k = 0, miss = false; out.textContent = "Atinge silabele în ordine, ca să faci un cuvânt.";
      let order = shuffle(parts.map((p, j) => j)); if (parts.length > 1 && order.every((j, n) => j === n)) order = order.reverse();
      order.forEach((j) => { const b = el("button", "k-wtile", parts[j], row); b.type = "button"; b.addEventListener("click", () => { if (b.disabled) return;
        if (parts[j] === parts[k]) { b.disabled = true; b.classList.add("on"); el("span", "k-wtile on", parts[j], built); k++; if (k === parts.length) { if (!miss) score++; mascot(true); el("span", "k-pic big", pic, ask); out.textContent = "Bravo: " + parts.join(""); say(parts.join("")); setTimeout(() => { i++; show(); }, reduce ? 300 : 1500); } }
        else { miss = true; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 500); } }); }); };
    show();
  };

  /* Harder sums without pictures: 3 numbers, hidden numbers, comparing two sums. opt: {max, carry} */
  SIMS.provocare = (box, o) => { const max = o.max || 10, items = [];
    const pair = () => { for (let t = 0; t < 200; t++) { const a = rnd(0, max), b = rnd(0, max); const ok = o.carry ? true : (max <= 10 || ((a % 10) + (b % 10) < 10)); if (a + b <= max && ok) return [a, b]; } return [1, 1]; };
    for (let k = 0; k < 10; k++) items.push(k % 3);
    rounds(box, items, (ask, kind) => {
      if (kind === 0) { const [a, b] = pair(); const c = rnd(0, a + b); const r = a + b - c; el("div", "k-eq", a + " + " + b + " − " + c + " = ?", ask); return { answer: r, wrong: near(r, 0, max + 3), speak: a + " plus " + b + " minus " + c, explain: a + " + " + b + " = " + (a + b) + ", apoi minus " + c + " fac " + r }; }
      if (kind === 1) { const [a, b] = pair(); const s = a + b; const minus = Math.random() < 0.5; if (minus) { el("div", "k-eq", "? − " + b + " = " + a, ask); el("p", "k-q", "Ce număr s-a ascuns?", ask); return { answer: s, wrong: near(s, 0, max + 3), speak: "Ce număr minus " + b + " fac " + a + "?", explain: a + " + " + b + " = " + s }; }
        el("div", "k-eq", "? + " + b + " = " + s, ask); el("p", "k-q", "Ce număr s-a ascuns?", ask); return { answer: a, wrong: near(a, 0, max), speak: "Ce număr plus " + b + " fac " + s + "?", explain: s + " − " + b + " = " + a }; }
      const [a, b] = pair(), [c, d] = pair(); const L = a + b, R = c + d; const sg = L < R ? "<" : L > R ? ">" : "=";
      el("div", "k-eq", a + " + " + b + "  ?  " + c + " + " + d, ask); el("p", "k-q", "Unde e mai mult?", ask); return { answer: sg, wrong: ["<", ">", "="].filter((x) => x !== sg), speak: "Compară", explain: L + " și " + R }; }); };

  /* Count objects. opt: {max, pics} */
  SIMS.numara = (box, o) => { const P = o.pics || ["🍎", "⭐", "🐟", "🌸", "🎈"]; const items = []; for (let k = 0; k < 8; k++) items.push(rnd(o.min || 1, o.max || 10));
    rounds(box, items, (ask, n) => { const pic = P[rnd(0, P.length - 1)]; const g = el("div", "k-objs", null, ask); for (let k = 0; k < n; k++) el("span", null, pic, g); el("p", "k-q", "Câte sunt?", ask); return { answer: n, wrong: near(n, 0, (o.max || 10) + 3), speak: "Câte sunt?" }; }); };

  /* Compare two numbers. opt: {max} */
  SIMS.compara = (box, o) => { const items = []; for (let k = 0; k < 8; k++) { const a = rnd(0, o.max || 31); items.push([a, k % 4 === 3 ? a : rnd(0, o.max || 31)]); }
    rounds(box, items, (ask, [a, b]) => { el("div", "k-eq", a + "  ?  " + b, ask); el("p", "k-q", "Alege semnul: mai mic <, mai mare > sau egal =", ask); return { answer: a < b ? "<" : a > b ? ">" : "=", wrong: ["<", ">", "="].filter((x) => x !== (a < b ? "<" : a > b ? ">" : "=")), speak: a + " și " + b, explain: a + (a < b ? " este mai mic decât " : a > b ? " este mai mare decât " : " este egal cu ") + b }; }); };

  /* Tens and units with sticks. opt: {max} */
  SIMS.zeci = (box, o) => {
    const sc = el("div", "k-tens", null, box); const eq = el("div", "k-eq", null, box);
    const Z = SIMS._h.slider(box, "Zeci (pachete de 10)", 0, Math.floor((o.max || 100) / 10), 1, 2, (v) => v), U = SIMS._h.slider(box, "Unități (bețișoare)", 0, 9, 1, 3, (v) => v);
    const draw = () => { const z = +Z.value, u = +U.value, n = 10 * z + u; sc.innerHTML = ""; for (let k = 0; k < z; k++) { const b = el("span", "k-bundle", null, sc); for (let j = 0; j < 10; j++) el("i", null, null, b); } for (let k = 0; k < u; k++) el("i", "k-stick", null, sc);
      eq.textContent = z + " zeci și " + u + " unități = " + n; };
    const speak = () => say(Z.value + " zeci și " + U.value + " unități fac " + (10 * +Z.value + +U.value));
    Z.addEventListener("input", draw); U.addEventListener("input", draw); Z.addEventListener("change", speak); U.addEventListener("change", speak); draw();
  };

  /* Missing number in a row. opt: {max, step} */
  SIMS.lipsa = (box, o) => { const items = []; for (let k = 0; k < 8; k++) { const st = o.step || (k % 3 === 2 ? -1 : 1); const a = st > 0 ? rnd(0, (o.max || 31) - 4 * st) : rnd(4, o.max || 31); items.push([a, st, rnd(1, 3)]); }
    rounds(box, items, (ask, [a, st, hole]) => { const seq = [0, 1, 2, 3, 4].map((k) => a + k * st); const ans = seq[hole]; el("div", "k-eq", seq.map((x, k) => (k === hole ? "?" : x)).join("  "), ask); el("p", "k-q", "Ce număr lipsește?", ask); return { answer: ans, wrong: near(ans, 0, (o.max || 31) + 2), speak: "Ce număr lipsește?" }; }); };

  /* Even or odd with pairs. opt: {max} */
  SIMS.paritate = (box, o) => { const items = []; for (let k = 0; k < 8; k++) items.push(rnd(2, o.max || 12));
    rounds(box, items, (ask, n) => { const g = el("div", "k-pairs", null, ask); for (let k = 0; k < n; k += 2) { const p = el("span", "k-pair", null, g); el("i", null, null, p); if (k + 1 < n) el("i", null, null, p); else p.classList.add("alone"); }
      el("p", "k-q", n + " este număr par sau impar?", ask); return { answer: n % 2 ? "impar" : "par", wrong: [n % 2 ? "par" : "impar"], speak: n + " este număr par sau impar?", explain: n % 2 ? "Unul rămâne fără pereche: " + n + " este impar." : "Toate au pereche: " + n + " este par." }; }); };

  /* Subtraction with apples that get eaten. opt: {max} */
  SIMS.scadere = (box, o) => { const max = o.max || 10, pic = o.pic || "🍎";
    const B = el("div", "k-basket k-wide", null, box); const eq = el("div", "k-eq", null, box); const row = el("div", "lx-row", null, box); let a = 7, b = 3;
    const draw = () => { B.innerHTML = ""; for (let i = 0; i < a; i++) el("span", "k-item", pic, B); eq.textContent = a + " − " + b + " = ?"; };
    button(row, "Mănâncă " + "merele", true).addEventListener("click", () => { const it = [...B.querySelectorAll(".k-item")]; it.slice(a - b).forEach((x, k) => setTimeout(() => x.classList.add("k-gone"), reduce ? 0 : 300 * (k + 1)));
      setTimeout(() => { eq.textContent = a + " − " + b + " = " + (a - b); say(a + " minus " + b + " fac " + (a - b)); }, reduce ? 0 : 300 * (b + 1)); });
    button(row, "Alte mere").addEventListener("click", () => { a = rnd(1, max); b = rnd(0, a); draw(); }); draw(); };

  /* Arithmetic practice with modes. opt: {mode:"add10"|"sub10"|"add31"|"sub31"|"add100"|"sub100"|"addc20"|"subc20"|"addc100"|"subc100"|"unk"} */
  SIMS.exercitii = (box, o) => { const items = []; const m = o.mode;
    for (let k = 0; k < 10; k++) { let a, b, op = m.indexOf("sub") === 0 || (m === "unk" && k % 2) ? "−" : "+";
      if (m === "add10" || m === "sub10" || m === "unk") { a = rnd(0, 10); b = op === "+" ? rnd(0, 10 - a) : rnd(0, a); }
      else if (m === "add31") { a = rnd(10, 25); b = rnd(0, 9 - (a % 10)); }
      else if (m === "sub31") { a = rnd(11, 31); b = rnd(0, a % 10); }
      else if (m === "add100") { a = rnd(10, 89); b = k % 2 ? rnd(0, 9 - (a % 10)) : 10 * rnd(0, 9 - Math.floor(a / 10)) + rnd(0, 9 - (a % 10)); }
      else if (m === "sub100") { a = rnd(20, 99); b = k % 2 ? rnd(0, a % 10) : 10 * rnd(0, Math.floor(a / 10) - 1) + rnd(0, a % 10); }
      else if (m === "addc20") { a = rnd(2, 9); b = rnd(11 - a, 9); }
      else if (m === "subc20") { a = rnd(11, 18); b = rnd(a - 9, 9); if (b <= a % 10) b = a % 10 + 1; }
      else if (m === "addc100") { a = rnd(11, 88); b = rnd(10 - (a % 10), 9) + (k % 2 ? 10 * rnd(0, 8 - Math.floor(a / 10)) : 0); if (a + b > 100) b = 100 - a; }
      else { a = rnd(21, 99); b = rnd((a % 10) + 1, 9) + (k % 2 ? 10 * rnd(0, Math.floor(a / 10) - 2) : 0); if (b > a) b = a; }
      const r = op === "+" ? a + b : a - b; items.push(m === "unk" ? [a, op, b, r, true] : [a, op, b, r, false]); }
    rounds(box, items, (ask, [a, op, b, r, unk]) => { if (unk) { el("div", "k-eq", a + " " + op + " ? = " + r, ask); el("p", "k-q", "Ce număr lipsește?", ask); return { answer: b, wrong: near(b, 0, 12), speak: a + (op === "+" ? " plus cât fac " : " minus cât fac ") + r + "?", explain: a + " " + (op === "+" ? "plus " : "minus ") + b + " fac " + r }; }
      el("div", "k-eq", a + " " + op + " " + b + " = ?", ask); return { answer: r, wrong: near(r, 0, 102), speak: a + (op === "+" ? " plus " : " minus ") + b, explain: a + (op === "+" ? " plus " : " minus ") + b + " fac " + r }; }); };

  /* Sort items into groups. opt: {groups:[name...], items:[[name, pic, groupIndex]]} */
  SIMS.sortare = (box, o) => rounds(box, o.items, (ask, [n, pic, g]) => { el("span", "k-pic big", pic, ask); el("p", "k-q", n, ask); return { answer: o.groups[g], wrong: o.groups.filter((x, k) => k !== g), speak: n + "?" }; });

  /* Clock: full and half hours. */
  SIMS.ceas = (box, o) => { const NS = SIMS._h.NS; const items = []; for (let k = 0; k < 8; k++) items.push([rnd(1, 12), o.half && k % 2 ? 30 : 0]);
    rounds(box, items, (ask, [h, m]) => { const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 200 200"); s.setAttribute("class", "k-clock"); ask.append(s);
      const c = (tag, at, cls) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (cls) e.setAttribute("class", cls); s.append(e); return e; };
      c("circle", { cx: 100, cy: 100, r: 92, "stroke-width": 6 }, "s-glass"); for (let k = 1; k <= 12; k++) { const t = c("text", { x: 100 + 72 * Math.sin(k * Math.PI / 6), y: 107 - 72 * Math.cos(k * Math.PI / 6), "text-anchor": "middle", "font-size": 20 }, "s-ink"); t.textContent = k; }
      const ah = (h % 12 + m / 60) * Math.PI / 6, am = m * Math.PI / 30; c("line", { x1: 100, y1: 100, x2: 100 + 45 * Math.sin(ah), y2: 100 - 45 * Math.cos(ah), "stroke-width": 8, "stroke-linecap": "round" }, "s-stroke"); c("line", { x1: 100, y1: 100, x2: 100 + 70 * Math.sin(am), y2: 100 - 70 * Math.cos(am), "stroke-width": 5, "stroke-linecap": "round" }, "s-d-st"); c("circle", { cx: 100, cy: 100, r: 6 }, "s-ink");
      const f = (H, M) => H + (M ? " și jumătate" : ""); el("p", "k-q", "Cât arată ceasul?", ask); const ans = f(h, m); const w = [f(h % 12 + 1, m), f(h, m ? 0 : 30)]; return { answer: ans, wrong: w.filter((x) => x !== ans).slice(0, 2), speak: "Cât arată ceasul?", explain: "Ceasul arată ora " + ans }; }); };

  /* Money: how much is there? opt: {max} */
  SIMS.bani = (box, o) => { const V = [1, 5, 10, 50]; const items = []; for (let k = 0; k < 8; k++) { const parts = []; let t = 0; const n = rnd(2, 4); for (let j = 0; j < n; j++) { const v = V[rnd(0, k < 4 ? 2 : 3)]; if (t + v <= (o.max || 100)) { parts.push(v); t += v; } } items.push(parts); }
    rounds(box, items, (ask, parts) => { const g = el("div", "k-money", null, ask); parts.forEach((v) => el("span", v >= 10 ? "k-note" : "k-coin", v + (v === 1 ? " leu" : " lei"), g)); const t = parts.reduce((a, b) => a + b, 0); el("p", "k-q", "Câți lei sunt în total?", ask); return { answer: t + " lei", wrong: near(t, 1, 110).map((x) => x + " lei"), speak: "Câți lei sunt în total?", explain: parts.join(" plus ") + " fac " + t + " lei" }; }); };

  /* Measure with a ruler in cm. */
  SIMS.rigla1 = (box) => { const NS = SIMS._h.NS; const P = ["✏️", "🖍️", "🔑", "🥕", "🪥"]; const items = []; for (let k = 0; k < 8; k++) items.push(rnd(2, 12));
    rounds(box, items, (ask, n) => { const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 340 120"); s.setAttribute("class", "k-ruler"); ask.append(s); const c = (tag, at, cls) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (cls) e.setAttribute("class", cls); s.append(e); return e; };
      c("rect", { x: 10, y: 60, width: 320, height: 50, rx: 4 }, "s-wood"); for (let k = 0; k <= 13; k++) { c("line", { x1: 20 + k * 22, y1: 60, x2: 20 + k * 22, y2: 78, "stroke-width": 2 }, "s-stroke"); const t = c("text", { x: 20 + k * 22, y: 100, "text-anchor": "middle", "font-size": 13 }, "s-ink"); t.textContent = k; }
      c("rect", { x: 20, y: 30, width: n * 22, height: 22, rx: 8 }, "s-b"); el("p", "k-q", "Cât de lungă este bara albastră?", ask); return { answer: n + " cm", wrong: near(n, 1, 13).map((x) => x + " cm"), speak: "Cât de lungă este bara?", explain: "Începe de la 0 și se termină la " + n + ": " + n + " centimetri" }; }); };

  /* Falling bodies: feather vs ball, with and without air. */
  SIMS.cadere = (box) => { const s = SIMS._h.stage(box, 400, 260, "O minge și o pană care cad"); const NS = SIMS._h.NS;
    const t = (x, pic) => { const e = document.createElementNS(NS, "text"); e.setAttribute("x", x); e.setAttribute("font-size", 40); e.setAttribute("text-anchor", "middle"); e.textContent = pic; s.append(e); return e; };
    const ball = t(130, "⚽"), fe = t(270, "🪶"); const out = div(box, "lx-out"); const row = el("div", "lx-row", null, box); const L = SIMS._h.loop();
    const drop = (air) => { L.run((tt) => { const T = tt * (reduce ? 10 : 1); const yb = Math.min(40 + 250 * T * T, 240), yf = air ? Math.min(40 + 45 * T, 240) : yb; ball.setAttribute("y", yb); fe.setAttribute("y", yf); fe.setAttribute("x", air ? 270 + 15 * Math.sin(T * 5) : 270); if (yb >= 240 && yf >= 240) return false; });
      out.textContent = air ? "Prin aer, pana cade încet: aerul o frânează. Mingea cade repede." : "Fără aer (ca pe Lună), pana și mingea cad la fel de repede!"; say(out.textContent); };
    button(row, "Le scap prin aer", true).addEventListener("click", () => drop(true)); button(row, "Le scap fără aer", true).addEventListener("click", () => drop(false)); ball.setAttribute("y", 40); fe.setAttribute("y", 40); return () => L.stop(); };

  /* Simple bar chart from counts. opt: {data:[[label, pic, n]]} */
  SIMS.grafic1 = (box, o) => { const g = el("div", "k-bars", null, box); const out = div(box, "lx-out");
    o.data.forEach(([l, pic, n]) => { const r = el("button", "k-bar", null, g); r.type = "button"; el("span", "k-pic", pic, r); const bar = el("span", "k-barfill", null, r); for (let k = 0; k < n; k++) el("i", null, null, bar); el("b", null, String(n), r); r.addEventListener("click", () => { out.textContent = l + ": " + n; say(l + ", " + n); }); });
    const max = o.data.reduce((a, b) => (b[2] > a[2] ? b : a)); out.textContent = "Atinge un rând. Cele mai multe: " + max[0] + "."; };

  /* Addition with apples: two groups join into one. opt: {max} */
  SIMS.adunare = (box, o) => {
    const max = o.max || 10, pic = o.pic || "🍎";
    const sc = el("div", "k-add", null, box); const A = el("div", "k-basket", null, sc); el("span", "k-plus", "+", sc); const B = el("div", "k-basket", null, sc);
    const eq = el("div", "k-eq", null, box); const row = el("div", "lx-row", null, box); let a = 4, b = 3, joined = false;
    const fill = (bx, n, cls) => { bx.innerHTML = ""; for (let i = 0; i < n; i++) el("span", "k-item " + (cls || ""), pic, bx); el("b", "k-count", String(n), bx); };
    const draw = () => { joined = false; sc.classList.remove("joined"); fill(A, a); fill(B, b, "k-b"); eq.textContent = a + " + " + b + " = ?"; };
    const join = () => { if (joined) return; joined = true; sc.classList.add("joined"); const items = [...B.querySelectorAll(".k-item")]; B.querySelector(".k-count").remove(); A.querySelector(".k-count").remove();
      items.forEach((it, k) => setTimeout(() => { A.append(it); }, reduce ? 0 : 250 * (k + 1)));
      setTimeout(() => { el("b", "k-count", String(a + b), A); eq.textContent = a + " + " + b + " = " + (a + b); say(a + " plus " + b + " fac " + (a + b)); }, reduce ? 0 : 250 * (items.length + 1)); };
    button(row, "Pune-le împreună", true).addEventListener("click", join);
    button(row, "Schimbă locul", true).addEventListener("click", () => { [a, b] = [b, a]; draw(); say("Am schimbat locul termenilor. Rezultatul rămâne la fel."); });
    button(row, "Alte mere").addEventListener("click", () => { a = Math.floor(Math.random() * max); b = Math.floor(Math.random() * (max - a + 1)); draw(); });
    draw();
  };

  /* Quick practice: pick the right sum. opt: {max, op:"+"|"-", n} */
  SIMS.calcul = (box, o) => {
    const max = o.max || 10, N = o.n || 10, op = o.op || "+";
    const q = el("div", "k-eq", null, box); const pics = el("div", "k-dots-row", null, box); const row = el("div", "k-choices", null, box); const out = div(box, "lx-out");
    let i = 0, score = 0;
    const next = () => { row.innerHTML = ""; pics.innerHTML = "";
      if (i >= N) { q.textContent = "Stele: " + score + " din " + N; out.textContent = score === N ? "Perfect!" : "Bravo! Mai încearcă să le iei pe toate."; say(q.textContent + ". " + out.textContent); const b = button(row, "Încă o dată", true); b.addEventListener("click", () => { i = 0; score = 0; next(); }); return; }
      let a, b, r; if (op === "+") { a = Math.floor(Math.random() * (max + 1)); b = Math.floor(Math.random() * (max - a + 1)); r = a + b; } else { a = Math.floor(Math.random() * (max + 1)); b = Math.floor(Math.random() * (a + 1)); r = a - b; }
      q.textContent = a + " " + (op === "+" ? "+" : "−") + " " + b + " = ?"; out.textContent = "Întrebarea " + (i + 1) + " din " + N;
      for (let k = 0; k < a; k++) el("i", "k-dot", null, pics); if (op === "+") { for (let k = 0; k < b; k++) el("i", "k-dot k-b", null, pics); } else { [...pics.children].slice(a - b).forEach((d) => d.classList.add("k-gone")); }
      const opts = new Set([r]); while (opts.size < 3) { const x = r + Math.floor(Math.random() * 5) - 2; if (x >= 0 && x <= max + 2) opts.add(x); }
      shuffle([...opts]).forEach((x) => { const btn = el("button", "k-tile k-btn", String(x), row); btn.type = "button"; btn.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = x === r; if (good) score++; btn.classList.add(good ? "ok" : "no"); mascot(good); if (!good) markRight(row, r); say(good ? "Bravo!" : "Era " + r); setTimeout(() => { delete row.dataset.done; i++; next(); }, reduce ? 300 : 1100); }); });
      say(a + (op === "+" ? " plus " : " minus ") + b); };
    next();
  };
})();
