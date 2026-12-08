(function () {
  'use strict';

  const BIN_W = 4;
  const LEDGE_BIN = 6;
  const MAX_LEDGE_H = 18;
  const STYLE_ID = 'lim-snow-styles';
  const CANVAS_ID = 'limSnowCanvas';
  const FROST_ID = 'limSnowFrost';
  const LEDGE_SELECTOR = '.card, .panel, .bezel-shell, .callout-box, .banner, .funnel-item, .interactive-card';

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  let isActive = false;
  let isMelting = false;
  let isLightTheme = false;
  let spriteTheme = null;
  let rafId = 0;
  let meltTimer = 0;
  let lastTs = 0;
  let elapsed = 0;

  let canvas = null;
  let ctx = null;
  let frostEl = null;
  let dpr = 1;
  let vw = 0;
  let vh = 0;
  let floorY = 0;
  let topLimit = 0;
  let maxGroundH = 100;

  let sprites = [];
  let flakes = [];
  let puffs = [];
  let glints = [];
  let groundBins = new Float32Array(0);
  let backDriftBins = new Float32Array(0);
  let ledges = [];

  let pointerX = -9999;
  let pointerY = -9999;
  let pointerVX = 0;
  let pointerVY = 0;
  let lastPointerTime = 0;

  let deckObserver = null;
  let slideScrollTargets = [];
  let refreshLedgesTimer = 0;

  function isReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function detectLightTheme() {
    if (document.querySelector('.island-dock, .bezel-shell')) return true;
    const bg = window.getComputedStyle ? window.getComputedStyle(document.body).backgroundColor : '';
    const m = bg.match(/\d+/g);
    if (m && m.length >= 3) {
      const lum = (0.299 * Number(m[0]) + 0.587 * Number(m[1]) + 0.114 * Number(m[2])) / 255;
      return lum > 0.55;
    }
    return false;
  }

  function ensureDomAndStyles() {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = `
        #${FROST_ID} {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 34;
          opacity: 0;
          display: none;
          transition: opacity 0.9s ease;
          box-shadow: inset 0 0 95px rgba(186, 230, 253, 0.22), inset 0 0 36px rgba(224, 242, 254, 0.14);
          background: radial-gradient(circle at 50% 50%, transparent 62%, rgba(186, 230, 253, 0.08) 100%);
        }
        #${CANVAS_ID} {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 35;
          opacity: 0;
          display: none;
          transition: opacity 0.65s ease;
        }
        #btnSnowToggle.snow-active {
          background: rgba(186, 230, 253, 0.24) !important;
          border-color: #7dd3fc !important;
          color: #f0f9ff !important;
          box-shadow: 0 0 18px rgba(125, 211, 252, 0.48), inset 0 0 10px rgba(255, 255, 255, 0.18) !important;
        }
        body.snow-light-theme #btnSnowToggle.snow-active {
          background: #0284c7 !important;
          border-color: #0369a1 !important;
          color: #ffffff !important;
          box-shadow: 0 8px 20px -6px rgba(2, 132, 199, 0.55) !important;
        }
        @media (prefers-reduced-motion: reduce) {
          #${FROST_ID},
          #${CANVAS_ID} {
            transition-duration: 0.2s;
          }
        }
      `;
      document.head.appendChild(style);
    }

    if (!frostEl) {
      frostEl = document.getElementById(FROST_ID);
      if (!frostEl) {
        frostEl = document.createElement('div');
        frostEl.id = FROST_ID;
        frostEl.setAttribute('aria-hidden', 'true');
        document.body.appendChild(frostEl);
      }
    }

    if (!canvas) {
      canvas = document.getElementById(CANVAS_ID);
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = CANVAS_ID;
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
      }
      ctx = canvas.getContext('2d');
    }
  }

  function makeOffscreen(size) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    return { canvas: c, ctx: c.getContext('2d'), size };
  }

  function createSoftSprite(size, innerColor, midColor) {
    const { canvas: c, ctx: g } = makeOffscreen(size);
    const r = size / 2;
    const grad = g.createRadialGradient(r, r, 0, r, r, r);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.42, midColor);
    grad.addColorStop(1, 'rgba(224, 242, 254, 0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(r, r, r, 0, Math.PI * 2);
    g.fill();
    return c;
  }

  function createPowderClumpSprite(size, lobes) {
    const { canvas: c, ctx: g } = makeOffscreen(size);
    const half = size / 2;
    for (let i = 0; i < lobes.length; i++) {
      const [ox, oy, rad, alpha] = lobes[i];
      const cx = half + ox * half;
      const cy = half + oy * half;
      const rr = rad * half;
      const grad = g.createRadialGradient(cx, cy, 0, cx, cy, rr);
      grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
      grad.addColorStop(0.55, isLightTheme ? `rgba(125, 211, 252, ${alpha * 0.72})` : `rgba(224, 242, 254, ${alpha * 0.55})`);
      grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(cx, cy, rr, 0, Math.PI * 2);
      g.fill();
    }
    return c;
  }

  function createCrystalSprite(size, variant) {
    const { canvas: c, ctx: g } = makeOffscreen(size);
    const half = size / 2;
    const armLen = half * 0.82;

    // Soft ice halo
    const halo = g.createRadialGradient(half, half, 0, half, half, half);
    halo.addColorStop(0, isLightTheme ? 'rgba(56, 189, 248, 0.42)' : 'rgba(255, 255, 255, 0.45)');
    halo.addColorStop(0.5, isLightTheme ? 'rgba(14, 116, 144, 0.16)' : 'rgba(186, 230, 253, 0.16)');
    halo.addColorStop(1, 'rgba(186, 230, 253, 0)');
    g.fillStyle = halo;
    g.beginPath();
    g.arc(half, half, half, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.translate(half, half);
    if (isLightTheme) {
      g.shadowColor = 'rgba(15, 23, 42, 0.28)';
      g.shadowBlur = 3;
    }
    g.strokeStyle = isLightTheme ? 'rgba(255, 255, 255, 0.98)' : 'rgba(248, 252, 255, 0.94)';
    g.lineCap = 'round';
    g.lineJoin = 'round';

    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);

      // Main branch
      g.lineWidth = Math.max(1.2, size * 0.036);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -armLen);
      g.stroke();

      // Secondary dendrites
      const tiers = variant % 2 === 0 ? [0.36, 0.62, 0.82] : [0.32, 0.58, 0.78];
      for (let t = 0; t < tiers.length; t++) {
        const y = -armLen * tiers[t];
        const bLen = armLen * (0.32 - t * 0.065) * (variant > 1 ? 1.08 : 0.95);
        g.lineWidth = Math.max(0.9, size * 0.025);
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(-bLen * 0.72, y - bLen * 0.68);
        g.moveTo(0, y);
        g.lineTo(bLen * 0.72, y - bLen * 0.68);
        g.stroke();
      }
      g.restore();
    }

    // Hexagonal center plate
    const hexR = armLen * 0.18;
    g.fillStyle = 'rgba(255, 255, 255, 0.92)';
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      const px = Math.cos(ang) * hexR;
      const py = Math.sin(ang) * hexR;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.fill();
    g.restore();

    return c;
  }

  function buildSpriteAtlas() {
    if (sprites.length > 0 && spriteTheme === isLightTheme) return;
    spriteTheme = isLightTheme;
    sprites = [
      // 0..1: Far blurred micro-flakes
      createSoftSprite(
        16,
        isLightTheme ? 'rgba(255, 255, 255, 0.96)' : 'rgba(240, 249, 255, 0.88)',
        isLightTheme ? 'rgba(56, 189, 248, 0.45)' : 'rgba(186, 230, 253, 0.35)'
      ),
      createSoftSprite(
        22,
        isLightTheme ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.85)',
        isLightTheme ? 'rgba(125, 211, 252, 0.48)' : 'rgba(224, 242, 254, 0.32)'
      ),
      // 2..4: Mid powdery multi-lobed clumps
      createPowderClumpSprite(26, [[0, 0, 0.65, 0.92], [-0.2, 0.15, 0.45, 0.65], [0.22, -0.1, 0.42, 0.6]]),
      createPowderClumpSprite(30, [[0, 0, 0.62, 0.9], [0.18, 0.18, 0.48, 0.65], [-0.2, -0.15, 0.4, 0.58]]),
      createPowderClumpSprite(32, [[0, 0, 0.68, 0.94], [-0.15, -0.2, 0.44, 0.62], [0.15, 0.16, 0.44, 0.62]]),
      // 5..8: Near 6-fold hexagonal dendritic crystals
      createCrystalSprite(42, 0),
      createCrystalSprite(46, 1),
      createCrystalSprite(52, 2),
      createCrystalSprite(56, 3),
      // 9: Macro bokeh foreground
      createSoftSprite(
        48,
        isLightTheme ? 'rgba(186, 230, 253, 0.52)' : 'rgba(255, 255, 255, 0.42)',
        isLightTheme ? 'rgba(14, 165, 233, 0.22)' : 'rgba(224, 242, 254, 0.22)'
      )
    ];
  }

  function measureBounds() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas) {
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = vw + 'px';
      canvas.style.height = vh + 'px';
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const dock = document.querySelector('footer.dock, footer.island-dock');
    const dockRect = dock ? dock.getBoundingClientRect() : null;
    floorY = dockRect && dockRect.top > 80 ? Math.min(vh, Math.round(dockRect.top)) : vh;

    const header = document.querySelector('header.top-bar');
    const headerRect = header ? header.getBoundingClientRect() : null;
    topLimit = headerRect && headerRect.bottom < vh * 0.3 ? Math.round(headerRect.bottom) : 0;

    maxGroundH = Math.min(115, Math.round(vh * 0.13));
  }

  function initHeightmaps() {
    const numBins = Math.max(4, Math.ceil(vw / BIN_W) + 1);
    const prevGround = groundBins;
    const prevBack = backDriftBins;

    groundBins = new Float32Array(numBins);
    backDriftBins = new Float32Array(numBins);

    if (prevGround.length > 1) {
      for (let i = 0; i < numBins; i++) {
        const srcIdx = Math.min(prevGround.length - 1, Math.round((i / numBins) * prevGround.length));
        groundBins[i] = prevGround[srcIdx];
        backDriftBins[i] = prevBack[srcIdx];
      }
    }

    initGlints();
  }

  function initGlints() {
    glints = [];
    const count = isReducedMotion() ? 0 : Math.min(28, Math.max(14, Math.round(vw / 75)));
    for (let i = 0; i < count; i++) {
      glints.push({
        x: Math.random() * vw,
        phase: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.4, // 0.3..0.7 Hz well below 3 Hz
        size: 1.4 + Math.random() * 1.8
      });
    }
  }

  function refreshLedges(resetCaps) {
    if (!isActive) return;
    const activeSlide = document.querySelector('.slide.active');
    if (!activeSlide) {
      ledges = [];
      return;
    }

    const candidates = activeSlide.querySelectorAll(LEDGE_SELECTOR);
    const raw = [];
    for (let i = 0; i < candidates.length; i++) {
      const rect = candidates[i].getBoundingClientRect();
      if (
        rect.width >= 120 &&
        rect.height >= 36 &&
        rect.top >= topLimit + 10 &&
        rect.top <= floorY - 30 &&
        rect.right > 20 &&
        rect.left < vw - 20
      ) {
        raw.push({
          left: Math.max(0, Math.round(rect.left + 4)),
          right: Math.min(vw, Math.round(rect.right - 4)),
          top: Math.round(rect.top)
        });
      }
    }

    // Sort top-to-bottom and deduplicate overlapping top edges
    raw.sort((a, b) => a.top - b.top || a.left - b.left);
    const kept = [];
    for (let i = 0; i < raw.length; i++) {
      const c = raw[i];
      if (c.right - c.left < 100) continue;
      let duplicate = false;
      for (let j = 0; j < kept.length; j++) {
        const k = kept[j];
        const vertClose = Math.abs(c.top - k.top) <= 14;
        const horizOverlap = Math.min(c.right, k.right) - Math.max(c.left, k.left) > 30;
        if (vertClose && horizOverlap) {
          duplicate = true;
          break;
        }
      }
      if (!duplicate) kept.push(c);
    }

    const prevLedges = resetCaps ? [] : ledges;
    ledges = kept.map((item) => {
      const width = item.right - item.left;
      const nBins = Math.max(4, Math.ceil(width / LEDGE_BIN) + 1);
      const bins = new Float32Array(nBins);

      // Preserve existing cap if card stayed roughly in place (e.g. slight scroll/resize)
      if (!resetCaps && prevLedges.length > 0) {
        const match = prevLedges.find(
          (p) => Math.abs(p.left - item.left) < 12 && Math.abs(p.width - width) < 16
        );
        if (match && match.bins.length === nBins) {
          bins.set(match.bins);
        }
      }

      return {
        left: item.left,
        right: item.right,
        width,
        top: item.top,
        bins
      };
    });
  }

  function spawnFlake(seedUpperBand) {
    const r = Math.random();
    let layer = 1;
    if (r < 0.34) layer = 0;
    else if (r < 0.72) layer = 1;
    else if (r < 0.94) layer = 2;
    else layer = 3;

    let size, vy, spriteIdx, alpha, mass;
    if (layer === 0) {
      size = 5 + Math.random() * 5;
      vy = 24 + Math.random() * 20;
      spriteIdx = Math.random() < 0.5 ? 0 : 1;
      alpha = 0.42 + Math.random() * 0.28;
      mass = 0;
    } else if (layer === 1) {
      size = 9 + Math.random() * 8;
      vy = 42 + Math.random() * 28;
      spriteIdx = 2 + Math.floor(Math.random() * 3);
      alpha = 0.65 + Math.random() * 0.25;
      mass = 0.95 + Math.random() * 0.45;
    } else if (layer === 2) {
      size = 15 + Math.random() * 11;
      vy = 60 + Math.random() * 36;
      spriteIdx = 5 + Math.floor(Math.random() * 4);
      alpha = 0.78 + Math.random() * 0.22;
      mass = 1.45 + Math.random() * 0.75;
    } else {
      size = 24 + Math.random() * 14;
      vy = 80 + Math.random() * 35;
      spriteIdx = 9;
      alpha = 0.28 + Math.random() * 0.22;
      mass = 0;
    }

    if (isReducedMotion()) {
      vy *= 0.45;
    }

    const x = Math.random() * (vw + 120) - 60;
    const y = seedUpperBand
      ? Math.random() * (vh * 0.35)
      : -size - Math.random() * 120;

    return {
      layer,
      x,
      y,
      size,
      vx: (Math.random() - 0.5) * 14,
      vy,
      phase: Math.random() * Math.PI * 2,
      flutterFreq: 0.9 + Math.random() * 1.4,
      flutterAmp: (8 + Math.random() * 16) * (layer === 0 ? 0.5 : 1),
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * (layer === 2 ? 1.4 : 0.7),
      tiltPhase: Math.random() * Math.PI * 2,
      tiltSpeed: 0.7 + Math.random() * 1.3,
      alpha,
      spriteIdx,
      mass
    };
  }

  function initFlakes() {
    const targetCount = isReducedMotion()
      ? 70
      : Math.max(150, Math.min(260, Math.round((vw / 1920) * 235)));
    flakes = [];
    for (let i = 0; i < targetCount; i++) {
      flakes.push(spawnFlake(i < targetCount * 0.45));
    }
    puffs = [];
  }

  function groundHeightAt(x) {
    if (groundBins.length === 0) return 0;
    const idx = Math.max(0, Math.min(groundBins.length - 1, Math.floor(x / BIN_W)));
    return groundBins[idx];
  }

  function depositGround(x, mass) {
    if (groundBins.length === 0 || mass <= 0) return;
    const center = Math.round(x / BIN_W);
    const radiusBins = 5; // ~20px half-width
    const sigma = 2.4;

    for (let d = -radiusBins; d <= radiusBins; d++) {
      const idx = center + d;
      if (idx < 0 || idx >= groundBins.length) continue;
      const weight = Math.exp(-(d * d) / (2 * sigma * sigma));
      const sat = Math.max(0, 1 - groundBins[idx] / maxGroundH);
      groundBins[idx] = Math.min(maxGroundH, groundBins[idx] + mass * 0.48 * weight * sat);

      const backCap = maxGroundH * 0.78;
      const backSat = Math.max(0, 1 - backDriftBins[idx] / backCap);
      backDriftBins[idx] = Math.min(backCap, backDriftBins[idx] + mass * 0.24 * weight * backSat);
    }
  }

  function depositLedge(ledge, x, mass) {
    const localX = x - ledge.left;
    const center = Math.round(localX / LEDGE_BIN);
    const radiusBins = 3;
    const sigma = 1.5;

    for (let d = -radiusBins; d <= radiusBins; d++) {
      const idx = center + d;
      if (idx < 0 || idx >= ledge.bins.length) continue;
      const norm = idx / (ledge.bins.length - 1);
      // Taper gently at corners for pillowy snow cap
      const edgeTaper = Math.min(1, Math.min(norm, 1 - norm) * 7.5);
      const capMax = MAX_LEDGE_H * edgeTaper;
      if (capMax <= 0.4) continue;

      const weight = Math.exp(-(d * d) / (2 * sigma * sigma));
      const sat = Math.max(0, 1 - ledge.bins[idx] / capMax);
      ledge.bins[idx] = Math.min(capMax, ledge.bins[idx] + mass * 0.34 * weight * sat);
    }
  }

  function relaxHeightmap(bins, maxSlope, passCount) {
    const len = bins.length;
    if (len < 3) return;
    for (let p = 0; p < passCount; p++) {
      for (let i = 0; i < len - 1; i++) {
        const diff = bins[i] - bins[i + 1];
        if (Math.abs(diff) > maxSlope) {
          const shift = (diff - Math.sign(diff) * maxSlope) * 0.28;
          bins[i] -= shift;
          bins[i + 1] += shift;
        }
      }
      // Subtle smoothing
      for (let i = 1; i < len - 1; i++) {
        bins[i] = bins[i] * 0.94 + (bins[i - 1] + bins[i + 1]) * 0.03;
      }
    }
  }

  function spawnPuff(x, y) {
    if (isReducedMotion() || puffs.length > 40) return;
    puffs.push({
      x,
      y,
      r: 2 + Math.random() * 2.5,
      alpha: 0.55,
      vy: -8 - Math.random() * 10
    });
  }

  function updatePhysics(dt) {
    elapsed += dt;
    const rm = isReducedMotion();
    const windBase =
      (18 * Math.sin(elapsed * 0.21) +
        26 * Math.sin(elapsed * 0.57 + 1.3) +
        12 * Math.cos(elapsed * 1.13)) *
      (rm ? 0.2 : 1);

    const layerWindScale = [0.35, 0.75, 1.2, 1.5];

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      const wind = windBase * layerWindScale[f.layer];
      const flutter = Math.sin(elapsed * f.flutterFreq + f.phase) * f.flutterAmp * (rm ? 0.3 : 1);

      // Subtle aerodynamic wake from moving cursor
      if (!rm && pointerX > -500) {
        const dx = f.x - pointerX;
        const dy = f.y - pointerY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 7225 && distSq > 4) {
          const inv = 1 - Math.sqrt(distSq) / 85;
          f.vx += (pointerVX * 0.08 + (dx / Math.sqrt(distSq)) * 35) * inv * dt;
          f.vy += pointerVY * 0.04 * inv * dt;
        }
      }

      f.vx *= Math.pow(0.92, dt * 60);
      f.x += (wind + flutter + f.vx) * dt;
      f.y += (f.vy + Math.cos(elapsed * 0.9 + f.phase) * (rm ? 1 : 4)) * dt;
      f.rot += f.rotSpeed * dt * (rm ? 0.3 : 1);
      f.tiltPhase += f.tiltSpeed * dt * (rm ? 0.3 : 1);

      // Wrap horizontally
      if (f.x < -65) f.x = vw + 60;
      else if (f.x > vw + 65) f.x = -60;

      // Check card/panel ledge caps
      let landed = false;
      if (f.mass > 0 && ledges.length > 0 && f.y > topLimit) {
        for (let l = 0; l < ledges.length; l++) {
          const ledge = ledges[l];
          if (f.x >= ledge.left + 4 && f.x <= ledge.right - 4) {
            const binIdx = Math.min(
              ledge.bins.length - 1,
              Math.max(0, Math.floor((f.x - ledge.left) / LEDGE_BIN))
            );
            const capH = ledge.bins[binIdx];
            if (f.y >= ledge.top - capH - 1 && f.y <= ledge.top + 8) {
              if (Math.random() < 0.38) {
                depositLedge(ledge, f.x, f.mass);
                if (f.layer === 2 && Math.random() < 0.35) spawnPuff(f.x, ledge.top - capH);
                flakes[i] = spawnFlake(false);
                landed = true;
              }
              break;
            }
          }
        }
      }
      if (landed) continue;

      // Check bottom floor snowbank
      const gh = groundHeightAt(f.x);
      if (f.y >= floorY - gh) {
        if (f.mass > 0) {
          depositGround(f.x, f.mass);
          if (f.layer === 2 && Math.random() < 0.4) spawnPuff(f.x, floorY - gh);
        }
        flakes[i] = spawnFlake(false);
      }
    }

    // Update micro settle puffs
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.y += p.vy * dt;
      p.r += dt * 4;
      p.alpha -= dt * 1.3;
      if (p.alpha <= 0) puffs.splice(i, 1);
    }

    // Relax snowdrifts for organic rolling slopes
    relaxHeightmap(groundBins, 1.35, 1);
    relaxHeightmap(backDriftBins, 1.15, 1);
    for (let l = 0; l < ledges.length; l++) {
      relaxHeightmap(ledges[l].bins, 0.9, 1);
    }

    // Decay pointer velocity
    pointerVX *= 0.85;
    pointerVY *= 0.85;
  }

  function drawSnowbankLayer(bins, stepW, baseY, fillStyle, strokeStyle, shadowBlur) {
    const len = bins.length;
    if (len < 2) return;

    let maxH = 0;
    for (let i = 0; i < len; i++) {
      if (bins[i] > maxH) maxH = bins[i];
    }
    if (maxH < 0.35) return;

    ctx.save();
    if (shadowBlur > 0) {
      ctx.shadowColor = isLightTheme ? 'rgba(15, 23, 42, 0.16)' : 'rgba(186, 230, 253, 0.35)';
      ctx.shadowBlur = shadowBlur;
      ctx.shadowOffsetY = -2;
    }

    ctx.beginPath();
    ctx.moveTo(0, baseY);
    ctx.lineTo(0, baseY - bins[0]);

    for (let i = 0; i < len - 1; i++) {
      const x0 = i * stepW;
      const y0 = baseY - bins[i];
      const x1 = (i + 1) * stepW;
      const y1 = baseY - bins[i + 1];
      const cx = (x0 + x1) * 0.5;
      const cy = (y0 + y1) * 0.5;
      ctx.quadraticCurveTo(x0, y0, cx, cy);
    }
    const lastX = (len - 1) * stepW;
    ctx.lineTo(Math.max(lastX, vw), baseY - bins[len - 1]);
    ctx.lineTo(Math.max(lastX, vw), baseY + 2);
    ctx.lineTo(0, baseY + 2);
    ctx.closePath();

    ctx.fillStyle = fillStyle;
    ctx.fill();

    if (strokeStyle) {
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(0, baseY - bins[0]);
      for (let i = 0; i < len - 1; i++) {
        const x0 = i * stepW;
        const y0 = baseY - bins[i];
        const x1 = (i + 1) * stepW;
        const y1 = baseY - bins[i + 1];
        ctx.quadraticCurveTo(x0, y0, (x0 + x1) * 0.5, (y0 + y1) * 0.5);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawLedgeCap(ledge) {
    const bins = ledge.bins;
    let maxH = 0;
    for (let i = 0; i < bins.length; i++) {
      if (bins[i] > maxH) maxH = bins[i];
    }
    if (maxH < 0.35) return;

    const grad = ctx.createLinearGradient(0, ledge.top - maxH, 0, ledge.top + 3);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.65, isLightTheme ? '#dbeafe' : '#e6f3ff');
    grad.addColorStop(1, isLightTheme ? '#93c5fd' : '#b8d4ee');

    ctx.save();
    ctx.shadowColor = isLightTheme ? 'rgba(15, 23, 42, 0.24)' : 'rgba(7, 12, 24, 0.35)';
    ctx.shadowBlur = isLightTheme ? 6 : 5;
    ctx.shadowOffsetY = 2;

    ctx.beginPath();
    ctx.moveTo(ledge.left, ledge.top + 1);
    for (let i = 0; i < bins.length - 1; i++) {
      const x0 = ledge.left + i * LEDGE_BIN;
      const y0 = ledge.top - bins[i];
      const x1 = ledge.left + (i + 1) * LEDGE_BIN;
      const y1 = ledge.top - bins[i + 1];
      ctx.quadraticCurveTo(x0, y0, (x0 + x1) * 0.5, (y0 + y1) * 0.5);
    }
    ctx.lineTo(ledge.right, ledge.top + 1);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle icy rim highlight
    ctx.shadowBlur = 0;
    ctx.strokeStyle = isLightTheme ? 'rgba(56, 189, 248, 0.6)' : 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.restore();
  }

  function renderFrame() {
    if (!ctx) return;
    ctx.clearRect(0, 0, vw, vh);

    // 1. Card/Panel snow caps behind near-foreground flakes
    for (let l = 0; l < ledges.length; l++) {
      drawLedgeCap(ledges[l]);
    }

    // 2. Back parallax snowbank ridge
    const backGrad = ctx.createLinearGradient(0, floorY - maxGroundH, 0, floorY);
    backGrad.addColorStop(0, isLightTheme ? 'rgba(186, 230, 253, 0.85)' : 'rgba(219, 238, 255, 0.72)');
    backGrad.addColorStop(1, isLightTheme ? 'rgba(125, 211, 252, 0.85)' : 'rgba(148, 184, 218, 0.78)');
    drawSnowbankLayer(backDriftBins, BIN_W, floorY, backGrad, null, 0);

    // 3. Main foreground snowbank
    const frontGrad = ctx.createLinearGradient(0, floorY - maxGroundH, 0, floorY);
    frontGrad.addColorStop(0, '#ffffff');
    frontGrad.addColorStop(0.55, isLightTheme ? '#e0f2fe' : '#eaf4ff');
    frontGrad.addColorStop(1, isLightTheme ? '#93c5fd' : '#b9d3ec');
    drawSnowbankLayer(
      groundBins,
      BIN_W,
      floorY,
      frontGrad,
      isLightTheme ? 'rgba(56, 189, 248, 0.65)' : 'rgba(255, 255, 255, 0.92)',
      12
    );

    // 4. Slow ice-crystal glints on settled snow (< 0.7 Hz)
    if (!isReducedMotion() && glints.length > 0) {
      for (let i = 0; i < glints.length; i++) {
        const g = glints[i];
        const gh = groundHeightAt(g.x);
        if (gh < 6) continue;
        const pulse = Math.max(0, Math.sin(elapsed * g.speed * Math.PI * 2 + g.phase));
        if (pulse < 0.35) continue;
        const gy = floorY - gh * (0.28 + ((i * 37) % 50) / 100);
        ctx.save();
        ctx.globalAlpha = (pulse - 0.35) * 1.1;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(g.x, gy, g.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 5. Micro settle puffs
    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. Falling snowflakes
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      const sprite = sprites[f.spriteIdx];
      if (!sprite) continue;

      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.translate(f.x, f.y);
      if (f.layer === 2) {
        ctx.rotate(f.rot);
        ctx.scale(1, 0.58 + 0.42 * Math.cos(f.tiltPhase));
      } else if (f.layer === 1) {
        ctx.rotate(f.rot);
      }
      ctx.drawImage(sprite, -f.size * 0.5, -f.size * 0.5, f.size, f.size);
      ctx.restore();
    }
  }

  function tick(ts) {
    if (!isActive && !isMelting) {
      rafId = 0;
      return;
    }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;

    updatePhysics(dt);
    renderFrame();
    rafId = requestAnimationFrame(tick);
  }

  function onPointerMove(e) {
    const now = performance.now();
    const dt = Math.max(8, now - lastPointerTime);
    if (pointerX > -500) {
      pointerVX = Math.max(-450, Math.min(450, ((e.clientX - pointerX) / dt) * 16));
      pointerVY = Math.max(-450, Math.min(450, ((e.clientY - pointerY) / dt) * 16));
    }
    pointerX = e.clientX;
    pointerY = e.clientY;
    lastPointerTime = now;
  }

  function scheduleLedgeRefresh(resetCaps) {
    clearTimeout(refreshLedgesTimer);
    refreshLedgesTimer = setTimeout(() => {
      measureBounds();
      refreshLedges(resetCaps);
    }, 60);
  }

  function onResize() {
    if (!isActive) return;
    measureBounds();
    initHeightmaps();
    refreshLedges(false);
  }

  function onSlideScroll() {
    if (!isActive) return;
    refreshLedges(false);
  }

  function attachObservers() {
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const deck = document.querySelector('.deck');
    if (deck && !deckObserver) {
      deckObserver = new MutationObserver((mutations) => {
        for (let i = 0; i < mutations.length; i++) {
          const target = mutations[i].target;
          if (target && target.classList && target.classList.contains('slide')) {
            scheduleLedgeRefresh(true);
            break;
          }
        }
      });
      deckObserver.observe(deck, { attributes: true, attributeFilter: ['class'], subtree: true });
    }

    slideScrollTargets = Array.from(document.querySelectorAll('.slide'));
    for (let i = 0; i < slideScrollTargets.length; i++) {
      slideScrollTargets[i].addEventListener('scroll', onSlideScroll, { passive: true });
    }
  }

  function detachObservers() {
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onPointerMove);
    clearTimeout(refreshLedgesTimer);

    if (deckObserver) {
      deckObserver.disconnect();
      deckObserver = null;
    }
    for (let i = 0; i < slideScrollTargets.length; i++) {
      slideScrollTargets[i].removeEventListener('scroll', onSlideScroll);
    }
    slideScrollTargets = [];
  }

  function finalizeCleanup() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    isMelting = false;
    lastTs = 0;
    flakes = [];
    puffs = [];
    glints = [];
    ledges = [];
    groundBins = new Float32Array(0);
    backDriftBins = new Float32Array(0);
    if (ctx) ctx.clearRect(0, 0, vw, vh);
    if (canvas) canvas.style.display = 'none';
    if (frostEl) frostEl.style.display = 'none';
    detachObservers();
  }

  function updateButtons(active) {
    const btns = document.querySelectorAll('#btnSnowToggle');
    for (let i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('snow-active', active);
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function startSnow() {
    ensureDomAndStyles();
    clearTimeout(meltTimer);
    isMelting = false;
    isActive = true;
    lastTs = 0;
    elapsed = 0;

    isLightTheme = detectLightTheme();
    document.body.classList.toggle('snow-light-theme', isLightTheme);

    buildSpriteAtlas();
    measureBounds();
    initHeightmaps();
    refreshLedges(true);
    initFlakes();
    attachObservers();

    frostEl.style.display = 'block';
    canvas.style.display = 'block';
    // Force layout flush before fading opacity in
    void canvas.offsetWidth;
    frostEl.style.opacity = '1';
    canvas.style.opacity = '1';

    updateButtons(true);
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function stopSnow() {
    isActive = false;
    isMelting = true;
    updateButtons(false);

    if (frostEl) frostEl.style.opacity = '0';
    if (canvas) canvas.style.opacity = '0';

    const activeAnims = canvas && canvas.getAnimations ? canvas.getAnimations() : [];
    const delay = isReducedMotion() || activeAnims.length === 0 ? 220 : 680;
    clearTimeout(meltTimer);
    meltTimer = setTimeout(() => {
      if (!isActive) finalizeCleanup();
    }, delay);
  }

  window.toggleLimSnow = function toggleLimSnow() {
    if (isActive) stopSnow();
    else startSnow();
  };
})();
