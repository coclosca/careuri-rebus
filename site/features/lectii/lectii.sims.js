/* PlayLudiq · Lecții animate · simulations. Each SIMS[name](box, opt) draws into box
   and returns a function that stops its timers. Colours come only from CSS classes (s-*). */
const SIMS = (function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svgEl = (tag, attrs, parent, cls) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (cls) e.setAttribute("class", cls); if (parent) parent.appendChild(e); return e; };
  const txt = (parent, x, y, s, size, cls, anchor) => { const t = svgEl("text", { x, y, "font-size": size || 18, "text-anchor": anchor || "middle" }, parent, cls || "s-ink"); t.textContent = s; return t; };
  const stage = (box, w, hgt, label) => { const d = document.createElement("div"); d.className = "lx-stage"; const s = svgEl("svg", { viewBox: "0 0 " + w + " " + hgt, role: "img", "aria-label": label }, d); box.appendChild(d); return s; };
  const div = (box, cls, text) => { const d = document.createElement("div"); if (cls) d.className = cls; if (text != null) d.textContent = text; box.appendChild(d); return d; };
  const button = (parent, label, primary) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn" + (primary ? " primary" : ""); b.textContent = label; parent.appendChild(b); return b; };
  const slider = (box, label, min, max, step, value, fmt) => {
    const l = document.createElement("label"); l.className = "lx-slider";
    const a = document.createElement("span"); a.textContent = label;
    const i = document.createElement("input"); i.type = "range"; i.min = min; i.max = max; i.step = step; i.value = value;
    const o = document.createElement("span"); o.textContent = fmt(+value);
    i.addEventListener("input", () => { o.textContent = fmt(+i.value); });
    l.append(a, i, o); box.appendChild(l); return i;
  };
  const num = (x, d) => (Math.round(x * Math.pow(10, d || 1)) / Math.pow(10, d || 1)).toString().replace(".", ",");
  const loop = () => { let id = 0; return { run(fn) { cancelAnimationFrame(id); const t0 = performance.now(); const f = (now) => { if (fn((now - t0) / 1000) !== false) id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); }, stop() { cancelAnimationFrame(id); } }; };

  const S = {};

  /* ---------- U1 L1: scientific method stepper ---------- */
  S.metoda = (box) => {
    const steps = [["Observ", "Mărul cade din pom. Mingea scăpată din mână cade și ea."], ["Mă întreb", "De ce cad toate corpurile în jos? Cad la fel de repede?"], ["Presupun (ipoteza)", "Poate corpurile grele cad mai repede decât cele ușoare."], ["Experimentez", "Las să cadă, de la aceeași înălțime, o minge mare și o minge mică, din același material."], ["Trag concluzia", "Ajung jos aproape deodată! Ipoteza nu era bună. Așa a lucrat și Galileo Galilei."]];
    const ol = document.createElement("ol"); ol.className = "lx-steps";
    steps.forEach(([a, b]) => { const li = document.createElement("li"); const t = document.createElement("b"); t.textContent = a; li.append(t, document.createTextNode(b)); ol.appendChild(li); });
    box.appendChild(ol);
    const row = div(box, "lx-row"); const go = button(row, "Pasul următor", true); let i = -1;
    go.addEventListener("click", () => { i = (i + 1) % steps.length; [...ol.children].forEach((li, k) => li.classList.toggle("on", k <= i)); go.textContent = i === steps.length - 1 ? "De la capăt" : "Pasul următor"; });
  };

  /* ---------- U1 L2: states of matter, particles ---------- */
  S.stari = (box) => {
    const s = stage(box, 600, 300, "Particule într-un vas: solid, lichid sau gaz");
    svgEl("rect", { x: 150, y: 20, width: 300, height: 260, rx: 10, "stroke-width": 4 }, s, "s-glass");
    const P = [], N = 30;
    for (let i = 0; i < N; i++) P.push({ c: svgEl("circle", { r: 13 }, s, i % 2 ? "s-a" : "s-c"), x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0 });
    const label = div(box, "lx-out");
    let mode = "solid";
    const setMode = (m) => { mode = m; label.textContent = { solid: "SOLID: particulele stau strânse și doar vibrează", lichid: "LICHID: particulele alunecă unele pe lângă altele", gaz: "GAZ: particulele zboară peste tot, departe una de alta" }[m];
      P.forEach((p, i) => { p.hx = 195 + (i % 6) * 42; p.hy = 268 - 13 - Math.floor(i / 6) * 28 - 120; if (mode === "solid") { p.x = p.hx; p.y = p.hy + 120 - 10; } p.vx = (Math.random() - 0.5) * (m === "gaz" ? 260 : 60); p.vy = (Math.random() - 0.5) * (m === "gaz" ? 260 : 40); }); };
    const row = div(box, "lx-row");
    [["Solid", "solid"], ["Lichid", "lichid"], ["Gaz", "gaz"]].forEach(([l, m]) => button(row, l, true).addEventListener("click", () => setMode(m)));
    setMode("solid");
    const L = loop(); let last = 0;
    L.run((t) => { const dt = Math.min(t - last, 0.05); last = t;
      P.forEach((p, i) => {
        if (mode === "solid") { const j = reduce ? 0 : 2.2; p.x = p.hx + Math.sin(t * 20 + i) * j; p.y = p.hy + 110 + Math.cos(t * 23 + i * 2) * j; }
        else { p.x += p.vx * dt; p.y += p.vy * dt; if (mode === "lichid") p.vy += 300 * dt;
          const top = mode === "lichid" ? 150 : 35;
          if (p.x < 165) { p.x = 165; p.vx = Math.abs(p.vx); } if (p.x > 435) { p.x = 435; p.vx = -Math.abs(p.vx); }
          if (p.y > 265) { p.y = 265; p.vy = -Math.abs(p.vy) * (mode === "lichid" ? 0.4 : 1); if (mode === "lichid") p.vx += (Math.random() - 0.5) * 80; }
          if (p.y < top) { p.y = top; p.vy = Math.abs(p.vy); }
          if (mode === "lichid") { p.vx *= 0.99; } }
        p.c.setAttribute("cx", p.x); p.c.setAttribute("cy", p.y);
      }); });
    return () => L.stop();
  };

  /* ---------- U1 L2: sort phenomena ---------- */
  S.fenomene = (box) => {
    const K = ["mecanic", "termic", "electric", "magnetic", "optic"];
    const items = [["O minge se rostogolește pe teren", 0], ["Gheața se topește în pahar", 1], ["Becul se aprinde când apeși întrerupătorul", 2], ["Acul busolei arată spre nord", 3], ["Curcubeul apare după ploaie", 4], ["Ceaiul fierbinte se răcește", 1], ["Un magnet atrage o agrafă de fier", 3], ["O frunză cade din copac", 0], ["Vezi chipul tău în oglindă", 4], ["Părul se ridică după ce îl piepteni cu un pieptene de plastic", 2]];
    let i = 0, ok = 0;
    const q = div(box, "lx-out"); const row = div(box, "lx-row"); const msg = div(box, "lx-msg");
    const show = () => { if (i >= items.length) { q.textContent = "Gata! " + ok + " din " + items.length + " corecte."; row.innerHTML = ""; button(row, "Încă o dată", true).addEventListener("click", () => { i = 0; ok = 0; build(); show(); }); return; } q.textContent = items[i][0]; };
    const build = () => { row.innerHTML = ""; msg.textContent = ""; K.forEach((k, j) => button(row, "fenomen " + k).addEventListener("click", () => { if (i >= items.length) return; const good = items[i][1] === j; if (good) ok++; msg.className = "lx-msg " + (good ? "ok" : "no"); msg.textContent = good ? "Corect: este un fenomen " + k + "." : "Nu chiar: este un fenomen " + K[items[i][1]] + "."; i++; show(); })); };
    build(); show();
  };

  /* ---------- U1 L3: prefixes ladder ---------- */
  S.prefixe = (box) => {
    const U = [["km", 1000], ["hm", 100], ["dam", 10], ["m", 1], ["dm", 0.1], ["cm", 0.01], ["mm", 0.001]];
    const row = div(box, "lx-row");
    const inp = document.createElement("input"); inp.className = "lx-input"; inp.type = "number"; inp.value = "2"; inp.step = "any"; inp.setAttribute("aria-label", "Valoarea");
    const sel = document.createElement("select"); sel.className = "lx-input"; sel.setAttribute("aria-label", "Unitatea"); U.forEach(([u]) => { const o = document.createElement("option"); o.textContent = u; if (u === "m") o.selected = true; sel.appendChild(o); });
    row.append(inp, sel);
    const s = stage(box, 420, 340, "Scara multiplilor și submultiplilor metrului");
    const draw = () => { s.innerHTML = ""; const v = parseFloat(String(inp.value).replace(",", ".")) || 0; const base = v * U[sel.selectedIndex][1];
      U.forEach(([u, f], k) => { const y = 10 + k * 44, x = 10 + k * 18; const on = k === sel.selectedIndex;
        svgEl("rect", { x, y, width: 400 - k * 18, height: 38, rx: 8 }, s, on ? "s-hint" : "s-glass");
        txt(s, x + 12, y + 27, u, 22, "s-ink", "start"); const val = base / f;
        txt(s, 398, y + 27, (Math.abs(val) >= 1e-6 ? +val.toPrecision(10) : 0).toLocaleString("ro-RO", { maximumFractionDigits: 6 }) + " " + u, 22, "s-ink", "end"); });
      txt(s, 210, 332, "în jos: × 10  ·  în sus: : 10", 18, "s-ink"); };
    inp.addEventListener("input", draw); sel.addEventListener("change", draw); draw();
  };

  /* ---------- U1 L4: read the ruler ---------- */
  S.rigla = (box) => {
    const s = stage(box, 440, 190, "Riglă gradată în centimetri și milimetri, cu un creion");
    const X = (cm) => 20 + cm * 40;
    const g = svgEl("g", {}, s); svgEl("rect", { x: 6, y: 110, width: 428, height: 70, rx: 6 }, g, "s-glass");
    for (let mm = 0; mm <= 100; mm++) { const x = X(mm / 10), len = mm % 10 === 0 ? 26 : mm % 5 === 0 ? 18 : 11; svgEl("line", { x1: x, y1: 110, x2: x, y2: 110 + len, "stroke-width": mm % 10 ? 1 : 2 }, g, "s-stroke"); if (mm % 10 === 0) txt(g, x, 162, mm / 10, 20); }
    txt(g, 418, 178, "cm", 14);
    const pencil = svgEl("g", {}, s);
    const row = div(box, "lx-row"); const lab = document.createElement("span"); lab.textContent = "Lungimea:";
    const inp = document.createElement("input"); inp.className = "lx-input"; inp.type = "text"; inp.inputMode = "decimal"; inp.placeholder = "ex. 7,4"; inp.setAttribute("aria-label", "Lungimea în centimetri");
    const cm = document.createElement("span"); cm.textContent = "cm";
    row.append(lab, inp, cm); const check = button(row, "Verifică", true); const next = button(row, "Alt obiect");
    const msg = div(box, "lx-msg");
    let start = 0, len = 0;
    const make = () => { pencil.innerHTML = ""; msg.textContent = ""; inp.value = "";
      start = Math.random() < 0.5 ? 0 : Math.round(Math.random() * 25) / 10; len = Math.round((25 + Math.random() * 60)) / 10; if (start + len > 9.8) len = Math.round((9.8 - start) * 10) / 10;
      const a = X(start), b = X(start + len);
      svgEl("rect", { x: a, y: 62, width: b - a - 22, height: 30, rx: 3 }, pencil, "s-b");
      svgEl("polygon", { points: (b - 22) + ",62 " + b + ",77 " + (b - 22) + ",92" }, pencil, "s-wood");
      svgEl("line", { x1: a, y1: 50, x2: a, y2: 110, "stroke-width": 1.5, "stroke-dasharray": "4 4" }, pencil, "s-stroke");
      svgEl("line", { x1: b, y1: 50, x2: b, y2: 110, "stroke-width": 1.5, "stroke-dasharray": "4 4" }, pencil, "s-stroke"); };
    check.addEventListener("click", () => { const v = parseFloat(inp.value.replace(",", ".")); if (isNaN(v)) { msg.className = "lx-msg no"; msg.textContent = "Scrie un număr, de exemplu 7,4."; return; }
      const good = Math.abs(v - len) <= 0.1 + 1e-9; msg.className = "lx-msg " + (good ? "ok" : "no");
      msg.textContent = good ? "Corect! Creionul are " + num(len) + " cm." : start > 0 ? "Atenție: creionul nu începe de la 0, ci de la " + num(start) + " cm. Lungimea = " + num(start + len) + " − " + num(start) + " = " + num(len) + " cm." : "Nu chiar. Numără centimetrii întregi, apoi milimetrii (liniuțele mici). Răspunsul: " + num(len) + " cm."; });
    next.addEventListener("click", make); make();
  };

  /* ---------- U1 L5: area on a grid ---------- */
  S.arie = (box) => {
    const s = stage(box, 600, 340, "Dreptunghi pe o rețea de pătrate de 1 cm");
    const C = 30, ox = 20, oy = 20;
    for (let i = 0; i <= 18; i++) svgEl("line", { x1: ox + i * C, y1: oy, x2: ox + i * C, y2: oy + 10 * C }, s, "s-line");
    for (let j = 0; j <= 10; j++) svgEl("line", { x1: ox, y1: oy + j * C, x2: ox + 18 * C, y2: oy + j * C }, s, "s-line");
    const g = svgEl("g", {}, s);
    const L = slider(box, "Lungimea L", 1, 18, 1, 6, (v) => v + " cm"), W = slider(box, "Lățimea l", 1, 10, 1, 4, (v) => v + " cm");
    const out = div(box, "lx-out");
    let tm = 0;
    const draw = () => { clearInterval(tm); g.innerHTML = ""; const a = +L.value, b = +W.value; let k = 0;
      const cells = []; for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) cells.push([i, j]);
      out.textContent = "A = L · l = " + a + " cm · " + b + " cm = " + a * b + " cm²";
      const put = () => { const [i, j] = cells[k]; svgEl("rect", { x: ox + i * C + 2, y: oy + j * C + 2, width: C - 4, height: C - 4, rx: 3 }, g, "s-c"); k++; if (k >= cells.length) clearInterval(tm); };
      if (reduce) while (k < cells.length) put(); else tm = setInterval(put, Math.max(8, 600 / cells.length)); };
    L.addEventListener("input", draw); W.addEventListener("input", draw); draw();
    return () => clearInterval(tm);
  };

  /* ---------- U1 L6: volume with a graduated cylinder ---------- */
  S.volum = (box) => {
    const s = stage(box, 600, 360, "Cilindru gradat cu apă în care se scufundă o piatră");
    const top = 40, bot = 330, Y = (ml) => bot - (ml / 100) * (bot - top);
    const water = svgEl("rect", { x: 241, width: 118 }, s, "s-water");
    svgEl("path", { d: "M240 30 V330 Q240 340 250 340 H350 Q360 340 360 330 V30", "stroke-width": 4 }, s, "s-stroke");
    for (let ml = 0; ml <= 100; ml += 5) { svgEl("line", { x1: 360, y1: Y(ml), x2: ml % 10 ? 372 : 384, y2: Y(ml), "stroke-width": 2 }, s, "s-stroke"); if (ml % 20 === 0) txt(s, 392, Y(ml) + 7, ml, 22, "s-ink", "start"); }
    txt(s, 440, 30, "mL", 22, "s-ink", "start");
    const stone = svgEl("ellipse", { rx: 26, ry: 18 }, s, "s-dark");
    const row = div(box, "lx-row"); const drop = button(row, "Scufundă piatra", true); const again = button(row, "Altă piatră");
    const q = div(box, "lx-row"); const lab = document.createElement("span"); lab.textContent = "Volumul pietrei:";
    const inp = document.createElement("input"); inp.className = "lx-input"; inp.inputMode = "decimal"; inp.setAttribute("aria-label", "Volumul pietrei în centimetri cubi"); const u = document.createElement("span"); u.textContent = "cm³";
    q.append(lab, inp, u); const chk = button(q, "Verifică", true); const msg = div(box, "lx-msg");
    const L = loop(); let V1 = 50, Vs = 20, dropped = false;
    const setWater = (ml) => { water.setAttribute("y", Y(ml)); water.setAttribute("height", Y(0) - Y(ml) + 9); };
    const reset = () => { L.stop(); V1 = 40 + 5 * Math.floor(Math.random() * 5); Vs = 5 * (2 + Math.floor(Math.random() * 5)); dropped = false; setWater(V1); stone.setAttribute("cx", 300); stone.setAttribute("cy", 12); msg.textContent = ""; inp.value = ""; };
    drop.addEventListener("click", () => { if (dropped) return; dropped = true; const dur = reduce ? 0.01 : 1.4;
      L.run((t) => { const f = Math.min(t / dur, 1); const y = 12 + f * (bot - 30 - 12); stone.setAttribute("cy", y); const inW = y > Y(V1); setWater(V1 + (inW ? Vs * Math.min(1, (y - Y(V1)) / 40) : 0)); if (f >= 1) { setWater(V1 + Vs); return false; } }); });
    chk.addEventListener("click", () => { const v = parseFloat(inp.value.replace(",", ".")); const good = Math.abs(v - Vs) < 0.5; msg.className = "lx-msg " + (good ? "ok" : "no");
      msg.textContent = !dropped ? "Întâi scufundă piatra și citește noul nivel." : good ? "Corect! V = " + (V1 + Vs) + " − " + V1 + " = " + Vs + " cm³." : "Nu chiar. Citește nivelul înainte (" + V1 + " mL) și după. Volumul pietrei = diferența."; });
    again.addEventListener("click", reset); reset();
    return () => L.stop();
  };

  /* ---------- U1 L7: pendulum and stopwatch ---------- */
  S.pendul = (box) => {
    const s = stage(box, 600, 330, "Pendul care oscilează, cu cronometru");
    svgEl("rect", { x: 200, y: 14, width: 200, height: 10, rx: 4 }, s, "s-wood");
    const rod = svgEl("line", { x1: 300, y1: 24, "stroke-width": 3 }, s, "s-stroke"), bob = svgEl("circle", { r: 18 }, s, "s-d");
    const clock = txt(s, 500, 305, "0,0 s", 30), count = txt(s, 110, 305, "0 oscilații", 26);
    const Ls = slider(box, "Lungimea firului", 20, 100, 10, 60, (v) => v + " cm");
    const row = div(box, "lx-row"); const go = button(row, "Pornește și numără 10 oscilații", true); const out = div(box, "lx-out");
    const L = loop();
    const pose = (a, len) => { const px = 300 + Math.sin(a) * len * 2.6, py = 24 + Math.cos(a) * len * 2.6; rod.setAttribute("x2", px); rod.setAttribute("y2", py); bob.setAttribute("cx", px); bob.setAttribute("cy", py); };
    pose(0.35, 60);
    const run = () => { const len = +Ls.value, T = 2 * Math.PI * Math.sqrt(len / 100 / 9.81); out.textContent = "";
      L.run((t) => { const a = 0.35 * Math.cos(2 * Math.PI * t / T); pose(a, len); const n = Math.min(Math.floor(t / T), 10); count.textContent = n + " oscilații"; clock.textContent = num(Math.min(t, 10 * T)) + " s";
        if (t >= 10 * T) { pose(0.35, len); out.textContent = "10 oscilații în " + num(10 * T) + " s → o oscilație durează " + num(T, 2) + " s"; return false; } }); };
    go.addEventListener("click", run); Ls.addEventListener("input", () => { L.stop(); pose(0.35, +Ls.value); count.textContent = "0 oscilații"; clock.textContent = "0,0 s"; out.textContent = ""; });
    return () => L.stop();
  };

  /* ---------- U1 L8: reading error (parallax) ---------- */
  S.paralaxa = (box) => {
    const s = stage(box, 600, 320, "Citirea nivelului dintr-un cilindru cu ochiul sus, drept sau jos");
    const Y = (ml) => 290 - ml * 2.4;
    svgEl("rect", { x: 151, y: Y(60), width: 98, height: Y(0) - Y(60) }, s, "s-water");
    svgEl("path", { d: "M150 40 V290 H250 V40", "stroke-width": 4 }, s, "s-stroke");
    for (let ml = 0; ml <= 100; ml += 5) { svgEl("line", { x1: 250, y1: Y(ml), x2: ml % 10 ? 262 : 272, y2: Y(ml), "stroke-width": 2 }, s, "s-stroke"); if (ml % 20 === 0) txt(s, 280, Y(ml) + 7, ml, 20, "s-ink", "start"); }
    const eye = svgEl("g", {}, s); svgEl("ellipse", { cx: 0, cy: 0, rx: 22, ry: 13 }, eye, "s-white"); svgEl("circle", { cx: -6, cy: 0, r: 7 }, eye, "s-ink");
    const ray = svgEl("line", { "stroke-width": 2.5, "stroke-dasharray": "8 6" }, s, "s-d-st");
    const out = div(box, "lx-out"); const row = div(box, "lx-row");
    const set = (dy, label) => { const ex = 520, ey = Y(60) + dy; eye.setAttribute("transform", "translate(" + ex + "," + ey + ")");
      // the line of sight passes the water surface at the cylinder wall nearest the eye and hits the scale
      const read = 60 - dy * 0.06; ray.setAttribute("x1", ex - 24); ray.setAttribute("y1", ey); ray.setAttribute("x2", 200); ray.setAttribute("y2", Y(60) - (ey - Y(60)) * (60 / 320));
      out.textContent = label + ": citești " + num(read) + " mL" + (dy === 0 ? " — corect!" : " — greșit"); };
    button(row, "Ochiul sus", true).addEventListener("click", () => set(-110, "Privești de sus"));
    button(row, "Ochiul drept", true).addEventListener("click", () => set(0, "Privești perpendicular"));
    button(row, "Ochiul jos", true).addEventListener("click", () => set(110, "Privești de jos"));
    set(-110, "Privești de sus");
  };

  /* ---------- U1 L9: mean value and mean error ---------- */
  S.medie = (box) => {
    const vals = [62.4, 62.6, 62.5, 68.0, 62.3, 62.6];
    const tb = document.createElement("table"); tb.className = "lx-table"; box.appendChild(tb);
    const row = div(box, "lx-row"); const b1 = button(row, "1. Elimină valoarea greșită", true), b2 = button(row, "2. Calculează media", true), b3 = button(row, "3. Calculează eroarea", true);
    const out = div(box, "lx-out"), note = div(box, "lx-note"); let removed = false, mean = null;
    const draw = (errs) => { tb.innerHTML = "<tr><th>Măsurarea</th><th>Lungimea băncii</th>" + (errs ? "<th>Abaterea |x − x̄|</th>" : "") + "</tr>";
      vals.forEach((v, i) => { const tr = document.createElement("tr"); if (removed && v === 68.0) tr.className = "bad"; const td = (t) => { const c = document.createElement("td"); c.textContent = t; tr.appendChild(c); };
        td("nr. " + (i + 1)); td(num(v) + " cm"); if (errs) td(removed && v === 68.0 ? "—" : num(Math.abs(v - mean), 2) + " cm"); tb.appendChild(tr); }); };
    draw(false);
    b1.addEventListener("click", () => { removed = true; draw(false); note.textContent = "68 cm e mult prea departe de celelalte: e o eroare grosolană (poate rigla a alunecat). O scoatem din calcul."; });
    b2.addEventListener("click", () => { if (!removed) { note.textContent = "Întâi elimină valoarea greșită!"; return; } const g = vals.filter((v) => v !== 68.0); mean = g.reduce((a, b) => a + b, 0) / g.length; draw(false);
      out.textContent = "x̄ = (" + g.map((v) => num(v)).join(" + ") + ") : " + g.length + " = " + num(mean, 2) + " cm"; note.textContent = "Media aritmetică e valoarea cea mai apropiată de cea adevărată."; });
    b3.addEventListener("click", () => { if (mean == null) { note.textContent = "Întâi calculează media!"; return; } const g = vals.filter((v) => v !== 68.0); const d = g.reduce((a, v) => a + Math.abs(v - mean), 0) / g.length; draw(true);
      out.textContent = "Rezultatul: x = " + num(mean, 2) + " ± " + num(d, 2) + " cm"; note.textContent = "Eroarea absolută medie = media abaterilor. Lungimea adevărată e, aproape sigur, în acest interval."; });
  };

  /* ---------- U1 L10: build a box from cubes ---------- */
  S.cutie = (box) => {
    const s = stage(box, 600, 330, "Paralelipiped construit din cubulețe de 1 cm³");
    const g = svgEl("g", {}, s);
    const A = slider(box, "Lungimea a", 1, 6, 1, 4, (v) => v + " cm"), B = slider(box, "Lățimea b", 1, 5, 1, 3, (v) => v + " cm"), Cc = slider(box, "Înălțimea c", 1, 5, 1, 2, (v) => v + " cm");
    const out = div(box, "lx-out"), out2 = div(box, "lx-note");
    const u = 34, P = (x, y, z) => [300 + (x - y) * u * 0.87, 250 + (x + y) * u * 0.5 - z * u];
    const cube = (x, y, z) => { const p = (a, b, c) => P(x + a, y + b, z + c).join(",");
      svgEl("polygon", { points: [p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)].join(" "), "stroke-width": 1.5 }, g, "s-hint s-stroke");
      svgEl("polygon", { points: [p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)].join(" "), "stroke-width": 1.5 }, g, "s-b s-stroke");
      svgEl("polygon", { points: [p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1)].join(" "), "stroke-width": 1.5 }, g, "s-c s-stroke"); };
    const draw = () => { g.innerHTML = ""; const a = +A.value, b = +B.value, c = +Cc.value; g.setAttribute("transform", "translate(" + (-(a - b) * u * 0.43) + "," + (-(a + b) * u * 0.25 + c * u * 0.5 - 20) + ")");
      for (let z = 0; z < c; z++) for (let y = 0; y < b; y++) for (let x = 0; x < a; x++) cube(x, y, z);
      out.textContent = "V = a · b · c = " + a + " · " + b + " · " + c + " = " + a * b * c + " cm³"; out2.textContent = "Aria bazei: a · b = " + a * b + " cm² (" + a * b + " cubulețe pe un strat), iar straturi sunt " + c + "."; };
    [A, B, Cc].forEach((i) => i.addEventListener("input", draw)); draw();
  };


  /* ================= U2: Fenomene mecanice ================= */
  const car = (parent, cls) => { const g = svgEl("g", {}, parent); svgEl("rect", { x: -44, y: -22, width: 44, height: 20, rx: 6 }, g, cls); svgEl("rect", { x: -36, y: -34, width: 26, height: 14, rx: 5 }, g, cls); svgEl("rect", { x: -33, y: -31, width: 20, height: 9, rx: 3 }, g, "s-glass"); svgEl("circle", { cx: -34, cy: -2, r: 6 }, g, "s-ink"); svgEl("circle", { cx: -10, cy: -2, r: 6 }, g, "s-ink"); return g; };
  const person = (parent, cls) => { const g = svgEl("g", {}, parent); svgEl("circle", { cx: 0, cy: -34, r: 7 }, g, cls); svgEl("rect", { x: -5, y: -27, width: 10, height: 20, rx: 4 }, g, cls); svgEl("rect", { x: -6, y: -8, width: 4, height: 12 }, g, cls); svgEl("rect", { x: 2, y: -8, width: 4, height: 12 }, g, cls); return g; };

  /* L1: reference system — a train seen from the platform or from inside */
  S.reper = (box) => {
    const s = stage(box, 600, 220, "Un tren cu un călător, văzut din gară sau din tren");
    const world = svgEl("g", {}, s);
    svgEl("rect", { x: -2000, y: 170, width: 6000, height: 50 }, world, "s-grass");
    for (let i = -20; i < 60; i++) { svgEl("rect", { x: i * 80, y: 150, width: 10, height: 20 }, world, "s-wood"); }
    const st = svgEl("g", {}, world); svgEl("rect", { x: 80, y: 60, width: 90, height: 90 }, st, "s-d"); svgEl("polygon", { points: "70,60 125,30 180,60" }, st, "s-dark"); txt(st, 125, 115, "GARĂ", 16, "s-white");
    const tree = svgEl("g", {}, world); svgEl("rect", { x: 497, y: 100, width: 8, height: 50 }, tree, "s-wood"); svgEl("circle", { cx: 501, cy: 92, r: 26 }, tree, "s-c");
    const train = svgEl("g", {}, s); svgEl("rect", { x: 0, y: 90, width: 220, height: 60, rx: 10 }, train, "s-a"); for (let i = 0; i < 4; i++) svgEl("rect", { x: 14 + i * 52, y: 100, width: 40, height: 24, rx: 4 }, train, "s-glass"); svgEl("circle", { cx: 40, cy: 152, r: 9 }, train, "s-ink"); svgEl("circle", { cx: 180, cy: 152, r: 9 }, train, "s-ink");
    const p = person(train, "s-d"); p.setAttribute("transform", "translate(120,124) scale(0.7)");
    const out = div(box, "lx-out"); const row = div(box, "lx-row");
    let view = "gara"; const L = loop();
    const setView = (v) => { view = v; out.textContent = v === "gara" ? "Reper: gara. Trenul și călătorul se mișcă. Copacul stă pe loc." : "Reper: trenul. Călătorul stă pe loc! Gara și copacul „fug” înapoi."; };
    button(row, "Privesc din gară", true).addEventListener("click", () => setView("gara"));
    button(row, "Privesc din tren", true).addEventListener("click", () => setView("tren"));
    setView("gara");
    L.run((t) => { const x = ((t * (reduce ? 20 : 70)) % 900) - 260; if (view === "gara") { world.setAttribute("transform", ""); train.setAttribute("transform", "translate(" + x + ",0)"); } else { train.setAttribute("transform", "translate(190,0)"); world.setAttribute("transform", "translate(" + (190 - x) + ",0)"); } });
    return () => L.stop();
  };

  /* L2: trajectories */
  S.traiectorii = (box) => {
    const s = stage(box, 600, 300, "Traiectorii: rectilinie, circulară, curbilinie");
    const path = svgEl("polyline", { "stroke-width": 4, "stroke-dasharray": "2 8", "stroke-linecap": "round" }, s, "s-d-st");
    const ball = svgEl("circle", { r: 14 }, s, "s-b"); const out = div(box, "lx-out"); const row = div(box, "lx-row");
    const kinds = { rect: ["Rectilinie: liftul, o bilă care se rostogolește drept", (f) => [60 + f * 480, 150]], circ: ["Circulară: un căluț din carusel, vârful acelor de ceas", (f) => [300 + 110 * Math.cos(f * 2 * Math.PI), 150 + 110 * Math.sin(f * 2 * Math.PI)]], curb: ["Curbilinie: mingea aruncată la coș, o frunză care cade", (f) => [60 + f * 480, 260 - 900 * f * (1 - f)]] };
    const L = loop(); let pts = [];
    const go = (k) => { const [label, fn] = kinds[k]; out.textContent = label; pts = []; L.run((t) => { const f = Math.min(t / (reduce ? 0.05 : 2.5), 1); const [x, y] = fn(f); pts.push(x + "," + y); path.setAttribute("points", pts.join(" ")); ball.setAttribute("cx", x); ball.setAttribute("cy", y); if (f >= 1) return false; }); };
    button(row, "Rectilinie", true).addEventListener("click", () => go("rect")); button(row, "Circulară", true).addEventListener("click", () => go("circ")); button(row, "Curbilinie", true).addEventListener("click", () => go("curb"));
    go("curb"); return () => L.stop();
  };

  /* L3: distance between milestones and duration between clock times */
  S.borne = (box) => {
    const s = stage(box, 600, 200, "Drum cu borne kilometrice și o mașină");
    svgEl("rect", { x: 0, y: 120, width: 600, height: 50 }, s, "s-road"); svgEl("line", { x1: 0, y1: 145, x2: 600, y2: 145, "stroke-width": 4, "stroke-dasharray": "22 18" }, s, "s-lane");
    const b1 = svgEl("g", {}, s), b2 = svgEl("g", {}, s);
    [b1, b2].forEach((b) => { svgEl("rect", { x: -26, y: 70, width: 52, height: 44, rx: 8 }, b, "s-white"); svgEl("rect", { x: -26, y: 70, width: 52, height: 14, rx: 6 }, b, "s-d"); });
    const t1 = txt(b1, 0, 106, "", 18), t2 = txt(b2, 0, 106, "", 18); b1.setAttribute("transform", "translate(80,0)"); b2.setAttribute("transform", "translate(520,0)");
    const c1 = txt(s, 80, 40, "", 22), c2 = txt(s, 520, 40, "", 22);
    const auto = car(s, "s-d"); const row = div(box, "lx-row"); const out = div(box, "lx-out"), note = div(box, "lx-note");
    const L = loop();
    const fmt = (m) => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
    const make = () => { const k1 = 10 + Math.floor(Math.random() * 150), k2 = k1 + 20 + Math.floor(Math.random() * 120); const m1 = 7 * 60 + 5 * Math.floor(Math.random() * 60), m2 = m1 + 15 + 5 * Math.floor(Math.random() * 24);
      t1.textContent = "km " + k1; t2.textContent = "km " + k2; c1.textContent = fmt(m1); c2.textContent = "";
      out.textContent = ""; note.textContent = "";
      L.run((t) => { const f = Math.min(t / (reduce ? 0.05 : 3), 1); auto.setAttribute("transform", "translate(" + (90 + f * 440) + ",140)"); if (f >= 1) { c2.textContent = fmt(m2); const dt = m2 - m1;
        out.textContent = "d = " + k2 + " − " + k1 + " = " + (k2 - k1) + " km   ·   Δt = " + fmt(m2) + " − " + fmt(m1) + " = " + Math.floor(dt / 60) + " h " + (dt % 60) + " min";
        note.textContent = "Distanța = diferența dintre borne. Durata = ora sosirii minus ora plecării."; return false; } }); };
    button(row, "Pornește o călătorie", true).addEventListener("click", make); make();
    return () => L.stop();
  };

  /* L4: race */
  S.cursa = (box) => {
    const R = [["Ioana", 13, "s-a"], ["Radu", 15, "s-b"], ["Maria", 18, "s-c"]];
    const s = stage(box, 600, 230, "Pistă de alergare cu trei alergători"); svgEl("rect", { x: 0, y: 0, width: 600, height: 230 }, s, "s-track");
    for (let i = 0; i <= 3; i++) svgEl("rect", { x: 0, y: 18 + i * 64, width: 600, height: 3 }, s, "s-white");
    svgEl("rect", { x: 60, y: 18, width: 4, height: 195 }, s, "s-white"); svgEl("rect", { x: 556, y: 18, width: 8, height: 195 }, s, "s-white");
    txt(s, 62, 14, "START", 13, "s-white"); txt(s, 560, 14, "100 m", 13, "s-white"); const clock = txt(s, 300, 226, "", 20, "s-white");
    const G = R.map(([n, , c], i) => { const g = person(s, c); txt(g, -10, -46, n, 17, "s-white", "end"); return g; });
    const row = div(box, "lx-row"); const go = button(row, "Start cursă", true); const res = div(box, "lx-note"); const L = loop();
    const place = (t) => G.forEach((g, i) => { const f = Math.min(t / R[i][1], 1); g.setAttribute("transform", "translate(" + (62 + 494 * f) + "," + (68 + i * 64) + ")"); });
    place(0);
    go.addEventListener("click", () => { res.textContent = ""; const speed = reduce ? 30 : 4;
      L.run((tt) => { const t = tt * speed; place(t); clock.textContent = "t = " + num(Math.min(t, 18)) + " s"; if (t >= 18) { res.textContent = R.map(([n, ti]) => n + ": " + ti + " s → v = 100 m : " + ti + " s ≈ " + num(100 / ti) + " m/s").join(" · ") + ". Ioana are timpul cel mai mic, deci viteza cea mai mare."; return false; } }); });
    return () => L.stop();
  };

  /* L4: drive the car (distance and time sliders) */
  S.masina = (box) => {
    const s = stage(box, 600, 150, "Drum cu o mașină"); svgEl("rect", { x: 0, y: 0, width: 600, height: 150 }, s, "s-grass"); svgEl("rect", { x: 0, y: 70, width: 600, height: 60 }, s, "s-road"); svgEl("line", { x1: 0, y1: 100, x2: 600, y2: 100, "stroke-width": 4, "stroke-dasharray": "22 18" }, s, "s-lane");
    const flag = svgEl("rect", { y: 20, width: 6, height: 50 }, s, "s-ink"); const lab = txt(s, 300, 44, "", 22);
    const auto = car(s, "s-d");
    const D = slider(box, "Distanța", 10, 100, 10, 60, (v) => v + " m"), T = slider(box, "Timpul", 2, 20, 1, 6, (v) => v + " s");
    const row = div(box, "lx-row"); const go = button(row, "Pornește", true); const out = div(box, "lx-out"), note = div(box, "lx-note"); const L = loop();
    const upd = () => { const d = +D.value, t = +T.value, v = d / t, k = v * 3.6; flag.setAttribute("x", 40 + 5 * d); auto.setAttribute("transform", "translate(40,100)"); lab.textContent = d + " m";
      out.textContent = "v = " + d + " m : " + t + " s = " + num(v) + " m/s"; note.textContent = "adică " + num(k) + " km/h, " + (k < 6 ? "cât un om care merge pe jos" : k < 20 ? "cât un copil pe bicicletă" : k < 40 ? "cât o bicicletă grăbită" : k < 60 ? "cât o mașină prin oraș" : "cât o mașină pe drumul național"); };
    D.addEventListener("input", upd); T.addEventListener("input", upd); upd();
    go.addEventListener("click", () => { const d = +D.value, t = +T.value; L.run((tt) => { const x = Math.min(tt * (reduce ? 10 : 1), t); auto.setAttribute("transform", "translate(" + (40 + 5 * d * x / t) + ",100)"); lab.textContent = "t = " + num(x) + " s · d = " + Math.round(d * x / t) + " m"; if (x >= t) return false; }); });
    return () => L.stop();
  };

  /* L4: km/h <-> m/s */
  S.kmh = (box) => {
    const K = slider(box, "Viteza", 0, 180, 18, 54, (v) => v + " km/h"); const out = div(box, "lx-out"), note = div(box, "lx-note");
    const who = [[0, "stă pe loc"], [18, "o bicicletă liniștită"], [36, "o bicicletă grăbită"], [54, "o mașină prin oraș"], [90, "o mașină pe drum național"], [126, "o mașină pe autostradă"], [162, "un tren rapid"]];
    const upd = () => { const k = +K.value; out.textContent = k + " km/h = " + num(k / 3.6) + " m/s"; note.textContent = "cam cât " + who.reduce((a, b) => (k >= b[0] ? b : a))[1] + ". Din km/h în m/s împarți la 3,6."; };
    K.addEventListener("input", upd); upd();
  };

  /* L5: uniform / accelerated / decelerated */
  S.treimasini = (box) => {
    const s = stage(box, 600, 270, "Trei mișcări: uniformă, accelerată, încetinită");
    const rows = [[60, "s-c", (x) => x / 5, "uniformă"], [145, "s-a", (x) => (x / 5) ** 2, "accelerată"], [230, "s-b", (x) => 1 - (1 - x / 5) ** 2, "încetinită"]];
    const groups = rows.map(([y, c, , l]) => { svgEl("line", { x1: 30, y1: y + 10, x2: 580, y2: y + 10, "stroke-width": 3 }, s, "s-line"); txt(s, 30, y - 22, l, 21, "s-ink", "start"); return svgEl("g", {}, s); });
    const dot = (k, sec) => { const [y, c, f] = rows[k]; const x = 40 + 520 * f(sec), prev = sec ? 40 + 520 * f(sec - 1) : -99; svgEl("circle", { cx: x, cy: y, r: 11 }, groups[k], c); if (x - prev > 34 || !sec) txt(groups[k], x, y + 34, sec + " s", 18); };
    const row = div(box, "lx-row"); const go = button(row, "Pornește mașinile", true); let tm = 0;
    const all = () => { for (let k = 0; k < 3; k++) for (let sec = 0; sec <= 5; sec++) dot(k, sec); }; all();
    go.addEventListener("click", () => { clearInterval(tm); groups.forEach((g) => (g.innerHTML = "")); let sec = 0; for (let k = 0; k < 3; k++) dot(k, 0); tm = setInterval(() => { sec++; for (let k = 0; k < 3; k++) dot(k, sec); if (sec >= 5) clearInterval(tm); }, reduce ? 30 : 700); });
    return () => clearInterval(tm);
  };

  /* L5: distance-time graph */
  S.grafic = (box) => {
    const s = stage(box, 600, 300, "Graficul distanță-timp pentru doi bicicliști");
    const X = (t) => 60 + t * 50, Y = (d) => 260 - d * 5;
    const axes = () => { s.innerHTML = ""; svgEl("line", { x1: 60, y1: 260, x2: 580, y2: 260, "stroke-width": 2 }, s, "s-stroke"); svgEl("line", { x1: 60, y1: 260, x2: 60, y2: 20, "stroke-width": 2 }, s, "s-stroke");
      for (let t = 0; t <= 10; t += 2) txt(s, X(t), 284, t, 18); for (let d = 0; d <= 40; d += 10) { txt(s, 50, Y(d) + 6, d, 18, "s-ink", "end"); svgEl("line", { x1: 60, y1: Y(d), x2: 580, y2: Y(d) }, s, "s-line"); }
      txt(s, 580, 248, "timp (s)", 18, "s-ink", "end"); txt(s, 68, 32, "distanță (m)", 18, "s-ink", "start"); };
    axes(); const row = div(box, "lx-row"); const go = button(row, "Desenează graficul", true); const L = loop();
    go.addEventListener("click", () => { axes(); const lines = [[4, "s-a", "Ana"], [2, "s-b", "Mihai"]].map(([v, c, n]) => ({ v, n, p: svgEl("polyline", { "stroke-width": 4, "stroke-linecap": "round" }, s, c + "-st"), d: svgEl("circle", { r: 7 }, s, c), l: txt(s, 0, 0, "", 20, c, "end") }));
      L.run((tt) => { const t = Math.min(tt / (reduce ? 0.01 : 4) * 10, 10); lines.forEach((o) => { o.p.setAttribute("points", X(0) + "," + Y(0) + " " + X(t) + "," + Y(o.v * t)); o.d.setAttribute("cx", X(t)); o.d.setAttribute("cy", Y(o.v * t)); o.l.setAttribute("x", X(t) - 12); o.l.setAttribute("y", Y(o.v * t) - 12); o.l.textContent = o.n + " " + Math.round(o.v * t) + " m"; }); if (t >= 10) return false; }); });
    return () => L.stop();
  };

  /* L6: acceleration */
  S.acceleratie = (box) => {
    const s = stage(box, 600, 210, "O mașină care accelerează, cu vitezometru");
    svgEl("rect", { x: 0, y: 110, width: 600, height: 50 }, s, "s-road"); svgEl("line", { x1: 0, y1: 135, x2: 600, y2: 135, "stroke-width": 4, "stroke-dasharray": "22 18" }, s, "s-lane");
    const auto = car(s, "s-d"); const sp = txt(s, 300, 50, "", 30), tt = txt(s, 300, 90, "", 20);
    const A = slider(box, "Accelerația", 1, 5, 1, 2, (v) => v + " m/s²"); const row = div(box, "lx-row"); const go = button(row, "Accelerează 5 secunde", true), br = button(row, "Frânează");
    const out = div(box, "lx-out"); const L = loop();
    const run = (a, v0) => { L.run((t0) => { const t = Math.min(t0 * (reduce ? 10 : 1), 5); const v = Math.max(0, v0 + a * t); const x = (v0 * t + a * t * t / 2); auto.setAttribute("transform", "translate(" + (40 + (x * 4) % 560) + ",130)"); sp.textContent = "v = " + num(v) + " m/s"; tt.textContent = "t = " + num(t) + " s";
        if (t >= 5 || (a < 0 && v <= 0)) { out.textContent = a > 0 ? "a = Δv : Δt = " + num(v - v0) + " m/s : 5 s = " + a + " m/s²" : "La frânare viteza scade: accelerația este negativă (mișcare încetinită)."; return false; } }); };
    go.addEventListener("click", () => { out.textContent = ""; run(+A.value, 0); });
    br.addEventListener("click", () => { out.textContent = ""; run(-(+A.value), 5 * +A.value); });
    sp.textContent = "v = 0 m/s"; auto.setAttribute("transform", "translate(40,130)");
    return () => L.stop();
  };

  /* L7: inertia in a bus */
  S.inertie = (box) => {
    const s = stage(box, 600, 220, "Un autobuz care pornește și frânează, cu un pasager în picioare");
    svgEl("rect", { x: 0, y: 180, width: 600, height: 40 }, s, "s-road");
    const bus = svgEl("g", {}, s); svgEl("rect", { x: 0, y: 60, width: 300, height: 110, rx: 14 }, bus, "s-b"); for (let i = 0; i < 4; i++) svgEl("rect", { x: 20 + i * 68, y: 74, width: 56, height: 40, rx: 6 }, bus, "s-glass"); svgEl("circle", { cx: 60, cy: 172, r: 16 }, bus, "s-ink"); svgEl("circle", { cx: 240, cy: 172, r: 16 }, bus, "s-ink");
    const pg = svgEl("g", {}, bus); const pp = person(pg, "s-d"); pp.setAttribute("transform", "scale(1.4)"); pg.setAttribute("transform", "translate(150,160)");
    const out = div(box, "lx-out"); const row = div(box, "lx-row"); const L = loop(); let x = 40;
    const act = (kind) => { L.run((t) => { const f = Math.min(t / (reduce ? 0.05 : 1.2), 1); const lean = Math.sin(f * Math.PI) * 22 * (kind === "pornire" ? -1 : 1); x += kind === "pornire" ? 1.2 : 0.4; bus.setAttribute("transform", "translate(" + (x % 300) + ",0)"); pg.setAttribute("transform", "translate(150,160) rotate(" + lean + ")"); if (f >= 1) return false; });
      out.textContent = kind === "pornire" ? "Autobuzul pornește: pasagerul se înclină ÎNAPOI. Corpul lui „vrea” să rămână pe loc." : "Autobuzul frânează: pasagerul se înclină ÎNAINTE. Corpul lui „vrea” să meargă mai departe."; };
    button(row, "Autobuzul pornește", true).addEventListener("click", () => act("pornire")); button(row, "Autobuzul frânează", true).addEventListener("click", () => act("franare"));
    bus.setAttribute("transform", "translate(40,0)"); return () => L.stop();
  };

  /* L8: mass measures inertia — push two carts with the same force */
  S.carucioare = (box) => {
    const s = stage(box, 600, 220, "Două cărucioare împinse la fel: unul gol, unul încărcat");
    const lanes = [[80, "gol (10 kg)", 10], [175, "plin (40 kg)", 40]];
    const carts = lanes.map(([y, l]) => { svgEl("rect", { x: 0, y: y + 22, width: 600, height: 4 }, s, "s-line"); const g = svgEl("g", {}, s); svgEl("rect", { x: -60, y: y - 30, width: 60, height: 40, rx: 4 }, g, "s-metal"); if (/plin/.test(l)) for (let i = 0; i < 3; i++) svgEl("rect", { x: -56 + i * 18, y: y - 46, width: 16, height: 18 }, g, "s-wood"); svgEl("circle", { cx: -46, cy: y + 14, r: 7 }, g, "s-ink"); svgEl("circle", { cx: -14, cy: y + 14, r: 7 }, g, "s-ink"); txt(s, 590, y - 40, l, 18, "s-ink", "end"); return g; });
    const row = div(box, "lx-row"); const go = button(row, "Împinge-le la fel de tare", true); const out = div(box, "lx-out"); const L = loop();
    const place = (t) => lanes.forEach(([, , m], i) => { const a = 400 / m; const x = Math.min(0.5 * a * t * t, 480); carts[i].setAttribute("transform", "translate(" + (80 + x) + ",0)"); });
    place(0); go.addEventListener("click", () => { out.textContent = ""; L.run((t) => { const tt = Math.min(t * (reduce ? 10 : 1), 3); place(tt); if (tt >= 3) { out.textContent = "Căruciorul cu masă mare pornește greu: are inerție mai mare. Masa măsoară inerția."; return false; } }); });
    return () => L.stop();
  };

  /* L9: equal-arm balance */
  S.balanta = (box) => {
    const s = stage(box, 600, 300, "Balanță cu talere și mase marcate");
    svgEl("rect", { x: 290, y: 90, width: 20, height: 170 }, s, "s-metal"); svgEl("rect", { x: 220, y: 260, width: 160, height: 16, rx: 4 }, s, "s-metal");
    const beam = svgEl("g", {}, s); svgEl("rect", { x: -190, y: -6, width: 380, height: 12, rx: 5 }, beam, "s-ink");
    const pans = [-180, 180].map((x) => { const g = svgEl("g", {}, s); svgEl("line", { x1: 0, y1: 0, x2: -40, y2: 80, "stroke-width": 2 }, g, "s-stroke"); svgEl("line", { x1: 0, y1: 0, x2: 40, y2: 80, "stroke-width": 2 }, g, "s-stroke"); svgEl("rect", { x: -55, y: 80, width: 110, height: 10, rx: 5 }, g, "s-metal"); return { g, x, load: svgEl("g", {}, g) }; });
    const W = [500, 200, 200, 100, 50, 20, 10]; let obj = 0, on = [];
    const row = div(box, "lx-row"); const wrow = div(box, "lx-row"); const out = div(box, "lx-out"), note = div(box, "lx-note");
    const draw = () => { const sum = on.reduce((a, b) => a + b, 0); const ang = Math.max(-14, Math.min(14, (sum - obj) / 25)); beam.setAttribute("transform", "translate(300,90) rotate(" + ang + ")");
      pans.forEach((p, i) => { const r = ang * Math.PI / 180, x = 300 + p.x * Math.cos(r), y = 90 + p.x * Math.sin(r); p.g.setAttribute("transform", "translate(" + x + "," + y + ")"); });
      pans[1].load.innerHTML = ""; on.forEach((w, i) => { const hgt = 8 + Math.sqrt(w); svgEl("rect", { x: -48 + (i % 4) * 25, y: 80 - hgt - Math.floor(i / 4) * 26, width: 22, height: hgt, rx: 3 }, pans[1].load, "s-b"); });
      out.textContent = obj ? (sum === obj ? "Echilibru! Masa mărului = " + sum + " g" : sum < obj ? "Mai pune mase marcate (" + sum + " g)" : "Prea mult! Scoate o masă (" + sum + " g)") : "";
      note.textContent = on.length ? "Pe taler: " + on.join(" g + ") + " g" : ""; };
    const newObj = () => { obj = 10 * (12 + Math.floor(Math.random() * 60)); on = []; pans[0].load.innerHTML = ""; svgEl("circle", { cx: 0, cy: 80 - 32, r: 30 }, pans[0].load, "s-d"); svgEl("rect", { x: -3, y: 80 - 72, width: 6, height: 14 }, pans[0].load, "s-wood"); txt(pans[0].load, 0, 80 - 26, "?", 22, "s-white"); draw(); };
    W.forEach((w) => button(wrow, "+" + w + " g").addEventListener("click", () => { if (on.length < 12) { on.push(w); draw(); } }));
    button(row, "Scoate ultima masă").addEventListener("click", () => { on.pop(); draw(); }); button(row, "Alt măr", true).addEventListener("click", newObj);
    newObj();
  };

  /* L10: density — same volume, different materials; float or sink */
  S.densitate = (box) => {
    const M = [["plută", 0.24, "s-wood"], ["lemn de brad", 0.5, "s-wood"], ["gheață", 0.92, "s-glass"], ["aluminiu", 2.7, "s-metal"], ["fier", 7.8, "s-dark"], ["aur", 19.3, "s-light"]];
    const s = stage(box, 600, 300, "Vas cu apă în care pui cuburi din materiale diferite");
    svgEl("rect", { x: 150, y: 110, width: 300, height: 170 }, s, "s-water"); svgEl("path", { d: "M150 60 V280 H450 V60", "stroke-width": 4 }, s, "s-stroke"); txt(s, 300, 296, "apă: ρ = 1 g/cm³", 16);
    const cube = svgEl("rect", { x: 270, width: 60, height: 60, rx: 4 }, s, "s-wood"); const lab = txt(s, 300, 0, "", 15, "s-ink");
    const row = div(box, "lx-row"); const out = div(box, "lx-out"), note = div(box, "lx-note"); const L = loop();
    const drop = ([n, r, c]) => { cube.setAttribute("class", c); const target = r < 1 ? 110 - 60 + 60 * r : 214; out.textContent = "ρ = m : V = " + num(r * 216, 1) + " g : 216 cm³ ≈ " + num(r, 2) + " g/cm³"; note.textContent = n + (r < 1 ? " plutește: densitatea e mai mică decât a apei." : " se scufundă: densitatea e mai mare decât a apei.") + " Toate cuburile au același volum (6 cm × 6 cm × 6 cm), dar mase diferite.";
      L.run((t) => { const f = Math.min(t / (reduce ? 0.05 : 1), 1); const y = 10 + (target - 10) * (1 - (1 - f) * (1 - f)); cube.setAttribute("y", y); lab.setAttribute("y", y + 36); lab.textContent = n; if (f >= 1) return false; }); };
    M.forEach((m) => button(row, m[0], true).addEventListener("click", () => drop(m))); drop(M[1]);
    return () => L.stop();
  };

  /* L11: interaction effects */
  S.interactiune = (box) => {
    const s = stage(box, 600, 230, "Efectul dinamic și efectul static al interacțiunii");
    svgEl("rect", { x: 560, y: 20, width: 30, height: 190 }, s, "s-wood");
    const ball = svgEl("circle", { r: 26, cy: 120 }, s, "s-b"); const spring = svgEl("polyline", { "stroke-width": 4 }, s, "s-stroke"); const block = svgEl("rect", { width: 50, height: 50, y: 95 }, s, "s-d");
    const out = div(box, "lx-out"); const row = div(box, "lx-row"); const L = loop();
    const hide = () => { ball.setAttribute("cx", -100); spring.setAttribute("points", ""); block.setAttribute("x", -100); };
    button(row, "Mingea lovește peretele", true).addEventListener("click", () => { hide(); out.textContent = "Efect DINAMIC: mingea își schimbă viteza și sensul de mișcare."; L.run((t) => { const f = Math.min(t / (reduce ? 0.05 : 2), 1); const x = f < 0.5 ? 60 + f * 2 * 474 : 534 - (f - 0.5) * 2 * 474; ball.setAttribute("cx", x); const sq = Math.max(0, 1 - Math.abs(f - 0.5) * 20); ball.setAttribute("r", 26); ball.setAttribute("transform", "translate(" + x + ",120) scale(" + (1 - sq * 0.3) + "," + (1 + sq * 0.2) + ") translate(" + -x + ",-120)"); if (f >= 1) return false; }); });
    button(row, "Apăs un resort", true).addEventListener("click", () => { hide(); out.textContent = "Efect STATIC: resortul se deformează (se comprimă)."; L.run((t) => { const f = Math.min(t / (reduce ? 0.05 : 1.5), 1); const len = 260 - 150 * Math.sin(f * Math.PI / 2); const pts = []; for (let k = 0; k <= 16; k++) pts.push((560 - len + k * len / 16) + "," + (120 + (k % 2 ? -22 : 22) * (k && k < 16 ? 1 : 0))); spring.setAttribute("points", pts.join(" ")); block.setAttribute("x", 560 - len - 50); if (f >= 1) return false; }); });
    hide(); out.textContent = "Alege o interacțiune."; return () => L.stop();
  };

  /* L12: dynamometer */
  S.dinamometru = (box) => {
    const s = stage(box, 600, 330, "Dinamometru cu resort și corpuri agățate");
    svgEl("rect", { x: 240, y: 10, width: 120, height: 14, rx: 4 }, s, "s-wood"); svgEl("rect", { x: 270, y: 24, width: 60, height: 230, rx: 8 }, s, "s-glass");
    for (let n = 0; n <= 10; n++) { const y = 40 + n * 20; svgEl("line", { x1: 330, y1: y, x2: n % 5 ? 342 : 350, y2: y, "stroke-width": 2 }, s, "s-stroke"); if (n % 2 === 0) txt(s, 356, y + 6, n + " N", 16, "s-ink", "start"); }
    const spring = svgEl("polyline", { "stroke-width": 3 }, s, "s-stroke"); const hook = svgEl("rect", { x: 280, width: 40, height: 8, rx: 3 }, s, "s-d"); const load = svgEl("g", {}, s);
    const out = div(box, "lx-out"), note = div(box, "lx-note"); const row = div(box, "lx-row"); let F = 0; const L = loop(); let cur = 0;
    const draw = (f) => { const yEnd = 40 + f * 20; const pts = []; for (let k = 0; k <= 14; k++) pts.push((300 + (k % 2 ? -14 : 14) * (k && k < 14 ? 1 : 0)) + "," + (26 + k * (yEnd - 26) / 14)); spring.setAttribute("points", pts.join(" ")); hook.setAttribute("y", yEnd); load.setAttribute("transform", "translate(0," + yEnd + ")"); };
    const hang = (m, label) => { load.innerHTML = ""; if (m) { svgEl("rect", { x: 270, y: 12, width: 60, height: 24 + m * 30, rx: 4 }, load, "s-b"); txt(load, 300, 34 + m * 15, label, 15, "s-white"); }
      F = Math.round(m * 9.8 * 10) / 10; const from = cur; L.run((t) => { const f = Math.min(t / (reduce ? 0.05 : 0.8), 1); cur = from + (Math.min(F, 10) - from) * (1 - Math.pow(1 - f, 3)); draw(cur); if (f >= 1) return false; });
      out.textContent = m ? "Dinamometrul arată " + num(F) + " N" : "Nimic agățat: 0 N"; note.textContent = m ? "Un corp de " + num(m * 1000, 0) + " g este atras de Pământ cu aproximativ " + num(F) + " N. Resortul se alungește mai mult când forța e mai mare." : ""; };
    [[0, "nimic"], [0.1, "100 g"], [0.25, "250 g"], [0.5, "500 g"], [1, "1 kg"]].forEach(([m, l]) => button(row, l, true).addEventListener("click", () => hang(m, l)));
    draw(0); hang(0.25, "250 g"); return () => L.stop();
  };

  /* L13: friction on different surfaces */
  S.frecare = (box) => {
    const s = stage(box, 600, 200, "O ladă împinsă pe gheață, pe lemn sau pe covor");
    const floor = svgEl("rect", { x: 0, y: 140, width: 600, height: 60 }, s, "s-glass"); const crate = svgEl("rect", { y: 90, width: 60, height: 50, rx: 4 }, s, "s-wood");
    const out = div(box, "lx-out"); const row = div(box, "lx-row"); const L = loop();
    const push = (mu, cls, name) => { floor.setAttribute("class", cls); const a = mu * 9.8, v0 = 5; const dist = v0 * v0 / (2 * a);
      L.run((t0) => { const t = Math.min(t0 * (reduce ? 20 : 1), v0 / a); const x = v0 * t - a * t * t / 2; crate.setAttribute("x", 20 + x * 60); if (t >= v0 / a) { out.textContent = "Pe " + name + " lada alunecă " + num(dist) + " m. " + (mu < 0.1 ? "Frecare mică: alunecă departe." : mu < 0.4 ? "Frecare medie." : "Frecare mare: se oprește repede."); return false; } }); };
    button(row, "Pe gheață", true).addEventListener("click", () => push(0.05, "s-glass", "gheață")); button(row, "Pe parchet", true).addEventListener("click", () => push(0.3, "s-wood", "parchet")); button(row, "Pe covor", true).addEventListener("click", () => push(0.6, "s-d", "covor"));
    crate.setAttribute("x", 20); out.textContent = "Lada pornește de fiecare dată cu aceeași viteză (5 m/s)."; return () => L.stop();
  };

  /* L14: mass and weight on other worlds */
  S.planete = (box) => {
    const P = [["Pământ", 9.8, "s-c"], ["Luna", 1.6, "s-metal"], ["Marte", 3.7, "s-d"], ["Jupiter", 24.8, "s-b"]];
    const s = stage(box, 600, 240, "Același copil cântărit pe planete diferite");
    const planet = svgEl("circle", { cx: 300, cy: 520, r: 360 }, s, "s-c"); const kid = person(s, "s-a"); kid.setAttribute("transform", "translate(300,150) scale(2)");
    const lab = txt(s, 300, 40, "", 24);
    const M = slider(box, "Masa copilului", 20, 60, 5, 40, (v) => v + " kg"); const row = div(box, "lx-row"); const out = div(box, "lx-out"), note = div(box, "lx-note"); let cur = P[0];
    const upd = () => { const m = +M.value, [n, g, c] = cur; planet.setAttribute("class", c); lab.textContent = n + ": g = " + num(g) + " N/kg"; out.textContent = "G = m · g = " + m + " kg · " + num(g) + " N/kg = " + num(m * g, 0) + " N"; note.textContent = "Masa rămâne " + m + " kg peste tot. Greutatea se schimbă, pentru că depinde de cât de tare atrage planeta."; };
    P.forEach((p) => button(row, p[0], true).addEventListener("click", () => { cur = p; upd(); })); M.addEventListener("input", upd); upd();
  };

  return S;
})();
