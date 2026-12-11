/* ==========================================================================
   [LLM01] 25 3Blue1Brown / Manim Step-by-Step Mathematical Scenes
   ========================================================================== */

(() => {
  "use strict";

  const B = window.Manim3B1B;
  if (!B) return;
  const { C, M, G } = B;
  const { clamp, lerp, subT, fmt, signed, c, frac } = M;

  /* ========================================================================
     1. DOT PRODUCT (Slide 5)
     ======================================================================== */
  B.register("dot_product", (p) => {
    const w1 = Number(p.w1 ?? 4), w2 = Number(p.w2 ?? 1);
    const x1 = Number(p.x1 ?? 2), x2 = Number(p.x2 ?? 3);
    const p1 = w1 * x1, p2 = w2 * x2, dot = p1 + p2;
    const nw = Math.hypot(w1, w2), nx = Math.hypot(x1, x2);
    const cosT = nw > 1e-6 && nx > 1e-6 ? clamp(dot / (nw * nx), -1, 1) : 0;
    const thetaDeg = (Math.acos(cosT) * 180) / Math.PI;
    const scaleProj = nw > 1e-6 ? dot / (nw * nw) : 0;
    const px = scaleProj * w1, py = scaleProj * w2;
    const maxR = Math.max(5.5, Math.abs(w1) + 1, Math.abs(w2) + 1, Math.abs(x1) + 1, Math.abs(x2) + 1, Math.abs(px) + 1, Math.abs(py) + 1);

    const basePlane = (ctx, W, H, a = 1) => {
      const pl = G.makePlane(W, H, { xMin: -maxR, xMax: maxR, yMin: -maxR * 0.65, yMax: maxR * 0.65, padL: 64, padR: 48, padT: 32, padB: 40 });
      G.drawNumberPlane(ctx, pl, { alpha: a, stepX: maxR > 8 ? 2 : 1, stepY: maxR > 8 ? 2 : 1, xLabel: "x₁", yLabel: "x₂" });
      return pl;
    };

    return {
      title: "Prodotto Scalare: Algebra & Proiezione Ortogonale",
      paramsSummary: `w=[${w1}, ${w2}] · x=[${x1}, ${x2}]`,
      steps: [
        {
          title: "I due vettori sul piano cartesiano",
          formula: `${c("blue", `w = [${w1}, ${w2}]`)} &nbsp;&nbsp;|&nbsp;&nbsp; ${c("gold", `x = [${x1}, ${x2}]`)}`,
          caption: "Ogni vettore parte dall'origine (0, 0). Immagina <b>w</b> come i pesi del modello e <b>x</b> come le feature del tweet.",
          draw(ctx, t, W, H) {
            const pl = basePlane(ctx, W, H, subT(t, 0, 0.35));
            const [ox, oy] = pl.toPt(0, 0);
            G.drawArrow(ctx, ox, oy, ...pl.toPt(w1, w2), C.blue, subT(t, 0.25, 0.72), { label: `w[${w1},${w2}]` });
            G.drawArrow(ctx, ox, oy, ...pl.toPt(x1, x2), C.gold, subT(t, 0.45, 0.95), { label: `x[${x1},${x2}]` });
          },
        },
        {
          title: "Scomposizione lungo gli assi",
          formula: `${c("blue", `w₁=${w1}`)}, ${c("gold", `x₁=${x1}`)} &nbsp;&nbsp;|&nbsp;&nbsp; ${c("blue", `w₂=${w2}`)}, ${c("gold", `x₂=${x2}`)}`,
          caption: "Proiettiamo entrambi i vettori sugli assi coordinati per isolare le componenti orizzontali e verticali.",
          draw(ctx, t, W, H) {
            const pl = basePlane(ctx, W, H);
            const [ox, oy] = pl.toPt(0, 0);
            const [wx, wy] = pl.toPt(w1, w2);
            const [xx, xy] = pl.toPt(x1, x2);
            G.drawArrow(ctx, ox, oy, wx, wy, C.blue, 1, { label: "w" });
            G.drawArrow(ctx, ox, oy, xx, xy, C.gold, 1, { label: "x" });
            const st = subT(t, 0.1, 0.8);
            G.drawSegment(ctx, wx, wy, wx, oy, C.blue, st, { dash: [4, 4], alpha: 0.7 });
            G.drawSegment(ctx, wx, wy, ox, wy, C.blue, st, { dash: [4, 4], alpha: 0.7 });
            G.drawSegment(ctx, xx, xy, xx, oy, C.gold, st, { dash: [4, 4], alpha: 0.7 });
            G.drawSegment(ctx, xx, xy, ox, xy, C.gold, st, { dash: [4, 4], alpha: 0.7 });
            if (t > 0.6) {
              const a = subT(t, 0.6, 1);
              G.drawDot(ctx, wx, oy, C.blue, 4, { alpha: a });
              G.drawDot(ctx, xx, oy, C.gold, 4, { alpha: a });
            }
          },
        },
        {
          title: "Prodotti parziali asse per asse",
          formula: `(${c("blue", w1)} &times; ${c("gold", x1)}) + (${c("blue", w2)} &times; ${c("gold", x2)}) = ${c("green", signed(p1, 0))} + ${c("green", signed(p2, 0))} = ${c("yellow", `<b>${dot}</b>`)}`,
          caption: "Moltiplichiamo le componenti omologhe e sommiamo i contributi: se entrambi hanno lo stesso segno spingono verso un punteggio positivo.",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: -maxR, xMax: maxR, yMin: -maxR * 0.65, yMax: maxR * 0.65, padL: 54, padR: 300, padT: 32, padB: 40 });
            G.drawNumberPlane(ctx, pl, { stepX: maxR > 8 ? 2 : 1, stepY: maxR > 8 ? 2 : 1 });
            const [ox, oy] = pl.toPt(0, 0);
            G.drawArrow(ctx, ox, oy, ...pl.toPt(w1, w2), C.blue, 1, { label: "w" });
            G.drawArrow(ctx, ox, oy, ...pl.toPt(x1, x2), C.gold, 1, { label: "x" });

            const bx = 640;
            const maxAbs = Math.max(1, Math.abs(p1), Math.abs(p2), Math.abs(dot));
            const items = [
              ["w₁·x₁", p1, subT(t, 0.05, 0.45), p1 >= 0 ? C.green : C.red],
              ["w₂·x₂", p2, subT(t, 0.35, 0.75), p2 >= 0 ? C.green : C.red],
              ["w · x", dot, subT(t, 0.65, 1.0), C.yellow],
            ];
            items.forEach(([lbl, val, prog, col], i) => {
              const y = 110 + i * 95;
              G.drawLabel(ctx, `${lbl} = ${val}`, bx + 95, y - 16, col, { mono: true, size: 14 });
              const wBar = Math.max(8, (Math.abs(val) / maxAbs) * 180);
              G.drawBar(ctx, bx, y, wBar, 24, col, prog, { horizontal: true });
            });
          },
        },
        {
          title: "Proiezione ortogonale geometrica (Intuizione 3B1B)",
          formula: `proj<sub>w</sub>(x) &middot; ||w|| = ${c("teal", fmt(nw > 1e-6 ? dot / nw : 0, 2))} &times; ${c("blue", fmt(nw, 2))} = ${c("yellow", fmt(dot, 2))}`,
          caption: "Nel cuore geometrico del prodotto scalare, proiettiamo <b>x</b> perpendicolarmente sulla retta di <b>w</b>: il segno dipende dall'angolo &theta;.",
          draw(ctx, t, W, H) {
            const pl = basePlane(ctx, W, H);
            const [ox, oy] = pl.toPt(0, 0);
            const [wx, wy] = pl.toPt(w1, w2);
            const [xx, xy] = pl.toPt(x1, x2);
            if (nw > 1e-6) {
              const ux = w1 / nw, uy = w2 / nw;
              const ext = maxR * 1.15;
              G.drawSegment(ctx, ...pl.toPt(-ux * ext, -uy * ext), ...pl.toPt(ux * ext, uy * ext), C.blue, 1, { dash: [5, 5], alpha: 0.35 });
            }
            G.drawArrow(ctx, ox, oy, wx, wy, C.blue, 1, { label: "w" });
            G.drawArrow(ctx, ox, oy, xx, xy, C.gold, 1, { label: "x" });

            if (nw > 1e-6) {
              const [ppx, ppy] = pl.toPt(px, py);
              G.drawSegment(ctx, xx, xy, ppx, ppy, C.muted, subT(t, 0.1, 0.55), { dash: [4, 4] });
              G.drawArrow(ctx, ox, oy, ppx, ppy, C.teal, subT(t, 0.35, 0.85), { label: "proj", lineWidth: 4 });
              if (t > 0.55 && Math.hypot(xx - ppx, xy - ppy) > 6) {
                const vx = (ox - ppx) / Math.max(1, Math.hypot(ox - ppx, oy - ppy));
                const vy = (oy - ppy) / Math.max(1, Math.hypot(ox - ppx, oy - ppy));
                G.drawRightAngle(ctx, ppx, ppy, vx, vy, 10, C.white, subT(t, 0.55, 0.9));
              }
              if (nx > 1e-6) {
                const aW = Math.atan2(wy - oy, wx - ox);
                const aX = Math.atan2(xy - oy, xx - ox);
                let diff = aX - aW;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                G.drawArcAngle(ctx, ox, oy, 34, aW, aW + diff, C.yellow, `θ=${fmt(thetaDeg, 0)}°`, subT(t, 0.5, 1));
              }
            }
          },
        },
        {
          title: "Dualità Algebra = Geometria",
          formula: `${c("blue", "w")} &middot; ${c("gold", "x")} = ||w|| ||x|| cos(&theta;) = ${c("blue", fmt(nw, 2))} &times; ${c("gold", fmt(nx, 2))} &times; ${c("teal", fmt(cosT, 3))} = ${c("yellow", `<b>${fmt(dot, 2)}</b>`)}`,
          caption: "Ecco perché il prodotto scalare è ovunque in IA: misura contemporaneamente la somma pesata delle feature e l'allineamento direzionale!",
          draw(ctx, t, W, H) {
            const pl = basePlane(ctx, W, H);
            const [ox, oy] = pl.toPt(0, 0);
            G.drawArrow(ctx, ox, oy, ...pl.toPt(w1, w2), C.blue, 1, { label: `||w||=${fmt(nw, 2)}` });
            G.drawArrow(ctx, ox, oy, ...pl.toPt(x1, x2), C.gold, 1, { label: `||x||=${fmt(nx, 2)}` });
            if (nw > 1e-6) {
              const [ppx, ppy] = pl.toPt(px, py);
              G.drawArrow(ctx, ox, oy, ppx, ppy, C.teal, 1, { lineWidth: 4 });
            }
            G.drawLabel(ctx, `w · x = ${dot}  (θ = ${fmt(thetaDeg, 1)}°)`, W * 0.5, 28, C.yellow, { mono: true, size: 16, alpha: subT(t, 0, 0.6) });
          },
        },
      ],
    };
  });

  /* ========================================================================
     2. Z-SCORE STANDARDIZATION (Slide 6)
     ======================================================================== */
  B.register("zscore", (p) => {
    const vals = (p.vals || [10, 20, 30]).map(Number);
    const n = vals.length || 3;
    const mu = vals.reduce((a, b) => a + b, 0) / n;
    const diffs = vals.map((v) => v - mu);
    const sqs = diffs.map((d) => d * d);
    const variance = sqs.reduce((a, b) => a + b, 0) / n;
    const sigma = Math.sqrt(variance);
    const zs = vals.map((v) => (sigma > 1e-6 ? (v - mu) / sigma : 0));
    const minV = Math.min(...vals, 0);
    const maxV = Math.max(...vals, 100);

    return {
      title: "Standardizzazione Z-Score: Centro & Scala Geometrica",
      paramsSummary: `x = [${vals.join(", ")}]`,
      steps: [
        {
          title: "I dati grezzi sulla retta reale",
          formula: `${c("blue", `x₁=${vals[0]}`)}, &nbsp;${c("gold", `x₂=${vals[1]}`)}, &nbsp;${c("teal", `x₃=${vals[2]}`)}`,
          caption: "Partiamo dai valori originali sulla scala [0, 100]. Prima di confrontarli con altre feature, calcoliamo centro e dispersione.",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: Math.min(-5, minV - 5), xMax: Math.max(105, maxV + 5), yMin: -2, yMax: 2, padL: 60, padR: 60, padT: 60, padB: 60 });
            G.drawSegment(ctx, pl.toX(0), pl.toY(0), pl.toX(100), pl.toY(0), C.axis, 1, { lineWidth: 2 });
            [0, 25, 50, 75, 100].forEach((tk) => G.drawLabel(ctx, String(tk), pl.toX(tk), pl.toY(0) + 22, C.muted, { mono: true, size: 12 }));
            const cols = [C.blue, C.gold, C.teal];
            vals.forEach((v, i) => {
              const a = subT(t, i * 0.2, i * 0.2 + 0.5);
              G.drawDot(ctx, pl.toX(v), pl.toY(0), cols[i], 8, { alpha: a, halo: true });
              G.drawLabel(ctx, `x${i + 1}=${v}`, pl.toX(v), pl.toY(0) - 26 - (i % 2) * 20, cols[i], { mono: true, size: 13, alpha: a });
            });
          },
        },
        {
          title: "Calcolo della Media μ (baricentro)",
          formula: `&mu; = ${frac(`${vals.join(" + ")}`, String(n))} = ${c("yellow", `<b>${fmt(mu, 2)}</b>`)}`,
          caption: "La media &mu; è il punto di equilibrio perfetto dove gli scarti positivi e negativi si bilanciano esattamente.",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: -5, xMax: 105, yMin: -2, yMax: 2, padL: 60, padR: 60, padT: 60, padB: 60 });
            const y0 = pl.toY(0);
            G.drawSegment(ctx, pl.toX(0), y0, pl.toX(100), y0, C.axis, 1, { lineWidth: 2 });
            const cols = [C.blue, C.gold, C.teal];
            vals.forEach((v, i) => {
              G.drawDot(ctx, pl.toX(v), y0, cols[i], 7);
              G.drawLabel(ctx, `x${i + 1}=${v}`, pl.toX(v), y0 - 28 - (i % 2) * 22, cols[i], { mono: true, size: 12 });
            });
            const mt = subT(t, 0.15, 0.85);
            const mx = pl.toX(mu);
            G.drawSegment(ctx, mx, y0 - 70, mx, y0 + 55, C.yellow, mt, { dash: [5, 4], lineWidth: 2 });
            G.drawDot(ctx, mx, y0, C.yellow, 8, { alpha: mt, halo: true });
            G.drawLabel(ctx, `μ = ${fmt(mu, 2)}`, mx, y0 + 38, C.yellow, { mono: true, size: 14, alpha: mt });
          },
        },
        {
          title: "Scarti (xᵢ − μ) e Quadrati geometrici",
          formula: `d = [${diffs.map((d) => signed(d, 1)).join(", ")}] &nbsp;&rArr;&nbsp; d&sup2; = [${sqs.map((s) => fmt(s, 1)).join(", ")}]`,
          caption: "Eleviamo al quadrato ogni distanza dalla media: geometricamente costruiamo 3 quadrati la cui area media è la varianza &sigma;&sup2;.",
          draw(ctx, t, W, H) {
            const cols = [C.blue, C.gold, C.teal];
            const maxS = Math.max(1, ...sqs.map(Math.sqrt));
            vals.forEach((v, i) => {
              const cx = 170 + i * 260;
              const sidePx = Math.max(18, (Math.abs(diffs[i]) / maxS) * 120);
              G.drawLabel(ctx, `x${i + 1} − μ = ${signed(diffs[i], 1)}`, cx, 78, cols[i], { mono: true, size: 14 });
              G.drawSquare(ctx, cx - sidePx * 0.5, 110, sidePx, cols[i], subT(t, i * 0.18, i * 0.18 + 0.6), `d²=${fmt(sqs[i], 1)}`);
              G.drawLabel(ctx, `Area = ${fmt(sqs[i], 1)}`, cx, 275, C.white, { mono: true, size: 13, alpha: subT(t, 0.4, 0.9) });
            });
            G.drawLabel(ctx, `Somma aree = ${fmt(sqs.reduce((a, b) => a + b, 0), 1)}`, W * 0.5, 360, C.yellow, { mono: true, size: 15, alpha: subT(t, 0.55, 1) });
          },
        },
        {
          title: "Varianza σ² e Deviazione Standard σ",
          formula: `&sigma;&sup2; = ${frac(fmt(sqs.reduce((a, b) => a + b, 0), 1), String(n))} = ${c("purple", fmt(variance, 2))} &nbsp;&rArr;&nbsp; &sigma; = &radic;&sigma;&sup2; = ${c("yellow", `<b>${fmt(sigma, 2)}</b>`)}`,
          caption: "Facendo la radice quadrata torniamo all'unità di misura originale: &sigma; è il passo naturale di dispersione dei nostri dati.",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: -5, xMax: 105, yMin: -2, yMax: 2, padL: 60, padR: 60, padT: 60, padB: 60 });
            const y0 = pl.toY(0);
            G.drawSegment(ctx, pl.toX(0), y0, pl.toX(100), y0, C.axis, 1, { lineWidth: 2 });
            const mx = pl.toX(mu);
            G.drawDot(ctx, mx, y0, C.yellow, 7);
            G.drawLabel(ctx, `μ = ${fmt(mu, 1)}`, mx, y0 + 28, C.yellow, { mono: true, size: 13 });
            const st = subT(t, 0.2, 0.9);
            G.drawArrow(ctx, mx, y0 - 34, pl.toX(clamp(mu + sigma, 0, 100)), y0 - 34, C.purple, st, { label: `+σ (${fmt(sigma, 2)})` });
            G.drawArrow(ctx, mx, y0 - 34, pl.toX(clamp(mu - sigma, 0, 100)), y0 - 34, C.purple, st, { label: `−σ` });
          },
        },
        {
          title: "Trasformazione Z-Score: μ = 0, σ = 1",
          formula: `zᵢ = ${frac("xᵢ − μ", "σ")} &nbsp;&rArr;&nbsp; z = [${zs.map((z) => c("green", signed(z, 2))).join(", ")}]`,
          caption: sigma < 1e-6 ? "Tutti i valori sono uguali (&sigma;=0), quindi gli Z-score sono tutti 0.00." : "Sottraendo &mu; centriamo su 0; dividendo per &sigma; portiamo ogni valore su una scala universale con &mu;=0 e &sigma;=1.",
          draw(ctx, t, W, H) {
            const plZ = G.makePlane(W, H, { xMin: -2.8, xMax: 2.8, yMin: -1.5, yMax: 1.5, padL: 70, padR: 70, padT: 55, padB: 55 });
            const y0 = plZ.toY(0);
            G.drawSegment(ctx, plZ.toX(-2.5), y0, plZ.toX(2.5), y0, C.axis, 1, { lineWidth: 2 });
            [-2, -1, 0, 1, 2].forEach((tk) => G.drawLabel(ctx, String(tk), plZ.toX(tk), y0 + 24, C.muted, { mono: true, size: 12 }));
            const cols = [C.blue, C.gold, C.teal];
            const morph = subT(t, 0.15, 0.85);
            vals.forEach((v, i) => {
              const startX = ((v - 50) / 50) * 2.2;
              const curX = lerp(startX, zs[i], morph);
              G.drawDot(ctx, plZ.toX(curX), y0, cols[i], 8, { halo: true });
              G.drawLabel(ctx, `z${i + 1}=${signed(zs[i], 2)}`, plZ.toX(curX), y0 - 30 - (i % 2) * 24, cols[i], { mono: true, size: 13, alpha: subT(t, 0.55, 1) });
            });
            G.drawLabel(ctx, "Nuova media = 0.00 · Nuova dev. std = 1.00", W * 0.5, 42, C.green, { mono: true, size: 14 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     3. DERIVATIVE ON f(x) = x^2 (Slide 7)
     ======================================================================== */
  B.register("derivative", (p) => {
    const x0 = Number(p.x ?? 2.5);
    const y0 = x0 * x0;
    const slope = 2 * x0;

    const makeP = (W, H) =>
      G.makePlane(W, H, { xMin: -4, xMax: 4, yMin: -1.5, yMax: 14, padL: 66, padR: 42, padT: 32, padB: 42 });

    return {
      title: "Derivata f'(x) = 2x: Secante, Quadrato 3B1B & Tangente",
      paramsSummary: `x = ${fmt(x0, 1)} | f'(x) = ${signed(slope, 1)}`,
      steps: [
        {
          title: "La parabola f(x) = x² e il punto P",
          formula: `f(${c("blue", fmt(x0, 1))}) = (${c("blue", fmt(x0, 1))})&sup2; = ${c("gold", fmt(y0, 2))}`,
          caption: "Tracciamo la funzione costo quadratica <i>f(x) = x&sup2;</i> e fissiamo il punto di lavoro <b>P</b>.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 2, xLabel: "x", yLabel: "f(x)" });
            G.drawCurve(ctx, pl, (x) => x * x, -3.7, 3.7, C.blue, subT(t, 0.1, 0.75));
            const [px, py] = pl.toPt(x0, y0);
            G.drawDot(ctx, px, py, C.gold, 7, { alpha: subT(t, 0.65, 1), halo: true });
            G.drawLabel(ctx, `P(${fmt(x0, 1)}, ${fmt(y0, 2)})`, px + 14, py - 14, C.gold, { mono: true, size: 13, align: "left", alpha: subT(t, 0.7, 1) });
          },
        },
        {
          title: "Incremento dx e rapporto incrementale",
          formula: `${frac("df", "dx")} = ${frac(`(${fmt(x0, 1)}+dx)&sup2; − ${fmt(x0, 1)}&sup2;`, "dx")} &nbsp;&rarr;&nbsp; secante si avvicina a ${c("green", signed(slope, 1))}`,
          caption: "Spostiamo un secondo punto di un passo <i>dx</i> che si restringe da 1.2 fino a 0.08: la secante ruota verso la tangente.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 2 });
            G.drawCurve(ctx, pl, (x) => x * x, -3.7, 3.7, C.blue, 1);
            const dx = lerp(1.2, 0.08, subT(t, 0.1, 0.92));
            const dir = x0 >= 0 ? -1 : 1;
            const x1 = x0 + dir * dx;
            const y1 = x1 * x1;
            const sec = (y1 - y0) / (x1 - x0);
            G.drawSegment(ctx, ...pl.toPt(x0 - 1.5, y0 - sec * 1.5), ...pl.toPt(x0 + 1.5, y0 + sec * 1.5), C.green, 1, { lineWidth: 2.4 });
            const [px, py] = pl.toPt(x0, y0);
            const [qx, qy] = pl.toPt(x1, y1);
            G.drawSegment(ctx, px, py, qx, py, C.gold, 1, { dash: [3, 3] });
            G.drawSegment(ctx, qx, py, qx, qy, C.red, 1, { dash: [3, 3] });
            G.drawDot(ctx, px, py, C.gold, 6);
            G.drawDot(ctx, qx, qy, C.red, 5);
            G.drawLabel(ctx, `dx=${fmt(Math.abs(dx), 2)} | pendenza=${fmt(sec, 2)}`, W * 0.5, 28, C.green, { mono: true, size: 14 });
          },
        },
        {
          title: "Dimostrazione geometrica 3Blue1Brown: il quadrato x²",
          formula: `(x + dx)&sup2; = ${c("blue", "x&sup2;")} + ${c("green", "2x&middot;dx")} + ${c("red", "(dx)&sup2;")} &nbsp;&rArr;&nbsp; df &approx; ${c("green", "2x&middot;dx")}`,
          caption: "Aumentare <i>x</i> di <i>dx</i> aggiunge due strisce laterali di area <b>x&middot;dx</b> ciascuna, più un quadratino trascurabile <b>(dx)&sup2;</b>.",
          draw(ctx, t, W, H) {
            const side = 190;
            const ox = 250, oy = 115;
            const dxPx = 44 * subT(t, 0.15, 0.7);
            // Main x^2 square
            G.drawSquare(ctx, ox, oy, side, C.blue, 1, "x²");
            // Two strips x * dx
            ctx.save();
            ctx.fillStyle = C.green;
            ctx.globalAlpha = 0.28 * subT(t, 0.2, 0.7);
            ctx.fillRect(ox + side, oy, dxPx, side);
            ctx.fillRect(ox, oy + side, side, dxPx);
            ctx.strokeStyle = C.green;
            ctx.lineWidth = 1.6;
            ctx.strokeRect(ox + side, oy, dxPx, side);
            ctx.strokeRect(ox, oy + side, side, dxPx);
            // Corner (dx)^2
            ctx.fillStyle = C.red;
            ctx.globalAlpha = 0.35 * subT(t, 0.4, 0.85);
            ctx.fillRect(ox + side, oy + side, dxPx, dxPx);
            ctx.strokeStyle = C.red;
            ctx.strokeRect(ox + side, oy + side, dxPx, dxPx);
            ctx.restore();

            if (dxPx > 14) {
              G.drawLabel(ctx, "x·dx", ox + side + dxPx * 0.5, oy + side * 0.5, C.green, { mono: true, size: 12 });
              G.drawLabel(ctx, "x·dx", ox + side * 0.5, oy + side + dxPx * 0.5, C.green, { mono: true, size: 12 });
            }
            G.drawLabel(ctx, "2 strisce = 2x·dx", 660, 180, C.green, { mono: true, size: 16, alpha: subT(t, 0.45, 0.9) });
            G.drawLabel(ctx, "angolo (dx)² → 0", 660, 225, C.red, { mono: true, size: 14, alpha: subT(t, 0.6, 1) });
          },
        },
        {
          title: "Passaggio al limite: df/dx = 2x",
          formula: `f'(${c("blue", fmt(x0, 1))}) = 2 &times; (${c("blue", fmt(x0, 1))}) = ${c("green", `<b>${signed(slope, 1)}</b>`)}`,
          caption: "Quando <i>dx &rarr; 0</i>, il termine <i>dx</i> sparisce e rimane esattamente la pendenza istantanea <b>2x</b>.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 2 });
            G.drawCurve(ctx, pl, (x) => x * x, -3.7, 3.7, C.blue, 1);
            const [px, py] = pl.toPt(x0, y0);
            const tProg = subT(t, 0.1, 0.85);
            G.drawSegment(ctx, ...pl.toPt(x0 - 1.5, y0 - slope * 1.5), ...pl.toPt(x0 + 1.5, y0 + slope * 1.5), C.green, tProg, { lineWidth: 3, glow: true });
            G.drawDot(ctx, px, py, C.gold, 7, { halo: true });
            G.drawLabel(ctx, `Tangente = ${signed(slope, 1)}`, px + 16, py - 18, C.green, { mono: true, size: 14, align: "left", alpha: tProg });
          },
        },
        {
          title: "Direzione di discesa del gradiente (−f'(x))",
          formula: `&Delta;x = −&alpha; &middot; f'(${fmt(x0, 1)}) = −&alpha; &middot; (${signed(slope, 1)}) &nbsp;&rArr;&nbsp; spinge verso ${c("yellow", "x* = 0")}`,
          caption: "Il segno della derivata indica la salita: il Gradient Descent usa il segno opposto (−f') per scendere verso il minimo.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 2 });
            G.drawCurve(ctx, pl, (x) => x * x, -3.7, 3.7, C.blue, 1);
            const [px, py] = pl.toPt(x0, y0);
            G.drawDot(ctx, px, py, C.gold, 7);
            const stepDir = Math.abs(x0) < 0.1 ? 0 : -Math.sign(x0) * 1.1;
            if (stepDir !== 0) {
              G.drawArrow(ctx, px, pl.toY(0) - 24, pl.toX(x0 + stepDir), pl.toY(0) - 24, C.yellow, subT(t, 0.15, 0.85), { label: "−∇f(x)" });
            }
            G.drawDot(ctx, ...pl.toPt(0, 0), C.green, 7, { halo: true });
            G.drawLabel(ctx, "Minimo (0,0)", ...pl.toPt(0, -0.9), C.green, { mono: true, size: 12 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     4. EXP & LOG (Slide 8)
     ======================================================================== */
  B.register("explog", (p) => {
    const x0 = Number(p.x ?? 1.0);
    const ex = Math.exp(x0);
    const makeP = (W, H) =>
      G.makePlane(W, H, { xMin: -3.2, xMax: 6.5, yMin: -2.2, yMax: 7.5, padL: 64, padR: 42, padT: 32, padB: 42 });

    return {
      title: "Esponenziale eˣ & Logaritmo Naturale ln(y)",
      paramsSummary: `x = ${fmt(x0, 1)} | eˣ = ${fmt(ex, 2)}`,
      steps: [
        {
          title: "La curva esponenziale y = eˣ",
          formula: `f(x) = ${c("blue", "eˣ")} &gt; 0 &nbsp;sempre (anche per x &lt; 0!)`,
          caption: "L'esponenziale trasforma qualunque numero reale (anche negativo) in un valore strettamente positivo, base della Softmax.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1, xLabel: "x", yLabel: "y" });
            G.drawCurve(ctx, pl, (x) => Math.exp(x), -3.1, 2.0, C.blue, subT(t, 0.1, 0.85));
            G.drawDot(ctx, ...pl.toPt(0, 1), C.yellow, 6, { alpha: subT(t, 0.6, 1) });
            G.drawLabel(ctx, "(0, 1)", ...pl.toPt(-0.55, 1.35), C.yellow, { mono: true, size: 12, alpha: subT(t, 0.65, 1) });
          },
        },
        {
          title: "Valutazione esatta con serie di Taylor",
          formula: `e<sup>${fmt(x0, 1)}</sup> &approx; 1 + x + ${frac("x²", "2")} + ${frac("x³", "6")} + &hellip; = ${c("gold", `<b>${fmt(ex, 3)}</b>`)}`,
          caption: "Calcoliamo il punto esatto (x, eˣ): la crescita accelera esponenzialmente non appena x diventa positivo.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (x) => Math.exp(x), -3.1, 2.0, C.blue, 1);
            const [px, py] = pl.toPt(x0, Math.min(7.2, ex));
            G.drawSegment(ctx, px, pl.toY(0), px, py, C.gold, subT(t, 0.1, 0.6), { dash: [4, 4] });
            G.drawDot(ctx, px, py, C.gold, 7, { alpha: subT(t, 0.4, 0.9), halo: true });
            G.drawLabel(ctx, `(${fmt(x0, 1)}, ${fmt(ex, 2)})`, px + 12, py - 14, C.gold, { mono: true, size: 13, align: "left", alpha: subT(t, 0.5, 1) });
          },
        },
        {
          title: "Proprietà unica: la pendenza di eˣ è eˣ",
          formula: `${frac("d", "dx")} eˣ = eˣ &nbsp;&rArr;&nbsp; pendenza in x=${fmt(x0, 1)} vale ${c("green", fmt(ex, 2))}`,
          caption: "La funzione esponenziale è uguale alla propria derivata: più cresce in altezza, più diventa ripida nella stessa identica misura.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (x) => Math.exp(x), -3.1, 2.0, C.blue, 1);
            const yc = Math.min(7.2, ex);
            const [px, py] = pl.toPt(x0, yc);
            G.drawSegment(ctx, ...pl.toPt(x0 - 0.8, yc - ex * 0.8), ...pl.toPt(x0 + 0.8, yc + ex * 0.8), C.green, subT(t, 0.15, 0.85), { lineWidth: 2.8 });
            G.drawDot(ctx, px, py, C.gold, 7);
          },
        },
        {
          title: "Riflessione sulla bisettrice y = x → ln(y)",
          formula: `y = ${c("blue", "eˣ")} &nbsp;&harr;&nbsp; x = ${c("teal", "ln(y)")}`,
          caption: "Specchiando il grafico rispetto alla diagonale y = x otteniamo il logaritmo naturale ln(x), definito solo per x &gt; 0.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (x) => x, -2, 6.2, C.muted, subT(t, 0, 0.4), { dash: [5, 5], lineWidth: 1.6 });
            G.drawCurve(ctx, pl, (x) => Math.exp(x), -3.1, 2.0, C.blue, 1);
            G.drawCurve(ctx, pl, (x) => (x > 0.05 ? Math.log(x) : NaN), 0.08, 6.3, C.teal, subT(t, 0.3, 0.95));
            G.drawLabel(ctx, "y = x", ...pl.toPt(5.2, 5.6), C.muted, { math: true, size: 13 });
          },
        },
        {
          title: "Coppia inversa esatta: ln(eˣ) = x",
          formula: `ln(${c("gold", fmt(ex, 2))}) = ${c("teal", `<b>${fmt(x0, 1)}</b>`)}`,
          caption: "Ecco perché nelle Cross-Entropy Loss e nelle log-probabilità dei LLM usiamo <b>ln(p)</b>: trasforma i prodotti di probabilità in somme lineari stabili.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (x) => x, -2, 6.2, C.muted, 1, { dash: [5, 5], lineWidth: 1.5 });
            G.drawCurve(ctx, pl, (x) => Math.exp(x), -3.1, 2.0, C.blue, 1);
            G.drawCurve(ctx, pl, (x) => (x > 0.05 ? Math.log(x) : NaN), 0.08, 6.3, C.teal, 1);
            const exc = Math.min(6.2, ex);
            const [ax, ay] = pl.toPt(x0, exc);
            const [bx, by] = pl.toPt(exc, x0);
            G.drawSegment(ctx, ax, ay, bx, by, C.yellow, subT(t, 0.1, 0.7), { dash: [4, 4] });
            G.drawDot(ctx, ax, ay, C.gold, 6);
            G.drawDot(ctx, bx, by, C.teal, 6);
            G.drawLabel(ctx, `(${fmt(exc, 2)}, ${fmt(x0, 1)})`, bx, by + 20, C.teal, { mono: true, size: 12 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     5. LINEAR REGRESSION & GEOMETRIC MSE (Slide 11)
     ======================================================================== */
  B.register("linear_mse", (p) => {
    const w = Number(p.w ?? 1.0), b = Number(p.b ?? 0.0);
    const pts = [[1, 2.1], [2, 3.0], [3, 4.2], [4, 4.9], [5, 6.2]];
    const preds = pts.map(([x]) => w * x + b);
    const errs = pts.map(([, y], i) => preds[i] - y);
    const sqs = errs.map((e) => e * e);
    const mse = sqs.reduce((a, c2) => a + c2, 0) / (2 * pts.length);

    const makeP = (W, H) => G.makePlane(W, H, { xMin: 0, xMax: 6, yMin: -1, yMax: 8, padL: 64, padR: 48, padT: 32, padB: 42 });

    return {
      title: "Regressione Lineare & Quadrati Geometrici dell'MSE",
      paramsSummary: `ŷ = ${fmt(w, 1)}x ${signed(b, 1)} | MSE = ${fmt(mse, 3)}`,
      steps: [
        {
          title: "Dati osservati e retta candidata",
          formula: `${c("blue", `ŷ = ${fmt(w, 1)}x ${signed(b, 1)}`)}`,
          caption: "Tracciamo i 5 punti reali del dataset e la retta parametrica scelta con i tuoi cursori <i>w</i> e <i>b</i>.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1, xLabel: "x", yLabel: "y" });
            G.drawCurve(ctx, pl, (x) => w * x + b, 0, 5.8, C.blue, subT(t, 0.25, 0.9));
            pts.forEach(([x, y], i) => {
              G.drawDot(ctx, ...pl.toPt(x, y), C.white, 6, { alpha: subT(t, i * 0.08, i * 0.08 + 0.4) });
            });
          },
        },
        {
          title: "Calcolo delle 5 predizioni ŷᵢ",
          formula: `ŷ = [${preds.map((v) => c("blue", fmt(v, 2))).join(", ")}]`,
          caption: "Per ciascuna ascissa xᵢ = 1..5 calcoliamo l'altezza prevista sulla retta.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (x) => w * x + b, 0, 5.8, C.blue, 1);
            pts.forEach(([x, y], i) => {
              G.drawDot(ctx, ...pl.toPt(x, y), C.white, 5.5);
              G.drawDot(ctx, ...pl.toPt(x, preds[i]), C.blue, 6, { alpha: subT(t, i * 0.12, i * 0.12 + 0.45) });
            });
          },
        },
        {
          title: "Residui verticali eᵢ = ŷᵢ − yᵢ",
          formula: `e = [${errs.map((e) => c("red", signed(e, 2))).join(", ")}]`,
          caption: "La distanza verticale tra ogni punto bianco e la retta blu è l'errore (residuo) che vogliamo azzerare.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (x) => w * x + b, 0, 5.8, C.blue, 1);
            pts.forEach(([x, y], i) => {
              const [px, py] = pl.toPt(x, y);
              const [, pyH] = pl.toPt(x, preds[i]);
              G.drawSegment(ctx, px, py, px, pyH, C.red, subT(t, i * 0.1, i * 0.1 + 0.5), { lineWidth: 2.5 });
              G.drawDot(ctx, px, py, C.white, 5.5);
              G.drawDot(ctx, px, pyH, C.blue, 5);
            });
          },
        },
        {
          title: "Quadrati geometrici degli errori eᵢ²",
          formula: `e&sup2; = [${sqs.map((s) => c("gold", fmt(s, 2))).join(", ")}]`,
          caption: "Elevare al quadrato trasforma ogni segmento di errore in un vero quadrato geometrico: errori grandi pesano quadraticamente di più!",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (x) => w * x + b, 0, 5.8, C.blue, 1);
            pts.forEach(([x, y], i) => {
              const [px, py] = pl.toPt(x, y);
              const [, pyH] = pl.toPt(x, preds[i]);
              G.drawSquareOnVertical(ctx, px, py, pyH, C.red, subT(t, i * 0.12, i * 0.12 + 0.6), 1, fmt(sqs[i], 2));
              G.drawDot(ctx, px, py, C.white, 5);
            });
          },
        },
        {
          title: "Funzione Costo MSE = Area totale / (2n)",
          formula: `J(w,b) = ${frac("1", "10")} &Sigma; eᵢ&sup2; = ${frac(fmt(sqs.reduce((a, c2) => a + c2, 0), 3), "10")} = ${c("yellow", `<b>${fmt(mse, 3)}</b>`)} &nbsp;<span class="c-muted">(Ottimo: w*&approx;1.01, b*&approx;1.05 &rArr; 0.011)</span>`,
          caption: "Minimizzare l'MSE significa letteralmente rimpicciolire la somma delle aree dei quadrati rossi fino al minimo globale!",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (x) => 1.01 * x + 1.05, 0, 5.8, C.green, subT(t, 0.25, 0.9), { dash: [6, 4], lineWidth: 2.2 });
            G.drawCurve(ctx, pl, (x) => w * x + b, 0, 5.8, C.blue, 1);
            pts.forEach(([x, y], i) => {
              const [px, py] = pl.toPt(x, y);
              const [, pyH] = pl.toPt(x, preds[i]);
              G.drawSquareOnVertical(ctx, px, py, pyH, C.red, 1, 1);
              G.drawDot(ctx, px, py, C.white, 5);
            });
            G.drawLabel(ctx, `MSE = ${fmt(mse, 3)}`, 220, 56, C.yellow, { mono: true, size: 15 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     6. GRADIENT DESCENT 1D (Slides 12 & 13)
     ======================================================================== */
  B.register("gd_1d", (p) => {
    const lr = Number(p.lr ?? 0.15);
    const rawW0 = Number(p.w0 ?? 1.0);
    const w0 = !Number.isFinite(rawW0) || Math.abs(rawW0 - 5) < 0.08 || Math.abs(rawW0) > 12 ? 1.0 : rawW0;
    const traj = [w0];
    for (let i = 0; i < 6; i++) {
      const cur = traj[traj.length - 1];
      const next = cur - lr * 2 * (cur - 5);
      traj.push(clamp(next, -25, 35));
    }
    const g0 = 2 * (w0 - 5);
    const dw0 = -lr * g0;
    const w1 = w0 + dw0;
    const rho = 1 - 2 * lr;
    const regime = Math.abs(rho) >= 1 ? "DIVERGENTE (|1−2α| ≥ 1)" : rho < 0 ? "OSCILLANTE (0.5 < α < 1)" : "CONVERGENTE LISCIO (α < 0.5)";

    const makeP = (W, H) => G.makePlane(W, H, { xMin: -1.5, xMax: 11.5, yMin: -2, yMax: 28, padL: 64, padR: 48, padT: 32, padB: 42 });

    return {
      title: "Gradient Descent 1D su J(w) = (w − 5)²",
      paramsSummary: `α = ${fmt(lr, 2)} | w₀ = ${fmt(w0, 2)}`,
      steps: [
        {
          title: "La valle parabolica e il punto di partenza w₀",
          formula: `J(w) = (w − 5)&sup2; &nbsp;|&nbsp; w₀ = ${c("gold", fmt(w0, 2))} &rArr; J(w₀) = ${c("gold", fmt((w0 - 5) ** 2, 2))}`,
          caption: "Cerchiamo il minimo w* = 5 dove J(w*) = 0, partendo al buio da w₀ e usando solo la pendenza locale.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 5, xLabel: "w", yLabel: "J(w)" });
            G.drawCurve(ctx, pl, (w) => (w - 5) ** 2, -0.5, 10.5, C.blue, subT(t, 0.05, 0.7));
            G.drawDot(ctx, ...pl.toPt(5, 0), C.green, 7, { halo: true });
            G.drawDot(ctx, ...pl.toPt(w0, (w0 - 5) ** 2), C.gold, 7, { alpha: subT(t, 0.6, 1), halo: true });
          },
        },
        {
          title: "Pendenza locale: derivata J'(w₀) = 2(w₀ − 5)",
          formula: `J'(${fmt(w0, 2)}) = 2(${fmt(w0, 2)} − 5) = ${c("red", signed(g0, 2))}`,
          caption: "Calcoliamo la tangente nel punto w₀: la derivata ci dice quanto è ripida la discesa e da che lato sale.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 5 });
            G.drawCurve(ctx, pl, (w) => (w - 5) ** 2, -0.5, 10.5, C.blue, 1);
            const j0 = (w0 - 5) ** 2;
            G.drawSegment(ctx, ...pl.toPt(w0 - 1.4, j0 - g0 * 1.4), ...pl.toPt(w0 + 1.4, j0 + g0 * 1.4), C.red, subT(t, 0.15, 0.85), { lineWidth: 2.6 });
            G.drawDot(ctx, ...pl.toPt(w0, j0), C.gold, 7);
          },
        },
        {
          title: "Aggiornamento del peso: w₁ = w₀ − α·J'(w₀)",
          formula: `w₁ = ${fmt(w0, 2)} − ${c("teal", fmt(lr, 2))}&middot;(${c("red", signed(g0, 2))}) = ${fmt(w0, 2)} ${signed(dw0, 2)} = ${c("yellow", `<b>${fmt(w1, 2)}</b>`)}`,
          caption: "Moltiplichiamo l'opposto del gradiente per il Learning Rate &alpha;: otteniamo lo spostamento orizzontale &Delta;w.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 5 });
            G.drawCurve(ctx, pl, (w) => (w - 5) ** 2, -0.5, 10.5, C.blue, 1);
            const w0c = clamp(w0, -1, 11), w1c = clamp(w1, -1, 11);
            G.drawDot(ctx, ...pl.toPt(w0c, (w0c - 5) ** 2), C.gold, 7);
            G.drawArrow(ctx, ...pl.toPt(w0c, (w0c - 5) ** 2), ...pl.toPt(w1c, (w1c - 5) ** 2), C.yellow, subT(t, 0.15, 0.85), { label: `w₁=${fmt(w1, 2)}` });
          },
        },
        {
          title: "Traiettoria animata su 6 iterazioni",
          formula: `w₀..w₆ = [${traj.slice(0, 5).map((v) => fmt(v, 2)).join(" &rarr; ")} &hellip;]`,
          caption: "Ripetendo la regola passo dopo passo, la pallina scende lungo la parabola oppure rimbalza da una parete all'altra se &alpha; è troppo grande.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 5 });
            G.drawCurve(ctx, pl, (w) => (w - 5) ** 2, -0.5, 10.5, C.blue, 1);
            const maxStep = Math.floor(subT(t, 0, 0.95) * (traj.length - 1));
            for (let i = 0; i < maxStep; i++) {
              const a = clamp(traj[i], -1, 11), b2 = clamp(traj[i + 1], -1, 11);
              G.drawArrow(ctx, ...pl.toPt(a, Math.min(27, (a - 5) ** 2)), ...pl.toPt(b2, Math.min(27, (b2 - 5) ** 2)), Math.abs(rho) >= 1 ? C.red : C.yellow, 1, { lineWidth: 2 });
            }
            const cur = clamp(traj[maxStep], -1, 11);
            G.drawDot(ctx, ...pl.toPt(cur, Math.min(27, (cur - 5) ** 2)), C.green, 7, { halo: true });
          },
        },
        {
          title: "Diagnosi matematica del fattore di contrazione ρ = 1 − 2α",
          formula: `&rho; = 1 − 2(${fmt(lr, 2)}) = ${c(Math.abs(rho) >= 1 ? "red" : "green", fmt(rho, 2))} &nbsp;&rArr;&nbsp; ${c(Math.abs(rho) >= 1 ? "red" : "teal", regime)}`,
          caption: "Se |1 − 2&alpha;| &lt; 1 la distanza dal minimo si riduce geometricamente ad ogni passo; se &ge; 1 l'errore esplode.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 5 });
            G.drawCurve(ctx, pl, (w) => (w - 5) ** 2, -0.5, 10.5, C.blue, 1);
            traj.forEach((v, i) => {
              const vc = clamp(v, -1, 11);
              if (i < traj.length - 1) {
                const vn = clamp(traj[i + 1], -1, 11);
                G.drawSegment(ctx, ...pl.toPt(vc, Math.min(27, (vc - 5) ** 2)), ...pl.toPt(vn, Math.min(27, (vn - 5) ** 2)), Math.abs(rho) >= 1 ? C.red : C.teal, 1, { lineWidth: 2 });
              }
              G.drawDot(ctx, ...pl.toPt(vc, Math.min(27, (vc - 5) ** 2)), i === traj.length - 1 ? C.green : C.gold, 5);
            });
            G.drawLabel(ctx, regime, W * 0.5, 32, Math.abs(rho) >= 1 ? C.red : C.green, { mono: true, size: 15, alpha: subT(t, 0, 0.5) });
          },
        },
      ],
    };
  });

  /* ========================================================================
     7. FEATURE SCALING & GD 2D (Slide 14 & Study Lab Sim 1)
     ======================================================================== */
  B.register("gd_2d", (p) => {
    const scale = Number(p.scale ?? 1497);
    const lr = Number(p.lr ?? 0.15);
    const effKappa = 1 + Math.log10(Math.max(1, scale)) * 3.4;

    const stdPath = [{ x: -2.4, y: 2.1 }];
    const rawPath = [{ x: -2.4, y: 2.1 }];
    for (let i = 0; i < 16; i++) {
      const ls = stdPath[stdPath.length - 1];
      stdPath.push({ x: ls.x - lr * ls.x, y: ls.y - lr * ls.y });
      const lrPt = rawPath[rawPath.length - 1];
      rawPath.push({
        x: lrPt.x - lr * 0.25 * lrPt.x,
        y: clamp(lrPt.y - lr * effKappa * lrPt.y, -4.5, 4.5),
      });
    }

    const drawContours = (ctx, pl, kappa, col, a = 1) => {
      ctx.save();
      ctx.globalAlpha = a;
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.2;
      for (let r = 0.6; r <= 3.0; r += 0.6) {
        ctx.beginPath();
        ctx.ellipse(pl.toX(0), pl.toY(0), r * pl.pxPerX, (r / Math.sqrt(kappa)) * pl.pxPerY, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    };

    return {
      title: "Feature Scaling & Gradient Descent 2D (Domanda Pivi)",
      paramsSummary: `Scala ${scale}x (κ=${fmt(effKappa, 1)}) | α=${fmt(lr, 2)}`,
      steps: [
        {
          title: "Curve di livello: Valle stretta vs Cratere rotondo",
          formula: `J<sub>raw</sub>(w₁,w₂) = &frac12;(w₁&sup2; + ${c("red", fmt(effKappa, 1))}w₂&sup2;) &nbsp;|&nbsp; J<sub>std</sub>(w₁,w₂) = &frac12;(w₁&sup2; + ${c("green", "1.0")}w₂&sup2;)`,
          caption: `Con un rapporto di scala di ${scale}x, le curve di livello si schiacciano in ellissi strette: la pendenza lungo w₂ diventa molto più ripida di quella lungo w₁.`,
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: -3.2, xMax: 3.2, yMin: -2.6, yMax: 2.6, padL: 64, padR: 48, padT: 32, padB: 42 });
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1, xLabel: "w₁", yLabel: "w₂" });
            drawContours(ctx, pl, 1, C.green, 0.35 * subT(t, 0, 0.6));
            drawContours(ctx, pl, effKappa, C.red, 0.75 * subT(t, 0.25, 0.9));
            G.drawDot(ctx, ...pl.toPt(0, 0), C.white, 5);
          },
        },
        {
          title: "Perché il gradiente non scalato rimbalza?",
          formula: `−&nabla;J<sub>raw</sub> = [${c("red", signed(-(-2.4) * 0.25, 2))}, ${c("red", signed(-2.1 * effKappa, 2))}] &nbsp;<span class="c-muted">(quasi verticale &perp; alle ellissi!)</span>`,
          caption: "Il gradiente punta sempre perpendicolarmente alle curve di livello: sulle ellissi schiacciate punta verso la parete opposta invece che verso il minimo (0,0)!",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: -3.2, xMax: 3.2, yMin: -2.6, yMax: 2.6, padL: 64, padR: 48, padT: 32, padB: 42 });
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            drawContours(ctx, pl, effKappa, C.red, 0.65);
            const [sx, sy] = pl.toPt(-2.4, 2.1);
            G.drawDot(ctx, sx, sy, C.gold, 7);
            G.drawArrow(ctx, sx, sy, ...pl.toPt(0, 0), C.green, subT(t, 0.1, 0.6), { dash: [5, 4], label: "Direzione ideale" });
            G.drawArrow(ctx, sx, sy, ...pl.toPt(-2.1, -0.6), C.red, subT(t, 0.4, 0.95), { label: "−∇J_raw" });
          },
        },
        {
          title: "Confronto al Passo 1: Standardizzato vs Non Scalato",
          formula: `Std P₁ = (${c("green", fmt(stdPath[1].x, 2))}, ${c("green", fmt(stdPath[1].y, 2))}) &nbsp;|&nbsp; Raw P₁ = (${c("red", fmt(rawPath[1].x, 2))}, ${c("red", fmt(rawPath[1].y, 2))})`,
          caption: "Con i dati standardizzati il passo punta dritto verso il centro; senza scaling salta subito oltre la valle opposta.",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: -3.2, xMax: 3.2, yMin: -3.0, yMax: 3.0, padL: 64, padR: 48, padT: 32, padB: 42 });
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            drawContours(ctx, pl, effKappa, C.muted, 0.35);
            const [sx, sy] = pl.toPt(stdPath[0].x, stdPath[0].y);
            G.drawArrow(ctx, sx, sy, ...pl.toPt(stdPath[1].x, stdPath[1].y), C.green, subT(t, 0.1, 0.7), { label: "Std" });
            G.drawArrow(ctx, sx, sy, ...pl.toPt(rawPath[1].x, clamp(rawPath[1].y, -2.8, 2.8)), C.red, subT(t, 0.3, 0.95), { label: "Raw" });
            G.drawDot(ctx, ...pl.toPt(0, 0), C.white, 5);
          },
        },
        {
          title: "Gara animata su 16 iterazioni",
          formula: `Loss Std(16) = ${c("green", fmt(0.5 * (stdPath[16].x ** 2 + stdPath[16].y ** 2), 4))} &nbsp;vs&nbsp; Loss Raw(16) = ${c("red", fmt(0.5 * (rawPath[16].x ** 2 + effKappa * rawPath[16].y ** 2), 3))}`,
          caption: "Osserva le due traiettorie in parallelo: la verde converge dritta al minimo, la rossa spreca passi in oscillazioni.",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: -3.2, xMax: 3.2, yMin: -3.0, yMax: 3.0, padL: 64, padR: 48, padT: 32, padB: 42 });
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            drawContours(ctx, pl, effKappa, C.muted, 0.32);
            const k = Math.max(1, Math.floor(subT(t, 0, 0.95) * 16));
            for (let i = 0; i < k; i++) {
              G.drawSegment(ctx, ...pl.toPt(rawPath[i].x, clamp(rawPath[i].y, -2.9, 2.9)), ...pl.toPt(rawPath[i + 1].x, clamp(rawPath[i + 1].y, -2.9, 2.9)), C.red, 1, { lineWidth: 2.2 });
              G.drawSegment(ctx, ...pl.toPt(stdPath[i].x, stdPath[i].y), ...pl.toPt(stdPath[i + 1].x, stdPath[i + 1].y), C.green, 1, { lineWidth: 2.6 });
            }
            G.drawDot(ctx, ...pl.toPt(rawPath[k].x, clamp(rawPath[k].y, -2.9, 2.9)), C.red, 6);
            G.drawDot(ctx, ...pl.toPt(stdPath[k].x, stdPath[k].y), C.green, 6, { halo: true });
          },
        },
        {
          title: "Impatto reale sul progetto [LLM01] (1497.1x)",
          formula: `StandardScaler: Macro-F1 = ${c("green", "0.392")} &nbsp;vs&nbsp; Non Scalato: Macro-F1 = ${c("red", "0.011")}`,
          caption: "Nel tuo esperimento su dair-ai/emotion, standardizzare le feature porta la Macro-F1 da 0.011 a 0.392 a lr=0.5.",
          draw(ctx, t, W, H) {
            const bars = [
              ["Standardizzato (lr=0.5)", 0.392, C.green],
              ["Standardizzato (lr=0.1)", 0.382, C.teal],
              ["Non Scalato (lr=0.1)", 0.075, C.gold],
              ["Non Scalato (lr=0.5)", 0.011, C.red],
            ];
            bars.forEach(([lbl, v, col], i) => {
              const y = 95 + i * 78;
              G.drawLabel(ctx, lbl, 110, y + 14, C.white, { align: "left", size: 14 });
              G.drawBar(ctx, 330, y, (v / 0.45) * 380, 26, col, subT(t, i * 0.12, i * 0.12 + 0.55), { horizontal: true });
              G.drawLabel(ctx, `F1 = ${fmt(v, 3)}`, 735, y + 14, col, { mono: true, align: "left", size: 14 });
            });
          },
        },
      ],
    };
  });

  /* ========================================================================
     8. SIGMOID (Slide 16)
     ======================================================================== */
  B.register("sigmoid", (p) => {
    const z = Number(p.z ?? 0);
    const ez = Math.exp(-z);
    const den = 1 + ez;
    const sig = 1 / den;
    const deriv = sig * (1 - sig);
    const makeP = (W, H) => G.makePlane(W, H, { xMin: -6.5, xMax: 6.5, yMin: -0.15, yMax: 1.15, padL: 66, padR: 48, padT: 32, padB: 42 });

    return {
      title: "Funzione Sigmoide σ(z) e Gradiente σ'(z)",
      paramsSummary: `z = ${fmt(z, 1)} | σ(z) = ${fmt(sig * 100, 1)}%`,
      steps: [
        {
          title: "La curva a S su (-6, +6)",
          formula: `&sigma;(z) = ${frac("1", "1 + e<sup>−z</sup>")} &isin; (0, 1)`,
          caption: "La sigmoide schiaccia qualsiasi logit reale z nell'intervallo aperto (0, 1), interpretabile come probabilità.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 0.25, xLabel: "z", yLabel: "σ(z)" });
            G.drawCurve(ctx, pl, (x) => 1 / (1 + Math.exp(-x)), -6.2, 6.2, C.blue, subT(t, 0.1, 0.85));
            G.drawSegment(ctx, pl.toX(-6.2), pl.toY(0.5), pl.toX(6.2), pl.toY(0.5), C.muted, 1, { dash: [4, 4], alpha: 0.5 });
          },
        },
        {
          title: "Calcolo di e⁻ᶻ",
          formula: `−z = ${c("gold", signed(-z, 1))} &nbsp;&rArr;&nbsp; e<sup>${signed(-z, 1)}</sup> = ${c("purple", fmt(ez, 3))}`,
          caption: "Se z è grande e positivo, e⁻ᶻ diventa minuscolo; se z è negativo, e⁻ᶻ esplode e schiaccia la frazione verso zero.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 0.25 });
            G.drawCurve(ctx, pl, (x) => 1 / (1 + Math.exp(-x)), -6.2, 6.2, C.blue, 1);
            G.drawDot(ctx, pl.toX(z), pl.toY(0), C.gold, 7, { halo: true });
            G.drawLabel(ctx, `z = ${fmt(z, 1)}`, pl.toX(z), pl.toY(0) - 24, C.gold, { mono: true, size: 13 });
            G.drawLabel(ctx, `e⁻ᶻ = ${fmt(ez, 3)}`, W * 0.5, 52, C.purple, { mono: true, size: 15, alpha: subT(t, 0.3, 0.9) });
          },
        },
        {
          title: "Denominatore 1 + e⁻ᶻ",
          formula: `1 + e<sup>−z</sup> = 1 + ${fmt(ez, 3)} = ${c("teal", fmt(den, 3))}`,
          caption: "Poiché e⁻ᶻ > 0 sempre, il denominatore è strettamente maggiore di 1: ecco perché σ(z) non supera mai il 100%.",
          draw(ctx, t, W, H) {
            G.drawLabel(ctx, "Costruzione del denominatore", W * 0.5, 90, C.white, { size: 16 });
            G.drawBar(ctx, 200, 165, 160, 36, C.blue, 1, { horizontal: true });
            G.drawLabel(ctx, "1.000", 280, 183, C.white, { mono: true, size: 13 });
            const wEz = Math.min(320, ez * 160);
            G.drawBar(ctx, 365, 165, wEz, 36, C.purple, subT(t, 0.2, 0.8), { horizontal: true });
            G.drawLabel(ctx, `e⁻ᶻ = ${fmt(ez, 3)}`, 365 + Math.max(40, wEz * 0.5), 228, C.purple, { mono: true, size: 13 });
            G.drawLabel(ctx, `Totale = ${fmt(den, 3)}`, W * 0.5, 305, C.teal, { mono: true, size: 18, alpha: subT(t, 0.5, 1) });
          },
        },
        {
          title: "Risultato probabilistico σ(z) = 1 / (1 + e⁻ᶻ)",
          formula: `&sigma;(${fmt(z, 1)}) = ${frac("1", fmt(den, 3))} = ${c("green", `<b>${fmt(sig, 4)}</b>`)} (${c("yellow", `${fmt(sig * 100, 1)}%`)})`,
          caption: "Sopra 0.5 (z &gt; 0) il classificatore sceglie la classe Positiva (+), sotto 0.5 la classe Negativa (−).",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 0.25 });
            G.drawCurve(ctx, pl, (x) => 1 / (1 + Math.exp(-x)), -6.2, 6.2, C.blue, 1);
            const [px, py] = pl.toPt(z, sig);
            G.drawSegment(ctx, px, pl.toY(0), px, py, C.gold, subT(t, 0.1, 0.6), { dash: [4, 4] });
            G.drawSegment(ctx, pl.toX(-6.2), py, px, py, C.green, subT(t, 0.35, 0.85), { dash: [4, 4] });
            G.drawDot(ctx, px, py, C.green, 7, { halo: true });
            G.drawLabel(ctx, `${fmt(sig * 100, 1)}%`, px + 14, py - 14, C.green, { mono: true, size: 14, align: "left" });
          },
        },
        {
          title: "Derivata σ'(z) = σ(z)(1 − σ(z)) e Saturazione",
          formula: `&sigma;'(${fmt(z, 1)}) = ${fmt(sig, 3)} &times; ${fmt(1 - sig, 3)} = ${c(deriv < 0.05 ? "red" : "yellow", fmt(deriv, 4))}`,
          caption: deriv < 0.05 ? "Attenzione: sulle code la tangente diventa piatta (vanishing gradient)!" : "Vicino a z = 0 la pendenza è massima (0.25) e i gradienti scorrono bene.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 0.25 });
            G.drawCurve(ctx, pl, (x) => 1 / (1 + Math.exp(-x)), -6.2, 6.2, C.blue, 1);
            const [px, py] = pl.toPt(z, sig);
            G.drawSegment(ctx, ...pl.toPt(z - 1.8, sig - deriv * 1.8), ...pl.toPt(z + 1.8, sig + deriv * 1.8), C.yellow, subT(t, 0.15, 0.85), { lineWidth: 2.8 });
            G.drawDot(ctx, px, py, C.yellow, 7);
          },
        },
      ],
    };
  });

  /* ========================================================================
     9. SOFTMAX MULTICLASS (Slide 17)
     ======================================================================== */
  B.register("softmax", (p) => {
    const zs = (p.zs || [2, 1, 0]).map(Number);
    const labels = p.labels || ["Joy", "Love", "Sadness"];
    const exps = zs.map((z) => Math.exp(z));
    const sumExp = exps.reduce((a, b) => a + b, 0);
    const probs = exps.map((e) => e / sumExp);
    const cols = [C.blue, C.gold, C.teal];
    const bestIdx = probs.indexOf(Math.max(...probs));

    return {
      title: "Softmax: Dai Logit Grezzi alla Distribuzione di Probabilità",
      paramsSummary: `z = [${zs.map((v) => fmt(v, 1)).join(", ")}]`,
      steps: [
        {
          title: "1. Logit grezzi in uscita dal modello",
          formula: `z = [${zs.map((v, i) => c(["blue", "gold", "teal"][i], `${labels[i]}: ${signed(v, 1)}`)).join(", ")}]`,
          caption: "I logit possono essere positivi, negativi o nulli e non sommano affatto a 1.",
          draw(ctx, t, W, H) {
            const maxAbs = Math.max(3, ...zs.map(Math.abs));
            zs.forEach((v, i) => {
              const x = 210 + i * 210;
              const zy = 260;
              G.drawSegment(ctx, 130, zy, 770, zy, C.axis, 1, { lineWidth: 1.5 });
              const hBar = (Math.abs(v) / maxAbs) * 140;
              const yBar = v >= 0 ? zy - hBar : zy;
              G.drawBar(ctx, x - 34, yBar, 68, hBar, cols[i], subT(t, i * 0.15, i * 0.15 + 0.6));
              G.drawLabel(ctx, `${labels[i]} (${signed(v, 1)})`, x, v >= 0 ? yBar - 18 : zy + hBar + 18, cols[i], { mono: true, size: 13 });
            });
          },
        },
        {
          title: "2. Esponenziale eᶻ (tutti positivi)",
          formula: `eᶻ = [${exps.map((e, i) => c(["blue", "gold", "teal"][i], fmt(e, 2))).join(", ")}]`,
          caption: "Applicando eˣ rendiamo ogni punteggio positivo e amplifichiamo le differenze tra la classe più forte e le altre.",
          draw(ctx, t, W, H) {
            const maxE = Math.max(1, ...exps);
            exps.forEach((e, i) => {
              const x = 210 + i * 210;
              const hBar = Math.max(8, (e / maxE) * 230);
              G.drawBar(ctx, x - 36, 360 - hBar, 72, hBar, cols[i], subT(t, i * 0.15, i * 0.15 + 0.6));
              G.drawLabel(ctx, `e^z = ${fmt(e, 2)}`, x, 360 - hBar - 20, cols[i], { mono: true, size: 13 });
              G.drawLabel(ctx, labels[i], x, 386, C.white, { size: 13 });
            });
          },
        },
        {
          title: "3. Somma di normalizzazione Z = Σ e^(zⱼ)",
          formula: `Z = ${exps.map((e) => fmt(e, 2)).join(" + ")} = ${c("yellow", `<b>${fmt(sumExp, 2)}</b>`)}`,
          caption: "Impiliamo i tre valori esponenziali per trovare il divisore comune Z.",
          draw(ctx, t, W, H) {
            let curX = 150;
            const totalW = 600;
            exps.forEach((e, i) => {
              const wSeg = (e / sumExp) * totalW;
              G.drawBar(ctx, curX, 200, wSeg - 2, 54, cols[i], subT(t, i * 0.2, i * 0.2 + 0.55), { horizontal: true });
              if (wSeg > 54) G.drawLabel(ctx, fmt(e, 2), curX + wSeg * 0.5, 227, C.bg, { mono: true, size: 13, bg: false });
              curX += wSeg;
            });
            G.drawLabel(ctx, `Z = ${fmt(sumExp, 2)}`, W * 0.5, 145, C.yellow, { mono: true, size: 18, alpha: subT(t, 0.5, 1) });
          },
        },
        {
          title: "4. Normalizzazione pᵢ = e^(zᵢ) / Z",
          formula: `p = [${probs.map((pr, i) => c(["blue", "gold", "teal"][i], `${labels[i]} ${fmt(pr * 100, 1)}%`)).join(", ")}]`,
          caption: "Dividendo ogni barra per Z otteniamo probabilità comprese tra 0% e 100%.",
          draw(ctx, t, W, H) {
            probs.forEach((pr, i) => {
              const y = 120 + i * 92;
              G.drawLabel(ctx, labels[i], 130, y + 16, cols[i], { size: 15, align: "left" });
              G.drawBar(ctx, 250, y, pr * 470, 30, cols[i], subT(t, i * 0.15, i * 0.15 + 0.6), { horizontal: true });
              G.drawLabel(ctx, `${fmt(pr * 100, 1)}%`, 745, y + 16, cols[i], { mono: true, size: 14, align: "left" });
            });
          },
        },
        {
          title: "5. Verifica somma = 100% & Classe vincente",
          formula: `&Sigma; pᵢ = ${c("green", "100.0%")} &nbsp;|&nbsp; argmax = ${c(["blue", "gold", "teal"][bestIdx], `<b>${labels[bestIdx]}</b>`)}`,
          caption: "La Softmax garantisce una distribuzione di probabilità valida: su 6 emozioni funziona identicamente!",
          draw(ctx, t, W, H) {
            let curX = 140;
            probs.forEach((pr, i) => {
              const wSeg = pr * 620;
              G.drawBar(ctx, curX, 180, wSeg - 2, 62, cols[i], 1, { horizontal: true });
              if (wSeg > 60) G.drawLabel(ctx, `${labels[i]} ${fmt(pr * 100, 0)}%`, curX + wSeg * 0.5, 211, C.bg, { mono: true, size: 12, bg: false });
              curX += wSeg;
            });
            G.drawLabel(ctx, `Vincitore: ${labels[bestIdx]} (${fmt(probs[bestIdx] * 100, 1)}%)`, W * 0.5, 310, cols[bestIdx], { mono: true, size: 17, alpha: subT(t, 0.3, 0.9) });
          },
        },
      ],
    };
  });

  /* ========================================================================
     10. OVERFITTING & BIAS-VARIANCE (Slide 18)
     ======================================================================== */
  B.register("overfit", (p) => {
    const deg = Number(p.deg ?? 3);
    const trPts = [[0.5, 1.2], [1.2, 2.0], [2.0, 2.3], [2.8, 2.1], [3.5, 2.9], [4.2, 3.8]];
    const vaPts = [[0.9, 1.6], [1.7, 2.1], [2.5, 2.3], [3.2, 2.7], [3.9, 3.4]];
    const fn = (x) =>
      deg === 1
        ? 0.9 + 0.62 * x
        : deg === 3
        ? 0.8 + 0.7 * x - 0.1 * (x - 2) ** 2
        : 0.9 + 0.65 * x + 0.55 * Math.sin(x * 4.5);
    const trMse = trPts.reduce((a, [x, y]) => a + (fn(x) - y) ** 2, 0) / trPts.length;
    const vaMse = vaPts.reduce((a, [x, y]) => a + (fn(x) - y) ** 2, 0) / vaPts.length;
    const label = deg === 1 ? "Underfitting (Bias alto)" : deg === 3 ? "Sweet Spot (Generalizza)" : "Overfitting (Varianza alta)";
    const makeP = (W, H) => G.makePlane(W, H, { xMin: 0, xMax: 4.8, yMin: 0, yMax: 4.6, padL: 64, padR: 48, padT: 32, padB: 42 });

    return {
      title: "Complessità del Modello: Bias vs Variance",
      paramsSummary: `Polinomio Grado ${deg} · ${label}`,
      steps: [
        {
          title: "Dati di Training osservati",
          formula: `Train Set: ${c("blue", "6 punti")} osservati`,
          caption: "Il modello vede solo i punti di Training e cerca una curva che ne catturi l'andamento reale.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1, xLabel: "x", yLabel: "y" });
            trPts.forEach(([x, y], i) => G.drawDot(ctx, ...pl.toPt(x, y), C.blue, 6.5, { alpha: subT(t, i * 0.1, i * 0.1 + 0.4) }));
          },
        },
        {
          title: `Fit Polinomiale di Grado ${deg}`,
          formula: `Train MSE = ${c("green", fmt(trMse, 3))}`,
          caption: deg === 9 ? "Una curva troppo flessibile insegue anche le piccole oscillazioni casuali!" : "Tracciamo la funzione appresa dal modello sui punti di Training.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, fn, 0.2, 4.5, C.teal, subT(t, 0.1, 0.85));
            trPts.forEach(([x, y]) => G.drawDot(ctx, ...pl.toPt(x, y), C.blue, 6));
          },
        },
        {
          title: "Test su Validation Set mai visto",
          formula: `Validation MSE = ${c(vaMse > 0.15 ? "red" : "green", `<b>${fmt(vaMse, 3)}</b>`)}`,
          caption: "Appaiono 5 nuovi punti di Validation (oro): i segmenti rossi misurano il vero errore di generalizzazione.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, fn, 0.2, 4.5, C.teal, 1);
            trPts.forEach(([x, y]) => G.drawDot(ctx, ...pl.toPt(x, y), C.blue, 5, { alpha: 0.45 }));
            vaPts.forEach(([x, y], i) => {
              const [px, py] = pl.toPt(x, y);
              const [, pyH] = pl.toPt(x, fn(x));
              G.drawSegment(ctx, px, py, px, pyH, C.red, subT(t, i * 0.1, i * 0.1 + 0.55), { lineWidth: 2.4 });
              G.drawDot(ctx, px, py, C.gold, 6.5, { alpha: subT(t, i * 0.1, i * 0.1 + 0.4) });
            });
          },
        },
        {
          title: "Curva a U Bias–Variance",
          formula: `Grado ${deg} &rArr; ${c(deg === 3 ? "green" : "red", `<b>${label}</b>`)}`,
          caption: "Troppo semplice = alto errore ovunque; troppo complesso = errore zero sul Train ma alto sul Validation!",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: 0.5, xMax: 10, yMin: 0, yMax: 1.0, padL: 70, padR: 50, padT: 40, padB: 48 });
            G.drawNumberPlane(ctx, pl, { stepX: 2, stepY: 0.25, xLabel: "Grado", yLabel: "Errore" });
            G.drawCurve(ctx, pl, (d) => 0.65 * Math.exp(-0.35 * d) + 0.04, 1, 9.5, C.blue, subT(t, 0, 0.7));
            G.drawCurve(ctx, pl, (d) => 0.65 * Math.exp(-0.35 * d) + 0.008 * Math.max(0, d - 2.5) ** 2 + 0.06, 1, 9.5, C.red, subT(t, 0.15, 0.85));
            const vy = 0.65 * Math.exp(-0.35 * deg) + 0.008 * Math.max(0, deg - 2.5) ** 2 + 0.06;
            G.drawDot(ctx, ...pl.toPt(deg, vy), C.yellow, 8, { halo: true, alpha: subT(t, 0.6, 1) });
            G.drawLabel(ctx, label, W * 0.55, 58, deg === 3 ? C.green : C.red, { mono: true, size: 15 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     11. CONFUSION MATRIX & F1 (Slides 20 & 21)
     ======================================================================== */
  B.register("confusion_matrix", (p) => {
    const tp = Number(p.tp ?? 8), fp = Number(p.fp ?? 4), fn = Number(p.fn ?? 2);
    const tn = Math.max(0, Number(p.tn ?? 100 - tp - fp - fn));
    const total = Math.max(1, tp + fp + fn + tn);
    const acc = (tp + tn) / total;
    const prec = tp + fp > 0 ? tp / (tp + fp) : 0;
    const rec = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;

    const drawGrid100 = (ctx, t, filterFn) => {
      const cells = [];
      for (let i = 0; i < 100; i++) {
        let kind = "tn";
        if (i < tp) kind = "tp";
        else if (i < tp + fp) kind = "fp";
        else if (i < tp + fp + fn) kind = "fn";
        const col = kind === "tp" ? C.green : kind === "fp" ? C.gold : kind === "fn" ? C.red : C.blue;
        const dim = filterFn && !filterFn(kind);
        cells.push({ kind, col, dim });
      }
      const ox = 255, oy = 58, step = 36;
      cells.forEach((cell, i) => {
        const r = Math.floor(i / 10), colIdx = i % 10;
        const a = subT(t, (i / 100) * 0.45, (i / 100) * 0.45 + 0.35) * (cell.dim ? 0.16 : 0.95);
        G.drawDot(ctx, ox + colIdx * step, oy + r * step, cell.col, cell.dim ? 6 : 9, { alpha: a });
      });
    };

    return {
      title: "Confusion Matrix: Precision, Recall e Media Armonica F1",
      paramsSummary: `TP=${tp} FP=${fp} FN=${fn} TN=${tn}`,
      steps: [
        {
          title: "I 100 esempi colorati per esito",
          formula: `${c("green", `TP=${tp}`)} &nbsp; ${c("gold", `FP=${fp}`)} &nbsp; ${c("red", `FN=${fn}`)} &nbsp; ${c("blue", `TN=${tn}`)}`,
          caption: "Ogni pallino rappresenta un tweet: verdi i veri positivi, gialli i falsi allarmi, rossi i mancati, blu i veri negativi.",
          draw(ctx, t) {
            drawGrid100(ctx, t, null);
          },
        },
        {
          title: "Accuracy = (TP + TN) / Totale",
          formula: `Accuracy = ${frac(`${tp} + ${tn}`, String(total))} = ${c("yellow", `<b>${fmt(acc * 100, 1)}%</b>`)}`,
          caption: "L'Accuracy guarda solo se abbiamo indovinato, ma con tanti TN blu può sembrare altissima anche ignorando la classe rara!",
          draw(ctx, t) {
            drawGrid100(ctx, 1, (k) => k === "tp" || k === "tn");
            G.drawLabel(ctx, `Accuracy = ${fmt(acc * 100, 1)}%`, 730, 220, C.yellow, { mono: true, size: 16, alpha: subT(t, 0.2, 0.8) });
          },
        },
        {
          title: "Precision = TP / (TP + FP)",
          formula: `Precision = ${frac(String(tp), `${tp} + ${fp}`)} = ${c("gold", `<b>${fmt(prec * 100, 1)}%</b>`)}`,
          caption: "Isoliamo solo i casi predetti Positivi (Verdi + Gialli): quanti di questi allarmi erano davvero giusti?",
          draw(ctx, t) {
            drawGrid100(ctx, 1, (k) => k === "tp" || k === "fp");
            G.drawLabel(ctx, `Precision = ${fmt(prec * 100, 1)}%`, 730, 220, C.gold, { mono: true, size: 16, alpha: subT(t, 0.2, 0.8) });
          },
        },
        {
          title: "Recall = TP / (TP + FN)",
          formula: `Recall = ${frac(String(tp), `${tp} + ${fn}`)} = ${c("teal", `<b>${fmt(rec * 100, 1)}%</b>`)}`,
          caption: "Isoliamo tutti i veri Positivi (Verdi + Rossi): quanti siamo riusciti a catturarne senza lasciarceli sfuggire?",
          draw(ctx, t) {
            drawGrid100(ctx, 1, (k) => k === "tp" || k === "fn");
            G.drawLabel(ctx, `Recall = ${fmt(rec * 100, 1)}%`, 730, 220, C.teal, { mono: true, size: 16, alpha: subT(t, 0.2, 0.8) });
          },
        },
        {
          title: "Media Armonica F1 (punisce gli squilibri)",
          formula: `F1 = ${frac(`2 &middot; ${fmt(prec, 2)} &middot; ${fmt(rec, 2)}`, `${fmt(prec, 2)} + ${fmt(rec, 2)}`)} = ${c("green", `<b>${fmt(f1 * 100, 1)}%</b>`)}`,
          caption: "La media armonica resta bassa se anche uno solo tra Precision e Recall crolla, evitando l'inganno dell'Accuracy Paradox.",
          draw(ctx, t, W) {
            const rows = [
              ["Precision", prec, C.gold],
              ["Recall", rec, C.teal],
              ["F1 (Armonica)", f1, C.green],
              ["Media Aritm.", (prec + rec) * 0.5, C.muted],
            ];
            rows.forEach(([lbl, v, col], i) => {
              const y = 105 + i * 78;
              G.drawLabel(ctx, lbl, 140, y + 14, col, { size: 15, align: "left" });
              G.drawBar(ctx, 310, y, v * 410, 26, col, subT(t, i * 0.12, i * 0.12 + 0.55), { horizontal: true });
              G.drawLabel(ctx, `${fmt(v * 100, 1)}%`, 745, y + 14, col, { mono: true, size: 14, align: "left" });
            });
            G.drawLabel(ctx, "F1 ≤ Media Aritmetica sempre", W * 0.5, 430, C.white, { mono: true, size: 13 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     12. ROC-AUC & THRESHOLD SWEEP (Slides 22 & 23 & Study Lab Sim 2)
     ======================================================================== */
  B.register("roc_auc", (p) => {
    const tau = Number(p.tau ?? 0.5);
    const pow = Number(p.pow ?? 0.22);
    const auc = Number(p.auc ?? 0.901);
    const posShare = Number(p.posShare ?? 0.033);
    const fpr = Math.pow(1 - tau, 1.5 / Math.max(0.08, pow));
    const tpr = auc <= 0.51 ? 1 - tau : Math.min(0.995, Math.pow(fpr, pow));

    const makeROCPlane = (W, H) => G.makePlane(W, H, { xMin: 0, xMax: 1, yMin: 0, yMax: 1, padL: 84, padR: 84, padT: 36, padB: 46 });

    return {
      title: "Curva ROC, Soglia τ & Integrale AUC",
      paramsSummary: `τ=${fmt(tau, 2)} | AUC=${fmt(auc, 3)} | Pos=${fmt(posShare * 100, 1)}%`,
      steps: [
        {
          title: "Distribuzioni dei punteggi Negativi (−) vs Positivi (+)",
          formula: `Soglia &tau; = ${c("yellow", fmt(tau, 2))} &nbsp;|&nbsp; Separazione AUC = ${c("green", fmt(auc, 3))}`,
          caption: "Ogni modello assegna uno score tra 0 e 1: migliore è il modello, più la campana Positiva (verde) si stacca a destra da quella Negativa (rossa).",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: 0, xMax: 1, yMin: 0, yMax: 1.2, padL: 64, padR: 48, padT: 36, padB: 46 });
            G.drawNumberPlane(ctx, pl, { stepX: 0.2, stepY: 0.5, xLabel: "Score", yLabel: "Densità" });
            const sep = auc <= 0.51 ? 0.02 : auc > 0.96 ? 0.52 : 0.34;
            G.drawCurve(ctx, pl, (x) => Math.exp(-((x - (0.5 - sep * 0.5)) ** 2) / 0.028), 0, 1, C.red, subT(t, 0.1, 0.7));
            G.drawCurve(ctx, pl, (x) => Math.exp(-((x - (0.5 + sep * 0.5)) ** 2) / 0.028), 0, 1, C.green, subT(t, 0.25, 0.85));
            const tx = pl.toX(tau);
            G.drawSegment(ctx, tx, pl.toY(0), tx, pl.toY(1.1), C.yellow, subT(t, 0.5, 1), { dash: [5, 4], lineWidth: 2.4 });
            G.drawLabel(ctx, `τ=${fmt(tau, 2)}`, tx, pl.toY(1.13), C.yellow, { mono: true, size: 13 });
          },
        },
        {
          title: "Tassi operativi FPR & TPR alla soglia τ",
          formula: `FPR = ${c("red", fmt(fpr, 3))} &nbsp;|&nbsp; TPR = Recall = ${c("green", fmt(tpr, 3))}`,
          caption: "A destra della soglia &tau; raccogliamo i Veri Positivi (TPR) ma anche eventuali Falsi Positivi (FPR).",
          draw(ctx, t, W, H) {
            const bars = [
              ["TPR (True Positive Rate)", tpr, C.green],
              ["FPR (False Positive Rate)", fpr, C.red],
              ["Quota Classe Rara", posShare, C.gold],
            ];
            bars.forEach(([lbl, v, col], i) => {
              const y = 120 + i * 95;
              G.drawLabel(ctx, lbl, 110, y + 14, col, { size: 15, align: "left" });
              G.drawBar(ctx, 360, y, Math.max(4, v * 380), 26, col, subT(t, i * 0.15, i * 0.15 + 0.55), { horizontal: true });
              G.drawLabel(ctx, fmt(v, 3), 765, y + 14, col, { mono: true, size: 14, align: "left" });
            });
          },
        },
        {
          title: "Proiezione sul Piano ROC [0, 1]²",
          formula: `Punto operativo P = (${c("red", fmt(fpr, 2))}, ${c("green", fmt(tpr, 2))})`,
          caption: "Il punto (0, 1) in alto a sinistra rappresenta il classificatore perfetto; la diagonale tratteggiata è il caso casuale (AUC = 0.50).",
          draw(ctx, t, W, H) {
            const pl = makeROCPlane(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 0.2, stepY: 0.2, xLabel: "FPR", yLabel: "TPR" });
            G.drawSegment(ctx, ...pl.toPt(0, 0), ...pl.toPt(1, 1), C.muted, 1, { dash: [5, 5], lineWidth: 1.5 });
            const [px, py] = pl.toPt(fpr, tpr);
            G.drawSegment(ctx, px, pl.toY(0), px, py, C.red, subT(t, 0.1, 0.6), { dash: [3, 3] });
            G.drawSegment(ctx, pl.toX(0), py, px, py, C.green, subT(t, 0.25, 0.75), { dash: [3, 3] });
            G.drawDot(ctx, px, py, C.yellow, 8, { halo: true, alpha: subT(t, 0.4, 1) });
          },
        },
        {
          title: "Spazzata animata della soglia τ: 1 → 0",
          formula: `Curva ROC generata variando &tau; su tutto [0, 1]`,
          caption: "Tracciando il punto operativo per ogni possibile soglia costruiamo l'intera curva ROC senza dipendere da una scelta singola di &tau;.",
          draw(ctx, t, W, H) {
            const pl = makeROCPlane(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 0.2, stepY: 0.2, xLabel: "FPR", yLabel: "TPR" });
            G.drawSegment(ctx, ...pl.toPt(0, 0), ...pl.toPt(1, 1), C.muted, 1, { dash: [5, 5] });
            G.drawCurve(ctx, pl, (x) => (auc <= 0.51 ? x : Math.pow(x, pow)), 0, 1, C.blue, subT(t, 0.05, 0.92), { lineWidth: 3.4 });
            G.drawDot(ctx, ...pl.toPt(fpr, tpr), C.yellow, 7, { halo: true });
          },
        },
        {
          title: "Area Under Curve (Integrale AUC)",
          formula: `AUC = &int;₀¹ TPR(FPR) d(FPR) = ${c("green", `<b>${fmt(auc, 3)}</b>`)}`,
          caption: "L'area sotto la curva equivale alla probabilità che il modello assegni a un esempio Positivo uno score più alto di uno Negativo.",
          draw(ctx, t, W, H) {
            const pl = makeROCPlane(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 0.2, stepY: 0.2, xLabel: "FPR", yLabel: "TPR" });
            const strips = 28;
            const rev = subT(t, 0.05, 0.8);
            const k = Math.floor(strips * rev);
            const dx = 1 / strips;
            for (let i = 0; i < k; i++) {
              const x = (i + 0.5) * dx;
              const y = auc <= 0.51 ? x : Math.pow(x, pow);
              const px = pl.toX(i * dx), pw = dx * pl.plotW - 1;
              const py = pl.toY(y), ph = pl.toY(0) - py;
              G.drawBar(ctx, px, py, pw, ph, C.teal, 1, { alpha: 0.28, border: false, radius: 1 });
            }
            G.drawCurve(ctx, pl, (x) => (auc <= 0.51 ? x : Math.pow(x, pow)), 0, 1, C.blue, 1, { lineWidth: 3 });
            G.drawLabel(ctx, `AUC = ${fmt(auc, 3)}`, ...pl.toPt(0.55, 0.35), C.green, { mono: true, size: 20 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     13. PERCEPTRON (Slide 25)
     ======================================================================== */
  B.register("perceptron", (p) => {
    const x1 = Number(p.x1 ?? 1), x2 = Number(p.x2 ?? 1), x3 = Number(p.x3 ?? 0);
    const ws = [2, 2, -3];
    const xs = [x1, x2, x3];
    const prods = xs.map((x, i) => x * ws[i]);
    const z = prods.reduce((a, b) => a + b, 0);
    const fires = z >= 2;

    const drawGraph = (ctx, t, stage) => {
      const inY = [120, 240, 360], inX = 180, sumX = 470, sumY = 240, outX = 720;
      const lbls = ["Sole", "Caldo", "Traffico"];
      xs.forEach((x, i) => {
        const col = x === 0 ? C.muted : ws[i] > 0 ? C.green : C.red;
        G.drawArrow(ctx, inX + 26, inY[i], sumX - 38, sumY, col, stage >= 2 ? subT(t, 0, 0.8) : 1, { lineWidth: x ? 3 : 1.5 });
        G.drawDot(ctx, inX, inY[i], x ? C.blue : C.muted, 20);
        G.drawLabel(ctx, `${lbls[i]} (${x})`, inX - 65, inY[i], C.white, { size: 13, align: "right" });
        G.drawLabel(ctx, `w=${signed(ws[i], 0)}`, (inX + sumX) * 0.5 - 15, (inY[i] + sumY) * 0.5 - 12, col, { mono: true, size: 12 });
      });
      G.drawDot(ctx, sumX, sumY, stage >= 3 ? C.gold : C.blue, 34, { halo: stage >= 3 });
      G.drawLabel(ctx, stage >= 3 ? `Σ=${z}` : "Σ", sumX, sumY, C.bg, { mono: true, size: 15, bg: false });
      G.drawArrow(ctx, sumX + 38, sumY, outX - 28, sumY, fires ? C.green : C.red, stage >= 4 ? subT(t, 0, 0.8) : 0.2);
      G.drawDot(ctx, outX, sumY, stage >= 5 ? (fires ? C.green : C.red) : C.muted, 26, { halo: stage >= 5 });
      G.drawLabel(ctx, stage >= 5 ? (fires ? "1" : "0") : "?", outX, sumY, C.bg, { mono: true, size: 16, bg: false });
    };

    return {
      title: "Percettrone Decisionale a 3 Ingressi",
      paramsSummary: `x=[${xs.join(",")}] | z=${z}`,
      steps: [
        {
          title: "Topologia del Neurone",
          formula: `Ingressi: x=[${xs.join(", ")}] &nbsp;|&nbsp; Pesi: w=[+2, +2, −3]`,
          caption: "Ogni input entra lungo una sinapsi pesata: Sole e Caldo spingono verso sì (+2), Traffico frena (−3).",
          draw: (ctx, t) => drawGraph(ctx, t, 1),
        },
        {
          title: "Impulsi pesati wᵢ·xᵢ",
          formula: `w₁x₁=${signed(prods[0], 0)}, &nbsp;w₂x₂=${signed(prods[1], 0)}, &nbsp;w₃x₃=${signed(prods[2], 0)}`,
          caption: "Gli input spenti (=0) moltiplicati per il peso danno contributo nullo.",
          draw: (ctx, t) => drawGraph(ctx, t, 2),
        },
        {
          title: "Somma nel soma Σ wᵢxᵢ",
          formula: `z = (${signed(prods[0], 0)}) + (${signed(prods[1], 0)}) + (${signed(prods[2], 0)}) = ${c("gold", `<b>${z}</b>`)}`,
          caption: "Il corpo del neurone somma algebricamente tutti i contributi.",
          draw: (ctx, t) => drawGraph(ctx, t, 3),
        },
        {
          title: "Funzione a gradino (Soglia θ = 2)",
          formula: `z = ${z} ${fires ? "&ge;" : "&lt;"} 2 &nbsp;(margine: ${signed(z - 2, 0)})`,
          caption: "Confrontiamo la somma z con la soglia di attivazione θ = 2.",
          draw: (ctx, t) => drawGraph(ctx, t, 4),
        },
        {
          title: "Attivazione finale",
          formula: `Output = ${c(fires ? "green" : "red", fires ? "<b>1 (VADO AL MARE!)</b>" : "<b>0 (RESTO A CASA)</b>")}`,
          caption: "Sostituendo il gradino con ReLU o Sigmoide otteniamo i neuroni differenziabili del Deep Learning moderno!",
          draw: (ctx, t) => drawGraph(ctx, t, 5),
        },
      ],
    };
  });

  /* ========================================================================
     14. RELU NEURON (Slide 26)
     ======================================================================== */
  B.register("relu", (p) => {
    const x = Number(p.x ?? 1), w = Number(p.w ?? 1.5), b = Number(p.b ?? -0.5);
    const wx = w * x, z = wx + b, out = Math.max(0, z);
    const makeP = (W, H) => G.makePlane(W, H, { xMin: -5, xMax: 5, yMin: -1, yMax: 5, padL: 64, padR: 48, padT: 32, padB: 42 });

    return {
      title: "Neurone ReLU(w·x + b): Scaling, Bias & Non-Linearità",
      paramsSummary: `x=${fmt(x, 1)}, w=${fmt(w, 1)}, b=${fmt(b, 1)}`,
      steps: [
        {
          title: "1. Moltiplicazione lineare w · x",
          formula: `${c("blue", fmt(w, 1))} &times; ${c("gold", fmt(x, 1))} = ${c("teal", fmt(wx, 2))}`,
          caption: "Il peso w amplifica o inverte il segnale in ingresso x sulla retta dei numeri.",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: -6, xMax: 6, yMin: -1, yMax: 1, padL: 64, padR: 48, padT: 40, padB: 40 });
            const y0 = pl.toY(0);
            G.drawSegment(ctx, pl.toX(-5.5), y0, pl.toX(5.5), y0, C.axis, 1);
            const cur = lerp(x, wx, subT(t, 0.2, 0.85));
            G.drawDot(ctx, pl.toX(clamp(cur, -5.5, 5.5)), y0, C.teal, 8, { halo: true });
            G.drawLabel(ctx, `w·x = ${fmt(wx, 2)}`, pl.toX(clamp(cur, -5, 5)), y0 - 28, C.teal, { mono: true, size: 14 });
          },
        },
        {
          title: "2. Aggiunta del Bias (+b)",
          formula: `z = ${fmt(wx, 2)} ${signed(b, 1)} = ${c("gold", `<b>${fmt(z, 2)}</b>`)}`,
          caption: "Il bias b sposta l'intero segnale a destra o a sinistra prima di decidere se il neurone deve accendersi.",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: -6, xMax: 6, yMin: -1, yMax: 1, padL: 64, padR: 48, padT: 40, padB: 40 });
            const y0 = pl.toY(0);
            G.drawSegment(ctx, pl.toX(-5.5), y0, pl.toX(5.5), y0, C.axis, 1);
            G.drawDot(ctx, pl.toX(clamp(wx, -5.5, 5.5)), y0, C.muted, 6);
            G.drawArrow(ctx, pl.toX(clamp(wx, -5.5, 5.5)), y0 - 24, pl.toX(clamp(z, -5.5, 5.5)), y0 - 24, C.gold, subT(t, 0.15, 0.85), { label: `z=${fmt(z, 2)}` });
          },
        },
        {
          title: "3. Curva a gomito ReLU(z) = max(0, z)",
          formula: `ReLU(z) = 0 se z &le; 0, &nbsp; z se z &gt; 0`,
          caption: "Senza questa piega a zero, una rete profonda sarebbe equivalente a una singola moltiplicazione lineare!",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1, xLabel: "z", yLabel: "ReLU" });
            G.drawCurve(ctx, pl, (v) => Math.max(0, v), -4.8, 4.8, C.blue, subT(t, 0.1, 0.85), { lineWidth: 3.2 });
          },
        },
        {
          title: "4. Valutazione sul grafico",
          formula: `ReLU(${c("gold", fmt(z, 2))}) = ${c(out > 0 ? "green" : "red", `<b>${fmt(out, 2)}</b>`)}`,
          caption: "Proiettiamo z verticalmente sulla curva ReLU.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (v) => Math.max(0, v), -4.8, 4.8, C.blue, 1, { lineWidth: 3 });
            const zc = clamp(z, -4.8, 4.8), oc = clamp(out, 0, 4.8);
            const [px, py] = pl.toPt(zc, oc);
            G.drawSegment(ctx, px, pl.toY(0), px, py, C.gold, subT(t, 0.1, 0.6), { dash: [4, 4] });
            G.drawDot(ctx, px, py, out > 0 ? C.green : C.red, 8, { halo: true });
          },
        },
        {
          title: "5. Stato del neurone & gradiente",
          formula: out > 0 ? `Neurone ${c("green", "ACCESO")} &nbsp;|&nbsp; d(ReLU)/dz = ${c("green", "1")}` : `Neurone ${c("red", "SPENTO (Dead ReLU)")} &nbsp;|&nbsp; d(ReLU)/dz = ${c("red", "0")}`,
          caption: out > 0 ? "Quando z > 0 il gradiente passa intatto (1), evitando la saturazione della sigmoide." : "Quando z ≤ 0 il neurone è spento e il gradiente locale si annulla.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            G.drawCurve(ctx, pl, (v) => Math.max(0, v), -4.8, 4.8, C.blue, 1, { lineWidth: 3 });
            const zc = clamp(z, -4.8, 4.8), oc = clamp(out, 0, 4.8);
            G.drawDot(ctx, ...pl.toPt(zc, oc), out > 0 ? C.green : C.red, 8, { halo: true });
            G.drawLabel(ctx, out > 0 ? "ACCESO (grad = 1)" : "SPENTO (grad = 0)", W * 0.5, 42, out > 0 ? C.green : C.red, { mono: true, size: 16 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     15. BACKPROPAGATION CHAIN RULE (Slide 27)
     ======================================================================== */
  B.register("backprop", (p) => {
    const x = Number(p.x ?? 2), w1 = Number(p.w1 ?? 3), w2 = Number(p.w2 ?? 4), yTrue = Number(p.target ?? 20), lr = Number(p.lr ?? 0.02);
    const h = w1 * x, yHat = w2 * h, err = yHat - yTrue, loss = 0.5 * err * err;
    const gw2 = err * h, gw1 = err * w2 * x;
    const w1n = w1 - lr * gw1, w2n = w2 - lr * gw2;
    const lossNew = 0.5 * (w2n * (w1n * x) - yTrue) ** 2;

    const drawNet = (ctx, t, phase) => {
      const xs = [130, 340, 560, 770], cy = 230;
      const lbls = [`x=${x}`, `h=${phase >= 2 ? h : "?"}`, `ŷ=${phase >= 2 ? yHat : "?"}`, `L=${phase >= 2 ? fmt(loss, 1) : "?"}`];
      const eCols = [C.blue, C.blue, C.gold];
      for (let i = 0; i < 3; i++) {
        G.drawArrow(ctx, xs[i] + 28, cy, xs[i + 1] - 28, cy, eCols[i], phase === 2 ? subT(t, i * 0.25, i * 0.25 + 0.35) : 1);
      }
      G.drawLabel(ctx, `× w₁=${w1}`, (xs[0] + xs[1]) * 0.5, cy - 26, C.blue, { mono: true, size: 13 });
      G.drawLabel(ctx, `× w₂=${w2}`, (xs[1] + xs[2]) * 0.5, cy - 26, C.blue, { mono: true, size: 13 });
      G.drawLabel(ctx, `y=${yTrue}`, (xs[2] + xs[3]) * 0.5, cy - 26, C.gold, { mono: true, size: 13 });

      if (phase >= 3) {
        G.drawArrow(ctx, xs[3] - 28, cy + 52, xs[2] + 28, cy + 52, C.red, phase === 3 ? subT(t, 0.1, 0.8) : 1);
        G.drawLabel(ctx, `∂L/∂ŷ = ${signed(err, 0)}`, (xs[2] + xs[3]) * 0.5, cy + 78, C.red, { mono: true, size: 12 });
      }
      if (phase >= 4) {
        G.drawArrow(ctx, xs[2] - 28, cy + 52, xs[1] + 28, cy + 52, C.red, phase === 4 ? subT(t, 0.1, 0.8) : 1);
        G.drawLabel(ctx, `∂L/∂w₂ = ${gw2}`, (xs[1] + xs[2]) * 0.5, cy + 78, C.red, { mono: true, size: 12 });
      }
      if (phase >= 5) {
        G.drawArrow(ctx, xs[1] - 28, cy + 52, xs[0] + 28, cy + 52, C.red, subT(t, 0.1, 0.7));
        G.drawLabel(ctx, `∂L/∂w₁ = ${gw1}`, (xs[0] + xs[1]) * 0.5, cy + 78, C.red, { mono: true, size: 12 });
      }
      xs.forEach((nx, i) => {
        G.drawDot(ctx, nx, cy, i === 3 ? C.red : C.blue, 26);
        G.drawLabel(ctx, lbls[i], nx, cy, C.bg, { mono: true, size: 12, bg: false });
      });
    };

    return {
      title: "Forward Pass & Backpropagation (Chain Rule)",
      paramsSummary: `x=${x}, w₁=${w1}, w₂=${w2}, target=${yTrue}`,
      steps: [
        {
          title: "1. Grafo Computazionale",
          formula: `x &rarr; h = w₁&middot;x &rarr; ŷ = w₂&middot;h &rarr; L = &frac12;(ŷ − y)&sup2;`,
          caption: "Ogni rete neurale è una catena di funzioni semplici composte l'una dentro l'altra.",
          draw: (ctx, t) => drawNet(ctx, t, 1),
        },
        {
          title: "2. Forward Pass (da sinistra a destra)",
          formula: `h = 3&times;2 = ${c("blue", h)} &nbsp;&rarr;&nbsp; ŷ = 4&times;6 = ${c("blue", yHat)} &nbsp;&rarr;&nbsp; e = ${c("gold", signed(err, 0))}, &nbsp;L = ${c("red", fmt(loss, 1))}`,
          caption: "Calcoliamo l'uscita e l'errore finale L = 8.0 che dobbiamo ridurre.",
          draw: (ctx, t) => drawNet(ctx, t, 2),
        },
        {
          title: "3. Onda Backward dall'errore",
          formula: `${frac("∂L", "∂ŷ")} = ŷ − y = ${yHat} − ${yTrue} = ${c("red", `<b>${signed(err, 0)}</b>`)}`,
          caption: "La derivata della Loss rispetto alla predizione misura di quanto ŷ ha sforato il bersaglio.",
          draw: (ctx, t) => drawNet(ctx, t, 3),
        },
        {
          title: "4. Chain Rule su w₂",
          formula: `${frac("∂L", "∂w₂")} = ${frac("∂L", "∂ŷ")} &middot; ${frac("∂ŷ", "∂w₂")} = (${signed(err, 0)}) &times; h(${h}) = ${c("red", `<b>${gw2}</b>`)}`,
          caption: "Per capire la colpa di w₂ moltiplichiamo l'errore in uscita per il segnale h che entrava in w₂.",
          draw: (ctx, t) => drawNet(ctx, t, 4),
        },
        {
          title: "5. Chain Rule su w₁ & Aggiornamento",
          formula: `${frac("∂L", "∂w₁")} = ${signed(err, 0)} &times; w₂(${w2}) &times; x(${x}) = ${c("red", `<b>${gw1}</b>`)} &nbsp;&rArr;&nbsp; L scende da ${fmt(loss, 1)} a ${c("green", `<b>${fmt(lossNew, 2)}</b>`)}`,
          caption: "Propagando all'indietro aggiorniamo tutti i pesi insieme: in un solo passo (lr=0.02) la Loss crolla!",
          draw: (ctx, t) => drawNet(ctx, t, 5),
        },
      ],
    };
  });

  /* ========================================================================
     16. MINI-BATCH CALCULATOR (Slide 28)
     ======================================================================== */
  B.register("minibatch", (p) => {
    const total = Number(p.total ?? 300), bs = Math.max(1, Number(p.bs ?? 16));
    const fullB = Math.floor(total / bs), rem = total % bs, stepsEp = Math.ceil(total / bs);
    return {
      title: "Mini-Batch SGD: Compromesso Velocità & Rumore",
      paramsSummary: `${total} esempi | Batch = ${bs}`,
      steps: [
        {
          title: "I 300 esempi del training (N=50/classe)",
          formula: `Dataset = ${c("blue", `${total} tweet`)} (6 classi &times; 50)`,
          caption: "Invece di calcolare il gradiente su tutti i 300 esempi insieme (lento) o 1 alla volta (rumoroso), dividiamo in blocchi.",
          draw(ctx, t) {
            const cols = [C.blue, C.gold, C.teal, C.purple, C.green, C.red];
            const ox = 150, oy = 70;
            const rev = subT(t, 0, 0.85);
            const showN = Math.floor(300 * rev);
            for (let i = 0; i < showN; i++) {
              const r = Math.floor(i / 25), c2 = i % 25;
              ctx.fillStyle = cols[Math.floor(i / 50) % 6];
              ctx.fillRect(ox + c2 * 24, oy + r * 28, 18, 20);
            }
          },
        },
        {
          title: `Suddivisione in pacchetti da ${bs}`,
          formula: `${total} = (${c("green", fullB)} &times; ${bs}) + ${c("gold", `${rem} resto`)}`,
          caption: "Ogni blocco fornisce una stima abbastanza pulita del gradiente sfruttando il calcolo parallelo della GPU.",
          draw(ctx, t) {
            const cols = 6, wB = 96, hB = 48;
            for (let i = 0; i < stepsEp; i++) {
              const r = Math.floor(i / cols), c2 = i % cols;
              const isRem = i === stepsEp - 1 && rem > 0;
              const a = subT(t, (i / stepsEp) * 0.6, (i / stepsEp) * 0.6 + 0.35);
              G.drawBar(ctx, 130 + c2 * (wB + 12), 75 + r * (hB + 14), wB, hB, isRem ? C.gold : C.teal, a, { horizontal: true });
              if (a > 0.4) G.drawLabel(ctx, isRem ? `${rem}` : `${bs}`, 130 + c2 * (wB + 12) + wB * 0.5, 75 + r * (hB + 14) + hB * 0.5, C.bg, { mono: true, size: 12, bg: false });
            }
          },
        },
        {
          title: "Numero di aggiornamenti per epoca",
          formula: `Passi/epoca = &lceil;${frac(String(total), String(bs))}&rceil; = ${c("yellow", `<b>${stepsEp} step</b>`)}`,
          caption: "Ogni epoca completa esegue esattamente questo numero di aggiornamenti AdamW dei pesi.",
          draw(ctx, t, W) {
            G.drawLabel(ctx, `${stepsEp} aggiornamenti dei pesi per epoca`, W * 0.5, 180, C.yellow, { mono: true, size: 22, alpha: subT(t, 0, 0.7) });
            G.drawBar(ctx, 180, 240, 540, 32, C.blue, subT(t, 0.2, 0.9), { horizontal: true });
          },
        },
        {
          title: "Totale su 10 Epoche",
          formula: `10 epoche &times; ${stepsEp} step = ${c("green", `<b>${stepsEp * 10} aggiornamenti totali</b>`)}`,
          caption: "Batch troppo grandi riducono gli aggiornamenti e occupano troppa VRAM; batch da 16–32 bilanciano velocità e generalizzazione.",
          draw(ctx, t, W) {
            for (let e = 0; e < 10; e++) {
              G.drawBar(ctx, 140 + e * 62, 160, 48, 120, C.green, subT(t, e * 0.06, e * 0.06 + 0.4));
              G.drawLabel(ctx, `E${e + 1}`, 164 + e * 62, 300, C.muted, { mono: true, size: 11 });
            }
            G.drawLabel(ctx, `Totale: ${stepsEp * 10} step AdamW`, W * 0.5, 85, C.green, { mono: true, size: 18 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     17. EARLY STOPPING (Slide 29)
     ======================================================================== */
  B.register("early_stop", (p) => {
    const pat = Number(p.patience ?? 5);
    const tr = [1.8, 1.2, 0.8, 0.5, 0.35, 0.2, 0.12, 0.08, 0.05, 0.03];
    const va = [1.8, 1.3, 0.93, 0.97, 1.15, 1.25, 1.35, 1.48, 1.6, 1.75];
    const stopEp = Math.min(10, 3 + pat);
    const makeP = (W, H) => G.makePlane(W, H, { xMin: 1, xMax: 10, yMin: 0, yMax: 2.0, padL: 64, padR: 48, padT: 32, padB: 42 });

    const drawLines = (ctx, pl, maxI, t = 1) => {
      const n = Math.min(maxI, Math.floor(t * (maxI - 1)) + 1);
      for (let i = 0; i < n - 1; i++) {
        G.drawSegment(ctx, ...pl.toPt(i + 1, tr[i]), ...pl.toPt(i + 2, tr[i + 1]), C.teal, 1, { lineWidth: 2.8 });
        G.drawSegment(ctx, ...pl.toPt(i + 1, va[i]), ...pl.toPt(i + 2, va[i + 1]), C.red, 1, { lineWidth: 2.8 });
      }
    };

    return {
      title: "Early Stopping & Rollback dei Pesi Ottimali",
      paramsSummary: `Patience = ${pat} | Stop a Epoca ${stopEp}`,
      steps: [
        {
          title: "1. Discesa parallela di Train & Validation Loss",
          formula: `Epoche 1&rarr;3: Train=${c("teal", "0.80")}, Val=${c("red", "0.93")}`,
          caption: "All'inizio il modello impara regole generali: entrambe le curve scendono insieme.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.5, xLabel: "Epoca", yLabel: "Loss" });
            drawLines(ctx, pl, 3, subT(t, 0.1, 0.95));
          },
        },
        {
          title: "2. Minimo globale di Validation all'Epoca 3",
          formula: `Best Val Loss = ${c("green", "0.93")} (salviamo checkpoint pesi W*)`,
          caption: "All'Epoca 3 tocchiamo il punto più basso sulla Validation: salviamo una copia dei pesi in memoria.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.5 });
            drawLines(ctx, pl, 4, 1);
            G.drawDot(ctx, ...pl.toPt(3, 0.93), C.green, 8, { halo: true, alpha: subT(t, 0.2, 0.9) });
            G.drawLabel(ctx, "Best W* (0.93)", ...pl.toPt(3, 0.68), C.green, { mono: true, size: 12 });
          },
        },
        {
          title: `3. Conteggio Patience = 1..${pat}`,
          formula: `Gap Overfitting cresce: Train ${c("teal", fmt(tr[stopEp - 1], 2))} vs Val ${c("red", fmt(va[stopEp - 1], 2))}`,
          caption: "La Train Loss continua a scendere, ma la Validation Loss risale: il contatore di pazienza avanza ad ogni epoca senza miglioramenti.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.5 });
            drawLines(ctx, pl, stopEp, subT(t, 0.05, 0.95));
            G.drawDot(ctx, ...pl.toPt(3, 0.93), C.green, 7);
          },
        },
        {
          title: `4. Scatta l'Early Stopping all'Epoca ${stopEp}`,
          formula: `Stop = Epoca 3 + Patience(${pat}) = ${c("yellow", `<b>Epoca ${stopEp}</b>`)}`,
          caption: "Raggiunta la pazienza massima, fermiamo l'addestramento per risparmiare tempo GPU ed evitare ulteriore overfitting.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.5 });
            drawLines(ctx, pl, stopEp, 1);
            G.drawSegment(ctx, pl.toX(stopEp), pl.toY(0), pl.toX(stopEp), pl.toY(1.9), C.yellow, subT(t, 0.1, 0.8), { dash: [6, 4], lineWidth: 2.4 });
            G.drawLabel(ctx, `STOP E${stopEp}`, pl.toX(stopEp), pl.toY(1.94), C.yellow, { mono: true, size: 13 });
          },
        },
        {
          title: "5. Rollback automatico ai pesi dell'Epoca 3",
          formula: `Modello finale = Checkpoint ${c("green", "Epoca 3 (Val=0.93)")}`,
          caption: "Non usiamo i pesi dell'Epoca di stop: torniamo indietro e carichiamo il modello migliore salvato all'Epoca 3!",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.5 });
            drawLines(ctx, pl, stopEp, 1);
            G.drawArrow(ctx, ...pl.toPt(stopEp, va[stopEp - 1]), ...pl.toPt(3, 0.93), C.green, subT(t, 0.15, 0.9), { label: "Rollback W*", lineWidth: 3 });
            G.drawDot(ctx, ...pl.toPt(3, 0.93), C.green, 8, { halo: true });
          },
        },
      ],
    };
  });

  /* ========================================================================
     18. VRAM CALCULATION (Slide 30)
     ======================================================================== */
  B.register("vram", (p) => {
    const mode = p.mode || "bf16";
    const info = {
      fp32: { label: "FP32 (32 bit)", bits: 32, base: 12.36, extra: 2.4, col: C.red, msg: "OUT OF MEMORY su RTX 4070 Ti (12 GB)!" },
      bf16: { label: "bfloat16 (16 bit)", bits: 16, base: 6.18, extra: 1.8, col: C.blue, msg: "Perfetto per inferenza veloce ICL!" },
      nf4: { label: "4-bit NF4 (QLoRA)", bits: 4, base: 1.8, extra: 2.0, col: C.green, msg: "Entra comodo con spazio per gradienti LoRA!" },
    }[mode] || { label: "bfloat16", bits: 16, base: 6.18, extra: 1.8, col: C.blue, msg: "Inferenza ICL" };

    return {
      title: "Calcolo Memoria VRAM: Qwen2.5-3B su RTX 4070 Ti (12 GB)",
      paramsSummary: info.label,
      steps: [
        {
          title: "1. Volume dei parametri del modello",
          formula: `P = 3.09 &times; 10&sup9; parametri`,
          caption: "Qwen2.5-3B-Instruct contiene oltre 3 miliardi di numeri (pesi delle matrici Q/K/V/MLP) che vanno caricati sulla GPU.",
          draw(ctx, t, W) {
            G.drawLabel(ctx, "3,090,000,000 parametri", W * 0.5, 200, C.blue, { mono: true, size: 22, alpha: subT(t, 0, 0.7) });
            G.drawBar(ctx, 180, 250, 540, 28, C.blue, subT(t, 0.2, 0.9), { horizontal: true });
          },
        },
        {
          title: "2. Peso in byte per parametro",
          formula: `VRAM<sub>pesi</sub> = 3.09B &times; ${frac(`${info.bits} bit`, "8")} &approx; ${c(info.col === C.red ? "red" : "gold", `<b>${fmt(info.base, 2)} GB</b>`)}`,
          caption: "Dimezzando o quartando i bit per peso, tagliamo drasticamente l'occupazione di memoria mantenendo quasi intatta l'intelligenza.",
          draw(ctx, t) {
            const xLimit = 140 + (12 / 15) * 620;
            G.drawSegment(ctx, xLimit, 130, xLimit, 330, C.red, 1, { dash: [6, 4], lineWidth: 2 });
            G.drawLabel(ctx, "Limite 12 GB", xLimit, 110, C.red, { mono: true, size: 13 });
            G.drawBar(ctx, 140, 210, (info.base / 15) * 620, 48, info.col, subT(t, 0.1, 0.85), { horizontal: true });
            G.drawLabel(ctx, `Pesi Base: ${fmt(info.base, 2)} GB`, 250, 280, info.col, { mono: true, size: 14 });
          },
        },
        {
          title: "3. Budget totale con KV-Cache & Attivazioni",
          formula: `Totale = ${fmt(info.base, 2)} + ${fmt(info.extra, 1)} = ${c(info.base + info.extra > 12 ? "red" : "green", `<b>${fmt(info.base + info.extra, 2)} GB / 12 GB</b>`)}`,
          caption: info.msg,
          draw(ctx, t) {
            const xLimit = 140 + (12 / 15) * 620;
            G.drawSegment(ctx, xLimit, 130, xLimit, 330, C.red, 1, { dash: [6, 4], lineWidth: 2 });
            G.drawLabel(ctx, "RTX 4070 Ti = 12 GB", xLimit, 110, C.red, { mono: true, size: 13 });
            const wBase = (info.base / 15) * 620;
            const wExt = (info.extra / 15) * 620;
            G.drawBar(ctx, 140, 200, wBase, 46, info.col, 1, { horizontal: true });
            G.drawBar(ctx, 140 + wBase + 2, 200, wExt, 46, C.purple, subT(t, 0.2, 0.8), { horizontal: true });
            G.drawLabel(ctx, info.msg, 450, 310, info.col, { mono: true, size: 15 });
          },
        },
        {
          title: "4. Confronto delle 3 precisioni",
          formula: `FP32: 14.8 GB (OOM) &nbsp;|&nbsp; bf16: 8.0 GB &nbsp;|&nbsp; NF4: ${c("green", "3.8 GB (QLoRA)")}`,
          caption: "Ecco perché QLoRA quantizza i pesi base a 4-bit NormalFloat (NF4) per poter fare fine-tuning su una singola GPU da 12 GB!",
          draw(ctx, t) {
            const rows = [["FP32 (32-bit)", 14.76, C.red], ["bfloat16 (16-bit)", 7.98, C.blue], ["NF4 QLoRA (4-bit)", 3.8, C.green]];
            const xLimit = 300 + (12 / 15) * 440;
            G.drawSegment(ctx, xLimit, 90, xLimit, 360, C.red, 1, { dash: [5, 4] });
            rows.forEach(([l, g, col], i) => {
              const y = 120 + i * 82;
              G.drawLabel(ctx, l, 110, y + 14, col, { size: 14, align: "left" });
              G.drawBar(ctx, 300, y, (g / 15) * 440, 26, col, subT(t, i * 0.15, i * 0.15 + 0.5), { horizontal: true });
              G.drawLabel(ctx, `${fmt(g, 1)} GB`, 755, y + 14, col, { mono: true, size: 13, align: "left" });
            });
          },
        },
      ],
    };
  });

  /* ========================================================================
     19. COSINE SIMILARITY (Slide 32)
     ======================================================================== */
  B.register("cosine", (p) => {
    const deg = Number(p.deg ?? 25);
    const rad = (deg * Math.PI) / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const makeP = (W, H) => G.makePlane(W, H, { xMin: -1.45, xMax: 1.45, yMin: -0.35, yMax: 1.35, padL: 64, padR: 48, padT: 32, padB: 42 });

    return {
      title: "Cosine Similarity: Angolo & Proiezione sul Cerchio Unitario",
      paramsSummary: `θ = ${deg}° | cos(θ) = ${signed(cos, 3)}`,
      steps: [
        {
          title: "1. Due embedding normalizzati sul cerchio unitario",
          formula: `||a|| = 1, &nbsp;||b|| = 1 &nbsp;|&nbsp; &theta; = ${c("yellow", `${deg}&deg;`)}`,
          caption: "Negli spazi semantici (come MiniLM a 384 dimensioni), la somiglianza dipende solo dall'angolo tra i vettori.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 0.5, stepY: 0.5 });
            const [ox, oy] = pl.toPt(0, 0);
            ctx.save(); ctx.strokeStyle = C.muted; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.ellipse(ox, oy, pl.pxPerX, pl.pxPerY, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
            G.drawArrow(ctx, ox, oy, ...pl.toPt(1, 0), C.blue, subT(t, 0.1, 0.6), { label: "a" });
            G.drawArrow(ctx, ox, oy, ...pl.toPt(cos, sin), C.gold, subT(t, 0.3, 0.85), { label: "b" });
            G.drawArcAngle(ctx, ox, oy, 45, 0, -rad, C.yellow, `θ=${deg}°`, subT(t, 0.55, 1));
          },
        },
        {
          title: "2. Proiezione ortogonale di b su a",
          formula: `proj<sub>a</sub>(b) = cos(${deg}&deg;) = ${c("teal", `<b>${signed(cos, 3)}</b>`)}`,
          caption: "La lunghezza dell'ombra che <b>b</b> proietta su <b>a</b> vale esattamente cos(θ).",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 0.5, stepY: 0.5 });
            const [ox, oy] = pl.toPt(0, 0);
            const [bx, by] = pl.toPt(cos, sin);
            const [px, py] = pl.toPt(cos, 0);
            G.drawArrow(ctx, ox, oy, ...pl.toPt(1, 0), C.blue, 1);
            G.drawArrow(ctx, ox, oy, bx, by, C.gold, 1);
            G.drawSegment(ctx, bx, by, px, py, C.muted, subT(t, 0.1, 0.6), { dash: [4, 4] });
            G.drawArrow(ctx, ox, oy, px, py, C.teal, subT(t, 0.35, 0.9), { lineWidth: 4, label: `cos=${fmt(cos, 2)}` });
          },
        },
        {
          title: "3. Formula completa della Cosine Similarity",
          formula: `cos(&theta;) = ${frac("a &middot; b", "||a|| ||b||")} = ${frac(fmt(cos, 4), "1 &times; 1")} = ${c("green", `<b>${signed(cos, 4)}</b>`)}`,
          caption: "Poiché i vettori sono normalizzati a lunghezza 1, il prodotto scalare coincide direttamente con il coseno dell'angolo!",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 0.5, stepY: 0.5 });
            const [ox, oy] = pl.toPt(0, 0);
            G.drawArrow(ctx, ox, oy, ...pl.toPt(1, 0), C.blue, 1, { label: "a" });
            G.drawArrow(ctx, ox, oy, ...pl.toPt(cos, sin), C.gold, 1, { label: "b" });
            G.drawLabel(ctx, `cos(${deg}°) = ${signed(cos, 4)}`, W * 0.5, 42, C.green, { mono: true, size: 17 });
          },
        },
        {
          title: "4. Barra semantica su all-MiniLM-L6-v2",
          formula: `Verdetto: ${c(cos > 0.7 ? "green" : cos > 0.1 ? "gold" : "red", cos > 0.7 ? "Tweet molto simili (ottimi per KATE k-NN!)" : cos > 0.1 ? "Bassa affinità semantica" : "Significati opposti / ortogonali")}`,
          caption: "Così Retrieval-12 trova i 12 tweet più vicini al testo da classificare senza leggere il dataset intero a caso.",
          draw(ctx, t, W) {
            G.drawSegment(ctx, 160, 230, 740, 230, C.axis, 1, { lineWidth: 3 });
            [-1, 0, 1].forEach((v) => G.drawLabel(ctx, String(v), 450 + v * 290, 265, C.muted, { mono: true, size: 13 }));
            const mx = 450 + cos * 290;
            G.drawDot(ctx, mx, 230, cos > 0.7 ? C.green : cos > 0.1 ? C.gold : C.red, 10, { halo: true, alpha: subT(t, 0.1, 0.7) });
            G.drawLabel(ctx, `cos(θ) = ${signed(cos, 3)}`, W * 0.5, 160, C.white, { mono: true, size: 18 });
          },
        },
      ],
    };
  });

  /* ========================================================================
     20. SELF-ATTENTION (Slides 35 & 36 & Study Lab Sim 3)
     ======================================================================== */
  B.register("attention", (p) => {
    const causal = Boolean(p.causal);
    const toks = ["i", "feel", "overwh.", "how", "about", "you"];
    const n = toks.length;
    const rawS = [];
    for (let i = 0; i < n; i++) {
      const row = [];
      for (let j = 0; j < n; j++) {
        const dist = Math.abs(i - j);
        const boost = (i === 2 && j === 1) || (i === 1 && j === 2) ? 2.4 : (i === 2 && j >= 3 ? 1.1 : 0);
        row.push(Number((4.0 - dist * 0.9 + boost).toFixed(2)));
      }
      rawS.push(row);
    }
    const scaled = rawS.map((r) => r.map((v) => v / 8)); // sqrt(d_k=64) = 8
    const probs = scaled.map((r, i) => {
      const ex = r.map((v, j) => (causal && j > i ? 0 : Math.exp(v * 2.2)));
      const s = ex.reduce((a, b) => a + b, 0) || 1;
      return ex.map((e) => e / s);
    });

    const buildCells = (mat, isProb, maskUpper) => {
      const cells = [];
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (maskUpper && j > i) {
            cells.push({ text: "−∞", bg: "rgba(252,98,85,0.14)", fg: C.red });
          } else {
            const v = mat[i][j];
            const alpha = isProb ? clamp(v * 2.1, 0.1, 0.9) : clamp((v + 1) / 6, 0.1, 0.85);
            cells.push({
              text: fmt(v, 2),
              bg: `rgba(88, 196, 221, ${alpha.toFixed(2)})`,
              fg: alpha > 0.55 ? "#061018" : C.white,
            });
          }
        }
      }
      return cells;
    };

    return {
      title: causal ? "Decoder Causale (−∞): Masked Self-Attention" : "Encoder Bidirezionale: Scaled Dot-Product Attention",
      paramsSummary: causal ? "Qwen2.5-3B (Maschera −∞)" : "DistilRoBERTa (Bidirezionale)",
      steps: [
        {
          title: "1. Token della frase proiettati in Q, K, V",
          formula: `Attention(Q,K,V) = softmax(${frac("QKᵀ", "&radic;dₖ")}) V`,
          caption: "Ogni parola genera un vettore Query (cosa cerca), Key (cosa offre) e Value (contenuto da passare avanti).",
          draw(ctx, t) {
            toks.forEach((tk, i) => {
              const x = 135 + i * 125;
              const a = subT(t, i * 0.1, i * 0.1 + 0.4);
              G.drawBar(ctx, x - 44, 130, 88, 38, C.blue, a, { horizontal: true });
              G.drawLabel(ctx, tk, x, 149, C.bg, { mono: true, size: 13, bg: false, alpha: a });
              G.drawArrow(ctx, x, 174, x, 240, C.gold, subT(t, 0.3, 0.85));
              G.drawLabel(ctx, `Q,K,V`, x, 265, C.gold, { mono: true, size: 12, alpha: subT(t, 0.5, 1) });
            });
          },
        },
        {
          title: "2. Matrice di affinità grezza S = QKᵀ",
          formula: `S[i,j] = qᵢ &middot; kⱼ &nbsp;(tutte le coppie ${n}&times;${n} in parallelo!)`,
          caption: "Ogni cella misura quanto il token di riga i è semanticamente affine al token di colonna j.",
          draw(ctx, t) {
            G.drawMatrix(ctx, 240, 62, n, n, 72, 58, buildCells(rawS, false, false), { reveal: subT(t, 0.05, 0.9) });
            toks.forEach((tk, i) => {
              G.drawLabel(ctx, tk, 185, 91 + i * 58, C.blue, { mono: true, size: 12, align: "right" });
              G.drawLabel(ctx, tk, 276 + i * 72, 42, C.gold, { mono: true, size: 11 });
            });
          },
        },
        {
          title: "3. Scaling per 1/√dₖ (dₖ = 64 ⇒ ÷ 8)",
          formula: `S<sub>scaled</sub> = ${frac("QKᵀ", "&radic;64")} = ${frac("QKᵀ", "8")}`,
          caption: "Dividere per √dₖ impedisce ai prodotti scalari di diventare troppo grandi e mandare in saturazione la Softmax.",
          draw(ctx, t) {
            G.drawMatrix(ctx, 240, 62, n, n, 72, 58, buildCells(scaled, false, false), { reveal: subT(t, 0.1, 0.9) });
            G.drawLabel(ctx, "÷ 8", 745, 230, C.teal, { mono: true, size: 22 });
          },
        },
        {
          title: causal ? "4. Maschera Causale (−∞ sui token futuri)" : "4. Nessuna maschera (contesto bidirezionale completo)",
          formula: causal ? `Per j &gt; i: S[i,j] = ${c("red", "−&infin;")} &rArr; e<sup>−&infin;</sup> = ${c("red", "0")}` : `Ogni token legge ${c("green", "sinistra + destra")} simultaneamente!`,
          caption: causal ? "Il Decoder autoregressive (Qwen2.5) nasconde il futuro per non barare nella generazione token-by-token." : "L'Encoder (DistilRoBERTa) vede tutta la frase insieme, cogliendo subito la domanda retorica finale.",
          draw(ctx, t) {
            G.drawMatrix(ctx, 240, 62, n, n, 72, 58, buildCells(scaled, false, causal), { reveal: subT(t, 0.1, 0.9) });
          },
        },
        {
          title: "5. Pesi Softmax per riga (somma = 1.00)",
          formula: `Riga "overwh.": ${probs[2].map((v, j) => `${toks[j]}=${c(v > 0.2 ? "green" : "muted", fmt(v, 2))}`).join(" · ")}`,
          caption: causal ? "Nel Decoder, 'overwh.' NON può guardare 'how about you'!" : "Nell'Encoder, 'overwh.' si lega forte a 'feel' e a 'how about you', aiutando a classificare 'surprise'!",
          draw(ctx, t) {
            G.drawMatrix(ctx, 240, 62, n, n, 72, 58, buildCells(probs, true, causal), { reveal: subT(t, 0.05, 0.85) });
            toks.forEach((tk, i) => G.drawLabel(ctx, tk, 185, 91 + i * 58, i === 2 ? C.yellow : C.blue, { mono: true, size: 12, align: "right" }));
          },
        },
      ],
    };
  });

  /* ========================================================================
     21. TF-IDF (Slide 42)
     ======================================================================== */
  B.register("tfidf", (p) => {
    const word = p.word || "furious";
    const words = {
      the: { tf: 0.2, df: 14200, idf: 0.05, note: "Presente ovunque → potere discriminante quasi nullo" },
      feel: { tf: 0.5, df: 9800, idf: 0.25, note: "Comune in molti tweet emotivi → peso medio-basso" },
      happy: { tf: 0.8, df: 1250, idf: 0.72, note: "Forte segnale positivo per 'joy'" },
      furious: { tf: 0.9, df: 42, idf: 0.96, note: "Rarissima e decisiva per 'anger'!" },
    };
    const w = words[word] || words.furious;
    const score = w.tf * w.idf;

    return {
      title: "Calcolo TF-IDF: Frequenza Locale vs Rarità nel Corpus",
      paramsSummary: `"${word}" | TF×IDF = ${fmt(score, 2)}`,
      steps: [
        {
          title: "1. Term Frequency (TF) nel singolo tweet",
          formula: `TF("${word}") = ${c("blue", fmt(w.tf, 2))}`,
          caption: "Misura quanto è presente la parola dentro il tweet corrente.",
          draw(ctx, t) {
            G.drawBar(ctx, 180, 210, w.tf * 520, 44, C.blue, subT(t, 0.1, 0.8), { horizontal: true });
            G.drawLabel(ctx, `TF = ${fmt(w.tf, 2)}`, 450, 170, C.blue, { mono: true, size: 18 });
          },
        },
        {
          title: "2. Inverse Document Frequency: log(N / df)",
          formula: `df = ${w.df} / 15.953 &nbsp;&rArr;&nbsp; IDF = ${c("gold", fmt(w.idf, 2))}`,
          caption: "Più una parola è rara nel dataset di training (df piccolo), più il logaritmo fa salire il suo peso IDF.",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: 0, xMax: 1, yMin: 0, yMax: 1.1, padL: 68, padR: 48, padT: 36, padB: 46 });
            G.drawNumberPlane(ctx, pl, { stepX: 0.25, stepY: 0.25, xLabel: "df/N", yLabel: "IDF" });
            G.drawCurve(ctx, pl, (x) => Math.max(0.02, 1 - Math.sqrt(x)), 0.002, 0.95, C.gold, subT(t, 0.1, 0.8));
            G.drawDot(ctx, ...pl.toPt(w.df / 15953, w.idf), C.green, 8, { halo: true });
          },
        },
        {
          title: "3. Prodotto geometrico TF × IDF",
          formula: `Peso = ${c("blue", fmt(w.tf, 2))} &times; ${c("gold", fmt(w.idf, 2))} = ${c("green", `<b>${fmt(score, 2)}</b>`)}`,
          caption: w.note,
          draw(ctx, t) {
            const rw = w.tf * 260, rh = w.idf * 220;
            ctx.save();
            ctx.fillStyle = C.green;
            ctx.globalAlpha = 0.28 * subT(t, 0.1, 0.8);
            ctx.fillRect(260, 120, rw, rh);
            ctx.strokeStyle = C.green;
            ctx.lineWidth = 2;
            ctx.strokeRect(260, 120, rw, rh);
            ctx.restore();
            G.drawLabel(ctx, `TF = ${fmt(w.tf, 2)}`, 260 + rw * 0.5, 98, C.blue, { mono: true, size: 14 });
            G.drawLabel(ctx, `IDF = ${fmt(w.idf, 2)}`, 190, 120 + rh * 0.5, C.gold, { mono: true, size: 14 });
            G.drawLabel(ctx, `Area = ${fmt(score, 2)}`, 260 + rw * 0.5, 120 + rh * 0.5, C.green, { mono: true, size: 15 });
          },
        },
        {
          title: "4. Confronto su tutte le parole chiave",
          formula: `TF-IDF+LogReg su Full Train = ${c("green", "0.8394 Macro-F1")} (&lt; 0.01 ms/es)`,
          caption: "Ecco perché una semplice baseline lineare TF-IDF con 15.953 esempi è fortissima sui segnali lessicali.",
          draw(ctx, t) {
            Object.entries(words).forEach(([k, info], i) => {
              const sc = info.tf * info.idf;
              const y = 105 + i * 80;
              const col = k === word ? C.green : C.muted;
              G.drawLabel(ctx, `"${k}"`, 130, y + 14, col, { mono: true, size: 14, align: "left" });
              G.drawBar(ctx, 270, y, sc * 430, 26, col, subT(t, i * 0.12, i * 0.12 + 0.55), { horizontal: true });
              G.drawLabel(ctx, fmt(sc, 2), 725, y + 14, col, { mono: true, size: 14, align: "left" });
            });
          },
        },
      ],
    };
  });

  /* ========================================================================
     22. LOG-PROB SCORING & CALIBRATION (Slide 44 & Study Lab Sim 4)
     ======================================================================== */
  B.register("logprob_cal", (p) => {
    const T = Number(p.T ?? 1.0);
    const calibrated = Boolean(p.calibrated);
    const classes = ["sadness", "joy", "love", "anger", "fear", "surprise"];
    const logits = p.sampleIdx === 1 ? [1.1, 0.2, 0.1, 0.85, 2.35, 0.3] : [1.35, 1.92, 1.84, 0.45, 0.30, 0.25];
    const priorCf = [0.24, 0.33, 0.14, 0.12, 0.11, 0.06];
    const scaled = logits.map((l) => l / T);
    const exps = scaled.map((s) => Math.exp(s));
    const sumE = exps.reduce((a, b) => a + b, 0);
    const probs = exps.map((e) => e / sumE);
    const rescaled = probs.map((pr, i) => pr / priorCf[i]);
    const sumR = rescaled.reduce((a, b) => a + b, 0);
    const calProbs = rescaled.map((r) => r / sumR);
    const bestRaw = probs.indexOf(Math.max(...probs));
    const bestCal = calProbs.indexOf(Math.max(...calProbs));

    const drawBars = (ctx, arr, t, hlIdx, hlCol) => {
      arr.forEach((v, i) => {
        const y = 85 + i * 58;
        const col = i === hlIdx ? hlCol : C.blue;
        G.drawLabel(ctx, classes[i], 125, y + 14, col, { mono: true, size: 13, align: "left" });
        G.drawBar(ctx, 240, y, Math.max(4, v * 450), 24, col, subT(t, i * 0.08, i * 0.08 + 0.5), { horizontal: true });
        G.drawLabel(ctx, `${fmt(v * 100, 1)}%`, 715, y + 14, col, { mono: true, size: 13, align: "left" });
      });
    };

    return {
      title: "Log-Prob Scoring & Calibrazione Contestuale (Zhao et al.)",
      paramsSummary: `T=${fmt(T, 2)} | Calibrazione: ${calibrated ? "ON" : "OFF"}`,
      steps: [
        {
          title: "1. Logit grezzi sui 6 verbalizzatori",
          formula: `ℓ = [${logits.map((l) => fmt(l, 2)).join(", ")}]`,
          caption: "Senza generare testo libero (96% accordo greedy), leggiamo direttamente i logit sul token successivo.",
          draw(ctx, t) {
            logits.forEach((l, i) => {
              const y = 85 + i * 58;
              G.drawLabel(ctx, classes[i], 125, y + 14, C.blue, { mono: true, size: 13, align: "left" });
              G.drawBar(ctx, 240, y, (l / 2.5) * 440, 24, C.blue, subT(t, i * 0.08, i * 0.08 + 0.5), { horizontal: true });
              G.drawLabel(ctx, fmt(l, 2), 705, y + 14, C.blue, { mono: true, size: 13, align: "left" });
            });
          },
        },
        {
          title: `2. Scaling per Temperatura (T = ${fmt(T, 2)})`,
          formula: `ℓ / T = [${scaled.map((s) => fmt(s, 2)).join(", ")}]`,
          caption: "T < 1 rende la distribuzione più sicura/piccata; T > 1 la appiattisce.",
          draw(ctx, t) {
            const maxS = Math.max(2.5, ...scaled);
            scaled.forEach((s, i) => {
              const y = 85 + i * 58;
              G.drawLabel(ctx, classes[i], 125, y + 14, C.gold, { mono: true, size: 13, align: "left" });
              G.drawBar(ctx, 240, y, (s / maxS) * 440, 24, C.gold, subT(t, i * 0.08, i * 0.08 + 0.5), { horizontal: true });
              G.drawLabel(ctx, fmt(s, 2), 705, y + 14, C.gold, { mono: true, size: 13, align: "left" });
            });
          },
        },
        {
          title: "3. Softmax prima della calibrazione",
          formula: `p(c|x) &rArr; Top = ${c("red", classes[bestRaw])} (${fmt(probs[bestRaw] * 100, 1)}%)`,
          caption: "Il modello ha un bias strutturale verso 'joy' e 'sadness' perché compaiono più spesso nel pre-training.",
          draw: (ctx, t) => drawBars(ctx, probs, t, bestRaw, C.red),
        },
        {
          title: "4. Misura del prior su input neutro (\"N/A\")",
          formula: `p<sub>cf</sub>("N/A") = [${priorCf.map((v) => fmt(v, 2)).join(", ")}]`,
          caption: "Inviando un tweet vuoto/neutro 'N/A', misuriamo il pregiudizio di base del LLM (costo extra = 0 ms a test!).",
          draw: (ctx, t) => drawBars(ctx, priorCf, t, 1, C.purple),
        },
        {
          title: "5. Rinormalizzazione p̃(c) = [p(c|x) / p_cf(c)] / Z",
          formula: `Top calibrato = ${c("green", `<b>${classes[bestCal]}</b>`)} (${fmt(calProbs[bestCal] * 100, 1)}%) &nbsp;|&nbsp; Zero-Shot F1: 0.4812 &rarr; ${c("green", "0.5050")}`,
          caption: "Dividendo per il prior neutro, rimuoviamo il bias verso joy/sadness e facciamo emergere la classe corretta (love)!",
          draw: (ctx, t) => drawBars(ctx, calProbs, t, bestCal, C.green),
        },
      ],
    };
  });

  /* ========================================================================
     23. KATE k-NN SEMANTIC RETRIEVAL (Slide 46)
     ======================================================================== */
  B.register("knn_kate", (p) => {
    const mode = p.mode || "knn";
    const q = [0, 0];
    const pts = [[-0.7, 0.35], [0.65, -0.35], [-0.45, -0.65], [0.85, 0.45], [-1.1, -0.2], [0.3, 0.75], [-3.2, 1.6], [3.1, -1.5], [-2.8, -1.6], [2.8, 1.5]];
    const makeP = (W, H) => G.makePlane(W, H, { xMin: -4, xMax: 4, yMin: -2.2, yMax: 2.2, padL: 64, padR: 48, padT: 32, padB: 42 });

    return {
      title: "KATE Retrieval Semantico nello Spazio MiniLM (384D)",
      paramsSummary: mode === "knn" ? "Retrieval k-NN (0.6002 F1)" : "Random-6 (0.4346 F1)",
      steps: [
        {
          title: "1. Embedding del tweet di test q",
          formula: `q = MiniLM(tweet) &isin; &Ropf;&sup3;&sup8;&sup4;`,
          caption: "Trasformiamo il tweet target in un vettore e lo posizioniamo nello spazio semantico insieme ai 15.953 candidati di Train.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            pts.forEach(([x, y]) => G.drawDot(ctx, ...pl.toPt(x, y), C.muted, 5.5, { alpha: 0.7 }));
            G.drawDot(ctx, ...pl.toPt(q[0], q[1]), C.yellow, 8, { halo: true, alpha: subT(t, 0.2, 0.9) });
          },
        },
        {
          title: "2. Scansione per Cosine Similarity",
          formula: `sim(q, xᵢ) = cos(&theta;ᵢ) &forall; xᵢ &isin; Train`,
          caption: "Espandiamo un raggio di similarità attorno al punto query q per misurare la vicinanza semantica.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            const [qx, qy] = pl.toPt(0, 0);
            const r = lerp(0.2, 1.45, subT(t, 0.1, 0.85));
            ctx.save(); ctx.strokeStyle = C.blue; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
            ctx.beginPath(); ctx.ellipse(qx, qy, r * pl.pxPerX, r * pl.pxPerY, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
            pts.forEach(([x, y]) => G.drawDot(ctx, ...pl.toPt(x, y), C.muted, 5.5));
            G.drawDot(ctx, qx, qy, C.yellow, 8);
          },
        },
        {
          title: mode === "knn" ? "3. Selezione dei k vicini più prossimi" : "3. Selezione casuale (Random)",
          formula: mode === "knn" ? `Top-k vicini: ${c("green", "alta affinità lessicale & emotiva")}` : `Esempi casuali: ${c("red", "rumore semantico nel prompt")}`,
          caption: mode === "knn" ? "I vicini scelti usano lo stesso gergo e struttura del tweet da classificare." : "Pescando a caso finiscono nel prompt tweet lontanissimi che confondono il modello.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 1 });
            const [qx, qy] = pl.toPt(0, 0);
            pts.forEach(([x, y], i) => {
              const picked = mode === "knn" ? i < 6 : i >= 4;
              const col = picked ? (mode === "knn" ? C.green : C.red) : C.muted;
              if (picked) G.drawSegment(ctx, qx, qy, ...pl.toPt(x, y), col, subT(t, 0.1, 0.8), { lineWidth: 1.8 });
              G.drawDot(ctx, ...pl.toPt(x, y), col, picked ? 6.5 : 4.5);
            });
            G.drawDot(ctx, qx, qy, C.yellow, 8);
          },
        },
        {
          title: "4. Salto di qualità sulla Macro-F1",
          formula: `Random-6: 0.4346 &nbsp;&rarr;&nbsp; Retrieval-12: ${c("green", "<b>0.6002 (+0.1656)</b>")}`,
          caption: "Senza addestrare nessun peso GPU, il retrieval dinamico risolve l'over-prompting e supera di slancio lo Zero-Shot!",
          draw(ctx, t) {
            const rows = [["Random-6 ICL", 0.4346, C.red], ["Zero-Shot", 0.4812, C.gold], ["Retrieval-6", 0.5874, C.teal], ["Retrieval-12", 0.6002, C.green]];
            rows.forEach(([l, v, col], i) => {
              const y = 105 + i * 78;
              G.drawLabel(ctx, l, 130, y + 14, col, { mono: true, size: 14, align: "left" });
              G.drawBar(ctx, 290, y, (v / 0.68) * 430, 26, col, subT(t, i * 0.12, i * 0.12 + 0.5), { horizontal: true });
              G.drawLabel(ctx, fmt(v, 4), 740, y + 14, col, { mono: true, size: 14, align: "left" });
            });
          },
        },
      ],
    };
  });

  /* ========================================================================
     24. QLORA RANK & FEW-SHOT SCALING (Slides 49, 50, 51 & Study Lab Sim 5)
     ======================================================================== */
  B.register("qlora_rank", (p) => {
    const ranks = [
      { r: 4, pct: "0.108%", vram: "3.6 GB" },
      { r: 8, pct: "0.217%", vram: "3.7 GB" },
      { r: 16, pct: "0.433%", vram: "3.8 GB" },
      { r: 32, pct: "0.865%", vram: "4.1 GB" },
      { r: 64, pct: "1.720%", vram: "4.5 GB" },
    ];
    const rIdx = clamp(Number(p.rankIdx ?? 2), 0, 4);
    const nIdx = clamp(Number(p.nIdx ?? 3), 0, 3);
    const rk = ranks[rIdx];
    const budgets = [5, 10, 20, 50];
    const enc = [0.2154, 0.3456, 0.4132, 0.6466], qlo = [0.1687, 0.1907, 0.1977, 0.394];
    const d = 2048;
    const fullParams = d * d, loraParams = 2 * d * rk.r;

    return {
      title: "Decomposizione QLoRA Low-Rank & Punto di Sorpasso N=50",
      paramsSummary: `r=${rk.r} (${rk.pct}) | N=${budgets[nIdx]}/cl`,
      steps: [
        {
          title: "1. Matrice base congelata W₀ in 4-bit NF4",
          formula: `W₀ &isin; &Ropf;<sup>2048&times;2048</sup> = ${c("blue", `${(fullParams / 1e6).toFixed(2)}M parametri`)} (congelati!)`,
          caption: "I 3 miliardi di pesi originali di Qwen2.5 vengono quantizzati a 4-bit e non ricevono alcun gradiente.",
          draw(ctx, t) {
            G.drawSquare(ctx, 340, 120, 220, C.blue, subT(t, 0.1, 0.8), "W₀ (NF4 4-bit)");
          },
        },
        {
          title: `2. Fattorizzazione B · A con rango r = ${rk.r}`,
          formula: `&Delta;W = ${c("gold", "B")}<sub>2048&times;${rk.r}</sub> &middot; ${c("teal", "A")}<sub>${rk.r}&times;2048</sub>`,
          caption: `Invece di allenare una matrice quadrata gigante, alleniamo due matrici sottilissime di larghezza r = ${rk.r}.`,
          draw(ctx, t) {
            const rw = Math.max(16, (rk.r / 64) * 58);
            G.drawSquare(ctx, 180, 130, 190, C.blue, 1, "W₀");
            G.drawLabel(ctx, "+", 410, 225, C.white, { mono: true, size: 22 });
            G.drawBar(ctx, 455, 130, rw, 190, C.gold, subT(t, 0.15, 0.7), { horizontal: true });
            G.drawLabel(ctx, `B (${rk.r})`, 455 + rw * 0.5, 342, C.gold, { mono: true, size: 12 });
            G.drawLabel(ctx, "×", 535, 225, C.white, { mono: true, size: 18 });
            G.drawBar(ctx, 565, 225 - rw * 0.5, 190, rw, C.teal, subT(t, 0.35, 0.9), { horizontal: true });
            G.drawLabel(ctx, `A (${rk.r})`, 660, 225 + rw * 0.5 + 22, C.teal, { mono: true, size: 12 });
          },
        },
        {
          title: "3. Compressione dei parametri addestrabili",
          formula: `2&middot;d&middot;r = ${(loraParams / 1e3).toFixed(1)}k vs d&sup2; = 4.19M &nbsp;&rArr;&nbsp; ${c("green", `<b>${rk.pct}</b>`)} su Qwen2.5-3B`,
          caption: `Con rango r=${rk.r}, alleniamo appena lo ${rk.pct} dei parametri totali mantenendo la VRAM intorno a ${rk.vram}.`,
          draw(ctx, t, W) {
            G.drawBar(ctx, 150, 180, 600, 34, C.blue, 1, { horizontal: true });
            G.drawBar(ctx, 150, 245, Math.max(10, (loraParams / fullParams) * 600), 34, C.green, subT(t, 0.2, 0.8), { horizontal: true });
            G.drawLabel(ctx, `Parametri addestrati: ${rk.pct} (${rk.vram} VRAM)`, W * 0.5, 330, C.green, { mono: true, size: 16 });
          },
        },
        {
          title: "4. Scaling LoRA α/r = 2 nel forward pass",
          formula: `h = W₀x + ${frac("&alpha;", "r")} B(Ax) = W₀x + ${c("yellow", `${(rk.r * 2) / rk.r}`)} B(Ax)`,
          caption: "Impostando α = 2r si mantiene costante la forza dell'adattamento anche cambiando il rango r.",
          draw(ctx, t, W) {
            G.drawLabel(ctx, `α = ${rk.r * 2}, r = ${rk.r}  ⇒  fattore α/r = 2.0`, W * 0.5, 220, C.yellow, { mono: true, size: 20, alpha: subT(t, 0.1, 0.8) });
          },
        },
        {
          title: `5. Curva Few-Shot N=5..50 (Focus N=${budgets[nIdx]})`,
          formula: `N=50: DistilRoBERTa ${c("green", "0.6466")} &gt; Retrieval-12 ${c("blue", "0.6002")} &gt; QLoRA ${c("red", "0.3940")}`,
          caption: "Con 300 esempi (N=50/classe), il piccolo encoder bidirezionale DistilRoBERTa (82M) batte QLoRA 3B ed è 60x più veloce!",
          draw(ctx, t, W, H) {
            const pl = G.makePlane(W, H, { xMin: 0, xMax: 3, yMin: 0.1, yMax: 0.72, padL: 70, padR: 80, padT: 36, padB: 46 });
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.15, ticks: false, xLabel: "N", yLabel: "Macro-F1" });
            budgets.forEach((b, i) => G.drawLabel(ctx, `N=${b}`, pl.toX(i), pl.toY(0.1) + 22, C.muted, { mono: true, size: 12 }));
            G.drawSegment(ctx, pl.toX(0), pl.toY(0.6002), pl.toX(3), pl.toY(0.6002), C.blue, 1, { dash: [5, 4] });
            const k = Math.min(nIdx + 1, Math.ceil(subT(t, 0.05, 0.9) * (nIdx + 1)));
            for (let i = 0; i < k - 1; i++) {
              G.drawSegment(ctx, ...pl.toPt(i, enc[i]), ...pl.toPt(i + 1, enc[i + 1]), C.green, 1, { lineWidth: 3 });
              G.drawSegment(ctx, ...pl.toPt(i, qlo[i]), ...pl.toPt(i + 1, qlo[i + 1]), C.red, 1, { lineWidth: 3 });
            }
            G.drawDot(ctx, ...pl.toPt(nIdx, enc[nIdx]), C.green, 7, { halo: true });
            G.drawDot(ctx, ...pl.toPt(nIdx, qlo[nIdx]), C.red, 7);
          },
        },
      ],
    };
  });

  /* ========================================================================
     25. LR SWEEP & EARLY STOPPING (Slide 53 & Study Lab Sim 6)
     ======================================================================== */
  B.register("lr_sweep", (p) => {
    const maxEp = clamp(Number(p.maxEp ?? 10), 1, 10);
    const curves = [
      { lbl: "5e-6 (Underfit)", col: C.muted, vals: [1.86, 1.85, 1.84, 1.83, 1.81, 1.80, 1.79, 1.77, 1.77, 1.76], f1: 0.164 },
      { lbl: "3e-5 (Stabile)", col: C.green, vals: [1.83, 1.73, 1.38, 1.06, 1.08, 1.09, 1.02, 0.98, 0.94, 0.95], f1: 0.633 },
      { lbl: "1e-4 (Picco/Osc.)", col: C.blue, vals: [1.81, 1.29, 0.93, 0.97, 1.67, 1.25, 1.27, 1.24, 1.26, 1.27], f1: 0.685 },
      { lbl: "5e-4 (Collasso)", col: C.red, vals: [1.92, 1.76, 1.82, 1.69, 1.77, 1.81, 1.79, 1.81, 1.80, 1.79], f1: 0.086 },
    ];
    const makeP = (W, H) => G.makePlane(W, H, { xMin: 1, xMax: 10, yMin: 0.85, yMax: 2.0, padL: 68, padR: 48, padT: 36, padB: 44 });
    const drawUpTo = (ctx, pl, epCount, onlyIdx = null) => {
      curves.forEach((cObj, cIdx) => {
        if (onlyIdx !== null && !onlyIdx.includes(cIdx)) return;
        for (let i = 0; i < epCount - 1; i++) {
          G.drawSegment(ctx, ...pl.toPt(i + 1, cObj.vals[i]), ...pl.toPt(i + 2, cObj.vals[i + 1]), cObj.col, 1, { lineWidth: 2.8 });
        }
      });
    };

    return {
      title: "Sweep Learning Rate su DistilRoBERTa (N=50, 10 Epoche)",
      paramsSummary: `Epoche: 1..${maxEp} | 4 Learning Rate`,
      steps: [
        {
          title: "1. Epoche 1–3: Discesa iniziale dei 4 Learning Rate",
          formula: `5e-6 (lento) &nbsp;|&nbsp; ${c("green", "3e-5")} &nbsp;|&nbsp; ${c("blue", "1e-4")} &nbsp;|&nbsp; ${c("red", "5e-4")}`,
          caption: "Nei primi passi 1e-4 scende rapidissimo fino a 0.93, mentre 3e-5 procede regolare.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.25, xLabel: "Epoca", yLabel: "Val Loss" });
            drawUpTo(ctx, pl, Math.min(3, Math.ceil(subT(t, 0.05, 0.95) * 3)));
          },
        },
        {
          title: "2. Diagnosi estremi: 5e-6 vs 5e-4",
          formula: `5e-6: F1=${c("muted", "0.164")} (Underfit) &nbsp;|&nbsp; 5e-4: F1=${c("red", "0.086")} (Collasso maggioritaria!)`,
          caption: "Un passo troppo piccolo non impara in 10 epoche; uno troppo grande distrugge i pesi pre-addestrati facendo collassare il modello!",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.25 });
            drawUpTo(ctx, pl, maxEp, [0, 3]);
            G.drawLabel(ctx, "Collasso 5e-4", ...pl.toPt(6, 1.88), C.red, { mono: true, size: 13, alpha: subT(t, 0.3, 0.9) });
          },
        },
        {
          title: "3. Picco instabile di 1e-4 all'Epoca 5",
          formula: `1e-4: 0.93 (E3) &rarr; ${c("red", "1.67 (E5)")} &nbsp;vs&nbsp; 3e-5: discesa liscia fino a ${c("green", "0.94")}`,
          caption: "A lr=1e-4 la validation loss rimbalza violentemente all'epoca 5; 3e-5 invece resta sempre stabile.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.25 });
            drawUpTo(ctx, pl, Math.min(maxEp, Math.max(5, maxEp)), [1, 2]);
            G.drawDot(ctx, ...pl.toPt(5, 1.67), C.red, 8, { halo: true, alpha: subT(t, 0.2, 0.9) });
            G.drawLabel(ctx, "Rimbalzo 1.67!", ...pl.toPt(5, 1.78), C.red, { mono: true, size: 13 });
          },
        },
        {
          title: "4. Early Stopping (Patience=5) su 1e-4",
          formula: `Best Epoca 3 (0.93) + 5 epoche = ${c("yellow", "Stop Epoca 8")}`,
          caption: "L'Early Stopping salva 1e-4 ripristinando i pesi dell'Epoca 3, prima dell'oscillazione.",
          draw(ctx, t, W, H) {
            const pl = makeP(W, H);
            G.drawNumberPlane(ctx, pl, { stepX: 1, stepY: 0.25 });
            drawUpTo(ctx, pl, maxEp);
            G.drawSegment(ctx, pl.toX(8), pl.toY(0.85), pl.toX(8), pl.toY(1.95), C.yellow, subT(t, 0.1, 0.8), { dash: [5, 4], lineWidth: 2.2 });
            G.drawDot(ctx, ...pl.toPt(3, 0.93), C.green, 7, { halo: true });
          },
        },
        {
          title: "5. Verdetto Macro-F1 per l'Esame Orale",
          formula: `Scelta consigliata: ${c("green", "lr = 3e-5 (F1 = 0.633 stabilissimo)")} | Picco 1e-4 = 0.685`,
          caption: "Nel progetto abbiamo scelto 3e-5 come default sicuro perché garantisce convergenza regolare su tutti i budget N.",
          draw(ctx, t) {
            curves.forEach((cObj, i) => {
              const y = 105 + i * 78;
              G.drawLabel(ctx, cObj.lbl, 115, y + 14, cObj.col, { mono: true, size: 14, align: "left" });
              G.drawBar(ctx, 315, y, (cObj.f1 / 0.75) * 400, 26, cObj.col, subT(t, i * 0.12, i * 0.12 + 0.5), { horizontal: true });
              G.drawLabel(ctx, `F1 ${fmt(cObj.f1, 3)}`, 735, y + 14, cObj.col, { mono: true, size: 14, align: "left" });
            });
          },
        },
      ],
    };
  });
})();
