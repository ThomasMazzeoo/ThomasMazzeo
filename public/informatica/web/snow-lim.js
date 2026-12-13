(function () {
  'use strict';

  const BIN_W = 4;
  const LEDGE_BIN = 5;
  const MAX_LEDGE_H = 20;
  const STYLE_ID = 'lim-snow-styles';
  const CANVAS_ID = 'limSnowCanvas';
  const FROST_ID = 'limSnowFrost';
  const LEDGE_SELECTOR =
    '.bezel-core, .card, .panel, .callout-box, .banner, .funnel-item, .interactive-card, .hero-card, .hero-banner, .dossier-card, .step-card, .delivery-card, .hero__screen, .about-screen, .materia-card, .section-card, .chapter';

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
  let maxGroundH = 92;

  let sprites = [];
  let flakes = [];
  let puffs = [];
  let spindrift = [];
  let glints = [];
  let groundBins = new Float32Array(0);
  let backDriftBins = new Float32Array(0);
  let groundEnvelope = new Float32Array(0);
  let backEnvelope = new Float32Array(0);
  let ledges = [];
  let ledgeMemory = new WeakMap();

  let pointerX = -9999;
  let pointerY = -9999;
  let pointerVX = 0;
  let pointerVY = 0;
  let lastPointerTime = 0;

  let deckObserver = null;
  let slideScrollTargets = [];
  let refreshLedgesTimer = 0;
  let settleLedgesTimer = 0;

  function isReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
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
          box-shadow: inset 0 0 90px rgba(219, 234, 254, 0.2), inset 0 0 32px rgba(241, 245, 249, 0.14);
          background: radial-gradient(circle at 50% 50%, transparent 64%, rgba(203, 213, 225, 0.1) 100%);
        }
        body.snow-light-theme #${FROST_ID} {
          box-shadow: inset 0 0 70px rgba(148, 163, 184, 0.14), inset 0 0 24px rgba(255, 255, 255, 0.35);
          background: radial-gradient(circle at 50% 50%, transparent 68%, rgba(226, 232, 240, 0.2) 100%);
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
          background: #1d4ed8 !important;
          border-color: #1e40af !important;
          color: #ffffff !important;
          box-shadow: 0 8px 20px -6px rgba(29, 78, 216, 0.5) !important;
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

  // Soft far/foreground flakes: pure snow-white with subtle natural winter-slate depth on light backgrounds
  function createSoftSprite(size, isBokeh) {
    const { canvas: c, ctx: g } = makeOffscreen(size);
    const r = size / 2;

    if (isLightTheme) {
      if (isBokeh) {
        const grad = g.createRadialGradient(r, r, 0, r, r, r);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
        grad.addColorStop(0.55, 'rgba(226, 232, 240, 0.34)');
        grad.addColorStop(0.85, 'rgba(148, 163, 184, 0.14)');
        grad.addColorStop(1, 'rgba(148, 163, 184, 0)');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(r, r, r, 0, Math.PI * 2);
        g.fill();
      } else {
        // Subtle cool-slate ambient rim so small pure-white flakes read crisply on bright LIM projectors
        const rim = g.createRadialGradient(r, r + 0.7, 0, r, r + 0.7, r * 0.94);
        rim.addColorStop(0, 'rgba(51, 65, 85, 0.44)');
        rim.addColorStop(0.62, 'rgba(71, 85, 105, 0.2)');
        rim.addColorStop(1, 'rgba(71, 85, 105, 0)');
        g.fillStyle = rim;
        g.beginPath();
        g.arc(r, r + 0.6, r * 0.92, 0, Math.PI * 2);
        g.fill();

        const core = g.createRadialGradient(r - 0.3, r - 0.3, 0, r, r, r * 0.72);
        core.addColorStop(0, 'rgba(255, 255, 255, 1)');
        core.addColorStop(0.65, 'rgba(248, 250, 252, 0.92)');
        core.addColorStop(1, 'rgba(241, 245, 249, 0)');
        g.fillStyle = core;
        g.beginPath();
        g.arc(r, r, r * 0.72, 0, Math.PI * 2);
        g.fill();
      }
      return c;
    }

    const grad = g.createRadialGradient(r, r, 0, r, r, r);
    if (isBokeh) {
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.44)');
      grad.addColorStop(0.5, 'rgba(224, 242, 254, 0.2)');
      grad.addColorStop(1, 'rgba(224, 242, 254, 0)');
    } else {
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      grad.addColorStop(0.45, 'rgba(226, 240, 255, 0.42)');
      grad.addColorStop(1, 'rgba(226, 240, 255, 0)');
    }
    g.fillStyle = grad;
    g.beginPath();
    g.arc(r, r, r, 0, Math.PI * 2);
    g.fill();
    return c;
  }

  // Organic multi-lobed powder snow clumps (natural snowflake aggregates)
  function createPowderClumpSprite(size, lobes) {
    const { canvas: c, ctx: g } = makeOffscreen(size);
    const half = size / 2;

    if (isLightTheme) {
      // Soft contact-ambient halo underneath so white clump reads with 3D form
      for (let i = 0; i < lobes.length; i++) {
        const [ox, oy, rad, alpha] = lobes[i];
        const cx = half + ox * half;
        const cy = half + oy * half + 1.1;
        const rr = rad * half * 1.05;
        const sh = g.createRadialGradient(cx, cy, 0, cx, cy, rr);
        sh.addColorStop(0, `rgba(51, 65, 85, ${alpha * 0.28})`);
        sh.addColorStop(0.65, `rgba(100, 116, 139, ${alpha * 0.14})`);
        sh.addColorStop(1, 'rgba(100, 116, 139, 0)');
        g.fillStyle = sh;
        g.beginPath();
        g.arc(cx, cy, rr, 0, Math.PI * 2);
        g.fill();
      }
    }

    for (let i = 0; i < lobes.length; i++) {
      const [ox, oy, rad, alpha] = lobes[i];
      const cx = half + ox * half;
      const cy = half + oy * half;
      const rr = rad * half * (isLightTheme ? 0.88 : 1);
      const grad = g.createRadialGradient(cx - rr * 0.15, cy - rr * 0.18, 0, cx, cy, rr);
      grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
      grad.addColorStop(
        0.62,
        isLightTheme ? `rgba(241, 245, 249, ${alpha * 0.92})` : `rgba(226, 240, 255, ${alpha * 0.58})`
      );
      grad.addColorStop(1, 'rgba(226, 232, 240, 0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(cx, cy, rr, 0, Math.PI * 2);
      g.fill();
    }
    return c;
  }

  // High-detail 6-fold hexagonal dendritic snow crystals (4 distinct natural morphologies)
  function createCrystalSprite(size, variant) {
    const { canvas: c, ctx: g } = makeOffscreen(size);
    const half = size / 2;
    const armLen = half * 0.78;

    if (!isLightTheme) {
      const halo = g.createRadialGradient(half, half, 0, half, half, half);
      halo.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
      halo.addColorStop(0.5, 'rgba(191, 219, 254, 0.12)');
      halo.addColorStop(1, 'rgba(191, 219, 254, 0)');
      g.fillStyle = halo;
      g.beginPath();
      g.arc(half, half, half, 0, Math.PI * 2);
      g.fill();
    }

    function strokeGeometry(strokeColor, widthScale, offsetY) {
      g.save();
      g.translate(half, half + offsetY);
      g.strokeStyle = strokeColor;
      g.lineCap = 'round';
      g.lineJoin = 'round';

      const tiers =
        variant === 0
          ? [0.34, 0.6, 0.82]
          : variant === 1
          ? [0.28, 0.52, 0.74, 0.88]
          : variant === 2
          ? [0.4, 0.7]
          : [0.32, 0.58, 0.8];

      for (let i = 0; i < 6; i++) {
        g.save();
        g.rotate((i * Math.PI) / 3);

        // Main crystalline axis
        g.lineWidth = Math.max(1.1, size * 0.032) * widthScale;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -armLen);
        g.stroke();

        // Dendrite branches
        for (let t = 0; t < tiers.length; t++) {
          const y = -armLen * tiers[t];
          const bLen =
            armLen *
            (0.34 - t * 0.055) *
            (variant === 2 ? 1.12 : variant === 1 ? 0.85 : 1.0);
          g.lineWidth = Math.max(0.85, size * 0.022) * widthScale;
          g.beginPath();
          g.moveTo(0, y);
          g.lineTo(-bLen * 0.74, y - bLen * 0.66);
          g.moveTo(0, y);
          g.lineTo(bLen * 0.74, y - bLen * 0.66);
          g.stroke();
        }
        g.restore();
      }
      g.restore();
    }

    if (isLightTheme) {
      // Soft natural slate shadow pass behind crystal so pure white branches pop realistically on light UI
      g.save();
      g.shadowColor = 'rgba(15, 23, 42, 0.44)';
      g.shadowBlur = 3.5;
      g.shadowOffsetY = 1.2;
      strokeGeometry('rgba(100, 116, 139, 0.5)', 1.28, 0.7);
      g.restore();

      // Pure sunlit snow-white crystal foreground
      strokeGeometry('rgba(255, 255, 255, 0.99)', 1.0, 0);
    } else {
      strokeGeometry('rgba(250, 253, 255, 0.95)', 1.0, 0);
    }

    // Hexagonal ice core plate
    g.save();
    g.translate(half, half);
    const hexR = armLen * (variant === 2 ? 0.24 : 0.17);
    g.fillStyle = isLightTheme ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.94)';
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
    if (isLightTheme) {
      g.strokeStyle = 'rgba(148, 163, 184, 0.36)';
      g.lineWidth = 0.8;
      g.stroke();
    }
    g.restore();

    return c;
  }

  function buildSpriteAtlas() {
    if (sprites.length > 0 && spriteTheme === isLightTheme) return;
    spriteTheme = isLightTheme;
    sprites = [
      // 0..1: Far atmospheric micro-flakes
      createSoftSprite(16, false),
      createSoftSprite(22, false),
      // 2..4: Mid organic powdery snow clumps
      createPowderClumpSprite(28, [
        [0, 0, 0.62, 0.95],
        [-0.22, 0.16, 0.44, 0.72],
        [0.24, -0.1, 0.4, 0.68],
        [-0.08, -0.22, 0.34, 0.6]
      ]),
      createPowderClumpSprite(32, [
        [0, 0, 0.6, 0.94],
        [0.2, 0.18, 0.46, 0.72],
        [-0.2, -0.14, 0.42, 0.66],
        [0.14, -0.22, 0.32, 0.56]
      ]),
      createPowderClumpSprite(34, [
        [0, 0, 0.65, 0.96],
        [-0.16, -0.2, 0.42, 0.68],
        [0.18, 0.16, 0.44, 0.7],
        [-0.24, 0.08, 0.35, 0.58]
      ]),
      // 5..8: Near high-res 6-fold hexagonal dendritic crystals
      createCrystalSprite(48, 0),
      createCrystalSprite(52, 1),
      createCrystalSprite(56, 2),
      createCrystalSprite(60, 3),
      // 9: Subtle macro foreground bokeh
      createSoftSprite(48, true)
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

    // Only rest the bottom snowbank on top of a dock if it spans the full viewport width.
    // Floating pill docks (.island-dock) leave snow naturally on the true bottom edge (vh).
    const dock = document.querySelector('footer.dock, footer.island-dock');
    const dockRect = dock ? dock.getBoundingClientRect() : null;
    const isFullWidthDock =
      Boolean(dockRect) &&
      dockRect.width >= vw * 0.95 &&
      dockRect.top > 80 &&
      dockRect.height > 20;

    floorY = isFullWidthDock ? Math.min(vh, Math.round(dockRect.top)) : vh;

    const header = document.querySelector('header.top-bar, header.top-header, header.header');
    const headerRect = header ? header.getBoundingClientRect() : null;
    topLimit = headerRect && headerRect.bottom < vh * 0.3 ? Math.round(headerRect.bottom) : 0;

    maxGroundH = Math.min(92, Math.round(vh * 0.105));
  }

  function buildGroundEnvelopes(numBins) {
    groundEnvelope = new Float32Array(numBins);
    backEnvelope = new Float32Array(numBins);
    const p1 = Math.random() * Math.PI * 2;
    const p2 = Math.random() * Math.PI * 2;
    const p3 = Math.random() * Math.PI * 2;

    for (let i = 0; i < numBins; i++) {
      const t = i / Math.max(1, numBins - 1);
      // Natural wind-sculpted drifts: slightly fuller toward edges with rolling organic dunes
      const edgeLift = 0.22 * Math.pow(Math.abs(t * 2 - 1), 1.8);
      const dune =
        0.58 +
        edgeLift +
        0.16 * Math.sin(t * Math.PI * 3.2 + p1) +
        0.11 * Math.sin(t * Math.PI * 6.7 + p2) +
        0.05 * Math.cos(t * Math.PI * 11.4 + p3);
      groundEnvelope[i] = Math.max(0.34, Math.min(1.12, dune));

      const backDune =
        0.52 +
        edgeLift * 0.8 +
        0.18 * Math.sin(t * Math.PI * 2.5 + p2 + 1.4) +
        0.1 * Math.cos(t * Math.PI * 5.8 + p3);
      backEnvelope[i] = Math.max(0.3, Math.min(0.95, backDune));
    }
  }

  function initHeightmaps() {
    const numBins = Math.max(4, Math.ceil(vw / BIN_W) + 1);
    const prevGround = groundBins;
    const prevBack = backDriftBins;

    groundBins = new Float32Array(numBins);
    backDriftBins = new Float32Array(numBins);

    if (groundEnvelope.length !== numBins) {
      buildGroundEnvelopes(numBins);
    }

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
    const count = isReducedMotion() ? 0 : Math.min(30, Math.max(14, Math.round(vw / 70)));
    for (let i = 0; i < count; i++) {
      glints.push({
        x: Math.random() * vw,
        phase: Math.random() * Math.PI * 2,
        speed: 0.25 + Math.random() * 0.4, // 0.25..0.65 Hz (well below WCAG 3 Hz limit)
        size: 1.2 + Math.random() * 1.5
      });
    }
  }

  function buildLedgeProfile(nBins) {
    const profile = new Float32Array(nBins);
    const p1 = Math.random() * Math.PI * 2;
    const p2 = Math.random() * Math.PI * 2;
    const p3 = Math.random() * Math.PI * 2;

    for (let i = 0; i < nBins; i++) {
      const t = i / Math.max(1, nBins - 1);
      // Graceful pillow taper at both corners so snow never forms square bricks
      const taper = smoothstep(0, 0.14, t) * smoothstep(0, 0.14, 1 - t);
      // Organic multi-harmonic mound ceiling (some clusters naturally fuller than others)
      const wave =
        0.64 +
        0.22 * Math.sin(t * Math.PI * 2.8 + p1) +
        0.13 * Math.sin(t * Math.PI * 6.3 + p2) +
        0.07 * Math.cos(t * Math.PI * 10.5 + p3);
      profile[i] = Math.max(0, MAX_LEDGE_H * taper * Math.max(0.35, Math.min(1.08, wave)));
    }
    return profile;
  }

  function refreshLedges(resetCaps) {
    if (!isActive) return;
    if (resetCaps) {
      ledgeMemory = new WeakMap();
    }
    const activeSlide = document.querySelector('.slide.active');
    const scopeRoot = activeSlide || (!document.querySelector('.deck') ? (document.querySelector('main') || document.body) : null);
    if (!scopeRoot) {
      ledges = [];
      return;
    }

    const candidates = scopeRoot.querySelectorAll(LEDGE_SELECTOR);
    const raw = [];
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      // Skip outer wrapper if it contains a .bezel-core child
      if (!el.classList.contains('bezel-core') && el.querySelector('.bezel-core')) continue;

      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) < 0.15) {
        continue;
      }

      const rect = el.getBoundingClientRect();
      if (
        rect.width >= 120 &&
        rect.height >= 40 &&
        rect.top >= topLimit + 10 &&
        rect.top <= floorY - 34 &&
        rect.right > 24 &&
        rect.left < vw - 24
      ) {
        // Respect border-radius so snow never floats out past rounded card corners
        const rTL = Math.min(rect.width * 0.2, parseFloat(style.borderTopLeftRadius) || 0);
        const rTR = Math.min(rect.width * 0.2, parseFloat(style.borderTopRightRadius) || 0);
        const insetL = Math.max(10, Math.round(rTL * 0.82));
        const insetR = Math.max(10, Math.round(rTR * 0.82));
        const left = Math.max(4, Math.round(rect.left + insetL));
        const right = Math.min(vw - 4, Math.round(rect.right - insetR));

        if (right - left >= 84) {
          raw.push({
            el,
            left,
            right,
            top: Math.round(rect.top)
          });
        }
      }
    }

    // Sort top-to-bottom and deduplicate overlapping top borders
    raw.sort((a, b) => a.top - b.top || a.left - b.left);
    const kept = [];
    for (let i = 0; i < raw.length; i++) {
      const c = raw[i];
      let duplicate = false;
      for (let j = 0; j < kept.length; j++) {
        const k = kept[j];
        const vertClose = Math.abs(c.top - k.top) <= 16;
        const horizOverlap = Math.min(c.right, k.right) - Math.max(c.left, k.left) > 28;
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
      const nBins = Math.max(6, Math.ceil(width / LEDGE_BIN) + 1);
      const bins = new Float32Array(nBins);
      let profile = null;

      if (!resetCaps) {
        const match =
          ledgeMemory.get(item.el) ||
          prevLedges.find(
            (p) =>
              p.el === item.el ||
              (Math.abs(p.left - item.left) < 16 && Math.abs(p.width - width) < 20)
          );
        if (match) {
          if (match.bins.length === nBins) {
            bins.set(match.bins);
            profile = match.profile;
          } else {
            for (let b = 0; b < nBins; b++) {
              const src = Math.min(
                match.bins.length - 1,
                Math.round((b / nBins) * match.bins.length)
              );
              bins[b] = match.bins[src];
            }
          }
        }
      }

      if (!profile) {
        profile = buildLedgeProfile(nBins);
      }

      const ledgeObj = {
        el: item.el,
        left: item.left,
        right: item.right,
        width,
        top: item.top,
        bins,
        profile
      };
      ledgeMemory.set(item.el, ledgeObj);
      return ledgeObj;
    });
  }

  function spawnFlake(seedUpperBand) {
    const r = Math.random();
    let layer = 1;
    if (r < 0.3) layer = 0;
    else if (r < 0.68) layer = 1;
    else if (r < 0.94) layer = 2;
    else layer = 3;

    let size, vy, spriteIdx, alpha, mass;
    if (layer === 0) {
      size = 4.5 + Math.random() * 4.5;
      vy = 22 + Math.random() * 18;
      spriteIdx = Math.random() < 0.5 ? 0 : 1;
      alpha = isLightTheme ? 0.52 + Math.random() * 0.28 : 0.42 + Math.random() * 0.28;
      mass = 0;
    } else if (layer === 1) {
      size = 8.5 + Math.random() * 7.5;
      vy = 40 + Math.random() * 26;
      spriteIdx = 2 + Math.floor(Math.random() * 3);
      alpha = isLightTheme ? 0.78 + Math.random() * 0.2 : 0.68 + Math.random() * 0.24;
      mass = 1.15 + Math.random() * 0.55;
    } else if (layer === 2) {
      size = 14 + Math.random() * 10;
      vy = 56 + Math.random() * 34;
      spriteIdx = 5 + Math.floor(Math.random() * 4);
      alpha = isLightTheme ? 0.86 + Math.random() * 0.14 : 0.8 + Math.random() * 0.2;
      mass = 1.7 + Math.random() * 0.85;
    } else {
      size = 24 + Math.random() * 14;
      vy = 78 + Math.random() * 32;
      spriteIdx = 9;
      alpha = isLightTheme ? 0.34 + Math.random() * 0.18 : 0.26 + Math.random() * 0.2;
      mass = 0;
    }

    if (isReducedMotion()) {
      vy *= 0.45;
    }

    const x = Math.random() * (vw + 120) - 60;
    const y = seedUpperBand
      ? Math.random() * (vh * 0.65)
      : -size - Math.random() * 110;

    return {
      layer,
      x,
      y,
      prevY: y,
      size,
      vx: (Math.random() - 0.5) * 12,
      vy,
      phase: Math.random() * Math.PI * 2,
      flutterFreq: 0.85 + Math.random() * 1.35,
      flutterAmp: (7 + Math.random() * 15) * (layer === 0 ? 0.45 : 1),
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * (layer === 2 ? 1.3 : 0.65),
      tiltPhase: Math.random() * Math.PI * 2,
      tiltSpeed: 0.7 + Math.random() * 1.25,
      alpha,
      spriteIdx,
      mass
    };
  }

  function initFlakes() {
    const targetCount = isReducedMotion()
      ? 72
      : Math.max(160, Math.min(275, Math.round((vw / 1920) * 245)));
    flakes = [];
    for (let i = 0; i < targetCount; i++) {
      flakes.push(spawnFlake(i < targetCount * 0.55));
    }
    puffs = [];
    spindrift = [];
  }

  function groundHeightAt(x) {
    if (groundBins.length === 0) return 0;
    const idx = Math.max(0, Math.min(groundBins.length - 1, Math.floor(x / BIN_W)));
    return groundBins[idx];
  }

  // Localized angle-of-repose avalanche: ONLY relaxes around newly deposited snow.
  // Never flattens existing mounds into straight horizontal bars!
  function relaxLocalAvalanche(bins, center, halfWindow, maxSlope, capArray, scalarCap) {
    const len = bins.length;
    if (len < 3) return;
    const lo = Math.max(0, center - halfWindow);
    const hi = Math.min(len - 2, center + halfWindow);

    for (let pass = 0; pass < 3; pass++) {
      for (let i = lo; i <= hi; i++) {
        const diff = bins[i] - bins[i + 1];
        if (Math.abs(diff) > maxSlope) {
          const shift = (diff - Math.sign(diff) * maxSlope) * 0.34;
          bins[i] -= shift;
          bins[i + 1] += shift;
          if (capArray) {
            if (bins[i] > capArray[i]) bins[i] = capArray[i];
            if (bins[i + 1] > capArray[i + 1]) bins[i + 1] = capArray[i + 1];
          } else if (scalarCap) {
            if (bins[i] > scalarCap) bins[i] = scalarCap;
            if (bins[i + 1] > scalarCap) bins[i + 1] = scalarCap;
          }
          if (bins[i] < 0) bins[i] = 0;
          if (bins[i + 1] < 0) bins[i + 1] = 0;
        }
      }
    }
  }

  function depositGround(x, mass) {
    if (groundBins.length === 0 || mass <= 0) return;
    const center = Math.round(x / BIN_W);
    const radiusBins = 5 + Math.floor(Math.random() * 3); // 20..28px organic mound half-width
    const sigma = 2.2 + Math.random() * 1.1;

    for (let d = -radiusBins; d <= radiusBins; d++) {
      const idx = center + d;
      if (idx < 0 || idx >= groundBins.length) continue;
      const weight = Math.exp(-(d * d) / (2 * sigma * sigma));
      const localMax = maxGroundH * (groundEnvelope[idx] || 0.85);
      const sat = Math.max(0, 1 - groundBins[idx] / localMax);
      groundBins[idx] = Math.min(localMax, groundBins[idx] + mass * 0.62 * weight * sat);

      const backMax = maxGroundH * 0.82 * (backEnvelope[idx] || 0.7);
      const backSat = Math.max(0, 1 - backDriftBins[idx] / backMax);
      backDriftBins[idx] = Math.min(backMax, backDriftBins[idx] + mass * 0.32 * weight * backSat);
    }

    relaxLocalAvalanche(groundBins, center, radiusBins + 6, 1.35, null, maxGroundH * 1.15);
    relaxLocalAvalanche(backDriftBins, center, radiusBins + 6, 1.1, null, maxGroundH * 0.95);
  }

  function depositLedge(ledge, x, mass) {
    const localX = x - ledge.left;
    const center = Math.round(localX / LEDGE_BIN);
    const radiusBins = 3 + Math.floor(Math.random() * 2);
    const sigma = 1.45 + Math.random() * 0.7;

    for (let d = -radiusBins; d <= radiusBins; d++) {
      const idx = center + d;
      if (idx < 0 || idx >= ledge.bins.length) continue;
      const capMax = ledge.profile[idx];
      if (capMax <= 0.4) continue;

      const weight = Math.exp(-(d * d) / (2 * sigma * sigma));
      const sat = Math.max(0, 1 - ledge.bins[idx] / capMax);
      ledge.bins[idx] = Math.min(capMax, ledge.bins[idx] + mass * 0.72 * weight * sat);
    }

    relaxLocalAvalanche(ledge.bins, center, radiusBins + 5, 1.05, ledge.profile, 0);
  }

  function spawnPuff(x, y) {
    if (isReducedMotion() || puffs.length > 36) return;
    puffs.push({
      x,
      y,
      r: 1.8 + Math.random() * 2.2,
      alpha: 0.48,
      vx: (Math.random() - 0.5) * 8,
      vy: -7 - Math.random() * 9
    });
  }

  function maybeSpawnSpindrift(windBase) {
    if (isReducedMotion() || spindrift.length > 26 || Math.abs(windBase) < 16) return;
    if (Math.random() > 0.28) return;
    const x = Math.random() * vw;
    const gh = groundHeightAt(x);
    if (gh < 10) return;
    spindrift.push({
      x,
      y: floorY - gh - 1 - Math.random() * 3,
      vx: windBase * (1.5 + Math.random() * 0.9),
      vy: -3 - Math.random() * 6,
      r: 1.1 + Math.random() * 1.6,
      alpha: 0.35 + Math.random() * 0.25,
      life: 0.9 + Math.random() * 1.1
    });
  }

  function updatePhysics(dt) {
    elapsed += dt;
    const rm = isReducedMotion();
    const windBase =
      (16 * Math.sin(elapsed * 0.21) +
        24 * Math.sin(elapsed * 0.53 + 1.3) +
        11 * Math.cos(elapsed * 1.07)) *
      (rm ? 0.2 : 1);

    const layerWindScale = [0.35, 0.75, 1.2, 1.5];

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.prevY = f.y;

      const wind = windBase * layerWindScale[f.layer];
      const flutter = Math.sin(elapsed * f.flutterFreq + f.phase) * f.flutterAmp * (rm ? 0.3 : 1);

      // Gentle aerodynamic wake from cursor/touch movement
      if (!rm && pointerX > -500) {
        const dx = f.x - pointerX;
        const dy = f.y - pointerY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 7225 && distSq > 4) {
          const dist = Math.sqrt(distSq);
          const inv = 1 - dist / 85;
          f.vx += (pointerVX * 0.08 + (dx / dist) * 34) * inv * dt;
          f.vy += pointerVY * 0.04 * inv * dt;
        }
      }

      f.vx *= Math.pow(0.92, dt * 60);
      f.x += (wind + flutter + f.vx) * dt;
      f.y += (f.vy + Math.cos(elapsed * 0.9 + f.phase) * (rm ? 1 : 3.5)) * dt;
      f.rot += f.rotSpeed * dt * (rm ? 0.3 : 1);
      f.tiltPhase += f.tiltSpeed * dt * (rm ? 0.3 : 1);

      // Wrap horizontally
      if (f.x < -65) f.x = vw + 60;
      else if (f.x > vw + 65) f.x = -60;

      // Exact single-crossing check against card/panel ledges so upper cards never starve lower cards
      let landed = false;
      if (f.mass > 0 && ledges.length > 0 && f.y > topLimit) {
        for (let l = 0; l < ledges.length; l++) {
          const ledge = ledges[l];
          if (f.x >= ledge.left + 2 && f.x <= ledge.right - 2) {
            const binIdx = Math.min(
              ledge.bins.length - 1,
              Math.max(0, Math.floor((f.x - ledge.left) / LEDGE_BIN))
            );
            const surfaceY = ledge.top - ledge.bins[binIdx];
            if (f.prevY <= surfaceY + 2 && f.y >= surfaceY - 1) {
              const catchChance = f.layer === 2 ? 0.44 : 0.34;
              if (Math.random() < catchChance) {
                depositLedge(ledge, f.x, f.mass);
                if (f.layer === 2 && Math.random() < 0.32) spawnPuff(f.x, surfaceY);
                flakes[i] = spawnFlake(false);
                landed = true;
                break;
              }
            }
          }
        }
      }
      if (landed) continue;

      // Check bottom snowbank collision
      const gh = groundHeightAt(f.x);
      if (f.y >= floorY - gh) {
        if (f.mass > 0) {
          depositGround(f.x, f.mass);
          if (f.layer === 2 && Math.random() < 0.35) spawnPuff(f.x, floorY - gh);
        }
        flakes[i] = spawnFlake(false);
      }
    }

    // Update settle puffs
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += dt * 3.6;
      p.alpha -= dt * 1.25;
      if (p.alpha <= 0) puffs.splice(i, 1);
    }

    // Update wind-blown spindrift wisps skimming the bottom snowdrifts
    maybeSpawnSpindrift(windBase);
    for (let i = spindrift.length - 1; i >= 0; i--) {
      const s = spindrift[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 12 * dt;
      s.life -= dt;
      if (s.life <= 0 || s.x < -20 || s.x > vw + 20) {
        spindrift.splice(i, 1);
      }
    }

    pointerVX *= 0.85;
    pointerVY *= 0.85;
  }

  // Trace an open C1-smooth midpoint spline across an array of {x, y} points (never closes the bottom)
  function traceOpenSpline(pts, moveFirst) {
    const n = pts.length;
    if (n < 2) return;
    if (moveFirst) {
      ctx.moveTo(pts[0].x, pts[0].y);
    } else {
      ctx.lineTo(pts[0].x, pts[0].y);
    }
    if (n === 2) {
      ctx.lineTo(pts[1].x, pts[1].y);
      return;
    }
    for (let i = 1; i < n - 1; i++) {
      const midX = (pts[i].x + pts[i + 1].x) * 0.5;
      const midY = (pts[i].y + pts[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }
    ctx.lineTo(pts[n - 1].x, pts[n - 1].y);
  }

  function drawSnowbankLayer(bins, stepW, baseY, isFront) {
    const len = bins.length;
    if (len < 2) return;

    let maxH = 0;
    for (let i = 0; i < len; i++) {
      if (bins[i] > maxH) maxH = bins[i];
    }
    if (maxH < 0.45) return;

    const crestPts = [];
    for (let i = 0; i < len; i++) {
      crestPts.push({
        x: Math.min(vw, i * stepW),
        y: baseY - bins[i]
      });
    }
    if (crestPts[crestPts.length - 1].x < vw) {
      crestPts.push({ x: vw, y: baseY - bins[len - 1] });
    }

    const grad = ctx.createLinearGradient(0, baseY - maxH - 2, 0, baseY + 2);
    if (isFront) {
      if (isLightTheme) {
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.36, '#f8fafc');
        grad.addColorStop(0.74, '#dde7f2');
        grad.addColorStop(1, '#c0d1e3');
      } else {
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.45, '#eaf3fc');
        grad.addColorStop(1, '#a9c3dd');
      }
    } else {
      if (isLightTheme) {
        grad.addColorStop(0, 'rgba(241, 245, 249, 0.92)');
        grad.addColorStop(1, 'rgba(203, 213, 225, 0.9)');
      } else {
        grad.addColorStop(0, 'rgba(219, 234, 254, 0.64)');
        grad.addColorStop(1, 'rgba(148, 178, 210, 0.72)');
      }
    }

    ctx.save();
    if (isFront) {
      // Soft photographic ambient shadow above crest on light theme, subtle icy bloom on dark
      ctx.shadowColor = isLightTheme ? 'rgba(15, 23, 42, 0.14)' : 'rgba(191, 219, 254, 0.28)';
      ctx.shadowBlur = isLightTheme ? 10 : 12;
      ctx.shadowOffsetY = isLightTheme ? -1.5 : -2;
    }

    ctx.beginPath();
    ctx.moveTo(0, baseY + 3);
    traceOpenSpline(crestPts, false);
    ctx.lineTo(vw, baseY + 3);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();

    if (isFront) {
      // Subtle oblique winter-light shading band just beneath the crest
      const shadePts = [];
      for (let i = 0; i < crestPts.length; i++) {
        const h = baseY - crestPts[i].y;
        shadePts.push({
          x: crestPts[i].x,
          y: crestPts[i].y + Math.min(7, h * 0.26)
        });
      }
      ctx.save();
      ctx.beginPath();
      traceOpenSpline(shadePts, true);
      ctx.strokeStyle = isLightTheme ? 'rgba(148, 163, 184, 0.16)' : 'rgba(148, 184, 218, 0.22)';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Crisp pure-white sunlit upper crest ONLY (open spline — never stroked along bottom!)
      ctx.beginPath();
      traceOpenSpline(crestPts, true);
      ctx.strokeStyle = isLightTheme ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.92)';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }
  }

  // Draw organic, pillowy snow patches along each card's top edge (never a rigid flat strip!)
  function drawLedgeCap(ledge) {
    const bins = ledge.bins;
    const len = bins.length;
    if (len < 3) return;

    // Render each contiguous accumulated snow island separately so snow forms natural pillows
    let i = 0;
    while (i < len) {
      while (i < len && bins[i] < 0.35) i++;
      if (i >= len) break;

      const start = Math.max(0, i - 1);
      while (i < len && bins[i] >= 0.35) i++;
      const end = Math.min(len - 1, i);
      if (end - start < 2) continue;

      let localMax = 0;
      for (let k = start; k <= end; k++) {
        if (bins[k] > localMax) localMax = bins[k];
      }
      if (localMax < 0.85) continue;

      const topPts = [];
      const botPts = [];
      const span = end - start;

      for (let k = start; k <= end; k++) {
        const x = Math.min(ledge.right, ledge.left + k * LEDGE_BIN);
        const h = k === start || k === end ? 0 : bins[k];
        const edgeEase = Math.sin(((k - start) / span) * Math.PI);
        // Gentle plush overhang drooping softly onto the card top border
        const droop = Math.min(3.8, h * 0.24) * edgeEase;

        topPts.push({ x, y: ledge.top - h });
        botPts.push({ x, y: ledge.top + 0.5 + droop });
      }

      const grad = ctx.createLinearGradient(0, ledge.top - localMax - 1, 0, ledge.top + 4.5);
      if (isLightTheme) {
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.52, '#f4f8fc');
        grad.addColorStop(0.84, '#d8e3f0');
        grad.addColorStop(1, '#bccde0');
      } else {
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.58, '#edf5fd');
        grad.addColorStop(1, '#b6cfe8');
      }

      // 1. Soft contact shadow + plush snow pillow fill
      ctx.save();
      ctx.shadowColor = isLightTheme ? 'rgba(15, 23, 42, 0.24)' : 'rgba(2, 6, 23, 0.42)';
      ctx.shadowBlur = isLightTheme ? 6 : 5;
      ctx.shadowOffsetY = 2.4;

      ctx.beginPath();
      traceOpenSpline(topPts, true);
      const revBot = botPts.slice().reverse();
      traceOpenSpline(revBot, false);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // 2. Subtle natural upper-edge ambient separation on light backgrounds (zero cyan!)
      if (isLightTheme) {
        ctx.save();
        ctx.beginPath();
        traceOpenSpline(topPts, true);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.26)';
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }

      // 3. Crisp sunlit white top highlight strictly along the upper crest (NEVER closed along bottom!)
      ctx.save();
      ctx.beginPath();
      traceOpenSpline(topPts, true);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }
  }

  function renderFrame() {
    if (!ctx) return;
    ctx.clearRect(0, 0, vw, vh);

    // 1. Card/Panel pillowy snow caps
    for (let l = 0; l < ledges.length; l++) {
      drawLedgeCap(ledges[l]);
    }

    // 2. Back parallax snowbank ridge
    drawSnowbankLayer(backDriftBins, BIN_W, floorY, false);

    // 3. Main foreground snowbank
    drawSnowbankLayer(groundBins, BIN_W, floorY, true);

    // 4. Slow ice-crystal glints on settled snow (< 0.65 Hz)
    if (!isReducedMotion() && glints.length > 0) {
      for (let i = 0; i < glints.length; i++) {
        const g = glints[i];
        const gh = groundHeightAt(g.x);
        if (gh < 7) continue;
        const pulse = Math.max(0, Math.sin(elapsed * g.speed * Math.PI * 2 + g.phase));
        if (pulse < 0.42) continue;
        const gy = floorY - gh * (0.3 + ((i * 37) % 48) / 100);
        const intensity = (pulse - 0.42) * 1.4;
        ctx.save();
        ctx.globalAlpha = Math.min(0.95, intensity);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(g.x, gy, g.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 5. Wind-blown spindrift powder wisps
    for (let i = 0; i < spindrift.length; i++) {
      const s = spindrift[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.alpha * Math.min(1, s.life));
      ctx.fillStyle = isLightTheme ? 'rgba(255, 255, 255, 0.92)' : 'rgba(241, 245, 249, 0.85)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. Micro settle puffs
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

    // 7. Falling snowflakes across 4 depth layers
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      const sprite = sprites[f.spriteIdx];
      if (!sprite) continue;

      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.translate(f.x, f.y);
      if (f.layer === 2) {
        ctx.rotate(f.rot);
        ctx.scale(1, 0.56 + 0.44 * Math.cos(f.tiltPhase));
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
    clearTimeout(settleLedgesTimer);
    refreshLedgesTimer = setTimeout(() => {
      measureBounds();
      refreshLedges(resetCaps);
    }, 80);
    // Re-sync exact card top coordinates after spring entrance transitions finish (without wiping caps)
    if (resetCaps) {
      settleLedgesTimer = setTimeout(() => {
        if (!isActive) return;
        measureBounds();
        refreshLedges(false);
      }, 760);
    }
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
    window.addEventListener('scroll', onSlideScroll, { passive: true });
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
    window.removeEventListener('scroll', onSlideScroll);
    window.removeEventListener('pointermove', onPointerMove);
    clearTimeout(refreshLedgesTimer);
    clearTimeout(settleLedgesTimer);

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
    spindrift = [];
    glints = [];
    ledges = [];
    groundBins = new Float32Array(0);
    backDriftBins = new Float32Array(0);
    groundEnvelope = new Float32Array(0);
    backEnvelope = new Float32Array(0);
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

  window.refreshLimSnowLedges = function refreshLimSnowLedges() {
    if (isActive) scheduleLedgeRefresh(true);
  };

  const currentScript = document.currentScript;
  if (currentScript && currentScript.hasAttribute('data-snow-auto')) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startSnow, { once: true });
    } else {
      startSnow();
    }
  }
})();
