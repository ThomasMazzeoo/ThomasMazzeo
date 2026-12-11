/* ==========================================================================
   [LLM01] 3Blue1Brown / Manim-Style Core Engine & Theater Controller
   Shared by slides_corso/ and study/
   ========================================================================== */

(() => {
  "use strict";

  const STAGE_W = 900;
  const STAGE_H = 480;

  const C = {
    bg: "#080B12",
    bg2: "#101624",
    gridMinor: "rgba(88, 196, 221, 0.08)",
    gridMajor: "rgba(88, 196, 221, 0.19)",
    axis: "#C8D3E0",
    blue: "#58C4DD",
    gold: "#F0AC5F",
    yellow: "#F7D060",
    green: "#83C167",
    red: "#FC6255",
    purple: "#9A72AC",
    teal: "#5CD0B3",
    white: "#ECEFF4",
    muted: "#8C9AB0",
  };

  /* ------------------------------------------------------------------------
     Math & Formatting Helpers (zero NaN / zero -0.00)
     ------------------------------------------------------------------------ */
  function clamp(v, lo, hi) {
    if (!Number.isFinite(v)) return lo;
    return Math.max(lo, Math.min(hi, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smooth(t) {
    const x = clamp(t, 0, 1);
    return x * x * x * (x * (x * 6 - 15) + 10);
  }

  function subT(t, start, end) {
    if (end <= start) return t >= end ? 1 : 0;
    return smooth((t - start) / (end - start));
  }

  function fmt(n, d = 2) {
    if (!Number.isFinite(n)) return "0";
    const cleaned = Math.abs(n) < 10 ** -(d + 1) ? 0 : n;
    return cleaned.toFixed(d);
  }

  function signed(n, d = 2) {
    if (!Number.isFinite(n)) return "+0";
    const cleaned = Math.abs(n) < 10 ** -(d + 1) ? 0 : n;
    return `${cleaned >= 0 ? "+" : "−"}${Math.abs(cleaned).toFixed(d)}`;
  }

  function c(cls, txt) {
    return `<span class="c-${cls}">${txt}</span>`;
  }

  function frac(num, den) {
    return `<span class="m3-frac"><span class="m3-num">${num}</span><span class="m3-den">${den}</span></span>`;
  }

  const M = { clamp, lerp, smooth, subT, fmt, signed, c, frac };

  /* ------------------------------------------------------------------------
     Authentic Manim Canvas2D Primitives
     ------------------------------------------------------------------------ */
  function clearStage(ctx, W = STAGE_W, H = STAGE_H) {
    const grad = ctx.createRadialGradient(W * 0.5, H * 0.44, 20, W * 0.5, H * 0.5, W * 0.68);
    grad.addColorStop(0, C.bg2);
    grad.addColorStop(1, C.bg);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  function makePlane(W, H, cfg) {
    const xMin = cfg.xMin ?? -5;
    const xMax = cfg.xMax ?? 5;
    const yMin = cfg.yMin ?? -3;
    const yMax = cfg.yMax ?? 3;
    const padL = cfg.padL ?? 68;
    const padR = cfg.padR ?? 44;
    const padT = cfg.padT ?? 36;
    const padB = cfg.padB ?? 48;
    const plotW = Math.max(20, W - padL - padR);
    const plotH = Math.max(20, H - padT - padB);
    const spanX = Math.max(1e-6, xMax - xMin);
    const spanY = Math.max(1e-6, yMax - yMin);

    const toX = (x) => padL + ((x - xMin) / spanX) * plotW;
    const toY = (y) => H - padB - ((y - yMin) / spanY) * plotH;
    const toPt = (x, y) => [toX(x), toY(y)];

    return {
      xMin,
      xMax,
      yMin,
      yMax,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      toX,
      toY,
      toPt,
      pxPerX: plotW / spanX,
      pxPerY: plotH / spanY,
    };
  }

  function drawArrowHead(ctx, x1, y1, x2, y2, color, size = 10) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const s = Math.min(size, len * 0.45);
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - s * Math.cos(ang - 0.38), y2 - s * Math.sin(ang - 0.38));
    ctx.lineTo(x2 - s * Math.cos(ang + 0.38), y2 - s * Math.sin(ang + 0.38));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawNumberPlane(ctx, plane, opts = {}) {
    const alpha = clamp(opts.alpha ?? 1, 0, 1);
    if (alpha <= 0.01) return;
    const stepX = opts.stepX ?? 1;
    const stepY = opts.stepY ?? 1;
    const subDiv = opts.subDiv ?? 2;

    ctx.save();
    ctx.globalAlpha = alpha;

    // Minor grid
    if (subDiv > 1) {
      ctx.strokeStyle = C.gridMinor;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      const sx = stepX / subDiv;
      for (let x = Math.ceil(plane.xMin / sx) * sx; x <= plane.xMax + 1e-6; x += sx) {
        const px = plane.toX(x);
        ctx.moveTo(px, plane.padT);
        ctx.lineTo(px, plane.padT + plane.plotH);
      }
      const sy = stepY / subDiv;
      for (let y = Math.ceil(plane.yMin / sy) * sy; y <= plane.yMax + 1e-6; y += sy) {
        const py = plane.toY(y);
        ctx.moveTo(plane.padL, py);
        ctx.lineTo(plane.padL + plane.plotW, py);
      }
      ctx.stroke();
    }

    // Major grid
    ctx.strokeStyle = C.gridMajor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.ceil(plane.xMin / stepX) * stepX; x <= plane.xMax + 1e-6; x += stepX) {
      const px = plane.toX(x);
      ctx.moveTo(px, plane.padT);
      ctx.lineTo(px, plane.padT + plane.plotH);
    }
    for (let y = Math.ceil(plane.yMin / stepY) * stepY; y <= plane.yMax + 1e-6; y += stepY) {
      const py = plane.toY(y);
      ctx.moveTo(plane.padL, py);
      ctx.lineTo(plane.padL + plane.plotW, py);
    }
    ctx.stroke();

    // Axes (clamp to plot edges if 0 is outside range)
    const axY = clamp(plane.toY(0), plane.padT, plane.padT + plane.plotH);
    const axX = clamp(plane.toX(0), plane.padL, plane.padL + plane.plotW);

    ctx.strokeStyle = C.axis;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(plane.padL - 8, axY);
    ctx.lineTo(plane.padL + plane.plotW + 10, axY);
    ctx.moveTo(axX, plane.padT + plane.plotH + 8);
    ctx.lineTo(axX, plane.padT - 10);
    ctx.stroke();

    drawArrowHead(ctx, plane.padL, axY, plane.padL + plane.plotW + 12, axY, C.axis, 8);
    drawArrowHead(ctx, axX, plane.padT + plane.plotH, axX, plane.padT - 12, C.axis, 8);

    // Tick numbers
    if (opts.ticks !== false) {
      ctx.fillStyle = C.muted;
      ctx.font = "500 11px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let x = Math.ceil(plane.xMin / stepX) * stepX; x <= plane.xMax + 1e-6; x += stepX) {
        if (Math.abs(x) < 1e-6 && plane.yMin < 0 && plane.yMax > 0) continue;
        const lbl = Number.isInteger(x) ? String(x) : fmt(x, 1);
        ctx.fillText(lbl, plane.toX(x), axY + 6);
      }
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let y = Math.ceil(plane.yMin / stepY) * stepY; y <= plane.yMax + 1e-6; y += stepY) {
        if (Math.abs(y) < 1e-6 && plane.xMin < 0 && plane.xMax > 0) continue;
        const lbl = Number.isInteger(y) ? String(y) : fmt(y, 1);
        ctx.fillText(lbl, axX - 7, plane.toY(y));
      }
    }

    if (opts.xLabel) {
      drawLabel(ctx, opts.xLabel, plane.padL + plane.plotW + 14, axY - 12, C.axis, {
        math: true,
        size: 15,
        align: "left",
      });
    }
    if (opts.yLabel) {
      drawLabel(ctx, opts.yLabel, axX + 12, plane.padT - 10, C.axis, {
        math: true,
        size: 15,
        align: "left",
      });
    }

    ctx.restore();
  }

  function drawLabel(ctx, text, x, y, color = C.white, opts = {}) {
    const alpha = clamp(opts.alpha ?? 1, 0, 1);
    if (alpha <= 0.01) return;
    const size = opts.size ?? 14;
    const font = opts.math
      ? `italic 600 ${size}px 'STIX Two Text', Georgia, serif`
      : opts.mono
      ? `600 ${size}px 'JetBrains Mono', monospace`
      : `600 ${size}px 'Plus Jakarta Sans', sans-serif`;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = font;
    ctx.textAlign = opts.align ?? "center";
    ctx.textBaseline = opts.baseline ?? "middle";

    if (opts.bg !== false) {
      const m = ctx.measureText(text);
      const pw = m.width + 10;
      const ph = size + 6;
      let bx = x - pw * 0.5;
      if (ctx.textAlign === "left") bx = x - 5;
      else if (ctx.textAlign === "right") bx = x - pw + 5;
      let by = y - ph * 0.5;
      if (ctx.textBaseline === "top") by = y - 3;
      else if (ctx.textBaseline === "bottom") by = y - ph + 3;
      ctx.fillStyle = opts.bgColor ?? "rgba(8, 11, 18, 0.82)";
      ctx.beginPath();
      ctx.roundRect(bx, by, pw, ph, 5);
      ctx.fill();
    }

    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, t = 1, opts = {}) {
    const prog = clamp(t, 0, 1);
    if (prog <= 0.005) return;
    const cx = lerp(x1, x2, prog);
    const cy = lerp(y1, y2, prog);
    if (Math.hypot(cx - x1, cy - y1) < 1.5) return;

    ctx.save();
    if (opts.alpha != null) ctx.globalAlpha = clamp(opts.alpha, 0, 1);
    if (opts.dash) ctx.setLineDash(opts.dash);
    ctx.strokeStyle = color;
    ctx.lineWidth = opts.lineWidth ?? 3;
    ctx.lineCap = "round";
    if (opts.glow !== false) {
      ctx.shadowColor = color;
      ctx.shadowBlur = opts.shadowBlur ?? 10;
    }
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;
    drawArrowHead(ctx, x1, y1, cx, cy, color, opts.headSize ?? 11);

    if (opts.label && prog > 0.45) {
      const la = smooth((prog - 0.45) / 0.55) * (opts.alpha ?? 1);
      drawLabel(
        ctx,
        opts.label,
        cx + (opts.labelDx ?? 10),
        cy + (opts.labelDy ?? -12),
        color,
        { alpha: la, math: opts.math ?? true, mono: opts.mono, size: opts.labelSize ?? 15, align: opts.labelAlign ?? "left" }
      );
    }
    ctx.restore();
  }

  function drawSegment(ctx, x1, y1, x2, y2, color, t = 1, opts = {}) {
    const prog = clamp(t, 0, 1);
    if (prog <= 0.005) return;
    const cx = lerp(x1, x2, prog);
    const cy = lerp(y1, y2, prog);

    ctx.save();
    if (opts.alpha != null) ctx.globalAlpha = clamp(opts.alpha, 0, 1);
    if (opts.dash) ctx.setLineDash(opts.dash);
    ctx.strokeStyle = color;
    ctx.lineWidth = opts.lineWidth ?? 2;
    ctx.lineCap = "round";
    if (opts.glow) {
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
    }
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.restore();
  }

  function drawCurve(ctx, plane, fn, x0, x1, color, t = 1, opts = {}) {
    const prog = clamp(t, 0, 1);
    if (prog <= 0.005) return;
    const endX = lerp(x0, x1, prog);
    const steps = opts.steps ?? 120;
    const n = Math.max(2, Math.ceil(steps * prog));

    ctx.save();
    if (opts.alpha != null) ctx.globalAlpha = clamp(opts.alpha, 0, 1);
    if (opts.dash) ctx.setLineDash(opts.dash);
    ctx.strokeStyle = color;
    ctx.lineWidth = opts.lineWidth ?? 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (opts.glow !== false) {
      ctx.shadowColor = color;
      ctx.shadowBlur = 9;
    }

    ctx.beginPath();
    let started = false;
    let tipX = 0;
    let tipY = 0;
    for (let i = 0; i <= n; i++) {
      const x = lerp(x0, endX, i / n);
      const y = fn(x);
      if (!Number.isFinite(y)) {
        started = false;
        continue;
      }
      const px = plane.toX(x);
      const py = clamp(plane.toY(y), plane.padT - 12, plane.padT + plane.plotH + 12);
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
      tipX = px;
      tipY = py;
    }
    ctx.stroke();
    ctx.setLineDash([]);

    if (prog > 0.02 && prog < 0.99 && started) {
      ctx.fillStyle = C.white;
      ctx.beginPath();
      ctx.arc(tipX, tipY, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawDot(ctx, x, y, color, r = 6, opts = {}) {
    const alpha = clamp(opts.alpha ?? 1, 0, 1);
    if (alpha <= 0.01 || !Number.isFinite(x) || !Number.isFinite(y)) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (opts.halo) {
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha * 0.22;
      ctx.beginPath();
      ctx.arc(x, y, r * 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = alpha;
    }
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = C.bg;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  function drawSquareOnVertical(ctx, x, y1, y2, color, t = 1, side = 1, label = "") {
    const prog = clamp(t, 0, 1);
    if (prog <= 0.01) return;
    const h = Math.abs(y2 - y1);
    if (h < 1) return;
    const top = Math.min(y1, y2);
    const w = h * prog;
    const sx = side >= 0 ? x : x - w;

    ctx.save();
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.24 * prog;
    ctx.fillRect(sx, top, w, h);
    ctx.globalAlpha = 0.9 * prog;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(sx, top, w, h);
    ctx.restore();

    if (label && prog > 0.65 && h > 16) {
      drawLabel(ctx, label, sx + w * 0.5, top + h * 0.5, color, {
        alpha: smooth((prog - 0.65) / 0.35),
        mono: true,
        size: 11,
      });
    }
  }

  function drawSquare(ctx, x, y, size, color, t = 1, label = "") {
    const prog = clamp(t, 0, 1);
    if (prog <= 0.01 || size < 1) return;
    const s = size * prog;
    ctx.save();
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.24 * prog;
    ctx.fillRect(x, y, s, s);
    ctx.globalAlpha = 0.92 * prog;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(x, y, s, s);
    ctx.restore();

    if (label && prog > 0.6 && s > 22) {
      drawLabel(ctx, label, x + s * 0.5, y + s * 0.5, color, {
        alpha: smooth((prog - 0.6) / 0.4),
        mono: true,
        size: 11,
      });
    }
  }

  function drawArcAngle(ctx, cx, cy, r, a0, a1, color, label, t = 1) {
    const prog = clamp(t, 0, 1);
    if (prog <= 0.01) return;
    const curEnd = lerp(a0, a1, prog);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a0, curEnd, a1 < a0);
    ctx.stroke();
    ctx.restore();

    if (label && prog > 0.4) {
      const mid = (a0 + curEnd) * 0.5;
      drawLabel(ctx, label, cx + Math.cos(mid) * (r + 18), cy + Math.sin(mid) * (r + 18), color, {
        alpha: smooth((prog - 0.4) / 0.6),
        math: true,
        size: 14,
      });
    }
  }

  function drawRightAngle(ctx, px, py, ux, uy, size = 10, color = C.muted, alpha = 1) {
    if (alpha <= 0.01) return;
    const vx = -uy;
    const vy = ux;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px + ux * size, py + uy * size);
    ctx.lineTo(px + (ux + vx) * size, py + (uy + vy) * size);
    ctx.lineTo(px + vx * size, py + vy * size);
    ctx.stroke();
    ctx.restore();
  }

  function drawBar(ctx, x, y, w, h, color, t = 1, opts = {}) {
    const prog = clamp(t, 0, 1);
    if (prog <= 0.01) return;
    const curW = opts.horizontal ? w * prog : w;
    const curH = opts.horizontal ? h : h * prog;
    const curY = opts.horizontal ? y : y + (h - curH);

    ctx.save();
    ctx.fillStyle = color;
    ctx.globalAlpha = opts.alpha ?? 0.85;
    ctx.beginPath();
    ctx.roundRect(x, curY, Math.max(1, curW), Math.max(1, curH), opts.radius ?? 6);
    ctx.fill();
    if (opts.border !== false) {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawMatrix(ctx, x, y, rows, cols, cellW, cellH, cells, opts = {}) {
    const totalW = cols * cellW;
    const totalH = rows * cellH;
    const reveal = clamp(opts.reveal ?? 1, 0, 1);

    ctx.save();
    // Cells
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const idx = r * cols + col;
        const cell = cells[idx];
        if (!cell) continue;
        const cellDelay = (idx / Math.max(1, rows * cols)) * 0.65;
        const ca = clamp((reveal - cellDelay) / 0.35, 0, 1);
        if (ca <= 0.01) continue;

        const cx = x + col * cellW;
        const cy = y + r * cellH;
        ctx.globalAlpha = ca;
        ctx.fillStyle = cell.bg || "rgba(255,255,255,0.05)";
        ctx.beginPath();
        ctx.roundRect(cx + 2, cy + 2, cellW - 4, cellH - 4, 6);
        ctx.fill();

        if (cell.border) {
          ctx.strokeStyle = cell.border;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        ctx.fillStyle = cell.fg || C.white;
        ctx.font = `600 ${opts.fontSize ?? 12}px 'JetBrains Mono', monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(cell.text ?? "", cx + cellW * 0.5, cy + cellH * 0.5);
      }
    }

    // Manim square brackets [ ... ]
    if (opts.brackets !== false) {
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = opts.bracketColor ?? C.axis;
      ctx.lineWidth = 2.2;
      const bw = 9;
      ctx.beginPath();
      // Left bracket
      ctx.moveTo(x - 2 + bw, y - 4);
      ctx.lineTo(x - 6, y - 4);
      ctx.lineTo(x - 6, y + totalH + 4);
      ctx.lineTo(x - 2 + bw, y + totalH + 4);
      // Right bracket
      ctx.moveTo(x + totalW + 2 - bw, y - 4);
      ctx.lineTo(x + totalW + 6, y - 4);
      ctx.lineTo(x + totalW + 6, y + totalH + 4);
      ctx.lineTo(x + totalW + 2 - bw, y + totalH + 4);
      ctx.stroke();
    }
    ctx.restore();
  }

  const G = {
    STAGE_W,
    STAGE_H,
    clearStage,
    makePlane,
    drawNumberPlane,
    drawArrow,
    drawArrowHead,
    drawSegment,
    drawCurve,
    drawDot,
    drawLabel,
    drawSquareOnVertical,
    drawSquare,
    drawArcAngle,
    drawRightAngle,
    drawBar,
    drawMatrix,
  };

  /* ------------------------------------------------------------------------
     Scene Registry
     ------------------------------------------------------------------------ */
  const REGISTRY = new Map();

  function register(id, factoryFn) {
    REGISTRY.set(id, factoryFn);
  }

  function has(id) {
    return REGISTRY.has(id);
  }

  function listIds() {
    return Array.from(REGISTRY.keys());
  }

  /* ------------------------------------------------------------------------
     Native <dialog> Theater & Playback Controller
     ------------------------------------------------------------------------ */
  const reducedMotionQuery =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };

  let ui = null;
  let state = {
    scene: null,
    stepIdx: 0,
    t: 0,
    isPlaying: false,
    speed: 1,
    rafId: 0,
    holdTimer: 0,
    lastTs: 0,
  };

  function isReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function stopTimers() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    if (state.holdTimer) {
      clearTimeout(state.holdTimer);
      state.holdTimer = 0;
    }
    state.lastTs = 0;
  }

  function ensureDialog() {
    if (ui) return ui;

    const dialog = document.createElement("dialog");
    dialog.id = "m3b1b-dialog";
    dialog.className = "m3b1b-dialog";
    dialog.setAttribute("closedby", "any");
    dialog.setAttribute("aria-labelledby", "m3b1b-title");
    dialog.innerHTML = `
      <header class="m3-topbar">
        <span class="m3-badge">3B1B · PASSO-PASSO</span>
        <h1 id="m3b1b-title" class="m3-title">Simulazione Matematica</h1>
        <span id="m3b1b-params" class="m3-params-pill"></span>
        <button type="button" id="m3b1b-close" class="m3-close-btn">Chiudi (Esc)</button>
      </header>
      <div class="m3-stage">
        <div class="m3-canvas-wrap">
          <canvas id="m3b1b-canvas" class="m3-canvas" width="900" height="480"></canvas>
        </div>
      </div>
      <section class="m3-math-panel" aria-live="polite">
        <div class="m3-step-meta">
          <span id="m3b1b-step-kicker" class="m3-step-kicker">Passo 1 / 5</span>
          <div class="m3-step-progress-track" aria-hidden="true">
            <div id="m3b1b-progress-fill" class="m3-step-progress-fill"></div>
          </div>
        </div>
        <div id="m3b1b-formula" class="m3-formula"></div>
        <p id="m3b1b-caption" class="m3-caption"></p>
      </section>
      <footer class="m3-controls">
        <div id="m3b1b-pills" class="m3-step-pills" role="group" aria-label="Passi del calcolo"></div>
        <div class="m3-transport">
          <button type="button" id="m3b1b-prev" class="m3-btn">&larr; Passo</button>
          <button type="button" id="m3b1b-play" class="m3-btn primary">Pausa</button>
          <button type="button" id="m3b1b-next" class="m3-btn">Passo &rarr;</button>
          <button type="button" id="m3b1b-replay" class="m3-btn" title="Ripeti passo corrente (R)">&#8634; Ripeti</button>
          <button type="button" id="m3b1b-speed" class="m3-btn" title="Velocità animazione">1&times;</button>
        </div>
      </footer>
    `;

    document.body.appendChild(dialog);

    const canvas = dialog.querySelector("#m3b1b-canvas");
    const ctx = canvas.getContext("2d");

    ui = {
      dialog,
      canvas,
      ctx,
      title: dialog.querySelector("#m3b1b-title"),
      paramsPill: dialog.querySelector("#m3b1b-params"),
      closeBtn: dialog.querySelector("#m3b1b-close"),
      stepKicker: dialog.querySelector("#m3b1b-step-kicker"),
      progressFill: dialog.querySelector("#m3b1b-progress-fill"),
      formula: dialog.querySelector("#m3b1b-formula"),
      caption: dialog.querySelector("#m3b1b-caption"),
      pills: dialog.querySelector("#m3b1b-pills"),
      btnPrev: dialog.querySelector("#m3b1b-prev"),
      btnPlay: dialog.querySelector("#m3b1b-play"),
      btnNext: dialog.querySelector("#m3b1b-next"),
      btnReplay: dialog.querySelector("#m3b1b-replay"),
      btnSpeed: dialog.querySelector("#m3b1b-speed"),
    };

    // Safari fallback for closedby="any" (modern-web-guidance light-dismiss-a-dialog)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      });
    }

    ui.closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => {
      stopTimers();
      state.isPlaying = false;
      dialog.returnValue = "";
    });

    ui.btnPrev.addEventListener("click", () => {
      setPlaying(false);
      goToStep(state.stepIdx - 1, true);
    });
    ui.btnNext.addEventListener("click", () => {
      setPlaying(false);
      goToStep(state.stepIdx + 1, true);
    });
    ui.btnReplay.addEventListener("click", () => {
      goToStep(state.stepIdx, true);
    });
    ui.btnPlay.addEventListener("click", () => {
      if (state.isPlaying) {
        setPlaying(false);
      } else {
        if (state.stepIdx >= state.scene.steps.length - 1 && state.t >= 0.99) {
          goToStep(0, true);
        } else if (state.t >= 0.99) {
          goToStep(state.stepIdx + 1, true);
        }
        setPlaying(true);
      }
    });
    ui.btnSpeed.addEventListener("click", () => {
      const order = [1, 1.5, 0.75];
      const next = order[(order.indexOf(state.speed) + 1) % order.length];
      state.speed = next;
      ui.btnSpeed.textContent = `${next}×`;
    });

    document.addEventListener("keydown", (e) => {
      if (!ui || !ui.dialog.open) return;
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setPlaying(false);
        goToStep(state.stepIdx + 1, true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPlaying(false);
        goToStep(state.stepIdx - 1, true);
      } else if (e.key === " ") {
        e.preventDefault();
        ui.btnPlay.click();
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        ui.btnReplay.click();
      }
    });

    return ui;
  }

  function syncCanvasResolution() {
    if (!ui) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(STAGE_W * dpr);
    const targetH = Math.round(STAGE_H * dpr);
    if (ui.canvas.width !== targetW || ui.canvas.height !== targetH) {
      ui.canvas.width = targetW;
      ui.canvas.height = targetH;
    }
    ui.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderCurrentFrame() {
    if (!ui || !state.scene) return;
    syncCanvasResolution();
    clearStage(ui.ctx, STAGE_W, STAGE_H);
    const step = state.scene.steps[state.stepIdx];
    if (step && typeof step.draw === "function") {
      step.draw(ui.ctx, clamp(state.t, 0, 1), STAGE_W, STAGE_H, { C, M, G });
    }
    ui.progressFill.style.width = `${(clamp(state.t, 0, 1) * 100).toFixed(1)}%`;
  }

  function setPlaying(flag) {
    state.isPlaying = Boolean(flag);
    if (ui) {
      ui.btnPlay.textContent = state.isPlaying ? "Pausa" : "Play Tutto";
    }
    if (!state.isPlaying) {
      if (state.holdTimer) {
        clearTimeout(state.holdTimer);
        state.holdTimer = 0;
      }
      return;
    }
    if (isReducedMotion()) {
      scheduleReducedAutoAdvance();
    } else if (!state.rafId) {
      state.lastTs = 0;
      state.rafId = requestAnimationFrame(tick);
    }
  }

  function scheduleReducedAutoAdvance() {
    if (!state.isPlaying || !state.scene) return;
    clearTimeout(state.holdTimer);
    if (state.stepIdx >= state.scene.steps.length - 1) {
      setPlaying(false);
      return;
    }
    state.holdTimer = setTimeout(() => {
      if (!state.isPlaying || !ui?.dialog.open) return;
      goToStep(state.stepIdx + 1, false);
      scheduleReducedAutoAdvance();
    }, Math.round(2800 / state.speed));
  }

  function tick(ts) {
    if (!ui || !ui.dialog.open || !state.scene) {
      state.rafId = 0;
      return;
    }
    if (!state.lastTs) state.lastTs = ts;
    const dt = Math.min(64, Math.max(4, ts - state.lastTs));
    state.lastTs = ts;

    const step = state.scene.steps[state.stepIdx];
    const dur = (step?.duration ?? 2100) / state.speed;

    if (state.t < 1) {
      state.t = Math.min(1, state.t + dt / dur);
      renderCurrentFrame();
      if (state.t < 1) {
        state.rafId = requestAnimationFrame(tick);
        return;
      }
    }

    state.rafId = 0;
    if (state.isPlaying) {
      if (state.stepIdx < state.scene.steps.length - 1) {
        clearTimeout(state.holdTimer);
        state.holdTimer = setTimeout(() => {
          if (!state.isPlaying || !ui?.dialog.open) return;
          goToStep(state.stepIdx + 1, true);
        }, Math.round(1350 / state.speed));
      } else {
        setPlaying(false);
      }
    }
  }

  function goToStep(idx, animate) {
    if (!state.scene || !ui) return;
    stopTimers();
    const n = state.scene.steps.length;
    state.stepIdx = clamp(idx, 0, n - 1);
    const step = state.scene.steps[state.stepIdx];

    ui.stepKicker.textContent = `Passo ${state.stepIdx + 1} / ${n} · ${step.title}`;
    ui.formula.innerHTML = step.formula;
    ui.caption.innerHTML = step.caption;

    ui.btnPrev.disabled = state.stepIdx === 0;
    ui.btnNext.disabled = state.stepIdx === n - 1;

    Array.from(ui.pills.children).forEach((btn, i) => {
      btn.classList.toggle("is-active", i === state.stepIdx);
    });

    if (isReducedMotion() || !animate) {
      state.t = 1;
      renderCurrentFrame();
      if (state.isPlaying && isReducedMotion()) scheduleReducedAutoAdvance();
    } else {
      state.t = 0;
      renderCurrentFrame();
      state.lastTs = 0;
      state.rafId = requestAnimationFrame(tick);
    }
  }

  function open(sceneId, params = {}) {
    const factory = REGISTRY.get(sceneId);
    if (!factory) {
      console.warn("[Manim3B1B] Scena non registrata:", sceneId);
      return;
    }
    const d = ensureDialog();
    stopTimers();

    const scene = factory(params);
    state.scene = scene;
    d.title.textContent = scene.title;
    d.paramsPill.textContent = scene.paramsSummary || "";
    d.paramsPill.style.display = scene.paramsSummary ? "" : "none";

    d.pills.innerHTML = "";
    scene.steps.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "m3-pill";
      b.textContent = String(i + 1);
      b.title = s.title;
      b.addEventListener("click", () => {
        setPlaying(false);
        goToStep(i, true);
      });
      d.pills.appendChild(b);
    });

    if (!d.dialog.open) {
      d.dialog.showModal();
    }
    state.isPlaying = true;
    d.btnPlay.textContent = "Pausa";
    goToStep(0, true);
  }

  function attachButton(container, sceneId, getParams, label = "Passo-Passo 3B1B") {
    if (!container || !has(sceneId)) return null;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "m3b1b-launch-btn";
    btn.innerHTML = `
      <svg class="m3b1b-iris" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="#58C4DD" stroke-width="1.8"/>
        <path d="M10 8.5L16.5 12L10 15.5V8.5Z" fill="#F0AC5F"/>
      </svg>
      <span>${label}</span>
    `;
    btn.addEventListener("click", () => {
      const params = typeof getParams === "function" ? getParams() : getParams || {};
      open(sceneId, params);
    });
    container.appendChild(btn);
    return btn;
  }

  window.Manim3B1B = {
    C,
    M,
    G,
    register,
    has,
    listIds,
    open,
    attachButton,
  };
})();
