/* ==========================================================================
   [LLM01] Simulazioni & Rappresentazioni Grafiche Interattive (60 / 60 Slide)
   ========================================================================== */

(() => {
  "use strict";

  let activeTimers = [];

  function registerTimer(id) {
    activeTimers.push(id);
    return id;
  }

  function cleanup() {
    activeTimers.forEach((id) => clearInterval(id));
    activeTimers = [];
  }

  function createWidget(container, kicker, title) {
    const box = document.createElement("section");
    box.className = "widget-box no-print";
    box.innerHTML = `
      <div class="widget-head">
        <span class="mono badge-accent">${kicker}</span>
        <h3>${title}</h3>
      </div>
      <div class="widget-body"></div>
    `;
    container.appendChild(box);
    return box.querySelector(".widget-body");
  }

  function attach3B1B(body, sceneId, getParams) {
    const head = body?.closest(".widget-box")?.querySelector(".widget-head");
    if (head && window.Manim3B1B) {
      window.Manim3B1B.attachButton(head, sceneId, getParams, "Passo-Passo 3B1B");
    }
  }

  function drawAxes(ctx, w, h, pad, xLabel, yLabel) {
    ctx.strokeStyle = "rgba(20, 20, 20, 0.25)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, h - pad);
    ctx.lineTo(w - pad, h - pad);
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, h - pad);
    ctx.stroke();
    ctx.fillStyle = "#4a5068";
    ctx.font = "11px 'Chivo Mono', monospace";
    if (xLabel) ctx.fillText(xLabel, w - pad - 45, h - pad + 16);
    if (yLabel) ctx.fillText(yLabel, pad + 6, pad + 10);
  }

  // Slide 1: Mappa cliccabile degli 8 Capitoli
  function mountRoadmap(container) {
    const body = createWidget(container, "MAPPA INTERATTIVA", "Clicca un capitolo per saltarci subito");
    const caps = [
      ["Cap. 1 · Basi Mate", 0], ["Cap. 2 · Machine Learning", 8],
      ["Cap. 3 · Metriche & Split", 17], ["Cap. 4 · Deep Learning", 24],
      ["Cap. 5 · Transformer & LLM", 30], ["Cap. 6 · Progetto [LLM01]", 38],
      ["Cap. 7 · Transfer Learning", 47], ["Cap. 8 · Errori & Orale", 53],
    ];
    body.innerHTML = `<div class="chip-row">${caps.map(([lbl, idx]) => `<button type="button" class="dock-btn" data-jump="${idx}">${lbl} (S${idx + 1})</button>`).join("")}</div>`;
    body.querySelectorAll("[data-jump]").forEach((b) =>
      b.addEventListener("click", () => window.goToCourseSlide?.(Number(b.getAttribute("data-jump"))))
    );
  }

  // Slide 2: Peso delle 4 Aree del Corso
  function mountCourseScope(container) {
    const body = createWidget(container, "GRAFICO INTERATTIVO", "Copertura del percorso Da Zero a 30L (60 Slide)");
    const areas = [
      ["Matematica & Basi (Slide 1–8)", 8, "#4a5068"],
      ["ML, Scaling & Metriche (Slide 9–24)", 16, "#0f5257"],
      ["DL & Transformer (Slide 25–38)", 14, "#141414"],
      ["Progetto [LLM01] & Orale (Slide 39–60)", 22, "#0f5257"],
    ];
    body.innerHTML = areas
      .map(([lbl, n, col]) => `<div class="widget-bar-row"><span class="mono">${lbl}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${(n / 22) * 100}%;background:${col}"></div></div><span class="mono">${n} slide</span></div>`)
      .join("");
  }

  // Slide 3: Tester if/else vs ML
  function mountIfElseVsML(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Metti alla prova la regola if/else contro il Machine Learning");
    const tweets = [
      ["\"I am so happy today!\"", "if/else: joy ✓", "ML: joy (94%) ✓"],
      ["\"Non vedo l'ora che finisca questo incubo\"", "if/else: errore (nessuna parola 'triste') ✗", "ML: sadness (88%) ✓"],
      ["\"Bellissimo... proprio una giornata da buttare\"", "if/else: joy (vede 'bellissimo'!) ✗", "ML: anger/sadness (81%) ✓"],
    ];
    body.innerHTML = `
      <div class="btn-row">${tweets.map((t, i) => `<button type="button" class="dock-btn ${i === 0 ? "primary" : ""}" data-tw="${i}">Tweet ${i + 1}</button>`).join("")}</div>
      <div class="formula-box" id="tw-out" style="margin-top:0.75rem">${tweets[0][0]} &rarr; ${tweets[0][1]} | ${tweets[0][2]}</div>`;
    body.querySelectorAll("[data-tw]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-tw]").forEach((x) => x.classList.remove("primary"));
        b.classList.add("primary");
        const t = tweets[Number(b.getAttribute("data-tw"))];
        body.querySelector("#tw-out").textContent = `${t[0]} → ${t[1]} | ${t[2]}`;
      })
    );
  }

  // Slide 4: Evidenziatore Anatomia Dataset
  function mountDatasetAnatomy(container) {
    const body = createWidget(container, "DIAGRAMMA INTERATTIVO", "Clicca cosa vuoi evidenziare nella tabella");
    body.innerHTML = `
      <div class="btn-row" style="margin-bottom:0.65rem">
        <button type="button" class="dock-btn primary" data-hl="row">Riga (Esempio x_1)</button>
        <button type="button" class="dock-btn" data-hl="col">Colonna (Feature)</button>
        <button type="button" class="dock-btn" data-hl="lbl">Etichetta Target (y)</button>
      </div>
      <table class="deck-table" id="ds-tbl">
        <thead><tr><th>ID</th><th>"happy"</th><th>"cry"</th><th>Target y</th></tr></thead>
        <tbody>
          <tr data-r="1"><td>1</td><td data-c="1">2</td><td>0</td><td data-y="1">joy</td></tr>
          <tr><td>2</td><td data-c="1">0</td><td>3</td><td data-y="1">sadness</td></tr>
        </tbody>
      </table>`;
    const apply = (mode) => {
      body.querySelectorAll("#ds-tbl td").forEach((td) => td.classList.remove("hl-cell"));
      if (mode === "row") body.querySelectorAll('tr[data-r="1"] td').forEach((td) => td.classList.add("hl-cell"));
      if (mode === "col") body.querySelectorAll('td[data-c="1"]').forEach((td) => td.classList.add("hl-cell"));
      if (mode === "lbl") body.querySelectorAll('td[data-y="1"]').forEach((td) => td.classList.add("hl-cell"));
    };
    body.querySelectorAll("[data-hl]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-hl]").forEach((x) => x.classList.remove("primary"));
        b.classList.add("primary");
        apply(b.getAttribute("data-hl"));
      })
    );
    apply("row");
  }

  // Slide 5: Vettori & Prodotto Scalare
  function mountVectors(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Gioca coi Vettori w e x: osserva il Prodotto Scalare");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="250"></canvas>
        <div class="widget-controls">
          <label>w1: <span class="mono" id="v-w1-v">4</span><input id="v-w1" type="range" min="-5" max="5" value="4"></label>
          <label>w2: <span class="mono" id="v-w2-v">1</span><input id="v-w2" type="range" min="-5" max="5" value="1"></label>
          <label>x1: <span class="mono" id="v-x1-v">2</span><input id="v-x1" type="range" min="-5" max="5" value="2"></label>
          <label>x2: <span class="mono" id="v-x2-v">3</span><input id="v-x2" type="range" min="-5" max="5" value="3"></label>
          <div class="formula-box" id="v-out">w &middot; x = 11</div>
        </div>
      </div>`;
    const cv = body.querySelector("canvas");
    const ctx = cv.getContext("2d");
    const ids = ["v-w1", "v-w2", "v-x1", "v-x2"];
    const render = () => {
      const [w1, w2, x1, x2] = ids.map((id) => Number(body.querySelector(`#${id}`).value));
      ids.forEach((id, i) => (body.querySelector(`#${id}-v`).textContent = [w1, w2, x1, x2][i]));
      body.querySelector("#v-out").textContent = `w · x = (${w1}×${x1}) + (${w2}×${x2}) = ${w1 * x1 + w2 * x2}`;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const cx = cv.width / 2; const cy = cv.height / 2;
      ctx.strokeStyle = "rgba(20,20,20,0.12)";
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(cv.width, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, cv.height); ctx.stroke();
      const arrow = (vx, vy, color, lbl) => {
        const tx = cx + vx * 22; const ty = cy - vy * 22;
        ctx.strokeStyle = color; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.fillStyle = color; ctx.beginPath(); ctx.arc(tx, ty, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = "600 12px 'Chivo Mono', monospace"; ctx.fillText(`${lbl}[${vx},${vy}]`, tx + 6, ty - 4);
      };
      arrow(w1, w2, "#0f5257", "w");
      arrow(x1, x2, "#b45309", "x");
    };
    ids.forEach((id) => body.querySelector(`#${id}`).addEventListener("input", render));
    render();
    attach3B1B(body, "dot_product", () => ({
      w1: Number(body.querySelector("#v-w1").value),
      w2: Number(body.querySelector("#v-w2").value),
      x1: Number(body.querySelector("#v-x1").value),
      x2: Number(body.querySelector("#v-x2").value),
    }));
  }

  // Slide 6: Z-score
  function mountZScore(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Standardizzazione Z-score dal vivo");
    body.innerHTML = `
      <div class="widget-grid">
        <div class="widget-controls">
          <label>x1: <span class="mono" id="z1-v">10</span><input id="z1" type="range" min="0" max="100" value="10"></label>
          <label>x2: <span class="mono" id="z2-v">20</span><input id="z2" type="range" min="0" max="100" value="20"></label>
          <label>x3: <span class="mono" id="z3-v">30</span><input id="z3" type="range" min="0" max="100" value="30"></label>
          <div class="formula-box" id="z-stats">&mu; = 20.0 | &sigma; = 8.16</div>
        </div>
        <div id="z-bars"></div>
      </div>`;
    const render = () => {
      const vals = ["z1", "z2", "z3"].map((id) => Number(body.querySelector(`#${id}`).value));
      vals.forEach((v, i) => (body.querySelector(`#z${i + 1}-v`).textContent = v));
      const mu = vals.reduce((a, b) => a + b, 0) / 3;
      const sigma = Math.sqrt(vals.reduce((a, b) => a + (b - mu) ** 2, 0) / 3) || 1;
      body.querySelector("#z-stats").textContent = `μ = ${mu.toFixed(1)} | σ = ${sigma.toFixed(2)}`;
      body.querySelector("#z-bars").innerHTML = vals
        .map((v, i) => {
          const z = (v - mu) / sigma;
          return `<div class="widget-bar-row"><span class="mono">x${i + 1}=${v}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${Math.min(100, Math.max(4, 50 + z * 25))}%"></div></div><span class="mono">z=${z >= 0 ? "+" : ""}${z.toFixed(2)}</span></div>`;
        })
        .join("");
    };
    ["z1", "z2", "z3"].forEach((id) => body.querySelector(`#${id}`).addEventListener("input", render));
    render();
    attach3B1B(body, "zscore", () => ({
      vals: ["z1", "z2", "z3"].map((id) => Number(body.querySelector(`#${id}`).value)),
    }));
  }

  // Slide 7: Derivata & Gradiente
  function mountDerivative(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Muovi x sulla parabola f(x) = x² e guarda la retta tangente");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="230"></canvas>
        <div class="widget-controls">
          <label>Posizione x: <span class="mono" id="d-x-v">2.5</span><input id="d-x" type="range" min="-3.5" max="3.5" step="0.1" value="2.5"></label>
          <div class="formula-box" id="d-out">f'(2.5) = +5.0</div>
        </div>
      </div>`;
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d");
    const sl = body.querySelector("#d-x");
    const render = () => {
      const x = Number(sl.value); const slope = 2 * x;
      body.querySelector("#d-x-v").textContent = x.toFixed(1);
      body.querySelector("#d-out").textContent = `f(${x.toFixed(1)})=${(x * x).toFixed(2)} | f'=${slope >= 0 ? "+" : ""}${slope.toFixed(1)}`;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const map = (vx, vy) => [cv.width / 2 + vx * 50, cv.height - 26 - vy * 14];
      ctx.strokeStyle = "#141414"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let t = -3.8; t <= 3.8; t += 0.1) { const [px, py] = map(t, t * t); if (t === -3.8) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      const [px0, py0] = map(x, x * x); const [px1, py1] = map(x - 1.2, x * x - slope * 1.2); const [px2, py2] = map(x + 1.2, x * x + slope * 1.2);
      ctx.strokeStyle = "#0f5257"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(px1, py1); ctx.lineTo(px2, py2); ctx.stroke();
      ctx.fillStyle = "#b91c1c"; ctx.beginPath(); ctx.arc(px0, py0, 6, 0, Math.PI * 2); ctx.fill();
    };
    sl.addEventListener("input", render); render();
    attach3B1B(body, "derivative", () => ({ x: Number(sl.value) }));
  }

  // Slide 8: Exp & Log
  function mountExpLog(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Esponenziale e^x sempre > 0 e Logaritmo inverso");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="210"></canvas>
        <div class="widget-controls">
          <label>Valore x: <span class="mono" id="el-x-v">1.0</span><input id="el-x" type="range" min="-3" max="2.5" step="0.1" value="1.0"></label>
          <div class="formula-box" id="el-out">e^1.0 = 2.72 | ln(2.72) = 1.0</div>
        </div>
      </div>`;
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d"); const sl = body.querySelector("#el-x");
    const render = () => {
      const x = Number(sl.value); const ex = Math.exp(x);
      body.querySelector("#el-x-v").textContent = x.toFixed(1);
      body.querySelector("#el-out").textContent = `e^${x.toFixed(1)} = ${ex.toFixed(2)} > 0 | ln(${ex.toFixed(2)}) = ${x.toFixed(1)}`;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const map = (vx, vy) => [cv.width * 0.55 + vx * 55, cv.height - 22 - vy * 13];
      ctx.strokeStyle = "#0f5257"; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let t = -3.2; t <= 2.6; t += 0.1) { const [px, py] = map(t, Math.exp(t)); if (t === -3.2) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      const [px, py] = map(x, ex); ctx.fillStyle = "#b91c1c"; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
    };
    sl.addEventListener("input", render); render();
    attach3B1B(body, "explog", () => ({ x: Number(sl.value) }));
  }

  // Slide 9: 3 Paradigmi Flow
  function mountParadigms(container) {
    const body = createWidget(container, "SCHEMA VISIVO INTERATTIVO", "Confronta il flusso dei 3 Paradigmi di Apprendimento");
    const modes = {
      sup: "Dati (x) + Etichette (y) → Modello impara f(x) ≈ y → Esempio: Tweet → Emozione [LLM01]",
      unsup: "Solo Dati (x) → Modello trova gruppi/cluster simili → Esempio: K-Means / PCA",
      rl: "Agente → Azione nell'ambiente → Premio / Penalità → Migliora strategia (es. RLHF)",
    };
    body.innerHTML = `
      <div class="btn-row">
        <button type="button" class="dock-btn primary" data-p="sup">Supervised</button>
        <button type="button" class="dock-btn" data-p="unsup">Unsupervised</button>
        <button type="button" class="dock-btn" data-p="rl">Reinforcement</button>
      </div>
      <div class="formula-box" id="p-out">${modes.sup}</div>`;
    body.querySelectorAll("[data-p]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-p]").forEach((x) => x.classList.remove("primary"));
        b.classList.add("primary");
        body.querySelector("#p-out").textContent = modes[b.getAttribute("data-p")];
      })
    );
  }

  // Slide 10: Ciclo Model + Loss + Optimizer
  function mountTrainingLoop(container) {
    const body = createWidget(container, "DIAGRAMMA ANIMATO", "Ciclo continuo: Avanti (Model) → Errore (Loss) → Correzione (Optimizer)");
    const steps = ["1. Input x → Model", "2. Predizione y_hat", "3. Loss misura errore", "4. Optimizer aggiorna pesi w"];
    body.innerHTML = `
      <div class="flow-diagram" id="tl-flow">${steps.map((s, i) => `<span class="flow-node ${i === 0 ? "active" : ""}">${s}</span>`).join("<span>&rarr;</span>")}</div>
      <div class="btn-row" style="margin-top:0.75rem"><button type="button" class="dock-btn primary" id="tl-next">Prossimo Step del Ciclo</button></div>`;
    let cur = 0;
    body.querySelector("#tl-next").addEventListener("click", () => {
      cur = (cur + 1) % steps.length;
      body.querySelectorAll(".flow-node").forEach((n, idx) => n.classList.toggle("active", idx === cur));
    });
  }

  // Slide 11: Linear MSE
  function mountLinearMSE(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Muovi w e b per ridurre i segmenti rossi di errore (MSE)");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="230"></canvas>
        <div class="widget-controls">
          <label>w: <span class="mono" id="m-w-v">1.0</span><input id="m-w" type="range" min="-1" max="3" step="0.1" value="1.0"></label>
          <label>b: <span class="mono" id="m-b-v">0.0</span><input id="m-b" type="range" min="-2" max="4" step="0.2" value="0.0"></label>
          <div class="formula-box" id="m-mse">MSE = —</div>
        </div>
      </div>`;
    const pts = [[1, 2.1], [2, 3.0], [3, 4.2], [4, 4.9], [5, 6.2]];
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d");
    const render = () => {
      const w = Number(body.querySelector("#m-w").value); const b = Number(body.querySelector("#m-b").value);
      body.querySelector("#m-w-v").textContent = w.toFixed(1); body.querySelector("#m-b-v").textContent = b.toFixed(1);
      const mse = pts.reduce((acc, [x, y]) => acc + (w * x + b - y) ** 2, 0) / (2 * pts.length);
      body.querySelector("#m-mse").textContent = `MSE (1/2n) = ${mse.toFixed(3)}`;
      ctx.clearRect(0, 0, cv.width, cv.height); drawAxes(ctx, cv.width, cv.height, 28, "x", "y");
      const map = (x, y) => [28 + x * 68, cv.height - 28 - y * 24];
      const [lx1, ly1] = map(0, b); const [lx2, ly2] = map(5.5, w * 5.5 + b);
      ctx.strokeStyle = "#0f5257"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(lx1, ly1); ctx.lineTo(lx2, ly2); ctx.stroke();
      pts.forEach(([x, y]) => {
        const [px, py] = map(x, y); const [, pyHat] = map(x, w * x + b);
        ctx.strokeStyle = "#b91c1c"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, pyHat); ctx.stroke();
        ctx.fillStyle = "#141414"; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
      });
    };
    ["m-w", "m-b"].forEach((id) => body.querySelector(`#${id}`).addEventListener("input", render)); render();
    attach3B1B(body, "linear_mse", () => ({
      w: Number(body.querySelector("#m-w").value),
      b: Number(body.querySelector("#m-b").value),
    }));
  }

  // Slide 12 & 13: GD 1D
  function mountGD1D(container) {
    const body = createWidget(container, "SIMULAZIONE ANIMATA", "Osserva la pallina scendere su J(w) = (w − 5)² cambiando α");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="220"></canvas>
        <div class="widget-controls">
          <label>Learning Rate (&alpha;): <span class="mono" id="g1-lr-v">0.15</span><input id="g1-lr" type="range" min="0.03" max="1.05" step="0.02" value="0.15"></label>
          <div class="btn-row">
            <button type="button" class="dock-btn primary" id="g1-play">Avvia</button>
            <button type="button" class="dock-btn" id="g1-step">Passo +1</button>
            <button type="button" class="dock-btn" id="g1-reset">Reset</button>
          </div>
          <div class="formula-box" id="g1-out">w = 1.00 | J(w) = 16.00</div>
        </div>
      </div>`;
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d"); let wVal = 1.0; let timer = null;
    const draw = () => {
      const lr = Number(body.querySelector("#g1-lr").value); body.querySelector("#g1-lr-v").textContent = lr.toFixed(2);
      const loss = (wVal - 5) ** 2;
      body.querySelector("#g1-out").textContent = `w = ${wVal.toFixed(2)} | Loss = ${loss > 999 ? ">999 (Diverge!)" : loss.toFixed(2)}`;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const map = (x, y) => [cv.width / 2 + (x - 5) * 32, cv.height - 24 - Math.min(190, y * 7)];
      ctx.strokeStyle = "#141414"; ctx.lineWidth = 2; ctx.beginPath();
      for (let t = -1; t <= 11; t += 0.2) { const [px, py] = map(t, (t - 5) ** 2); if (t === -1) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      const [bx, by] = map(Math.max(-1.5, Math.min(11.5, wVal)), loss);
      ctx.fillStyle = loss > 50 ? "#b91c1c" : "#0f5257"; ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
    };
    const step = () => { wVal = wVal - Number(body.querySelector("#g1-lr").value) * 2 * (wVal - 5); draw(); };
    body.querySelector("#g1-step").addEventListener("click", step);
    body.querySelector("#g1-reset").addEventListener("click", () => { clearInterval(timer); timer = null; body.querySelector("#g1-play").textContent = "Avvia"; wVal = 1.0; draw(); });
    body.querySelector("#g1-play").addEventListener("click", () => {
      if (timer) { clearInterval(timer); timer = null; body.querySelector("#g1-play").textContent = "Avvia"; }
      else { body.querySelector("#g1-play").textContent = "Pausa"; timer = registerTimer(setInterval(step, 320)); }
    });
    draw();
    attach3B1B(body, "gd_1d", () => ({
      lr: Number(body.querySelector("#g1-lr").value),
      w0: wVal,
    }));
  }

  // Slide 14: Feature Scaling 2D Contours
  function mountFeatureScaling2D(container) {
    const body = createWidget(container, "SIMULAZIONE ANIMATA (DOMANDA PIVI)", "Valle stretta (Non Scalato) vs Cratere rotondo (Standardizzato)");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="230"></canvas>
        <div class="widget-controls">
          <label>Rapporto di scala: <span class="mono" id="fs-s-v">1497x</span><input id="fs-s" type="range" min="1" max="1500" value="1497"></label>
          <div class="btn-row"><button type="button" class="dock-btn primary" id="fs-play">Avvia</button><button type="button" class="dock-btn" id="fs-reset">Reset</button></div>
          <p style="font-size:0.88rem;margin:0"><span style="color:#0f5257;font-weight:700">● Verde:</span> Standardizzato · <span style="color:#b91c1c;font-weight:700">● Rosso:</span> Non Scalato</p>
        </div>
      </div>`;
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d");
    let std = [{ x: -2.2, y: 1.8 }]; let raw = [{ x: -2.2, y: 1.8 }]; let timer = null;
    const draw = () => {
      const s = Number(body.querySelector("#fs-s").value); body.querySelector("#fs-s-v").textContent = `${s}x`;
      const k = 1 + Math.log10(Math.max(1, s)) * 3.1;
      ctx.clearRect(0, 0, cv.width, cv.height); const cx = cv.width / 2; const cy = cv.height / 2;
      ctx.strokeStyle = "rgba(20,20,20,0.12)";
      for (let r = 1; r <= 5; r++) { ctx.beginPath(); ctx.ellipse(cx, cy, r * 36, (r * 36) / Math.sqrt(k), 0, 0, Math.PI * 2); ctx.stroke(); }
      const trace = (arr, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); arr.forEach((p, i) => { const px = cx + p.x * 75; const py = cy - p.y * 55; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }); ctx.stroke(); };
      trace(raw, "#b91c1c"); trace(std, "#0f5257");
    };
    const step = () => {
      const k = 1 + Math.log10(Math.max(1, Number(body.querySelector("#fs-s").value))) * 3.1;
      const ls = std[std.length - 1]; std.push({ x: ls.x * 0.78, y: ls.y * 0.78 });
      const lr = raw[raw.length - 1]; raw.push({ x: lr.x * 0.94, y: Math.max(-2.2, Math.min(2.2, lr.y - 0.19 * k * lr.y)) });
      draw(); if (std.length > 25) { clearInterval(timer); timer = null; body.querySelector("#fs-play").textContent = "Avvia"; }
    };
    body.querySelector("#fs-play").addEventListener("click", () => {
      if (timer) { clearInterval(timer); timer = null; body.querySelector("#fs-play").textContent = "Avvia"; }
      else { body.querySelector("#fs-play").textContent = "Pausa"; timer = registerTimer(setInterval(step, 140)); }
    });
    body.querySelector("#fs-reset").addEventListener("click", () => { clearInterval(timer); timer = null; body.querySelector("#fs-play").textContent = "Avvia"; std = [{ x: -2.2, y: 1.8 }]; raw = [{ x: -2.2, y: 1.8 }]; draw(); });
    body.querySelector("#fs-s").addEventListener("input", () => { std = [{ x: -2.2, y: 1.8 }]; raw = [{ x: -2.2, y: 1.8 }]; draw(); });
    draw();
    attach3B1B(body, "gd_2d", () => ({
      scale: Number(body.querySelector("#fs-s").value),
      lr: 0.16,
    }));
  }

  // Slide 15: Confronto Numerico Feature Scaling Progetto
  function mountScalingProject(container) {
    const body = createWidget(container, "COMPARATORE LIVE", "Risultati reali con rapporto 1497.1x (lr=0.1 vs lr=0.5)");
    body.innerHTML = `
      <div class="btn-row" style="margin-bottom:0.7rem">
        <button type="button" class="dock-btn primary" data-slr="0.1">lr = 0.1</button>
        <button type="button" class="dock-btn" data-slr="0.5">lr = 0.5</button>
      </div>
      <div id="slr-bars"></div>`;
    const data = { "0.1": [0.382, 0.075], "0.5": [0.392, 0.011] };
    const render = (k) => {
      const [s, u] = data[k];
      body.querySelector("#slr-bars").innerHTML = `
        <div class="widget-bar-row"><span class="mono">Standardizzato</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${(s / 0.45) * 100}%"></div></div><span class="mono">F1 ${s.toFixed(3)}</span></div>
        <div class="widget-bar-row"><span class="mono">Non Scalato</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${(u / 0.45) * 100}%;background:#b91c1c"></div></div><span class="mono">F1 ${u.toFixed(3)}</span></div>`;
    };
    body.querySelectorAll("[data-slr]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-slr]").forEach((x) => x.classList.remove("primary"));
        b.classList.add("primary");
        render(b.getAttribute("data-slr"));
      })
    );
    render("0.1");
  }

  // Slide 16: Sigmoide
  function mountSigmoid(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Muovi z e osserva la probabilità σ(z) ∈ (0, 1)");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="210"></canvas>
        <div class="widget-controls">
          <label>Logit z: <span class="mono" id="sig-z-v">0.0</span><input id="sig-z" type="range" min="-6" max="6" step="0.2" value="0"></label>
          <div class="formula-box" id="sig-out">&sigma;(0.0) = 50.0%</div>
        </div>
      </div>`;
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d"); const sl = body.querySelector("#sig-z");
    const render = () => {
      const z = Number(sl.value); const p = 1 / (1 + Math.exp(-z));
      body.querySelector("#sig-z-v").textContent = z.toFixed(1);
      body.querySelector("#sig-out").textContent = `σ(${z.toFixed(1)}) = ${(p * 100).toFixed(1)}%`;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const map = (vx, vy) => [cv.width / 2 + vx * 30, cv.height - 22 - vy * 165];
      ctx.strokeStyle = "#0f5257"; ctx.lineWidth = 2.6; ctx.beginPath();
      for (let t = -6; t <= 6; t += 0.2) { const [px, py] = map(t, 1 / (1 + Math.exp(-t))); if (t === -6) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      const [px, py] = map(z, p); ctx.fillStyle = "#b91c1c"; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
    };
    sl.addEventListener("input", render); render();
    attach3B1B(body, "sigmoid", () => ({ z: Number(sl.value) }));
  }

  // Slide 17: Softmax
  function mountSoftmax(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Cambia i 3 logit e guarda la Softmax sommare sempre al 100%");
    body.innerHTML = `
      <div class="widget-grid">
        <div class="widget-controls">
          <label>Joy (z1): <span class="mono" id="sm1-v">2.0</span><input id="sm1" type="range" min="-3" max="5" step="0.2" value="2"></label>
          <label>Love (z2): <span class="mono" id="sm2-v">1.0</span><input id="sm2" type="range" min="-3" max="5" step="0.2" value="1"></label>
          <label>Sadness (z3): <span class="mono" id="sm3-v">0.0</span><input id="sm3" type="range" min="-3" max="5" step="0.2" value="0"></label>
        </div>
        <div id="sm-bars"></div>
      </div>`;
    const names = ["Joy", "Love", "Sadness"];
    const render = () => {
      const zs = ["sm1", "sm2", "sm3"].map((id) => Number(body.querySelector(`#${id}`).value));
      zs.forEach((v, i) => (body.querySelector(`#sm${i + 1}-v`).textContent = v.toFixed(1)));
      const exps = zs.map((z) => Math.exp(z)); const sum = exps.reduce((a, b) => a + b, 0);
      body.querySelector("#sm-bars").innerHTML = exps
        .map((e, i) => `<div class="widget-bar-row"><span class="mono">${names[i]}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${((e / sum) * 100).toFixed(1)}%"></div></div><span class="mono">${((e / sum) * 100).toFixed(1)}%</span></div>`)
        .join("");
    };
    ["sm1", "sm2", "sm3"].forEach((id) => body.querySelector(`#${id}`).addEventListener("input", render)); render();
    attach3B1B(body, "softmax", () => ({
      zs: ["sm1", "sm2", "sm3"].map((id) => Number(body.querySelector(`#${id}`).value)),
      labels: names,
    }));
  }

  // Slide 18: Overfitting
  function mountOverfit(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Complessità del modello: Underfitting vs Giusto vs Overfitting");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="210"></canvas>
        <div class="widget-controls">
          <div class="btn-row">
            <button type="button" class="dock-btn" data-deg="1">Grado 1</button>
            <button type="button" class="dock-btn primary" data-deg="3">Grado 3</button>
            <button type="button" class="dock-btn" data-deg="9">Grado 9</button>
          </div>
          <div class="formula-box" id="of-msg">Buona generalizzazione su Train e Validation!</div>
        </div>
      </div>`;
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d");
    const pts = [[0.5, 1.2], [1.2, 2.0], [2.0, 2.3], [2.8, 2.1], [3.5, 2.9], [4.2, 3.8]];
    const draw = (deg) => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      const map = (x, y) => [25 + x * 82, cv.height - 25 - y * 40];
      ctx.strokeStyle = "#0f5257"; ctx.lineWidth = 2.6; ctx.beginPath();
      for (let x = 0.2; x <= 4.6; x += 0.08) {
        const y = deg === 1 ? 0.9 + 0.62 * x : deg === 3 ? 0.8 + 0.7 * x - 0.1 * (x - 2) ** 2 : 0.9 + 0.65 * x + 0.45 * Math.sin(x * 4.5);
        const [px, py] = map(x, y); if (x === 0.2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      pts.forEach(([x, y]) => { const [px, py] = map(x, y); ctx.fillStyle = "#141414"; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill(); });
      body.querySelector("#of-msg").textContent = deg === 1 ? "Underfitting: retta rigida!" : deg === 3 ? "Ottimo compromesso Bias–Variance!" : "Overfitting: insegue il rumore!";
    };
    let curDeg = 3;
    body.querySelectorAll("[data-deg]").forEach((b) =>
      b.addEventListener("click", () => { curDeg = Number(b.getAttribute("data-deg")); body.querySelectorAll("[data-deg]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); draw(curDeg); })
    );
    draw(3);
    attach3B1B(body, "overfit", () => ({ deg: curDeg }));
  }

  // Slide 19: Split & Anti-Leakage
  function mountSplitLeakage(container) {
    const body = createWidget(container, "DIAGRAMMA INTERATTIVO", "Verifica il flusso corretto vs Data Leakage");
    body.innerHTML = `
      <div style="display:flex;height:20px;border-radius:9999px;overflow:hidden;margin-bottom:0.75rem">
        <div style="width:80%;background:#0f5257" title="Train 15.953"></div>
        <div style="width:10%;background:#4a5068" title="Val 1.995"></div>
        <div style="width:10%;background:#141414" title="Test 2.000"></div>
      </div>
      <div class="btn-row">
        <button type="button" class="dock-btn primary" data-lk="ok">Protocollo Corretto (Zero Leakage)</button>
        <button type="button" class="dock-btn" data-lk="bad">Errore Data Leakage</button>
      </div>
      <div class="formula-box" id="lk-out">Split prima → Fit Scaler/TF-IDF SOLO su Train (15.953) → Valuta su Test sigillato (2.000) ✓</div>`;
    body.querySelectorAll("[data-lk]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-lk]").forEach((x) => x.classList.remove("primary"));
        b.classList.add("primary");
        body.querySelector("#lk-out").textContent =
          b.getAttribute("data-lk") === "ok"
            ? "Split prima → Fit Scaler/TF-IDF SOLO su Train (15.953) → Valuta su Test sigillato (2.000) ✓"
            : "ERRORE: Fit su tutto il dataset prima dello split → il modello spia media/vocabolario del Test! ✗";
      })
    );
  }

  // Slide 20 & 21: CM
  function mountCM(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Modifica TP, FP, FN su 100 casi e guarda Precision, Recall e F1");
    body.innerHTML = `
      <div class="widget-grid">
        <div class="widget-controls">
          <label>TP: <span class="mono" id="cm-tp-v">8</span><input id="cm-tp-s" type="range" min="0" max="20" value="8"></label>
          <label>FP: <span class="mono" id="cm-fp-v">4</span><input id="cm-fp-s" type="range" min="0" max="30" value="4"></label>
          <label>FN: <span class="mono" id="cm-fn-v">2</span><input id="cm-fn-s" type="range" min="0" max="20" value="2"></label>
        </div>
        <div class="formula-box" id="cm-metrics">Precision: 66.7% | Recall: 80.0% | F1: 72.7%</div>
      </div>`;
    const render = () => {
      const tp = Number(body.querySelector("#cm-tp-s").value); const fp = Number(body.querySelector("#cm-fp-s").value); const fn = Number(body.querySelector("#cm-fn-s").value);
      const tn = Math.max(0, 100 - tp - fp - fn);
      body.querySelector("#cm-tp-v").textContent = tp; body.querySelector("#cm-fp-v").textContent = fp; body.querySelector("#cm-fn-v").textContent = fn;
      const p = tp + fp > 0 ? tp / (tp + fp) : 0; const r = tp + fn > 0 ? tp / (tp + fn) : 0; const f1 = p + r > 0 ? (2 * p * r) / (p + r) : 0;
      body.querySelector("#cm-metrics").textContent = `TN=${tn} | Acc=${tp + tn}% | Prec=${(p * 100).toFixed(1)}% | Rec=${(r * 100).toFixed(1)}% | F1=${(f1 * 100).toFixed(1)}%`;
    };
    ["cm-tp-s", "cm-fp-s", "cm-fn-s"].forEach((id) => body.querySelector(`#${id}`).addEventListener("input", render)); render();
    attach3B1B(body, "confusion_matrix", () => {
      const tp = Number(body.querySelector("#cm-tp-s").value);
      const fp = Number(body.querySelector("#cm-fp-s").value);
      const fn = Number(body.querySelector("#cm-fn-s").value);
      return { tp, fp, fn, tn: Math.max(0, 100 - tp - fp - fn) };
    });
  }

  // Slide 22 & 23: ROC
  function mountROC(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Muovi la soglia τ sulla Curva ROC e confronta i modelli");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="220"></canvas>
        <div class="widget-controls">
          <label>Soglia &tau;: <span class="mono" id="r-tau-v">0.50</span><input id="r-tau" type="range" min="0.05" max="0.95" step="0.05" value="0.50"></label>
          <div class="btn-row">
            <button type="button" class="dock-btn" data-pow="1.0" data-auc="0.500">Dummy (0.500)</button>
            <button type="button" class="dock-btn primary" data-pow="0.22" data-auc="0.901">Ret-12 (0.901)</button>
            <button type="button" class="dock-btn" data-pow="0.04" data-auc="0.997">Full (0.997)</button>
          </div>
          <div class="formula-box" id="r-out">AUC = 0.901</div>
        </div>
      </div>`;
    let pow = 0.22; let auc = "0.901"; const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d");
    const draw = () => {
      const tau = Number(body.querySelector("#r-tau").value); body.querySelector("#r-tau-v").textContent = tau.toFixed(2);
      const fpr = Math.pow(1 - tau, 1.4 / Math.max(0.1, pow)); const tpr = pow >= 0.99 ? fpr : Math.pow(fpr, pow);
      body.querySelector("#r-out").textContent = `AUC=${auc} | FPR=${fpr.toFixed(2)} | TPR=${tpr.toFixed(2)}`;
      ctx.clearRect(0, 0, cv.width, cv.height); const pad = 28; drawAxes(ctx, cv.width, cv.height, pad, "FPR", "TPR");
      ctx.strokeStyle = "#0f5257"; ctx.lineWidth = 2.6; ctx.beginPath();
      for (let i = 0; i <= 50; i++) { const x = i / 50; const y = pow >= 0.99 ? x : Math.pow(x, pow); const px = pad + x * (cv.width - 2 * pad); const py = cv.height - pad - y * (cv.height - 2 * pad); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      const ox = pad + fpr * (cv.width - 2 * pad); const oy = cv.height - pad - tpr * (cv.height - 2 * pad);
      ctx.fillStyle = "#b91c1c"; ctx.beginPath(); ctx.arc(ox, oy, 6, 0, Math.PI * 2); ctx.fill();
    };
    body.querySelector("#r-tau").addEventListener("input", draw);
    body.querySelectorAll("[data-pow]").forEach((b) => b.addEventListener("click", () => { body.querySelectorAll("[data-pow]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); pow = Number(b.getAttribute("data-pow")); auc = b.getAttribute("data-auc"); draw(); }));
    draw();
    attach3B1B(body, "roc_auc", () => ({
      tau: Number(body.querySelector("#r-tau").value),
      pow,
      auc: Number(auc),
      posShare: 0.033,
    }));
  }

  // Slide 24: One-vs-Rest 6 Classi
  function mountOvR6(container) {
    const body = createWidget(container, "SELETTORE ONE-VS-REST", "Scegli quale delle 6 emozioni diventa 'Positivo (+)' contro le altre 5");
    const cls = [["sadness", 0.919], ["joy", 0.903], ["love", 0.878], ["anger", 0.925], ["fear", 0.922], ["surprise", 0.863]];
    body.innerHTML = `
      <div class="btn-row">${cls.map(([c], i) => `<button type="button" class="dock-btn ${i === 0 ? "primary" : ""}" data-ov="${i}">${c}</button>`).join("")}</div>
      <div class="formula-box" id="ov-out">Positivo: sadness | Resto (−): joy, love, anger, fear, surprise → AUC = 0.919</div>`;
    body.querySelectorAll("[data-ov]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-ov]").forEach((x) => x.classList.remove("primary"));
        b.classList.add("primary");
        const idx = Number(b.getAttribute("data-ov"));
        const [name, val] = cls[idx];
        const rest = cls.filter((_, j) => j !== idx).map(([c]) => c).join(", ");
        body.querySelector("#ov-out").textContent = `Positivo: ${name} | Resto (−): ${rest} → AUC (Ret-12) = ${val.toFixed(3)}`;
      })
    );
  }

  // Slide 25: Percettrone 3 Ingressi
  function mountPerceptron(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Percettrone Decisionale (Andare al mare?)");
    body.innerHTML = `
      <div class="widget-grid">
        <div class="widget-controls">
          <label>Sole (x1, peso +2): <span class="mono" id="pc1-v">1</span><input id="pc1" type="range" min="0" max="1" value="1"></label>
          <label>Caldo (x2, peso +2): <span class="mono" id="pc2-v">1</span><input id="pc2" type="range" min="0" max="1" value="1"></label>
          <label>Traffico (x3, peso -3): <span class="mono" id="pc3-v">0</span><input id="pc3" type="range" min="0" max="1" value="0"></label>
        </div>
        <div class="formula-box" id="pc-out">Somma = +4 (Soglia &ge; 2) &rarr; VADO AL MARE!</div>
      </div>`;
    const render = () => {
      const [x1, x2, x3] = ["pc1", "pc2", "pc3"].map((id) => Number(body.querySelector(`#${id}`).value));
      body.querySelector("#pc1-v").textContent = x1; body.querySelector("#pc2-v").textContent = x2; body.querySelector("#pc3-v").textContent = x3;
      const z = 2 * x1 + 2 * x2 - 3 * x3;
      body.querySelector("#pc-out").textContent = `Somma = ${z} (Soglia ≥ 2) → ${z >= 2 ? "VADO AL MARE! (1)" : "RESTO A CASA (0)"}`;
    };
    ["pc1", "pc2", "pc3"].forEach((id) => body.querySelector(`#${id}`).addEventListener("input", render)); render();
    attach3B1B(body, "perceptron", () => ({
      x1: Number(body.querySelector("#pc1").value),
      x2: Number(body.querySelector("#pc2").value),
      x3: Number(body.querySelector("#pc3").value),
    }));
  }

  // Slide 26: ReLU
  function mountReLU(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Accendi o spegni il neurone con ReLU(w·x + b)");
    body.innerHTML = `
      <div class="widget-grid">
        <div class="widget-controls">
          <label>x: <span class="mono" id="rl-x-v">1.0</span><input id="rl-x" type="range" min="-3" max="3" step="0.2" value="1.0"></label>
          <label>w: <span class="mono" id="rl-w-v">1.5</span><input id="rl-w" type="range" min="-3" max="3" step="0.2" value="1.5"></label>
          <label>b: <span class="mono" id="rl-b-v">-0.5</span><input id="rl-b" type="range" min="-3" max="3" step="0.2" value="-0.5"></label>
        </div>
        <div class="formula-box" id="rl-out">z = +1.00 &rarr; ReLU = 1.00 (ACCESO)</div>
      </div>`;
    const render = () => {
      const [x, w, b] = ["rl-x", "rl-w", "rl-b"].map((id) => Number(body.querySelector(`#${id}`).value));
      body.querySelector("#rl-x-v").textContent = x.toFixed(1); body.querySelector("#rl-w-v").textContent = w.toFixed(1); body.querySelector("#rl-b-v").textContent = b.toFixed(1);
      const z = w * x + b; const out = Math.max(0, z);
      body.querySelector("#rl-out").textContent = `z = ${z.toFixed(2)} → ReLU(z) = ${out.toFixed(2)} (${out > 0 ? "ACCESO" : "SPENTO = 0"})`;
    };
    ["rl-x", "rl-w", "rl-b"].forEach((id) => body.querySelector(`#${id}`).addEventListener("input", render)); render();
    attach3B1B(body, "relu", () => ({
      x: Number(body.querySelector("#rl-x").value),
      w: Number(body.querySelector("#rl-w").value),
      b: Number(body.querySelector("#rl-b").value),
    }));
  }

  // Slide 27: Forward vs Backward Flow
  function mountBackpropFlow(container) {
    const body = createWidget(container, "DIAGRAMMA INTERATTIVO", "Alterna Forward Pass e Backward Pass (Chain Rule)");
    body.innerHTML = `
      <div class="btn-row">
        <button type="button" class="dock-btn primary" data-bp="fw">1. Forward Pass (&rarr;)</button>
        <button type="button" class="dock-btn" data-bp="bw">2. Backward Pass (&larr;)</button>
      </div>
      <div class="formula-box" id="bp-out">x=2 &rarr; h = 3&times;2 = 6 &rarr; y = 4&times;6 = 24 &rarr; Errore = +4</div>`;
    body.querySelectorAll("[data-bp]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-bp]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary");
        body.querySelector("#bp-out").textContent =
          b.getAttribute("data-bp") === "fw" ? "x=2 → h = 3×2 = 6 → y = 4×6 = 24 → Errore = +4" : "Errore +4 ← grad(w2)=24 ← grad(w1)=4×4×2=32 ← aggiorna tutti i pesi!";
      })
    );
    attach3B1B(body, "backprop", () => ({ x: 2, w1: 3, w2: 4, target: 20, lr: 0.02 }));
  }

  // Slide 28: Mini-Batch Calculator
  function mountMiniBatch(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Scegli il Batch Size su 300 esempi (N=50/classe) e guarda quanti step fa 1 epoca");
    body.innerHTML = `
      <div class="widget-controls">
        <label>Batch Size: <span class="mono" id="mb-v">16</span><input id="mb-s" type="range" min="8" max="64" step="8" value="16"></label>
        <div class="formula-box" id="mb-out">300 esempi / 16 = 19 aggiornamenti dei pesi per epoca</div>
      </div>`;
    const sl = body.querySelector("#mb-s");
    sl.addEventListener("input", () => {
      const bs = Number(sl.value); body.querySelector("#mb-v").textContent = bs;
      body.querySelector("#mb-out").textContent = `300 esempi / ${bs} = ${Math.ceil(300 / bs)} aggiornamenti dei pesi per epoca`;
    });
    attach3B1B(body, "minibatch", () => ({ total: 300, bs: Number(sl.value) }));
  }

  // Slide 29: Early Stopping Simulator
  function mountEarlyStop(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Muovi la Patience dell'Early Stopping su Train vs Validation Loss");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="440" height="210"></canvas>
        <div class="widget-controls">
          <label>Patience (epoche): <span class="mono" id="es-p-v">5</span><input id="es-p" type="range" min="1" max="6" value="5"></label>
          <div class="formula-box" id="es-out">Best epoca: 3 | Stop a epoca: 8</div>
        </div>
      </div>`;
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d"); const sl = body.querySelector("#es-p");
    const tr = [1.8, 1.2, 0.8, 0.5, 0.35, 0.2, 0.12, 0.08, 0.05, 0.03];
    const va = [1.8, 1.3, 0.93, 0.97, 1.15, 1.25, 1.35, 1.48, 1.6, 1.75];
    const draw = () => {
      const pat = Number(sl.value); body.querySelector("#es-p-v").textContent = pat;
      const stopEp = Math.min(10, 3 + pat);
      body.querySelector("#es-out").textContent = `Best Val Loss: Epoca 3 | Early Stop: Epoca ${stopEp}`;
      ctx.clearRect(0, 0, cv.width, cv.height); drawAxes(ctx, cv.width, cv.height, 26, "Epoca", "Loss");
      const map = (i, v) => [26 + (i / 9) * (cv.width - 52), cv.height - 26 - (v / 2) * (cv.height - 52)];
      const line = (arr, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); arr.forEach((v, i) => { const [px, py] = map(i, v); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }); ctx.stroke(); };
      line(tr, "#0f5257"); line(va, "#b91c1c");
      const [sx] = map(stopEp - 1, 0); ctx.strokeStyle = "#141414"; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(sx, 20); ctx.lineTo(sx, cv.height - 26); ctx.stroke(); ctx.setLineDash([]);
    };
    sl.addEventListener("input", draw); draw();
    attach3B1B(body, "early_stop", () => ({ patience: Number(sl.value) }));
  }

  // Slide 30: VRAM
  function mountVRAM(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Spazio di Qwen2.5-3B sui 12 GB della RTX 4070 Ti");
    body.innerHTML = `
      <div class="widget-controls">
        <div class="btn-row">
          <button type="button" class="dock-btn" data-gb="12.0" data-note="12.0 GB: ZERO spazio libero per batch! Va in Out-Of-Memory.">FP32 (32 bit)</button>
          <button type="button" class="dock-btn primary" data-gb="6.0" data-note="6.0 GB: veloce e stabile per inferenza ICL!">bfloat16 (16 bit)</button>
          <button type="button" class="dock-btn" data-gb="1.8" data-note="1.8 GB pesi base: entra comodo per fine-tuning QLoRA!">4-bit NF4 (QLoRA)</button>
        </div>
        <div class="widget-bar-row"><span class="mono">VRAM / 12 GB</span><div class="widget-bar-bg"><div class="widget-bar-fill" id="vr-fill" style="width:50%"></div></div><span class="mono" id="vr-val">6.0 GB</span></div>
        <p id="vr-note" style="margin:0;font-size:0.9rem">6.0 GB: veloce e stabile per inferenza ICL!</p>
      </div>`;
    let vMode = "bf16";
    body.querySelectorAll("[data-gb]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-gb]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary");
        const gb = Number(b.getAttribute("data-gb"));
        vMode = gb >= 11 ? "fp32" : gb <= 2 ? "nf4" : "bf16";
        body.querySelector("#vr-fill").style.width = `${(gb / 12) * 100}%`;
        body.querySelector("#vr-fill").style.background = gb >= 11 ? "#b91c1c" : "#0f5257";
        body.querySelector("#vr-val").textContent = `${gb.toFixed(1)} GB`; body.querySelector("#vr-note").textContent = b.getAttribute("data-note");
      })
    );
    attach3B1B(body, "vram", () => ({ mode: vMode }));
  }

  // Slide 31: Tokenizer
  function mountTokenizer(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Scomposizione in Subword Token (BPE)");
    const presets = {
      "overwhelmed": [["over", 2341], ["whelmed", 18920]],
      "unbelievable": [["un", 392], ["believ", 14201], ["able", 481]],
      "sadness": [["sadness", 29481]],
    };
    body.innerHTML = `
      <div class="btn-row">${Object.keys(presets).map((w, i) => `<button type="button" class="dock-btn ${i === 0 ? "primary" : ""}" data-tok="${w}">"${w}"</button>`).join("")}</div>
      <div class="chip-row" id="tok-out" style="margin-top:0.75rem"></div>`;
    const render = (w) => {
      body.querySelector("#tok-out").innerHTML = presets[w].map(([p, id]) => `<span class="pill-chip mono">"${p}" &rarr; ID ${id}</span>`).join("");
    };
    body.querySelectorAll("[data-tok]").forEach((b) =>
      b.addEventListener("click", () => { body.querySelectorAll("[data-tok]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); render(b.getAttribute("data-tok")); })
    );
    render("overwhelmed");
  }

  // Slide 32: Cosine Similarity
  function mountCosine(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Ruota l'angolo θ tra due embedding e osserva cos(θ)");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="380" height="200"></canvas>
        <div class="widget-controls">
          <label>Angolo &theta;: <span class="mono" id="cs-a-v">25&deg;</span><input id="cs-a" type="range" min="0" max="180" value="25"></label>
          <div class="formula-box" id="cs-out">cos(25°) = +0.91</div>
        </div>
      </div>`;
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d"); const sl = body.querySelector("#cs-a");
    const render = () => {
      const deg = Number(sl.value); const rad = (deg * Math.PI) / 180; const cos = Math.cos(rad);
      body.querySelector("#cs-a-v").textContent = `${deg}°`;
      body.querySelector("#cs-out").textContent = `cos(${deg}°) = ${cos.toFixed(2)} (${cos > 0.7 ? "Molto simili!" : cos > 0.1 ? "Poco affini" : "Opposti"})`;
      ctx.clearRect(0, 0, cv.width, cv.height); const cx = cv.width / 2; const cy = cv.height - 25; const r = 115;
      ctx.strokeStyle = "#141414"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
      ctx.strokeStyle = "#0f5257"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * Math.cos(rad), cy - r * Math.sin(rad)); ctx.stroke();
    };
    sl.addEventListener("input", render); render();
    attach3B1B(body, "cosine", () => ({ deg: Number(sl.value) }));
  }

  // Slide 33: RNN vs Transformer
  function mountRNNvsTrans(container) {
    const body = createWidget(container, "CONFRONTO ARCHITETTURALE", "Percorso tra parola 1 e parola 6: Sequenziale O(n) vs Parallelo O(1)");
    body.innerHTML = `
      <div class="btn-row">
        <button type="button" class="dock-btn" data-rt="rnn">Vecchie RNN (Sequenziale)</button>
        <button type="button" class="dock-btn primary" data-rt="tr">Transformer (Parallelo)</button>
      </div>
      <div class="formula-box" id="rt-out">Transformer: tutti i 6 token elaborati insieme in 1 passo parallelo GPU [O(1)] ✓</div>`;
    body.querySelectorAll("[data-rt]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-rt]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary");
        body.querySelector("#rt-out").textContent =
          b.getAttribute("data-rt") === "rnn" ? "RNN: t1 → t2 → t3 → t4 → t5 → t6 (6 passi lenti, dimentica t1!) ✗" : "Transformer: tutti i 6 token elaborati insieme in 1 passo parallelo GPU [O(1)] ✓";
      })
    );
  }

  // Slide 34: Library Q/K/V Matcher
  function mountQKVLibrary(container) {
    const body = createWidget(container, "ANALOGIA INTERATTIVA", "Scegli la tua Query (Q) e guarda quale libro (Key K) vince");
    const queries = {
      "Gioia": [0.85, 0.1, 0.05],
      "Tristezza": [0.08, 0.84, 0.08],
      "Sorpresa": [0.25, 0.1, 0.65],
    };
    const books = ["Libro 'Felicità'", "Libro 'Lutto/Dolore'", "Libro 'Shock/Sorpresa'"];
    body.innerHTML = `
      <div class="btn-row">${Object.keys(queries).map((q, i) => `<button type="button" class="dock-btn ${i === 0 ? "primary" : ""}" data-q="${q}">Query: ${q}</button>`).join("")}</div>
      <div id="qkv-bars" style="margin-top:0.7rem"></div>`;
    const render = (q) => {
      body.querySelector("#qkv-bars").innerHTML = queries[q]
        .map((v, i) => `<div class="widget-bar-row"><span class="mono">${books[i]}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${v * 100}%"></div></div><span class="mono">${(v * 100).toFixed(0)}%</span></div>`)
        .join("");
    };
    body.querySelectorAll("[data-q]").forEach((b) =>
      b.addEventListener("click", () => { body.querySelectorAll("[data-q]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); render(b.getAttribute("data-q")); })
    );
    render("Gioia");
  }

  // Slide 35 & 36: Attention Heatmap
  function mountAttention(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Attention Bidirezionale (Encoder) vs Causale −∞ (Decoder)");
    const toks = ["i", "feel", "overwh.", "how", "about", "you"];
    body.innerHTML = `
      <div class="widget-grid">
        <div class="widget-heat" id="wh-grid"></div>
        <div class="widget-controls">
          <div class="btn-row"><button type="button" class="dock-btn primary" id="wh-bi">Encoder Bidirezionale</button><button type="button" class="dock-btn" id="wh-cau">Decoder Causale (&minus;&infin;)</button></div>
          <p id="wh-desc" style="font-size:0.9rem;margin:0">Ogni parola legge sia a sinistra che a destra (DistilRoBERTa).</p>
        </div>
      </div>`;
    let causal = false; const grid = body.querySelector("#wh-grid");
    const render = () => {
      grid.style.gridTemplateColumns = `repeat(${toks.length + 1}, minmax(0, 1fr))`;
      grid.innerHTML = `<div class="wh-cell">${causal ? "−∞" : "Bi"}</div>` + toks.map((t) => `<div class="wh-cell">${t}</div>`).join("");
      toks.forEach((t, i) => {
        grid.innerHTML += `<div class="wh-cell">${t}</div>`;
        toks.forEach((_, j) => {
          if (causal && j > i) grid.innerHTML += `<div class="wh-cell" style="background:rgba(20,20,20,0.08);color:#6b7280">−∞</div>`;
          else {
            const w = Math.min(0.95, Math.max(0.15, 0.65 - Math.abs(i - j) * 0.13));
            grid.innerHTML += `<div class="wh-cell" style="background:rgba(15,82,87,${w.toFixed(2)});color:${w > 0.45 ? "#fff" : "#141414"}">${w.toFixed(2)}</div>`;
          }
        });
      });
    };
    body.querySelector("#wh-bi").addEventListener("click", () => { causal = false; body.querySelector("#wh-bi").classList.add("primary"); body.querySelector("#wh-cau").classList.remove("primary"); body.querySelector("#wh-desc").textContent = "Ogni parola legge sia a sinistra che a destra (DistilRoBERTa)."; render(); });
    body.querySelector("#wh-cau").addEventListener("click", () => { causal = true; body.querySelector("#wh-cau").classList.add("primary"); body.querySelector("#wh-bi").classList.remove("primary"); body.querySelector("#wh-desc").textContent = "Maschera causale (−∞): guarda SOLO al passato (Qwen2.5-3B)."; render(); });
    render();
    attach3B1B(body, "attention", () => ({ causal }));
  }

  // Slide 37: Next-Token Predictor
  function mountNextToken(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA", "Gioco del Pre-Training: 'Classify emotion: I got a gift! -> ...'");
    body.innerHTML = `
      <div class="btn-row" style="margin-bottom:0.65rem">
        <button type="button" class="dock-btn" data-nt="base">Modello Base (solo Pre-Training)</button>
        <button type="button" class="dock-btn primary" data-nt="inst">Qwen2.5-3B-Instruct</button>
      </div>
      <div class="formula-box" id="nt-out">joy (78%), love (14%), surprise (6%) &rarr; Segue subito l'istruzione!</div>`;
    body.querySelectorAll("[data-nt]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-nt]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary");
        body.querySelector("#nt-out").textContent =
          b.getAttribute("data-nt") === "base" ? "\"The\" (35%), \"It\" (22%), \"Classify\" (18%) → Continua la frase invece di rispondere!" : "joy (78%), love (14%), surprise (6%) → Segue subito l'istruzione!";
      })
    );
  }

  // Slide 38: ICL vs Fine-Tuning Flow
  function mountICLvsFT(container) {
    const body = createWidget(container, "DIAGRAMMA INTERATTIVO", "Confronta cosa succede ai pesi della rete");
    body.innerHTML = `
      <div class="btn-row">
        <button type="button" class="dock-btn primary" data-m="icl">In-Context Learning (ICL)</button>
        <button type="button" class="dock-btn" data-m="ft">Fine-Tuning / QLoRA</button>
      </div>
      <div class="formula-box" id="ift-out">Prompt con esempi → Rete CONGELATA (0 gradienti) → Predizione immediata</div>`;
    body.querySelectorAll("[data-m]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-m]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary");
        body.querySelector("#ift-out").textContent =
          b.getAttribute("data-m") === "icl" ? "Prompt con esempi → Rete CONGELATA (0 gradienti) → Predizione immediata" : "Batch di dati → Loss → Backprop → Pesi AGGIORNATI → Modello specializzato";
      })
    );
  }

  // Slide 39: RQ Explorer
  function mountRQExplorer(container) {
    const body = createWidget(container, "ESPLORATORE DOMANDE DI RICERCA", "Clicca una RQ per vedere Ipotesi vs Verdetto Sperimentale");
    const rqs = {
      rq1: "RQ1: Static ICL degrada (0.4884 → 0.3685)! Retrieval-12 risolve e sale a 0.6002 Macro-F1.",
      rq2: "RQ2: Ordine sposta di 0.0343; Calibrazione ('N/A') alza Zero-Shot da 0.4812 a 0.5050.",
      rq3: "RQ3: A N=50 DistilRoBERTa (0.6466) batte QLoRA 3B (0.3940) ed è 60x–289x più veloce!",
    };
    body.innerHTML = `
      <div class="btn-row">${["rq1", "rq2", "rq3"].map((k, i) => `<button type="button" class="dock-btn ${i === 0 ? "primary" : ""}" data-rq="${k}">${k.toUpperCase()}</button>`).join("")}</div>
      <div class="formula-box" id="rq-out">${rqs.rq1}</div>`;
    body.querySelectorAll("[data-rq]").forEach((b) =>
      b.addEventListener("click", () => { body.querySelectorAll("[data-rq]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); body.querySelector("#rq-out").textContent = rqs[b.getAttribute("data-rq")]; })
    );
  }

  // Slide 40: Emotion Imbalance Inspector
  function mountEmotionImbalance(container) {
    const body = createWidget(container, "ISPETTORE CLASSI", "Clicca una classe su dair-ai/emotion per vedere il peso sul Test (n=2.000)");
    const em = [["joy", 34.8], ["sadness", 29.1], ["anger", 13.8], ["fear", 11.2], ["love", 8.0], ["surprise", 3.3]];
    body.innerHTML = `
      <div class="btn-row">${em.map(([c], i) => `<button type="button" class="dock-btn ${i === 5 ? "primary" : ""}" data-em="${i}">${c}</button>`).join("")}</div>
      <div class="formula-box" id="em-out">surprise: 3.3% (~66 tweet su 2.000) — 10.5x più rara di joy!</div>`;
    body.querySelectorAll("[data-em]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-em]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary");
        const [c, pct] = em[Number(b.getAttribute("data-em"))];
        body.querySelector("#em-out").textContent = `${c}: ${pct}% (~${Math.round(pct * 20)} tweet su 2.000) — ${(pct / 3.3).toFixed(1)}x rispetto a surprise`;
      })
    );
  }

  // Slide 41: Model Scale
  function mountModelScale(container) {
    const body = createWidget(container, "CONFRONTO DIMENSIONI", "Scala relativa dei 3 modelli neurali del progetto (in Milioni di parametri)");
    const mods = [["all-MiniLM-L6-v2", 22], ["DistilRoBERTa", 82], ["Qwen2.5-3B-Instruct", 3090]];
    body.innerHTML = mods
      .map(([n, m]) => `<div class="widget-bar-row"><span class="mono">${n}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${Math.max(3, (m / 3090) * 100)}%"></div></div><span class="mono">${m}M</span></div>`)
      .join("");
  }

  // Slide 42: TF-IDF Inspector
  function mountTFIDF(container) {
    const body = createWidget(container, "SIMULAZIONE TF-IDF", "Clicca una parola per vedere perché 'furious' pesa molto più di 'the'");
    const words = {
      the: [0.2, 0.05, "Troppo comune in tutti i tweet → peso quasi nullo"],
      feel: [0.5, 0.25, "Molto comune nei tweet emotivi → poco discriminante"],
      happy: [0.8, 0.72, "Forte segnale positivo per 'joy'"],
      furious: [0.9, 0.96, "Rara e fortissima per 'anger' → TF-IDF altissimo!"],
    };
    body.innerHTML = `
      <div class="btn-row">${Object.keys(words).map((w, i) => `<button type="button" class="dock-btn ${i === 3 ? "primary" : ""}" data-tf="${w}">"${w}"</button>`).join("")}</div>
      <div class="formula-box" id="tf-out">IDF: 0.96 | Peso TF-IDF: 0.86 → Rara e fortissima per 'anger'!</div>`;
    let curWord = "furious";
    body.querySelectorAll("[data-tf]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-tf]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary");
        curWord = b.getAttribute("data-tf");
        const [tf, idf, note] = words[curWord];
        body.querySelector("#tf-out").textContent = `TF=${tf} | IDF=${idf} | TF×IDF=${(tf * idf).toFixed(2)} → ${note}`;
      })
    );
    attach3B1B(body, "tfidf", () => ({ word: curWord }));
  }

  // Slide 43: Baseline Metric Switcher
  function mountBaselineMetrics(container) {
    const body = createWidget(container, "COMPARATORE BASELINE", "Cambia metrica sulle baseline Full (15.953 esempi)");
    const metrics = {
      f1: [["Dummy", 0.086], ["MiniLM Probe", 0.59], ["TF-IDF+LogReg", 0.839]],
      acc: [["Dummy", 0.347], ["MiniLM Probe", 0.678], ["TF-IDF+LogReg", 0.882]],
      auc: [["Dummy", 0.5], ["MiniLM Probe", 0.908], ["TF-IDF+LogReg", 0.986]],
    };
    body.innerHTML = `
      <div class="btn-row" style="margin-bottom:0.65rem">
        <button type="button" class="dock-btn primary" data-bm="f1">Macro-F1</button>
        <button type="button" class="dock-btn" data-bm="acc">Accuracy</button>
        <button type="button" class="dock-btn" data-bm="auc">ROC-AUC</button>
      </div>
      <div id="bm-bars"></div>`;
    const render = (k) => {
      body.querySelector("#bm-bars").innerHTML = metrics[k]
        .map(([n, v]) => `<div class="widget-bar-row"><span class="mono">${n}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${v * 100}%"></div></div><span class="mono">${v.toFixed(3)}</span></div>`)
        .join("");
    };
    body.querySelectorAll("[data-bm]").forEach((b) => b.addEventListener("click", () => { body.querySelectorAll("[data-bm]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); render(b.getAttribute("data-bm")); }));
    render("f1");
  }

  // Slide 44: Log-Prob Verbalizers
  function mountLogProbDemo(container) {
    const body = createWidget(container, "SIMULAZIONE LOG-PROB SCORING", "Probabilità esatte sui 6 verbalizzatori (96% accordo greedy)");
    const samples = {
      "\"i feel more gentle that way wth\"": [0.05, 0.52, 0.38, 0.02, 0.02, 0.01],
      "\"i am terrified of tomorrow\"": [0.12, 0.01, 0.01, 0.06, 0.78, 0.02],
    };
    const cls = ["sadness", "joy", "love", "anger", "fear", "surprise"];
    body.innerHTML = `
      <div class="btn-row" style="margin-bottom:0.65rem">${Object.keys(samples).map((s, i) => `<button type="button" class="dock-btn ${i === 0 ? "primary" : ""}" data-lp="${s}">${s}</button>`).join("")}</div>
      <div id="lp-bars"></div>`;
    const render = (s) => {
      body.querySelector("#lp-bars").innerHTML = samples[s]
        .map((p, i) => `<div class="widget-bar-row"><span class="mono">${cls[i]}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${p * 100}%"></div></div><span class="mono">${(p * 100).toFixed(0)}%</span></div>`)
        .join("");
    };
    let lpIdx = 0;
    const keys = Object.keys(samples);
    body.querySelectorAll("[data-lp]").forEach((b) => b.addEventListener("click", () => { body.querySelectorAll("[data-lp]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); const s = b.getAttribute("data-lp"); lpIdx = keys.indexOf(s); render(s); }));
    render(keys[0]);
    attach3B1B(body, "logprob_cal", () => ({ T: 1.0, calibrated: true, sampleIdx: lpIdx }));
  }

  // Slide 45 & 47: ICL Lab
  function mountICLLab(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA [LLM01]", "Over-Prompting vs Retrieval Semantico vs Calibrazione");
    const steps = [
      { lbl: "Zero-Shot (0 demo)", f1: 0.4812, ms: 13.3 },
      { lbl: "1-Shot totale", f1: 0.4884, ms: 11.2 },
      { lbl: "Static 1-Shot/cl (6)", f1: 0.4397, ms: 34.0 },
      { lbl: "Static 3-Shot/cl (18)", f1: 0.4331, ms: 78.5 },
      { lbl: "Static 5-Shot/cl (30)", f1: 0.3685, ms: 126.7 },
    ];
    body.innerHTML = `
      <div class="widget-controls">
        <label>Demo Statiche: <span class="mono" id="icl-k-v">Zero-Shot (0 demo)</span><input id="icl-k" type="range" min="0" max="4" value="0"></label>
        <div class="btn-row"><button type="button" class="dock-btn" id="icl-ret">Retrieval-12 (0.6002)</button><button type="button" class="dock-btn" id="icl-cal">Calibrazione "N/A" (0.5050)</button></div>
        <div class="formula-box" id="icl-out">Macro-F1: 0.4812 | Latenza: 13.3 ms/esempio</div>
      </div>`;
    let mode = "static";
    const render = () => {
      const it = steps[Number(body.querySelector("#icl-k").value)]; body.querySelector("#icl-k-v").textContent = it.lbl;
      if (mode === "ret") body.querySelector("#icl-out").textContent = "Retrieval-12 (MiniLM): Macro-F1 = 0.6002 (+0.1190) | 43.4 ms/es";
      else if (mode === "cal") body.querySelector("#icl-out").textContent = "Zero-Shot Calibrato ('N/A'): Macro-F1 = 0.5050 (+0.0238) | 13.3 ms/es";
      else body.querySelector("#icl-out").textContent = `${it.lbl}: Macro-F1 = ${it.f1.toFixed(4)} | Latenza: ${it.ms} ms/es`;
    };
    body.querySelector("#icl-k").addEventListener("input", () => { mode = "static"; body.querySelector("#icl-ret").classList.remove("primary"); body.querySelector("#icl-cal").classList.remove("primary"); render(); });
    body.querySelector("#icl-ret").addEventListener("click", () => { mode = mode === "ret" ? "static" : "ret"; body.querySelector("#icl-ret").classList.toggle("primary", mode === "ret"); body.querySelector("#icl-cal").classList.remove("primary"); render(); });
    body.querySelector("#icl-cal").addEventListener("click", () => { mode = mode === "cal" ? "static" : "cal"; body.querySelector("#icl-cal").classList.toggle("primary", mode === "cal"); body.querySelector("#icl-ret").classList.remove("primary"); render(); });
    render();
  }

  // Slide 46: k-NN Cosine Retrieval Canvas
  function mountKNN(container) {
    const body = createWidget(container, "SIMULAZIONE VISIVA KATE", "Passa da Selezione Casuale a k-NN Semantico (k=6 / k=12)");
    body.innerHTML = `
      <div class="widget-grid">
        <canvas class="widget-canvas" width="400" height="210"></canvas>
        <div class="widget-controls">
          <div class="btn-row">
            <button type="button" class="dock-btn" data-kn="rand">Random-6 (0.4346)</button>
            <button type="button" class="dock-btn primary" data-kn="knn">Retrieval-12 (0.6002)</button>
          </div>
          <p id="kn-msg" style="margin:0;font-size:0.9rem">Recupera i 12 tweet più vicini nello spazio MiniLM: +0.1656 su Random!</p>
        </div>
      </div>`;
    const cv = body.querySelector("canvas"); const ctx = cv.getContext("2d");
    const q = [200, 105];
    const pts = [[175, 92], [220, 118], [185, 130], [230, 88], [160, 112], [210, 80], [60, 40], [340, 170], [80, 175], [320, 45]];
    const draw = (mode) => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      pts.forEach(([x, y], i) => {
        const picked = mode === "knn" ? i < 6 : i >= 4;
        if (picked) { ctx.strokeStyle = mode === "knn" ? "#0f5257" : "#b91c1c"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(x, y); ctx.stroke(); }
        ctx.fillStyle = picked ? (mode === "knn" ? "#0f5257" : "#b91c1c") : "#9ca3af";
        ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#141414"; ctx.beginPath(); ctx.arc(q[0], q[1], 7, 0, Math.PI * 2); ctx.fill();
    };
    let knMode = "knn";
    body.querySelectorAll("[data-kn]").forEach((b) =>
      b.addEventListener("click", () => {
        body.querySelectorAll("[data-kn]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary");
        knMode = b.getAttribute("data-kn"); draw(knMode);
        body.querySelector("#kn-msg").textContent = knMode === "knn" ? "Recupera i vicini più simili nello spazio MiniLM (0.6002)!" : "Esempi lontani e casuali confondono il modello (0.4346).";
      })
    );
    draw("knn");
    attach3B1B(body, "knn_kate", () => ({ mode: knMode }));
  }

  // Slide 48: DistilRoBERTa Pipeline
  function mountEncoderPipe(container) {
    const body = createWidget(container, "PIPELINE INTERATTIVA", "Clicca un blocco di DistilRoBERTa (82M) per ispezionarlo");
    const stages = [
      ["1. Token", "Spezza il tweet in max 128 subword ID."],
      ["2. 6 Layer Bi-Attn", "Ogni parola legge sinistra + destra contemporaneamente."],
      ["3. Testa Lineare", "Proietta il vettore riassuntivo su 6 emozioni (AdamW 3e-5)."],
      ["4. Softmax", "Probabilità continue (0.15 ms/es, Full: 0.8854 F1)."],
    ];
    body.innerHTML = `
      <div class="flow-diagram">${stages.map(([s], i) => `<button type="button" class="dock-btn ${i === 0 ? "primary" : ""}" data-st="${i}">${s}</button>`).join("<span>&rarr;</span>")}</div>
      <div class="formula-box" id="ep-out" style="margin-top:0.75rem">${stages[0][1]}</div>`;
    body.querySelectorAll("[data-st]").forEach((b) =>
      b.addEventListener("click", () => { body.querySelectorAll("[data-st]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); body.querySelector("#ep-out").textContent = stages[Number(b.getAttribute("data-st"))][1]; })
    );
  }

  // Slide 49 & 51: Transfer Lab
  function mountTransferLab(container) {
    const body = createWidget(container, "SIMULAZIONE INTERATTIVA [LLM01]", "Scegli il budget N/classe e osserva il sorpasso di DistilRoBERTa");
    const budgets = [5, 10, 20, 50]; const enc = [0.2154, 0.3456, 0.4132, 0.6466]; const qlo = [0.1687, 0.1907, 0.1977, 0.394];
    body.innerHTML = `<div class="widget-controls"><label>Budget N/classe: <span class="mono" id="tr-n-v">N = 50 (300 es.)</span><input id="tr-n" type="range" min="0" max="3" value="3"></label><div id="tr-bars"></div></div>`;
    const render = () => {
      const idx = Number(body.querySelector("#tr-n").value); const n = budgets[idx];
      body.querySelector("#tr-n-v").textContent = `N = ${n} (${n * 6} esempi totali)`;
      body.querySelector("#tr-bars").innerHTML = [
        ["DistilRoBERTa (82M)", enc[idx], "#0f5257"], ["Retrieval-12 ICL", 0.6002, "#141414"], ["QLoRA 3B (0.433%)", qlo[idx], "#b91c1c"],
      ].map(([lbl, val, col]) => `<div class="widget-bar-row"><span class="mono">${lbl}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${(val * 100).toFixed(1)}%;background:${col}"></div></div><span class="mono">${val.toFixed(4)}</span></div>`).join("");
    };
    body.querySelector("#tr-n").addEventListener("input", render); render();
    attach3B1B(body, "qlora_rank", () => ({ rankIdx: 2, nIdx: Number(body.querySelector("#tr-n").value) }));
  }

  // Slide 50: QLoRA Rank Slider
  function mountQLoRARank(container) {
    const body = createWidget(container, "SIMULAZIONE QLORA", "Cambia il rango r di LoRA e guarda la quota di parametri addestrabili");
    const ranks = [[4, "0.108%"], [8, "0.217%"], [16, "0.433% (Progetto)"], [32, "0.865%"], [64, "1.720%"]];
    body.innerHTML = `
      <div class="widget-controls">
        <label>Rango r: <span class="mono" id="qr-v">16</span><input id="qr-s" type="range" min="0" max="4" value="2"></label>
        <div class="formula-box" id="qr-out">r = 16, &alpha; = 32 &rarr; 0.433% (Progetto) dei parametri di Qwen2.5-3B addestrati in NF4!</div>
      </div>`;
    const sl = body.querySelector("#qr-s");
    sl.addEventListener("input", () => {
      const [r, pct] = ranks[Number(sl.value)]; body.querySelector("#qr-v").textContent = r;
      body.querySelector("#qr-out").textContent = `r = ${r}, α = ${r * 2} → ${pct} dei parametri di Qwen2.5-3B addestrati in NF4!`;
    });
    attach3B1B(body, "qlora_rank", () => ({ rankIdx: Number(sl.value), nIdx: 3 }));
  }

  // Slide 52: Pareto Speedup
  function mountPareto(container) {
    const body = createWidget(container, "CONFRONTO VELOCITÀ", "Quanti tweet elabora al secondo ciascun modello sulla RTX 4070 Ti?");
    const rows = [["DistilRoBERTa (0.15 ms)", 6667, "#0f5257"], ["QLoRA 3B (9.05 ms)", 110, "#b91c1c"], ["Retrieval-12 (43.4 ms)", 23, "#141414"]];
    body.innerHTML = rows.map(([l, tps, c]) => `<div class="widget-bar-row"><span class="mono">${l}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${Math.max(4, (tps / 6667) * 100)}%;background:${c}"></div></div><span class="mono">${tps} tw/s</span></div>`).join("");
  }

  // Slide 53: LR Sweep Selector
  function mountLRSweep(container) {
    const body = createWidget(container, "ISPETTORE SWEEP LR", "Clicca un Learning Rate su DistilRoBERTa N=50 per vedere la diagnosi");
    const lrs = { "5e-6": "F1 = 0.164 — Troppo basso: underfitting dopo 10 epoche.", "3e-5": "F1 = 0.633 — Convergenza liscia e stabile (scelta migliore!).", "1e-4": "F1 = 0.685 — Picco alto ma forte oscillazione all'epoca 5.", "5e-4": "F1 = 0.086 — Troppo alto! Collasso sulla classe maggioritaria." };
    body.innerHTML = `
      <div class="btn-row">${Object.keys(lrs).map((k, i) => `<button type="button" class="dock-btn ${i === 1 ? "primary" : ""}" data-lr="${k}">lr=${k}</button>`).join("")}</div>
      <div class="formula-box" id="lrs-out">${lrs["3e-5"]}</div>`;
    body.querySelectorAll("[data-lr]").forEach((b) => b.addEventListener("click", () => { body.querySelectorAll("[data-lr]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); body.querySelector("#lrs-out").textContent = lrs[b.getAttribute("data-lr")]; }));
    attach3B1B(body, "lr_sweep", () => ({ maxEp: 10, showES: true }));
  }

  // Slide 54: Error Waterfall
  function mountErrorWaterfall(container) {
    const body = createWidget(container, "CASCATA DEGLI ERRORI", "Progressivo abbattimento degli errori sui 2.000 test tweet");
    const steps = [["Errori risolti da Retrieval-12", 302, "#0f5257"], ["Ulteriori risolti da DistilRoBERTa-50", 228, "#0f5257"], ["Irrisolti da tutti (ambiguità)", 51, "#b91c1c"]];
    body.innerHTML = steps.map(([l, n, c]) => `<div class="widget-bar-row"><span class="mono">${l}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${(n / 302) * 100}%;background:${c}"></div></div><span class="mono">${n} tweet</span></div>`).join("");
  }

  // Slide 55: ROC-AUC Ladder
  function mountROCLadder(container) {
    const body = createWidget(container, "SCALA ROC-AUC", "Progressione della separabilità probabilistica sul Test Set");
    const items = [["Dummy Majority", 0.5], ["Qwen Zero-Shot", 0.804], ["Qwen Retrieval-12", 0.901], ["DistilRoBERTa N=50", 0.927], ["DistilRoBERTa Full", 0.997]];
    body.innerHTML = items.map(([l, v]) => `<div class="widget-bar-row"><span class="mono">${l}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${v * 100}%"></div></div><span class="mono">${v.toFixed(3)}</span></div>`).join("");
  }

  // Slide 56: Per-Class Gap Explorer
  function mountClassGap(container) {
    const body = createWidget(container, "ANALISI PER CLASSE", "Osserva la quota sul Test Set: le classi rare guidano il divario");
    const cls = [["Joy", 34.8], ["Sadness", 29.1], ["Anger", 13.8], ["Fear", 11.2], ["Love", 8.0], ["Surprise", 3.3]];
    body.innerHTML = cls.map(([c, p]) => `<div class="widget-bar-row"><span class="mono">${c}</span><div class="widget-bar-bg"><div class="widget-bar-fill" style="width:${(p / 35) * 100}%;background:${p < 9 ? "#b91c1c" : "#0f5257"}"></div></div><span class="mono">${p}%</span></div>`).join("");
  }

  // Slide 57: Qualitative Tweet Quiz
  function mountTweetQuiz(container) {
    const body = createWidget(container, "MINI-QUIZ QUALITATIVO", "Metti alla prova il tuo intuito sui 3 tweet reali prima di svelare i modelli");
    body.innerHTML = `
      <div class="btn-row">
        <button type="button" class="dock-btn" data-qz="0">"i feel more gentle that way wth"</button>
        <button type="button" class="dock-btn" data-qz="1">"i feel overwhelmed how about you"</button>
        <button type="button" class="dock-btn" data-qz="2">"i also do feel passionate about teaching"</button>
      </div>
      <div class="formula-box" id="qz-out">Clicca un tweet sopra per confrontare Verità vs ZS vs Ret-12 vs Enc-50!</div>`;
    const ans = [
      "Vero: LOVE | Zero-Shot: joy ✗ | Ret-12: love ✓ | Enc-50: love ✓",
      "Vero: SURPRISE | Zero-Shot: sadness ✗ | Ret-12: fear ✗ | Enc-50: surprise ✓",
      "Vero: LOVE | Zero-Shot: joy ✗ | Ret-12: joy ✗ | Enc-50: joy ✗ (Ambiguità love/joy!)",
    ];
    body.querySelectorAll("[data-qz]").forEach((b) => b.addEventListener("click", () => { body.querySelectorAll("[data-qz]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); body.querySelector("#qz-out").textContent = ans[Number(b.getAttribute("data-qz"))]; }));
  }

  // Slide 58: Decision Advisor
  function mountDecisionAdvisor(container) {
    const body = createWidget(container, "CONSIGLIERE DECISIONALE", "Imposta il tuo budget N e l'hardware per avere la scelta ottimale");
    body.innerHTML = `
      <div class="widget-controls">
        <label>Esempi annotati per classe (N): <span class="mono" id="da-n-v">50</span><input id="da-n" type="range" min="0" max="2000" step="10" value="50"></label>
        <div class="btn-row"><button type="button" class="dock-btn primary" id="da-gpu">GPU 12 GB</button><button type="button" class="dock-btn" id="da-cpu">Solo CPU</button></div>
        <div class="formula-box" id="da-out">Scelta ottimale: Fine-Tuning DistilRoBERTa (0.6466 F1, 0.15 ms/es)!</div>
      </div>`;
    let cpu = false;
    const update = () => {
      const n = Number(body.querySelector("#da-n").value); body.querySelector("#da-n-v").textContent = n;
      let msg = "";
      if (cpu) msg = n >= 500 ? "Solo CPU + Molti dati: TF-IDF + LogisticRegression (0.8394 F1, <0.01 ms/es)!" : "Solo CPU + Pochi dati: MiniLM Linear Probe o API/Retrieval.";
      else if (n <= 10) msg = "Scarsità estrema (N≤10): Retrieval-12 ICL (0.6002 F1) o Zero-Shot Calibrato (0.5050)!";
      else if (n < 1000) msg = "Budget medio (N≥50): Fine-Tuning DistilRoBERTa (0.6466+ F1, 289x più veloce di Ret-12)!";
      else msg = "Grandi dati: DistilRoBERTa Full (0.8854) o TF-IDF+LogReg (0.8394) se cerchi latenza zero!";
      body.querySelector("#da-out").textContent = msg;
    };
    body.querySelector("#da-n").addEventListener("input", update);
    body.querySelector("#da-gpu").addEventListener("click", () => { cpu = false; body.querySelector("#da-gpu").classList.add("primary"); body.querySelector("#da-cpu").classList.remove("primary"); update(); });
    body.querySelector("#da-cpu").addEventListener("click", () => { cpu = true; body.querySelector("#da-cpu").classList.add("primary"); body.querySelector("#da-gpu").classList.remove("primary"); update(); });
  }

  // Slide 59: 4 Tutor Traps Flip
  function mountTutorTraps(container) {
    const body = createWidget(container, "SCUDO ANTI-TRABOCCHETTI", "Clicca un trabocchetto per allenare la risposta lampo");
    const traps = [
      ["1. TF-IDF 0.839?", "Usa 15.953 esempi! A N=5 TF-IDF crolla a 0.161 mentre Retrieval-12 fa 0.6002."],
      ["2. 126.7 ms a 30 demo?", "Complessità quadratica del prefill sull'intera lunghezza del prompt."],
      ["3. Seed su Full/Sweep?", "3 seed su tutti i few-shot; seed 42 fisso su Full/LR per isolare 1 variabile (Slide 92)."],
      ["4. Parsing LLM?", "Zero parsing: log-probabilità esatte con 96% accordo greedy."],
    ];
    body.innerHTML = `
      <div class="btn-row">${traps.map(([t], i) => `<button type="button" class="dock-btn ${i === 0 ? "primary" : ""}" data-trp="${i}">${t}</button>`).join("")}</div>
      <div class="formula-box" id="trp-out">${traps[0][1]}</div>`;
    body.querySelectorAll("[data-trp]").forEach((b) => b.addEventListener("click", () => { body.querySelectorAll("[data-trp]").forEach((x) => x.classList.remove("primary")); b.classList.add("primary"); body.querySelector("#trp-out").textContent = traps[Number(b.getAttribute("data-trp"))][1]; }));
  }

  // Slide 60: 5-Pillar Readiness Checklist
  function mountFinalChecklist(container) {
    const body = createWidget(container, "CHECKLIST FINALE ORALE", "Spunta i 5 pilastri prima di collegarti su Teams");
    const items = ["So spiegare Feature Scaling 1497.1x", "So spiegare Accuracy Paradox (0.347 vs 0.086)", "So spiegare Over-Prompting vs Retrieval-12 (0.6002)", "So spiegare DistilRoBERTa 0.6466 vs QLoRA 0.3940", "Ho letto Error Analysis (302/228/51)"];
    body.innerHTML = `
      <div class="chip-row">${items.map((it, i) => `<label class="pill-chip"><input type="checkbox" data-fc="${i}"> ${it}</label>`).join("")}</div>
      <div class="formula-box" id="fc-out" style="margin-top:0.75rem">Prontezza: 0 / 5 pilastri spuntati</div>`;
    body.addEventListener("change", () => {
      const done = body.querySelectorAll("input[data-fc]:checked").length;
      body.querySelector("#fc-out").textContent = done === 5 ? "5 / 5 — Sei pronto per il 30 e lode!" : `Prontezza: ${done} / 5 pilastri spuntati`;
    });
  }

  const SLIDE_WIDGETS = {
    1: mountRoadmap,
    2: mountCourseScope,
    3: mountIfElseVsML,
    4: mountDatasetAnatomy,
    5: mountVectors,
    6: mountZScore,
    7: mountDerivative,
    8: mountExpLog,
    9: mountParadigms,
    10: mountTrainingLoop,
    11: mountLinearMSE,
    12: mountGD1D,
    13: mountGD1D,
    14: mountFeatureScaling2D,
    15: mountScalingProject,
    16: mountSigmoid,
    17: mountSoftmax,
    18: mountOverfit,
    19: mountSplitLeakage,
    20: mountCM,
    21: mountCM,
    22: mountROC,
    23: mountROC,
    24: mountOvR6,
    25: mountPerceptron,
    26: mountReLU,
    27: mountBackpropFlow,
    28: mountMiniBatch,
    29: mountEarlyStop,
    30: mountVRAM,
    31: mountTokenizer,
    32: mountCosine,
    33: mountRNNvsTrans,
    34: mountQKVLibrary,
    35: mountAttention,
    36: mountAttention,
    37: mountNextToken,
    38: mountICLvsFT,
    39: mountRQExplorer,
    40: mountEmotionImbalance,
    41: mountModelScale,
    42: mountTFIDF,
    43: mountBaselineMetrics,
    44: mountLogProbDemo,
    45: mountICLLab,
    46: mountKNN,
    47: mountICLLab,
    48: mountEncoderPipe,
    49: mountTransferLab,
    50: mountQLoRARank,
    51: mountTransferLab,
    52: mountPareto,
    53: mountLRSweep,
    54: mountErrorWaterfall,
    55: mountROCLadder,
    56: mountClassGap,
    57: mountTweetQuiz,
    58: mountDecisionAdvisor,
    59: mountTutorTraps,
    60: mountFinalChecklist,
  };

  function mount(slideNum, container) {
    if (!container) return;
    const fn = SLIDE_WIDGETS[slideNum];
    if (fn) fn(container);
  }

  window.CourseInteractives = { mount, cleanup };
})();
