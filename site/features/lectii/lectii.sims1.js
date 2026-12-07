/* PlayLudiq · Lecții animate · games for class I (reading and maths).
   Adds to SIMS from lectii.sims.js. Pictures are emoji inside the lesson content;
   colours come only from CSS classes. LX_SAY (from lectii.game.js) reads text aloud. */
(function () {
  "use strict";
  if (typeof SIMS === "undefined" || !SIMS._h) return;
  const { reduce, div, button } = SIMS._h;
  const say = (t) => { if (window.LX_SAY) window.LX_SAY(t); };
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
        b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = k === pos; if (good) score++; b.classList.add(good ? "ok" : "no"); if (!good) row.children[pos].classList.add("ok"); say(good ? "Bravo!" : o.L + " este " + labels[pos]); setTimeout(() => { delete row.dataset.done; i++; show(); }, reduce ? 300 : 1400); }); });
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
        if (ch.toLowerCase() === o.L) { b.classList.add("ok"); found++; out.textContent = "Ai găsit " + found + " din " + k + "."; if (found === k) { out.textContent = "Bravo! Le-ai găsit pe toate " + k + "!"; say(out.textContent); } }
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
      o.choices.forEach((c) => { const b = el("button", "k-tile k-btn", c, row); b.type = "button"; b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = c === ans; if (good) score++; gap.textContent = ans; b.classList.add(good ? "ok" : "no"); say((good ? "Bravo! " : "Se scrie cu " + ans + ". ") + a + ans + z); setTimeout(() => { delete row.dataset.done; i++; show(); }, reduce ? 300 : 1500); }); }); };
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
      [ws.length - 1, ws.length, ws.length + 1].filter((n) => n > 0).forEach((n) => { const b = el("button", "k-tile k-btn", String(n), row); b.type = "button"; b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = n === ws.length; b.classList.add(good ? "ok" : "no"); say(good ? "Bravo! " + ws.length + " cuvinte." : "Are " + ws.length + " cuvinte."); setTimeout(() => { delete row.dataset.done; i++; show(); }, reduce ? 300 : 1500); }); }); };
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
      [1, 2, 3, 4].forEach((n) => { const b = el("button", "k-tile k-btn", String(n), row); b.type = "button"; b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = n === parts.length; if (good) score++; b.classList.add(good ? "ok" : "no");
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
      opts.forEach((c) => { const b = el("button", "k-tile k-btn", c, row); b.type = "button"; b.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; n++; const good = c === A[k + 1]; if (good) score++; b.classList.add(good ? "ok" : "no"); say(good ? "Bravo!" : "După " + A[k] + " vine " + A[k + 1]); setTimeout(() => { delete row.dataset.done; next(); }, reduce ? 300 : 1100); }); }); };
    next();
  };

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
      shuffle([...opts]).forEach((x) => { const btn = el("button", "k-tile k-btn", String(x), row); btn.type = "button"; btn.addEventListener("click", () => { if (row.dataset.done) return; row.dataset.done = "1"; const good = x === r; if (good) score++; btn.classList.add(good ? "ok" : "no"); say(good ? "Bravo!" : "Era " + r); setTimeout(() => { delete row.dataset.done; i++; next(); }, reduce ? 300 : 1100); }); });
      say(a + (op === "+" ? " plus " : " minus ") + b); };
    next();
  };
})();
