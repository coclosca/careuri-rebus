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

  /* polygons above need both fill and stroke classes; fix class lists */
  return S;
})();
