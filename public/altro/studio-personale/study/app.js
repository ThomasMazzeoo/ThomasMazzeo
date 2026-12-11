/* ==========================================================================
   [LLM01] Study Lab — Interactive Simulators, Theory Modules & 24 Oral Q&A
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "llm01_study_progress_v1";
  const state = loadProgress();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          modules: Array.isArray(parsed.modules) ? parsed.modules : [],
          qaKnown: Array.isArray(parsed.qaKnown) ? parsed.qaKnown : [],
          qaReview: Array.isArray(parsed.qaReview) ? parsed.qaReview : [],
        };
      }
    } catch (_) {
      /* ignore storage errors */
    }
    return { modules: [], qaKnown: [], qaReview: [] };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      /* ignore storage errors */
    }
    updateReadinessUI();
  }

  /* ------------------------------------------------------------------------
     1. Native <dialog> Nav & Scroll Reveal
     ------------------------------------------------------------------------ */
  const navDialog = document.getElementById("nav-dialog");
  const navMenuBtn = document.getElementById("nav-menu-btn");
  const navCloseBtn = document.getElementById("nav-dialog-close");

  if (navDialog && navMenuBtn) {
    navMenuBtn.addEventListener("click", () => {
      navDialog.showModal();
      navMenuBtn.setAttribute("aria-expanded", "true");
    });

    const closeNav = () => {
      navDialog.close();
      navMenuBtn.setAttribute("aria-expanded", "false");
    };

    navCloseBtn?.addEventListener("click", closeNav);
    navDialog.addEventListener("close", () => {
      navMenuBtn.setAttribute("aria-expanded", "false");
    });

    navDialog.querySelectorAll("[data-nav-close]").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = navDialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      navDialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      navDialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) closeNav();
      });
    }
  }

  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     2. Simulator Tab Switching
     ------------------------------------------------------------------------ */
  const simTabs = document.querySelectorAll("[data-sim-tab]");
  const simPanels = document.querySelectorAll(".sim-panel");
  simTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-sim-tab");
      simTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      simPanels.forEach((p) => {
        p.classList.toggle("is-active", p.id === targetId);
      });
    });
  });

  /* ------------------------------------------------------------------------
     SIMULATOR 1: Feature Scaling & Gradient Descent
     ------------------------------------------------------------------------ */
  (() => {
    const canvas = document.getElementById("canvas-gd");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const scaleSlider = document.getElementById("gd-scale");
    const lrSlider = document.getElementById("gd-lr");
    const scaleVal = document.getElementById("gd-scale-val");
    const lrVal = document.getElementById("gd-lr-val");
    const playBtn = document.getElementById("gd-play");
    const stepBtn = document.getElementById("gd-step");
    const resetBtn = document.getElementById("gd-reset");
    const presetBtn = document.getElementById("gd-preset");
    const iterEl = document.getElementById("gd-iter");
    const lossStdEl = document.getElementById("gd-loss-std");
    const lossRawEl = document.getElementById("gd-loss-raw");

    let timer = null;
    let iter = 0;
    let stdPath = [{ x: -2.4, y: 2.1 }];
    let rawPath = [{ x: -2.4, y: 2.1 }];

    function resetGD() {
      stopGD();
      iter = 0;
      stdPath = [{ x: -2.4, y: 2.1 }];
      rawPath = [{ x: -2.4, y: 2.1 }];
      drawGD();
    }

    function stepGD() {
      const scale = Number(scaleSlider.value);
      const lr = Number(lrSlider.value);
      const lastStd = stdPath[stdPath.length - 1];
      const nextStd = {
        x: lastStd.x - lr * lastStd.x,
        y: lastStd.y - lr * lastStd.y,
      };
      stdPath.push(nextStd);

      const lastRaw = rawPath[rawPath.length - 1];
      // Effective steepness ratio compressed visually so oscillations/divergence are clear
      const effKappa = 1 + Math.log10(Math.max(1, scale)) * 3.4;
      const nextRaw = {
        x: lastRaw.x - lr * 0.25 * lastRaw.x,
        y: Math.max(-6, Math.min(6, lastRaw.y - lr * effKappa * lastRaw.y)),
      };
      rawPath.push(nextRaw);
      iter += 1;
      drawGD();
      if (iter >= 45) stopGD();
    }

    function stopGD() {
      if (timer) {
        clearInterval(timer);
        timer = null;
        playBtn.textContent = "Avvia";
      }
    }

    function togglePlayGD() {
      if (timer) {
        stopGD();
      } else {
        if (iter >= 45) resetGD();
        playBtn.textContent = "Pausa";
        timer = setInterval(stepGD, 110);
      }
    }

    function drawGD() {
      const w = canvas.width;
      const h = canvas.height;
      const scale = Number(scaleSlider.value);
      const lr = Number(lrSlider.value);
      scaleVal.textContent = `${scale}x`;
      lrVal.textContent = lr.toFixed(2);

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#FBF9F5";
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.48;
      const cy = h * 0.52;
      const effKappa = 1 + Math.log10(Math.max(1, scale)) * 3.4;

      // Contour ellipses (unscaled view)
      ctx.strokeStyle = "rgba(28, 25, 23, 0.10)";
      ctx.lineWidth = 1;
      for (let r = 1; r <= 6; r++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 44, (r * 44) / Math.sqrt(effKappa), 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Minimum marker
      ctx.fillStyle = "#1C1917";
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();

      const mapPt = (pt) => ({ px: cx + pt.x * 86, py: cy - pt.y * 62 });

      // Raw unscaled trajectory
      ctx.strokeStyle = "#A61C3C";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      rawPath.forEach((pt, idx) => {
        const { px, py } = mapPt(pt);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Standardized trajectory
      ctx.strokeStyle = "#0F6D66";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      stdPath.forEach((pt, idx) => {
        const { px, py } = mapPt(pt);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Endpoints
      const endRaw = mapPt(rawPath[rawPath.length - 1]);
      ctx.fillStyle = "#A61C3C";
      ctx.beginPath();
      ctx.arc(endRaw.px, endRaw.py, 5.5, 0, Math.PI * 2);
      ctx.fill();

      const endStd = mapPt(stdPath[stdPath.length - 1]);
      ctx.fillStyle = "#0F6D66";
      ctx.beginPath();
      ctx.arc(endStd.px, endStd.py, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Legend
      ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#0F6D66";
      ctx.fillText("● Standardizzato (converge diretto)", 18, 26);
      ctx.fillStyle = "#A61C3C";
      ctx.fillText("● Non scalato (oscilla / diverge)", 18, 46);

      const sLast = stdPath[stdPath.length - 1];
      const rLast = rawPath[rawPath.length - 1];
      const lossStd = 0.5 * (sLast.x * sLast.x + sLast.y * sLast.y);
      const lossRaw = 0.5 * (rLast.x * rLast.x + effKappa * rLast.y * rLast.y);

      iterEl.textContent = String(iter);
      lossStdEl.textContent = lossStd.toFixed(4);
      lossRawEl.textContent = lossRaw > 99 ? "> 99 (Diverge)" : lossRaw.toFixed(4);
    }

    scaleSlider.addEventListener("input", resetGD);
    lrSlider.addEventListener("input", resetGD);
    playBtn.addEventListener("click", togglePlayGD);
    stepBtn.addEventListener("click", stepGD);
    resetBtn.addEventListener("click", resetGD);
    presetBtn.addEventListener("click", () => {
      scaleSlider.value = "1497";
      lrSlider.value = "0.28";
      resetGD();
      for (let i = 0; i < 12; i++) stepGD();
    });
    drawGD();
    window.Manim3B1B?.attachButton(
      document.querySelector("#sim-gd .btn-row"),
      "gd_2d",
      () => ({ scale: Number(scaleSlider.value), lr: Number(lrSlider.value) }),
      "Simula Passo-Passo (3B1B)"
    );
  })();

  /* ------------------------------------------------------------------------
     SIMULATOR 2: Accuracy Paradox, Confusion Matrix & ROC-AUC
     ------------------------------------------------------------------------ */
  (() => {
    const canvas = document.getElementById("canvas-roc");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const tauSlider = document.getElementById("roc-tau");
    const imbSlider = document.getElementById("roc-imb");
    const tauVal = document.getElementById("roc-tau-val");
    const imbVal = document.getElementById("roc-imb-val");
    const presetBtns = document.querySelectorAll("[data-roc-preset]");

    let power = 0.22; // controls ROC shape (lower power = higher AUC)
    let targetAuc = 0.901;

    function updateROC() {
      const tau = Number(tauSlider.value);
      const posShare = Number(imbSlider.value) / 100;
      tauVal.textContent = tau.toFixed(2);
      imbVal.textContent = `${(posShare * 100).toFixed(1)}%`;

      // Operating point from threshold tau
      const fpr = Math.pow(1 - tau, 1.5 / Math.max(0.08, power));
      const tpr = targetAuc <= 0.51 ? 1 - tau : Math.min(0.995, Math.pow(fpr, power));

      const total = 2000;
      const P = Math.round(total * posShare);
      const N = total - P;
      const tp = targetAuc <= 0.51 ? 0 : Math.round(P * tpr);
      const fn = P - tp;
      const fp = targetAuc <= 0.51 ? 0 : Math.round(N * fpr);
      const tn = N - fp;

      document.getElementById("cm-tp").textContent = `TP: ${tp}`;
      document.getElementById("cm-fn").textContent = `FN: ${fn}`;
      document.getElementById("cm-fp").textContent = `FP: ${fp}`;
      document.getElementById("cm-tn").textContent = `TN: ${tn}`;

      const acc = (tp + tn) / total;
      const precPos = tp + fp > 0 ? tp / (tp + fp) : 0;
      const recPos = P > 0 ? tp / P : 0;
      const f1Pos = precPos + recPos > 0 ? (2 * precPos * recPos) / (precPos + recPos) : 0;
      const precNeg = tn + fn > 0 ? tn / (tn + fn) : 0;
      const recNeg = N > 0 ? tn / N : 0;
      const f1Neg = precNeg + recNeg > 0 ? (2 * precNeg * recNeg) / (precNeg + recNeg) : 0;
      const macroF1 = (f1Pos + f1Neg) / 2;

      document.getElementById("roc-acc").textContent = acc.toFixed(3);
      document.getElementById("roc-f1").textContent = macroF1.toFixed(3);
      document.getElementById("roc-auc").textContent = targetAuc.toFixed(3);

      // Draw ROC
      const w = canvas.width;
      const h = canvas.height;
      const pad = 48;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#FBF9F5";
      ctx.fillRect(0, 0, w, h);

      // Grid & diagonal
      ctx.strokeStyle = "rgba(28, 25, 23, 0.12)";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(pad, h - pad);
      ctx.lineTo(w - pad, pad);
      ctx.stroke();
      ctx.setLineDash([]);

      // Axes
      ctx.strokeStyle = "#1C1917";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pad, pad);
      ctx.lineTo(pad, h - pad);
      ctx.lineTo(w - pad, h - pad);
      ctx.stroke();

      // Curve
      ctx.strokeStyle = "#0F6D66";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const x = i / 100;
        const y = targetAuc <= 0.51 ? x : Math.pow(x, power);
        const px = pad + x * (w - 2 * pad);
        const py = h - pad - y * (h - 2 * pad);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Operating point
      const opX = pad + fpr * (w - 2 * pad);
      const opY = h - pad - tpr * (h - 2 * pad);
      ctx.fillStyle = "#A61C3C";
      ctx.beginPath();
      ctx.arc(opX, opY, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#1C1917";
      ctx.fillText(`Punto operativo (FPR=${fpr.toFixed(2)}, TPR=${tpr.toFixed(2)})`, pad + 12, pad + 20);
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        presetBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.getAttribute("data-roc-preset");
        if (mode === "dummy") {
          power = 1.0;
          targetAuc = 0.500;
        } else if (mode === "ret12") {
          power = 0.22;
          targetAuc = 0.901;
        } else {
          power = 0.04;
          targetAuc = 0.997;
        }
        updateROC();
      });
    });

    tauSlider.addEventListener("input", updateROC);
    imbSlider.addEventListener("input", updateROC);
    updateROC();
    window.Manim3B1B?.attachButton(
      document.querySelector("#sim-roc .btn-row"),
      "roc_auc",
      () => ({ tau: Number(tauSlider.value), pow: power, auc: targetAuc, posShare: Number(imbSlider.value) / 100 }),
      "Simula Passo-Passo (3B1B)"
    );
  })();

  /* ------------------------------------------------------------------------
     SIMULATOR 3: Bidirectional vs Causal Attention & Over-Prompting
     ------------------------------------------------------------------------ */
  (() => {
    const container = document.getElementById("attn-matrix-container");
    if (!container) return;
    const tokens = ["i", "feel", "overwh.", "how", "about", "you"];
    const btnBi = document.getElementById("attn-mode-bi");
    const btnCausal = document.getElementById("attn-mode-causal");
    const kSlider = document.getElementById("attn-k");
    const kVal = document.getElementById("attn-k-val");
    const retBtn = document.getElementById("attn-retrieval-toggle");
    const f1Badge = document.getElementById("attn-f1-badge");
    const barInst = document.getElementById("attn-bar-inst");
    const barDemo = document.getElementById("attn-bar-demo");
    const barQuery = document.getElementById("attn-bar-query");

    let causal = false;
    let retrievalOn = false;
    const kLabels = [
      { k: "0 (Zero-Shot)", f1: 0.4812, inst: 58, demo: 0, query: 42 },
      { k: "1 demo totale", f1: 0.4884, inst: 46, demo: 18, query: 36 },
      { k: "6 (1/classe)", f1: 0.4397, inst: 28, demo: 48, query: 24 },
      { k: "18 (3/classe)", f1: 0.4331, inst: 16, demo: 69, query: 15 },
      { k: "30 (5/classe)", f1: 0.3685, inst: 9, demo: 82, query: 9 },
    ];

    function renderAttn() {
      const n = tokens.length + 1;
      container.style.gridTemplateColumns = `repeat(${n}, minmax(0, 1fr))`;
      container.innerHTML = "";

      const corner = document.createElement("div");
      corner.className = "attn-cell";
      corner.textContent = causal ? "−∞" : "Bi";
      container.appendChild(corner);

      tokens.forEach((tok) => {
        const h = document.createElement("div");
        h.className = "attn-cell";
        h.textContent = tok;
        container.appendChild(h);
      });

      for (let i = 0; i < tokens.length; i++) {
        const rowLbl = document.createElement("div");
        rowLbl.className = "attn-cell";
        rowLbl.textContent = tokens[i];
        container.appendChild(rowLbl);

        for (let j = 0; j < tokens.length; j++) {
          const cell = document.createElement("div");
          cell.className = "attn-cell";
          if (causal && j > i) {
            cell.style.background = "rgba(28, 25, 23, 0.08)";
            cell.style.color = "#8A837C";
            cell.textContent = "−∞";
          } else {
            const dist = Math.abs(i - j);
            const focusBoost = (i === 2 && j === 1) || (i === 1 && j === 2) ? 0.32 : 0;
            const weight = Math.min(0.95, Math.max(0.12, 0.65 - dist * 0.13 + focusBoost));
            cell.style.background = `rgba(15, 109, 102, ${weight.toFixed(2)})`;
            cell.style.color = weight > 0.48 ? "#fff" : "#1C1917";
            cell.textContent = weight.toFixed(2);
          }
          container.appendChild(cell);
        }
      }

      if (retrievalOn) {
        kVal.textContent = "12 (Retrieval Semantico)";
        f1Badge.textContent = "Macro-F1: 0.6002 (+0.1190)";
        barInst.style.width = "26%";
        barDemo.style.width = "42%";
        barDemo.style.background = "#0F6D66";
        barQuery.style.width = "32%";
      } else {
        const item = kLabels[Number(kSlider.value)];
        kVal.textContent = item.k;
        f1Badge.textContent = `Macro-F1: ${item.f1.toFixed(4)}`;
        barInst.style.width = `${item.inst}%`;
        barDemo.style.width = `${item.demo}%`;
        barDemo.style.background = "#A61C3C";
        barQuery.style.width = `${item.query}%`;
      }
    }

    btnBi.addEventListener("click", () => {
      causal = false;
      btnBi.classList.add("active");
      btnCausal.classList.remove("active");
      renderAttn();
    });
    btnCausal.addEventListener("click", () => {
      causal = true;
      btnCausal.classList.add("active");
      btnBi.classList.remove("active");
      renderAttn();
    });
    kSlider.addEventListener("input", () => {
      retrievalOn = false;
      retBtn.classList.remove("active");
      renderAttn();
    });
    retBtn.addEventListener("click", () => {
      retrievalOn = !retrievalOn;
      retBtn.classList.toggle("active", retrievalOn);
      renderAttn();
    });
    renderAttn();
    window.Manim3B1B?.attachButton(
      document.querySelector("#sim-attn .controls-stack .btn-row:last-of-type"),
      "attention",
      () => ({ causal, retrievalOn, kIndex: Number(kSlider.value) }),
      "Simula Passo-Passo (3B1B)"
    );
  })();

  /* ------------------------------------------------------------------------
     SIMULATOR 4: Log-Prob Scoring & Contextual Calibration
     ------------------------------------------------------------------------ */
  (() => {
    const barsEl = document.getElementById("cal-bars");
    if (!barsEl) return;
    const tempSlider = document.getElementById("cal-temp");
    const tempVal = document.getElementById("cal-temp-val");
    const calBtn = document.getElementById("cal-toggle");
    const f1El = document.getElementById("cal-f1");
    const topEl = document.getElementById("cal-top");

    const classes = ["sadness", "joy", "love", "anger", "fear", "surprise"];
    const rawLogits = [1.35, 1.92, 1.84, 0.45, 0.30, 0.25];
    const priorCf = [0.24, 0.33, 0.14, 0.12, 0.11, 0.06];
    let calibrated = false;

    function renderCal() {
      const T = Number(tempSlider.value);
      tempVal.textContent = T.toFixed(2);

      const exps = rawLogits.map((l) => Math.exp(l / T));
      const sumExps = exps.reduce((a, b) => a + b, 0);
      let probs = exps.map((e) => e / sumExps);

      if (calibrated) {
        const rescaled = probs.map((p, idx) => p / priorCf[idx]);
        const sumRes = rescaled.reduce((a, b) => a + b, 0);
        probs = rescaled.map((r) => r / sumRes);
      }

      barsEl.innerHTML = "";
      let bestIdx = 0;
      probs.forEach((p, idx) => {
        if (p > probs[bestIdx]) bestIdx = idx;
        const row = document.createElement("div");
        row.className = "prob-row";
        row.innerHTML = `
          <span class="mono">${classes[idx]}</span>
          <div class="prob-bar-bg">
            <div class="prob-bar-fill" style="width:${(p * 100).toFixed(1)}%;background:${
              idx === 2 && calibrated ? "#0F6D66" : idx === 1 && !calibrated ? "#A61C3C" : "#57534E"
            }"></div>
          </div>
          <span class="mono">${(p * 100).toFixed(1)}%</span>
        `;
        barsEl.appendChild(row);
      });

      topEl.textContent = classes[bestIdx];
      f1El.textContent = calibrated ? "0.5050 (+0.0238)" : "0.4812";
    }

    tempSlider.addEventListener("input", renderCal);
    calBtn.addEventListener("click", () => {
      calibrated = !calibrated;
      calBtn.classList.toggle("active", calibrated);
      calBtn.textContent = calibrated
        ? "Calibrazione Attiva (N/A applicato)"
        : 'Applica Calibrazione Contestuale ("N/A")';
      renderCal();
    });
    renderCal();
    window.Manim3B1B?.attachButton(
      document.querySelector("#sim-cal .btn-row"),
      "logprob_cal",
      () => ({ T: Number(tempSlider.value), calibrated }),
      "Simula Passo-Passo (3B1B)"
    );
  })();

  /* ------------------------------------------------------------------------
     SIMULATOR 5: QLoRA NF4 & Few-Shot Scaling N=5..50
     ------------------------------------------------------------------------ */
  (() => {
    const canvas = document.getElementById("canvas-qlora");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rankSlider = document.getElementById("qlora-rank");
    const nSlider = document.getElementById("qlora-n");
    const rankVal = document.getElementById("qlora-rank-val");
    const nVal = document.getElementById("qlora-n-val");

    const ranks = [
      { r: 4, pct: "0.108%", vram: "~3.6 GB / 12" },
      { r: 8, pct: "0.217%", vram: "~3.7 GB / 12" },
      { r: 16, pct: "0.433%", vram: "~3.8 GB / 12" },
      { r: 32, pct: "0.865%", vram: "~4.1 GB / 12" },
      { r: 64, pct: "1.720%", vram: "~4.5 GB / 12" },
    ];
    const budgets = [5, 10, 20, 50];
    const series = {
      distil: [0.2154, 0.3456, 0.4132, 0.6466],
      qlora: [0.1687, 0.1907, 0.1977, 0.394],
      minilm: [0.247, 0.31, 0.333, 0.402],
      tfidf: [0.161, 0.194, 0.232, 0.297],
    };

    function drawQlora() {
      const rk = ranks[Number(rankSlider.value)];
      const nIdx = Number(nSlider.value);
      const n = budgets[nIdx];
      rankVal.textContent = `r = ${rk.r} (${rk.pct} param.)`;
      nVal.textContent = `N = ${n} (${n * 6} es.)`;
      document.getElementById("q-enc-f1").textContent = series.distil[nIdx].toFixed(4);
      document.getElementById("q-llm-f1").textContent = series.qlora[nIdx].toFixed(4);
      document.getElementById("q-vram").textContent = rk.vram;

      const w = canvas.width;
      const h = canvas.height;
      const pad = 52;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#FBF9F5";
      ctx.fillRect(0, 0, w, h);

      const xPos = (i) => pad + (i / 3) * (w - 2 * pad);
      const yPos = (v) => h - pad - ((v - 0.1) / 0.65) * (h - 2 * pad);

      // Reference line Retrieval-12 (0.6002)
      const retY = yPos(0.6002);
      ctx.strokeStyle = "#0F6D66";
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(pad, retY);
      ctx.lineTo(w - pad, retY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = "600 12px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#0F6D66";
      ctx.fillText("Retrieval-12 ICL (0.6002)", pad + 8, retY - 6);

      // Axes
      ctx.strokeStyle = "#1C1917";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(pad, pad);
      ctx.lineTo(pad, h - pad);
      ctx.lineTo(w - pad, h - pad);
      ctx.stroke();

      const drawLine = (vals, color, label) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= nIdx; i++) {
          const px = xPos(i);
          const py = yPos(vals[i]);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        const lx = xPos(nIdx);
        const ly = yPos(vals[nIdx]);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(lx, ly, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText(`${label}: ${vals[nIdx].toFixed(3)}`, Math.min(w - 155, lx + 8), ly - 6);
      };

      drawLine(series.distil, "#1C1917", "DistilRoBERTa");
      drawLine(series.minilm, "#57534E", "MiniLM Probe");
      drawLine(series.qlora, "#A61C3C", "QLoRA 3B");

      budgets.forEach((b, i) => {
        ctx.fillStyle = "#57534E";
        ctx.fillText(`N=${b}`, xPos(i) - 14, h - pad + 20);
      });
    }

    rankSlider.addEventListener("input", drawQlora);
    nSlider.addEventListener("input", drawQlora);
    drawQlora();
    const qlStack = document.querySelector("#sim-qlora .controls-stack");
    const qlRow = document.createElement("div");
    qlRow.className = "btn-row";
    qlStack?.insertBefore(qlRow, qlStack.querySelector(".metric-strip"));
    window.Manim3B1B?.attachButton(
      qlRow,
      "qlora_rank",
      () => ({ rankIdx: Number(rankSlider.value), nIdx: Number(nSlider.value) }),
      "Simula Passo-Passo (3B1B)"
    );
  })();

  /* ------------------------------------------------------------------------
     SIMULATOR 6: Learning Rate Sweep & Early Stopping
     ------------------------------------------------------------------------ */
  (() => {
    const canvas = document.getElementById("canvas-lr");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const epSlider = document.getElementById("lr-epoch");
    const epVal = document.getElementById("lr-epoch-val");
    const playBtn = document.getElementById("lr-play");
    const esBtn = document.getElementById("lr-es-toggle");

    const curves = [
      { label: "5e-6 (Underfit, F1=0.164)", color: "#78716C", vals: [1.86, 1.85, 1.84, 1.83, 1.81, 1.80, 1.79, 1.77, 1.77, 1.76] },
      { label: "3e-5 (Stabile, F1=0.633)", color: "#0F6D66", vals: [1.83, 1.73, 1.38, 1.06, 1.08, 1.09, 1.02, 0.98, 0.94, 0.95] },
      { label: "1e-4 (Picco/Osc., F1=0.685)", color: "#1C1917", vals: [1.81, 1.29, 0.93, 0.97, 1.67, 1.25, 1.27, 1.24, 1.26, 1.27] },
      { label: "5e-4 (Collasso, F1=0.086)", color: "#A61C3C", vals: [1.92, 1.76, 1.82, 1.69, 1.77, 1.81, 1.79, 1.81, 1.80, 1.79] },
    ];
    let showES = false;
    let timer = null;

    function drawLR() {
      const maxEp = Number(epSlider.value);
      epVal.textContent = `${maxEp} / 10`;
      const w = canvas.width;
      const h = canvas.height;
      const pad = 50;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#FBF9F5";
      ctx.fillRect(0, 0, w, h);

      const xPos = (epIdx) => pad + (epIdx / 9) * (w - 2 * pad);
      const yPos = (loss) => h - pad - ((loss - 0.85) / 1.15) * (h - 2 * pad);

      ctx.strokeStyle = "#1C1917";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(pad, pad);
      ctx.lineTo(pad, h - pad);
      ctx.lineTo(w - pad, h - pad);
      ctx.stroke();

      curves.forEach((c, cIdx) => {
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i < maxEp; i++) {
          const px = xPos(i);
          const py = yPos(c.vals[i]);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.font = "600 12px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = c.color;
        ctx.fillText(c.label, pad + 12, pad + 18 + cIdx * 18);
      });

      if (showES && maxEp >= 8) {
        const stopX = xPos(7); // epoch 8 (best epoch 3 + patience 5 for 1e-4)
        ctx.strokeStyle = "#A61C3C";
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(stopX, pad);
        ctx.lineTo(stopX, h - pad);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#A61C3C";
        ctx.fillText("Early Stop (1e-4: best ep. 3 + patience 5)", stopX - 180, h - pad - 12);
      }
    }

    epSlider.addEventListener("input", drawLR);
    esBtn.addEventListener("click", () => {
      showES = !showES;
      esBtn.classList.toggle("active", showES);
      drawLR();
    });
    playBtn.addEventListener("click", () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
        playBtn.textContent = "Anima Epoche";
        return;
      }
      epSlider.value = "1";
      drawLR();
      playBtn.textContent = "Pausa";
      timer = setInterval(() => {
        const next = Number(epSlider.value) + 1;
        if (next > 10) {
          clearInterval(timer);
          timer = null;
          playBtn.textContent = "Anima Epoche";
          return;
        }
        epSlider.value = String(next);
        drawLR();
      }, 280);
    });
    drawLR();
    window.Manim3B1B?.attachButton(
      document.querySelector("#sim-lr .btn-row"),
      "lr_sweep",
      () => ({ maxEp: Number(epSlider.value), showES }),
      "Simula Passo-Passo (3B1B)"
    );
  })();

  /* ------------------------------------------------------------------------
     3. Six Theory Modules (Pivi Lecture 1 & 2 + Gurioli [LLM01])
     ------------------------------------------------------------------------ */
  const MODULES = [
    {
      id: "m1",
      span: "span-7",
      tag: "Modulo 1 · Lecture 1 Pivi",
      title: "ML Foundations, Feature Scaling & Anti-Leakage",
      summary: "Ricetta Model + Loss + Optimizer, Logistic/Softmax Regression, separazione netta Train/Val/Test e condizionamento del Gradient Descent.",
      body: "Nel progetto <code>dair-ai/emotion</code> abbiamo verificato zero sovrapposizioni tra Train (15.953), Validation (1.995) e Test (2.000). L'esperimento controllato di Feature Scaling ha misurato un rapporto di scala di <strong>1497.1x</strong>: senza standardizzazione (<code>z = (x-&mu;)/&sigma;</code>) il Gradient Descent oscilla o diverge (F1 0.011–0.075), mentre standardizzato converge regolarmente (F1 0.382–0.392).",
    },
    {
      id: "m2",
      span: "span-5",
      tag: "Modulo 2 · Valutazione Pivi",
      title: "Confusion Matrix, Accuracy Paradox & ROC-AUC",
      summary: "Perché l'Accuracy inganna sui dataset sbilanciati e come leggere Macro-F1 e curve ROC One-vs-Rest.",
      body: "Con <code>joy</code> e <code>sadness</code> oltre il 60% e <code>surprise</code> al 3.3%, un classificatore Dummy raggiunge 0.347 Accuracy ma appena <strong>0.086 Macro-F1</strong>. La Macro-F1 calcola la media non ponderata delle F1 per classe; la ROC-AUC misura la capacità di ranking indipendente dalla soglia (da 0.804 Zero-Shot a 0.901 Retrieval-12 fino a 0.997 DistilRoBERTa Full).",
    },
    {
      id: "m3",
      span: "span-6",
      tag: "Modulo 3 · Lecture 2 Pivi",
      title: "Deep Learning, AdamW, Early Stopping & Attention",
      summary: "Backpropagation, schedule cosine con warmup, regolarizzazione ed encoder bidirezionale vs decoder causale.",
      body: "<code>DistilRoBERTa</code> (82M parametri) usa <em>bidirectional self-attention</em> ($\text{softmax}(QK^T/\sqrt{d_k})V$), AdamW (<code>lr=3e-5</code>), warmup lineare con decadimento a coseno ed early stopping (<code>patience=5</code>) sulla validation loss. Nello sweep LR, <code>5e-6</code> sotto-addestra (0.164) mentre <code>5e-4</code> fa collassare il modello sulla classe maggioritaria (0.086).",
    },
    {
      id: "m4",
      span: "span-6",
      tag: "Modulo 4 · Gurioli [LLM01]",
      title: "In-Context Learning, Over-Prompting & Retrieval",
      summary: "Brown et al. (2020), scoring deterministico su log-probabilità, KATE retrieval semantico e calibrazione contestuale.",
      body: "Valutando <code>Qwen2.5-3B-Instruct</code> tramite log-probabilità sui 6 verbalizzatori (<strong>96% accordo</strong> greedy), l'ICL statico degrada monotonicamente da 0.4884 (1-shot) a 0.3685 (30 demo, 126.7 ms/es). Il retrieval semantico <code>MiniLM</code> (k=12) raggiunge <strong>0.6002 Macro-F1</strong>, mentre la calibrazione contestuale (input neutro <code>\"N/A\"</code>) porta lo zero-shot da 0.4812 a 0.5050.",
    },
    {
      id: "m5",
      span: "span-5",
      tag: "Modulo 5 · PEFT & Transfer",
      title: "Transfer Learning: DistilRoBERTa vs QLoRA 4-bit NF4",
      summary: "Adattamento low-rank quantizzato (W = W0 + (alpha/r)BA) vs fine-tuning di encoder compatti sotto vincolo 12 GB.",
      body: "QLoRA quantizza <code>Qwen2.5-3B</code> in 4-bit NormalFloat (double-quant) e aggiorna solo lo <strong>0.433%</strong> dei parametri (rango <code>r=16, alpha=32</code>), fermandosi a 0.3940 Macro-F1 a N=50 (9.05 ms/es). A parità di 300 esempi, <code>DistilRoBERTa</code> tocca <strong>0.6466</strong> a 0.15 ms/es (<strong>60x</strong> su QLoRA, <strong>289x</strong> su Retrieval-12).",
    },
    {
      id: "m6",
      span: "span-7",
      tag: "Modulo 6 · Error Analysis",
      title: "Analisi degli Errori, Limiti & Linee Guida",
      summary: "Transizioni quantitative 302 / 228 / 51, casi qualitativi e regole operative per l'esame orale.",
      body: "Su 2.000 test: Retrieval-12 risolve <strong>302 errori</strong> dello Zero-Shot; DistilRoBERTa-50 ne risolve altri <strong>228</strong>; solo <strong>51 esempi</strong> (2.55%) sono errati per tutti (es. ambiguità <code>love</code>/<code>joy</code>). Regola: Retrieval-12 per N&le;5, DistilRoBERTa per N&ge;50, TF-IDF+LogReg (0.8394) per grandi budget/CPU.",
    },
  ];

  const theoryGrid = document.getElementById("theory-grid");
  MODULES.forEach((m) => {
    const done = state.modules.includes(m.id);
    const card = document.createElement("article");
    card.className = `bezel-outer ${m.span} reveal-on-scroll`;
    card.innerHTML = `
      <div class="bezel-inner">
        <div class="module-header">
          <span class="eyebrow" style="margin-bottom:0">${m.tag}</span>
          <label class="module-check">
            <input type="checkbox" data-module-id="${m.id}" ${done ? "checked" : ""}>
            <span>Studiato</span>
          </label>
        </div>
        <h3>${m.title}</h3>
        <p style="color:var(--muted);margin-bottom:0.5rem">${m.summary}</p>
        <details class="theory-details">
          <summary>Approfondimento &amp; numeri per l&rsquo;orale</summary>
          <div class="details-body">${m.body}</div>
        </details>
      </div>
    `;
    theoryGrid.appendChild(card);
  });

  theoryGrid.addEventListener("change", (e) => {
    const cb = e.target.closest("[data-module-id]");
    if (!cb) return;
    const id = cb.getAttribute("data-module-id");
    if (cb.checked && !state.modules.includes(id)) state.modules.push(id);
    if (!cb.checked) state.modules = state.modules.filter((x) => x !== id);
    saveProgress();
  });

  /* ------------------------------------------------------------------------
     4. Oral Simulator — 24 Real Tutor Questions & Model Answers
     ------------------------------------------------------------------------ */
  const QA_BANK = [
    {
      id: 1,
      cat: "Pivi ML & Metriche",
      q: "Cosa succede al Gradient Descent quando le feature non sono scalate e cosa avete osservato nel vostro esperimento?",
      a: "Senza scaling le curve di livello della loss diventano ellissi molto allungate: il gradiente punta quasi perpendicolarmente alle pareti ripide causando oscillazioni o divergenza. Nel nostro esperimento controllato il rapporto di scala è 1497.1x: senza scaling la loss diverge (F1 0.011–0.075), mentre standardizzando con StandardScaler converge linearmente a F1 0.382–0.392.",
      kw: ["1497.1x", "curve di livello ellittiche", "StandardScaler", "oscillazione/divergenza"],
      pitfall: "Non dire solo 'serve per far andare più veloce il PC': spiega la geometria della loss e cita 1497.1x.",
    },
    {
      id: 2,
      cat: "Pivi ML & Metriche",
      q: "Cos'è l'Accuracy Paradox e perché avete scelto la Macro-F1 su dair-ai/emotion?",
      a: "Quando le classi sono sbilanciate, predire sempre la classe maggioritaria dà Accuracy apparentemente alta ma ignora le classi rare. Su dair-ai/emotion joy+sadness superano il 60% mentre surprise è al 3.3%: il Dummy Majority ha 0.347 Accuracy ma crolla a 0.086 Macro-F1, perché la Macro-F1 media in modo equo le F1 di tutte le 6 classi.",
      kw: ["sbilanciamento 3.3%", "Dummy 0.347 vs 0.086", "media non ponderata"],
      pitfall: "Non confondere Macro-F1 (peso uguale per classe) con Weighted-F1 (pesata per supporto).",
    },
    {
      id: 3,
      cat: "Pivi ML & Metriche",
      q: "Che cosa misura la curva ROC-AUC e come l'avete estesa a 6 classi?",
      a: "La curva ROC traccia True Positive Rate (Recall) contro False Positive Rate al variare della soglia decisionale; l'AUC misura la capacità di ranking probabilistico del modello (0.50 casuale, 1.0 ideale). Su 6 classi abbiamo usato One-vs-Rest macro-mediata (da 0.804 Zero-Shot a 0.901 Retrieval-12 fino a 0.997 DistilRoBERTa Full).",
      kw: ["TPR vs FPR", "indipendente dalla soglia", "One-vs-Rest macro"],
      pitfall: "Non dire che la ROC usa direttamente le etichette hard: richiede probabilità continue!",
    },
    {
      id: 4,
      cat: "Pivi ML & Metriche",
      q: "Come avete evitato il data leakage tra Train, Validation e Test?",
      a: "Abbiamo eseguito deduplicazione esatta dei testi e verificato programmaticamente l'intersezione nulla tra i tre split (15.953 train, 1.995 val, 2.000 test). TF-IDF, StandardScaler e i pool di retrieval sono sempre stati fittati solo sul training set, senza mai toccare il test set durante il tuning.",
      kw: ["intersezione nulla", "15.953 / 1.995 / 2.000", "fit solo su train"],
      pitfall: "Mai fittare lo StandardScaler o il vocabolario TF-IDF prima dello split!",
    },
    {
      id: 5,
      cat: "Pivi ML & Metriche",
      q: "Perché una semplice Logistic Regression con TF-IDF raggiunge 0.8394 Macro-F1?",
      a: "I tweet di emozioni contengono forti marcatori lessicali espliciti (es. aggettivi emotivi e interiezioni). TF-IDF cattura direttamente questi n-grammi discriminanti su 15.953 esempi e la Logistic Regression lineare converge a 0.8394 Macro-F1 (0.986 ROC-AUC) a meno di 0.01 ms/esempio.",
      kw: ["segnali lessicali", "0.8394 Macro-F1", "<0.01 ms/esempio"],
      pitfall: "Non sminuire la baseline: è fondamentale saper spiegare quando un modello lineare batte un LLM.",
    },
    {
      id: 6,
      cat: "Pivi DL & Training",
      q: "Cosa avete osservato nello sweep del Learning Rate su DistilRoBERTa?",
      a: "A N=50 per classe su 10 epoche: con 5e-6 il modello sotto-addestra (F1 0.164); 3e-5 è il punto ottimale più stabile (F1 0.633); 1e-4 raggiunge un picco di 0.685 ma con forte instabilità all'epoca 5; 5e-4 diverge facendo collassare il modello sulla classe maggioritaria (F1 0.086).",
      kw: ["5e-6 underfit", "3e-5 stabile", "1e-4 oscillazioni", "5e-4 collasso 0.086"],
      pitfall: "Ricorda che 5e-4 non dà semplicemente 'un po' meno accuratezza': fa collassare la Macro-F1 a 0.086!",
    },
    {
      id: 7,
      cat: "Pivi DL & Training",
      q: "Come avete prevenuto l'overfitting su DistilRoBERTa con soli 30–300 esempi?",
      a: "Abbiamo combinato Learning Rate contenuto (3e-5 con AdamW e weight decay), warmup lineare con decadimento a coseno, dropout del modello pre-addestrato e soprattutto Early Stopping sulla validation loss con patience pari a 5 epoche.",
      kw: ["AdamW lr=3e-5", "cosine warmup", "Early Stopping patience=5"],
      pitfall: "Non dire che avete usato early stopping sulla test loss: si monitora sempre la validation loss!",
    },
    {
      id: 8,
      cat: "Pivi DL & Training",
      q: "Qual è la differenza architetturale chiave tra DistilRoBERTa e Qwen2.5-3B in classificazione?",
      a: "DistilRoBERTa è un encoder-only con self-attention bidirezionale: ogni token legge sia il contesto precedente sia quello successivo, ideale per rappresentare una frase intera verso la testa di classificazione. Qwen2.5-3B è un decoder autoregressivo con maschera causale (-infinito sui token futuri).",
      kw: ["bidirectional self-attention", "maschera causale", "testa di classificazione"],
      pitfall: "Evita risposte vaghe su 'uno è più piccolo': enfatizza bidirezionalità vs causalità.",
    },
    {
      id: 9,
      cat: "Pivi DL & Training",
      q: "Perché usate mini-batch e precisione bfloat16 sulla RTX 4070 Ti?",
      a: "I mini-batch riducono l'occupazione di VRAM rispetto al full-batch e introducono rumore stocastico utile a generalizzare. La precisione bfloat16 mantiene lo stesso range dinamico dell'FP32 evitando overflow nei gradienti, dimezzando memoria e tempi su GPU Ampere/Ada.",
      kw: ["VRAM 12 GB", "bfloat16 range dinamico", "rumore stocastico"],
      pitfall: "Non confondere FP16 (che spesso richiede loss scaling) con bfloat16.",
    },
    {
      id: 10,
      cat: "Pivi DL & Training",
      q: "Come funziona matematicamente la Scaled Dot-Product Attention e perché si divide per sqrt(d_k)?",
      a: "Attention(Q,K,V) = softmax(QK^T / sqrt(d_k)) V. Si divide per sqrt(d_k) perché al crescere della dimensione d_k i prodotti scalari assumono varianza proporzionale a d_k, saturando la softmax in regioni a gradiente quasi nullo.",
      kw: ["softmax(QK^T / sqrt(d_k))V", "varianza proporzionale a d_k", "saturazione softmax"],
      pitfall: "Ricorda di spiegare il *perché* della radice quadrata, non solo la formula.",
    },
    {
      id: 11,
      cat: "Gurioli LLM & ICL",
      q: "Come avete valutato Qwen2.5-3B senza errori di parsing e come avete calcolato la ROC-AUC?",
      a: "Invece di generare testo libero e fare regex, abbiamo estratto le log-probabilità esatte del token successivo sui 6 verbalizzatori di classe e applicato la softmax. Questo garantisce distribuzioni probabilistiche continue per la ROC-AUC ed è stato validato con il 96% di accordo rispetto alla decodifica greedy.",
      kw: ["next-token log-probabilities", "6 verbalizzatori", "96% accordo greedy"],
      pitfall: "Non dire che avete parsato stringhe JSON: lo scoring è su log-probabilità esatte.",
    },
    {
      id: 12,
      cat: "Gurioli LLM & ICL",
      q: "Cos'è l'over-prompting osservato nell'ICL statico?",
      a: "Partendo da Zero-Shot (0.4812) e 1-Shot (0.4884), aggiungere dimostrazioni casuali bilanciate per classe degrada monotonicamente la Macro-F1: 0.4397 (6 demo), 0.4331 (18 demo), fino a 0.3685 con 30 demo (e latenza 126.7 ms/es). A scala 3B, troppi esempi non pertinenti diluiscono l'attenzione dall'istruzione e amplificano il recency bias.",
      kw: ["0.4884 -> 0.3685", "30 demo / 126.7 ms", "diluizione attenzione", "recency bias"],
      pitfall: "Mostra che il fenomeno è stato misurato su 3 seed diversi, non è un caso singolo.",
    },
    {
      id: 13,
      cat: "Gurioli LLM & ICL",
      q: "Perché il Semantic Retrieval (KATE) risolve l'over-prompting?",
      a: "Selezionando dinamicamente i k vicini più prossimi al test tweet nello spazio coseno di all-MiniLM-L6-v2, il prompt contiene solo esempi semanticamente e lessicalmente affini. Così a k=6 saliamo a 0.5874 e a k=12 tocchiamo 0.6002 Macro-F1 (0.9012 ROC-AUC), +0.1190 sullo Zero-Shot senza training.",
      kw: ["all-MiniLM-L6-v2 coseno", "0.6002 Macro-F1", "+0.1190 su Zero-Shot"],
      pitfall: "Chiarisci che gli indici MiniLM sono costruiti solo sul training split (zero leakage!).",
    },
    {
      id: 14,
      cat: "Gurioli LLM & ICL",
      q: "Come funziona la Calibrazione Contestuale (Zhao et al., 2021) e quanto vi ha dato?",
      a: "Gli LLM soffrono di bias a priori verso etichette frequenti o vicine alla fine del prompt. Stimiamo il prior p_cf interrogando il modello su un input neutro ('N/A') e riscaliamo p_hat(y|x) proporzionale a p(y|x)/p_cf(y). Sullo Zero-Shot alza la Macro-F1 da 0.4812 a 0.5050 (+0.0238) a costo zero per campione.",
      kw: ["input neutro N/A", "p(y|x)/p_cf(y)", "0.4812 -> 0.5050"],
      pitfall: "Ricorda che la stima p_cf si fa una volta sola per template, quindi l'overhead a test time è nullo.",
    },
    {
      id: 15,
      cat: "Gurioli LLM & ICL",
      q: "Quanto è sensibile il modello all'ordine delle dimostrazioni nel prompt?",
      a: "Permutando esattamente gli stessi 6 esempi del seed 42 in quattro ordini diversi, la Macro-F1 oscilla da 0.423 (perm_b) a 0.458 (reversed), con uno spread di 0.0343. È la prova diretta del recency bias descritto da Lu et al. (2022).",
      kw: ["stessi 6 esempi", "spread 0.0343", "Lu et al. 2022"],
      pitfall: "Specifica che gli esempi erano identici: cambiava solo la permutazione.",
    },
    {
      id: 16,
      cat: "Difesa Progetto",
      q: "Come funziona QLoRA e quali parametri avete scelto?",
      a: "QLoRA congela i pesi del modello base quantizzati in 4-bit NormalFloat (NF4) con doppia quantizzazione e calcoli in bfloat16, aggiungendo matrici addestrabili di basso rango B*A (r=16, alpha=32, dropout 0.05) su q/k/v/o_proj e testa score. Si allena solo lo 0.433% dei parametri entro 12 GB di VRAM.",
      kw: ["4-bit NF4", "r=16, alpha=32", "0.433% parametri", "q/k/v/o_proj"],
      pitfall: "Non confondere quantizzazione dei pesi congelati (4-bit) con il compute dtype (bfloat16).",
    },
    {
      id: 17,
      cat: "Difesa Progetto",
      q: "Perché DistilRoBERTa batte QLoRA 3B a N=50 sia in Macro-F1 sia in velocità?",
      a: "A N=50 (300 esempi), DistilRoBERTa raggiunge 0.6466 Macro-F1 contro 0.3940 di QLoRA 3B ed è 60x più veloce in inferenza (0.15 ms/es vs 9.05 ms/es) e 289x rispetto a Retrieval-12 (43.4 ms/es). Con pochi dati, adattare un encoder bidirezionale nativo è molto più efficace che ricalibrare un decoder causale da 3B quantizzato.",
      kw: ["0.6466 vs 0.3940", "0.15 ms/es", "60x / 289x"],
      pitfall: "Non dimenticare di citare il vantaggio di latenza (frontiera di Pareto).",
    },
    {
      id: 18,
      cat: "Difesa Progetto",
      q: "Cosa mostra la vostra Error Analysis sui 2.000 esempi di test?",
      a: "Retrieval-12 corregge 302 errori dello Zero-Shot grazie a esempi colloquiali simili (es. 'i feel more gentle that way wth' -> love). DistilRoBERTa-50 risolve altri 228 errori su classi sottili come surprise. Solo 51 esempi (2.55%) restano errati per tutti per reale ambiguità semantica (es. love vs joy).",
      kw: ["302 Retrieval-12", "228 DistilRoBERTa", "51 irrisolti (2.55%)"],
      pitfall: "Tieni a mente almeno un esempio testuale reale dalla Tabella 3.",
    },
    {
      id: 19,
      cat: "Difesa Progetto",
      q: "Quali linee guida pratiche dareste a un'azienda con budget annotato variabile?",
      a: "Sotto i 5 esempi per classe (0–30 totali): Retrieval-12 ICL (0.600) o Zero-Shot Calibrato. Da 50 esempi/classe in su: fine-tuning di DistilRoBERTa (0.647, 289x più veloce). Con migliaia di esempi o vincoli solo-CPU: provare prima TF-IDF + Logistic Regression (0.8394).",
      kw: ["N<=5 Retrieval-12", "N>=50 DistilRoBERTa", "N>1000 TF-IDF"],
      pitfall: "Non consigliare mai l'LLM più grande 'a prescindere'.",
    },
    {
      id: 20,
      cat: "Difesa Progetto",
      q: "Quali sono i limiti principali del vostro studio e come lo estendereste?",
      a: "I limiti sono l'uso di un singolo dataset inglese di testi brevi e un LLM limitato a 3B per la GPU da 12 GB: modelli >= 70B o task generativi potrebbero mostrare miglior scaling di QLoRA e static ICL. Estenderei con valutazioni cross-dominio e modelli da 7B–14B.",
      kw: ["singolo dataset", "scala 3B / 12 GB VRAM", "task generativi"],
      pitfall: "Mostrare consapevolezza critica dei limiti alza molto il voto.",
    },
    {
      id: 21,
      cat: "Trabocchetti",
      q: "Se TF-IDF fa 0.8394 Macro-F1 e DistilRoBERTa Full 0.8854, a cosa serve l'ICL?",
      a: "TF-IDF a 0.8394 usa tutti i 15.953 esempi annotati! Quando invece disponi di 0 esempi (Zero-Shot Calibrato 0.505) o 12–30 esempi (Retrieval-12 0.6002), TF-IDF crolla a 0.161–0.297. L'ICL domina a freddo prima che esista un dataset etichettato.",
      kw: ["parità di budget", "TF-IDF N=5 è 0.161", "a freddo vince ICL"],
      pitfall: "Trappola classica: confrontare 15.953 esempi con 0–12 esempi!",
    },
    {
      id: 22,
      cat: "Trabocchetti",
      q: "Perché con 30 dimostrazioni nell'ICL avete 126.7 ms/esempio invece di 13.3 ms?",
      a: "Nei Transformer autoregressivi la fase di prefill processa l'intero prefisso con complessità quadratica nell'attenzione rispetto alla lunghezza della sequenza. Con 30 tweet concatenati il contesto cresce di oltre un ordine di grandezza e la latenza sale quasi di 10x.",
      kw: ["prefill quadratico", "lunghezza contesto", "13.3 -> 126.7 ms"],
      pitfall: "Non rispondere 'perché ha più parametri': il modello è sempre da 3B!",
    },
    {
      id: 23,
      cat: "Trabocchetti",
      q: "Avete usato tutti e tre i seed anche per il training Full e per lo sweep LR?",
      a: "No: per rigore e chiarezza, i 3 seed stratificati (42, 123, 456) misurano la varianza di campionamento in tutti gli esperimenti few-shot (dove la scelta dei pochi esempi è critica). Full-train (15.953 esempi) e lo sweep LR (su N=50) usano il seed fisso 42 per isolare una variabile alla volta.",
      kw: ["varianza campionamento few-shot", "seed 42 fisso per sweep", "una variabile alla volta"],
      pitfall: "Sii trasparente su cosa è multi-seed e cosa è single-seed: è esattamente la Slide 92 di Lecture 2.",
    },
    {
      id: 24,
      cat: "Trabocchetti",
      q: "Come garantite che il codice sia davvero riproducibile da chi riceve lo zip?",
      a: "Ogni esperimento ha seed deterministici, split salvati senza leakage, orchestratore CLI unico (run_all.py con --phase e --skip-heavy), ambiente Python isolato e una suite automatica pytest di oltre 30 test che verifica dati, metriche, figure, report e slide.",
      kw: ["run_all.py", "seed deterministici", "suite pytest automatica"],
      pitfall: "Ricorda il nome esatto dell'orchestratore: run_all.py.",
    },
  ];

  const qaGrid = document.getElementById("qa-grid");
  const filterBtns = document.querySelectorAll("[data-qa-cat]");
  const randomBtn = document.getElementById("qa-random-btn");
  const timerEl = document.getElementById("qa-timer");
  const spotlight = document.getElementById("qa-spotlight");
  const spotlightBody = document.getElementById("qa-spotlight-body");

  let activeCat = "Tutte";
  let countdown = null;

  function makeQACardHTML(item) {
    const isKnown = state.qaKnown.includes(item.id);
    const isReview = state.qaReview.includes(item.id);
    return `
      <div class="bezel-inner">
        <span class="qa-badge">#${item.id} · ${item.cat}</span>
        <h3>${item.q}</h3>
        <details class="theory-details">
          <summary>Mostra risposta modello da 30L</summary>
          <div class="details-body">
            <p style="margin-top:0;color:var(--ink)">${item.a}</p>
            <div class="qa-keywords">
              ${item.kw.map((k) => `<span class="kw-pill">${k}</span>`).join("")}
            </div>
            <div class="qa-pitfall"><strong>Da evitare:</strong> ${item.pitfall}</div>
          </div>
        </details>
        <div class="qa-actions">
          <button type="button" class="btn-soft ${isKnown ? "teal" : ""}" data-qa-mark="known" data-qa-id="${item.id}">
            ${isKnown ? "Padroneggiata ✓" : "La so"}
          </button>
          <button type="button" class="btn-soft ${isReview ? "accent" : ""}" data-qa-mark="review" data-qa-id="${item.id}">
            ${isReview ? "Da ripassare !" : "Da ripassare"}
          </button>
        </div>
      </div>
    `;
  }

  function renderQA() {
    const filtered = activeCat === "Tutte" ? QA_BANK : QA_BANK.filter((x) => x.cat === activeCat);
    qaGrid.innerHTML = "";
    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "bezel-outer";
      card.innerHTML = makeQACardHTML(item);
      qaGrid.appendChild(card);
    });
  }

  function handleQAMark(e) {
    const btn = e.target.closest("[data-qa-mark]");
    if (!btn) return;
    const id = Number(btn.getAttribute("data-qa-id"));
    const mode = btn.getAttribute("data-qa-mark");
    if (mode === "known") {
      state.qaReview = state.qaReview.filter((x) => x !== id);
      if (state.qaKnown.includes(id)) state.qaKnown = state.qaKnown.filter((x) => x !== id);
      else state.qaKnown.push(id);
    } else {
      state.qaKnown = state.qaKnown.filter((x) => x !== id);
      if (state.qaReview.includes(id)) state.qaReview = state.qaReview.filter((x) => x !== id);
      else state.qaReview.push(id);
    }
    saveProgress();
    renderQA();
    if (spotlight.style.display !== "none" && spotlightBody.dataset.currentId) {
      const cur = QA_BANK.find((x) => x.id === Number(spotlightBody.dataset.currentId));
      if (cur) spotlightBody.innerHTML = makeQACardHTML(cur);
    }
  }

  qaGrid.addEventListener("click", handleQAMark);
  spotlightBody?.addEventListener("click", handleQAMark);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.getAttribute("data-qa-cat");
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderQA();
    });
  });

  randomBtn?.addEventListener("click", () => {
    const pool = activeCat === "Tutte" ? QA_BANK : QA_BANK.filter((x) => x.cat === activeCat);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    spotlight.style.display = "block";
    spotlightBody.dataset.currentId = String(pick.id);
    spotlightBody.innerHTML = makeQACardHTML(pick);

    if (countdown) clearInterval(countdown);
    let sec = 60;
    timerEl.textContent = "00:60";
    countdown = setInterval(() => {
      sec -= 1;
      timerEl.textContent = `00:${String(Math.max(0, sec)).padStart(2, "0")}`;
      if (sec <= 0) {
        clearInterval(countdown);
        countdown = null;
      }
    }, 1000);
  });

  renderQA();

  /* ------------------------------------------------------------------------
     5. Readiness Telemetry & Print
     ------------------------------------------------------------------------ */
  function updateReadinessUI() {
    const modCount = state.modules.length;
    const qaCount = state.qaKnown.length;
    const pct = Math.round(((modCount / 6) * 0.4 + (qaCount / 24) * 0.6) * 100);
    document.getElementById("stat-modules").textContent = `${modCount} / 6`;
    document.getElementById("stat-qa").textContent = `${qaCount} / 24`;
    document.getElementById("readiness-bar").style.width = `${pct}%`;
    document.getElementById("readiness-label").textContent =
      pct === 100 ? "100% — Pronto per il 30 e lode!" : `${pct}% completato — continua così`;
  }

  document.getElementById("print-btn")?.addEventListener("click", () => window.print());
  updateReadinessUI();
})();
