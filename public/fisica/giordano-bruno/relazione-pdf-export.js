/**
 * Modulo condiviso per export PDF (html2pdf.js) e stampa nativa delle relazioni di laboratorio.
 * Risolve alla radice:
 * - il doppio id="print-area" creato da html2pdf.js 0.10.1 durante onclone()
 * - il troncamento di <textarea>, <input> e <select> in export PDF e Ctrl+P / Stampa
 * - il taglio dei grafici SVG con width="100%" in html2canvas
 * - lo sforamento orizzontale di token continui senza spazi senza spezzare prematuramente il testo normale
 */
(function () {
  'use strict';

  const DEFAULT_PDF_WIDTH_PX = 732; // ~194mm a 96dpi (A4 210mm - 8mm - 8mm di margine)
  let measureCtx = null;

  function getMeasureCtx() {
    if (!measureCtx) {
      const c = document.createElement('canvas');
      measureCtx = c.getContext('2d');
    }
    return measureCtx;
  }

  function autoResizeTextarea(el, defaultMinH) {
    if (!el) return;
    const cs = window.getComputedStyle(el);
    const minH = parseFloat(cs.minHeight) || defaultMinH || 40;
    el.style.overflowY = 'hidden';
    el.style.height = 'auto';
    el.style.height = Math.max(el.scrollHeight + 10, minH) + 'px';
  }

  function autoResizeAll(root) {
    const scope = typeof root === 'string' ? document.getElementById(root) : (root || document.getElementById('print-area'));
    if (!scope) return;
    scope.querySelectorAll('textarea').forEach(ta => autoResizeTextarea(ta));
  }

  /**
   * Inserisce '\n' SOLO dentro singoli token senza spazi che eccedono maxWidthPx.
   * Il testo normale con spazi viene lasciato intatto così html2canvas/CSS fa il wrap naturale.
   */
  function breakOnlyLongUnbrokenTokens(text, fontCss, maxWidthPx) {
    if (!text) return '';
    const ctx = getMeasureCtx();
    if (!ctx || !maxWidthPx || maxWidthPx <= 0) return text;
    ctx.font = fontCss;
    const limit = Math.max(40, maxWidthPx - 14);

    return text.replace(/\S+/g, (token) => {
      if (ctx.measureText(token).width <= limit) return token;
      const chunks = [];
      let cur = '';
      for (const ch of token) {
        if (cur && ctx.measureText(cur + ch).width > limit) {
          chunks.push(cur);
          cur = ch;
        } else {
          cur += ch;
        }
      }
      if (cur) chunks.push(cur);
      return chunks.join('\n');
    });
  }

  function getFontCss(cs) {
    return `${cs.fontStyle || 'normal'} ${cs.fontWeight || '400'} ${cs.fontSize || '12px'} ${cs.fontFamily || 'sans-serif'}`;
  }

  function getInnerWidth(targetWidthPx, cs, fallbackWidth) {
    const base = targetWidthPx || fallbackWidth || 680;
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const brdL = parseFloat(cs.borderLeftWidth) || 0;
    const brdR = parseFloat(cs.borderRightWidth) || 0;
    return Math.max(60, base - padL - padR - brdL - brdR);
  }

  function createTextareaMirror(orig, doc, targetWidthPx, forPdf) {
    const cs = window.getComputedStyle(orig);
    const val = orig.value || '';
    const mirror = doc.createElement('div');
    mirror.className = 'pdf-text-mirror';

    mirror.style.display = 'block';
    mirror.style.width = '100%';
    mirror.style.maxWidth = '100%';
    mirror.style.minWidth = '0';
    mirror.style.boxSizing = 'border-box';
    mirror.style.height = 'auto';
    mirror.style.maxHeight = 'none';
    mirror.style.minHeight = cs.minHeight && cs.minHeight !== '0px' ? cs.minHeight : '40px';
    mirror.style.overflow = 'visible';
    mirror.style.background = '#ffffff';
    mirror.style.fontFamily = cs.fontFamily;
    mirror.style.fontSize = cs.fontSize;
    mirror.style.fontWeight = cs.fontWeight;
    mirror.style.lineHeight = cs.lineHeight;
    mirror.style.color = cs.color;
    mirror.style.padding = cs.padding;
    mirror.style.border = cs.border;
    mirror.style.borderRadius = cs.borderRadius;
    mirror.style.textAlign = cs.textAlign;
    mirror.style.whiteSpace = 'pre-wrap';
    mirror.style.overflowWrap = 'anywhere';
    mirror.style.wordWrap = 'break-word';
    mirror.style.wordBreak = 'break-word';

    const maxW = getInnerWidth(targetWidthPx, cs, orig.getBoundingClientRect().width || 680);
    const rendered = val ? (forPdf ? breakOnlyLongUnbrokenTokens(val, getFontCss(cs), maxW) : val) : '\u00A0';
    mirror.textContent = rendered;
    return mirror;
  }

  function isBlockTableOrFullInput(orig, cs) {
    if (
      orig.classList.contains('cell-input') ||
      orig.classList.contains('table-input') ||
      orig.classList.contains('text-input')
    ) {
      return true;
    }
    const parent = orig.parentElement;
    if (parent && parent.tagName === 'TD') {
      const hasSiblingText = Array.from(parent.childNodes).some(
        n => n.nodeType === 3 && n.textContent.trim().length > 0
      );
      if (!hasSiblingText) return true;
    }
    if (parent && cs.display === 'block') {
      const pRect = parent.getBoundingClientRect();
      const oRect = orig.getBoundingClientRect();
      if (pRect.width > 0 && oRect.width >= pRect.width * 0.88) return true;
    }
    return false;
  }

  function createInputMirror(orig, doc, targetWidthPx, forPdf) {
    const cs = window.getComputedStyle(orig);
    const val = orig.value || '';
    const isFull = isBlockTableOrFullInput(orig, cs);
    const isMeta = orig.classList.contains('meta-inline-input');
    const isInlineNum = orig.classList.contains('inline-num');

    const mirror = doc.createElement(isFull ? 'div' : 'span');
    mirror.className = ((orig.className || '') + ' pdf-input-mirror').trim();
    mirror.style.fontFamily = cs.fontFamily;
    mirror.style.fontSize = cs.fontSize;
    mirror.style.fontWeight = cs.fontWeight;
    mirror.style.color = cs.color;
    mirror.style.textAlign = cs.textAlign;
    mirror.style.background = 'transparent';
    mirror.style.boxSizing = 'border-box';
    mirror.style.height = 'auto';
    mirror.style.maxHeight = 'none';
    mirror.style.maxWidth = '100%';
    mirror.style.overflow = 'visible';
    mirror.style.whiteSpace = 'pre-wrap';
    mirror.style.overflowWrap = 'anywhere';
    mirror.style.wordWrap = 'break-word';
    mirror.style.wordBreak = 'break-word';

    let wrapWidth = targetWidthPx || orig.getBoundingClientRect().width || 240;

    if (isFull) {
      mirror.style.display = 'block';
      mirror.style.width = '100%';
      mirror.style.minWidth = '0';
      mirror.style.padding = cs.padding;
      const borderBottomW = parseFloat(cs.borderBottomWidth) || 0;
      const borderAllW = parseFloat(cs.borderTopWidth) || 0;
      if (borderAllW > 0) {
        mirror.style.border = cs.border;
        mirror.style.borderRadius = cs.borderRadius;
      } else if (borderBottomW > 0) {
        mirror.style.border = 'none';
        mirror.style.borderBottom = cs.borderBottom;
      } else {
        mirror.style.border = 'none';
      }
      if (orig.parentElement) {
        const parentW = orig.parentElement.getBoundingClientRect().width;
        if (forPdf && targetWidthPx && targetWidthPx > 0) {
          wrapWidth = targetWidthPx;
        } else if (parentW > 0) {
          wrapWidth = parentW;
        }
      }
    } else if (isMeta) {
      if (val) {
        mirror.style.display = 'inline';
        mirror.style.border = 'none';
        mirror.style.borderBottom = cs.borderBottom;
        mirror.style.padding = '0 3px';
        mirror.style.verticalAlign = 'baseline';
      } else {
        mirror.style.display = 'inline-block';
        mirror.style.minWidth = '48%';
        mirror.style.border = 'none';
        mirror.style.borderBottom = cs.borderBottom;
        mirror.style.padding = '0 3px';
      }
      if (orig.parentElement && (!targetWidthPx || targetWidthPx < 60)) {
        wrapWidth = orig.parentElement.getBoundingClientRect().width || 240;
      }
    } else if (isInlineNum) {
      mirror.style.display = 'inline-block';
      mirror.style.width = 'auto';
      mirror.style.minWidth = '42px';
      mirror.style.border = 'none';
      mirror.style.borderBottom = cs.borderBottom;
      mirror.style.padding = '0 3px';
      mirror.style.textAlign = 'center';
      mirror.style.verticalAlign = 'baseline';
    } else {
      mirror.style.display = 'inline-block';
      mirror.style.width = 'auto';
      mirror.style.border = 'none';
      const borderBottomW = parseFloat(cs.borderBottomWidth) || 0;
      if (borderBottomW > 0) mirror.style.borderBottom = cs.borderBottom;
      mirror.style.padding = cs.padding;
    }

    const maxW = getInnerWidth(wrapWidth, cs, 240);
    const rendered = val ? (forPdf ? breakOnlyLongUnbrokenTokens(val, getFontCss(cs), maxW) : val) : '\u00A0';
    mirror.textContent = rendered;
    return mirror;
  }

  function createSelectMirror(orig, doc) {
    const cs = window.getComputedStyle(orig);
    const mirror = doc.createElement('span');
    mirror.className = 'pdf-input-mirror';
    mirror.style.display = 'inline-block';
    mirror.style.fontFamily = cs.fontFamily;
    mirror.style.fontSize = cs.fontSize;
    mirror.style.fontWeight = cs.fontWeight;
    mirror.style.color = cs.color;
    mirror.style.maxWidth = '100%';
    mirror.style.whiteSpace = 'pre-wrap';
    mirror.style.overflowWrap = 'anywhere';
    mirror.style.overflow = 'visible';
    const selOpt = orig.options && orig.selectedIndex >= 0 ? orig.options[orig.selectedIndex] : null;
    mirror.textContent = selOpt ? selOpt.text : '\u00A0';
    return mirror;
  }

  function svgToPngImg(orig, vbW, vbH, targetW, targetH) {
    return new Promise((resolve) => {
      try {
        const cloneSvg = orig.cloneNode(true);
        cloneSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        cloneSvg.setAttribute('width', String(vbW));
        cloneSvg.setAttribute('height', String(vbH));
        cloneSvg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        const svgMarkup = new XMLSerializer().serializeToString(cloneSvg);
        const dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgMarkup);
        const img = new Image();
        img.onload = () => {
          try {
            const scale = 2.5;
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(vbW * scale));
            canvas.height = Math.max(1, Math.round(vbH * scale));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const outImg = document.createElement('img');
            outImg.src = canvas.toDataURL('image/png');
            outImg.alt = orig.getAttribute('aria-label') || 'Grafico';
            outImg.style.width = targetW + 'px';
            outImg.style.height = targetH + 'px';
            outImg.style.maxWidth = '100%';
            outImg.style.display = 'block';
            outImg.style.margin = '0 auto';
            resolve(outImg);
          } catch (_) {
            resolve(null);
          }
        };
        img.onerror = () => resolve(null);
        img.src = dataUrl;
      } catch (_) {
        resolve(null);
      }
    });
  }

  function fixSvgSizes(cloneRoot, sourceRoot, scaleRatio) {
    const srcSvgs = Array.from(sourceRoot.querySelectorAll('svg'));
    const tgtSvgs = Array.from(cloneRoot.querySelectorAll('svg'));
    const tasks = [];
    tgtSvgs.forEach((svg, idx) => {
      const orig = srcSvgs[idx];
      if (!orig) return;
      const vb = svg.getAttribute('viewBox');
      if (!vb) return;
      const parts = vb.trim().split(/[\s,]+/).map(Number);
      if (parts.length !== 4 || !(parts[2] > 0) || !(parts[3] > 0)) return;
      const vbW = parts[2];
      const vbH = parts[3];

      const origRect = orig.getBoundingClientRect();
      let targetW = origRect.width > 0 ? Math.round(origRect.width * scaleRatio) : vbW;
      if (svg.closest('.chart-box') && targetW > 290) {
        targetW = 286;
      }
      targetW = Math.min(Math.max(targetW, 120), DEFAULT_PDF_WIDTH_PX - 12);
      const targetH = Math.round(targetW * (vbH / vbW));

      // Fallback sincrono nel caso svgToPngImg non riesca
      svg.setAttribute('width', String(targetW));
      svg.setAttribute('height', String(targetH));
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.style.width = targetW + 'px';
      svg.style.height = targetH + 'px';
      svg.style.maxWidth = '100%';
      svg.style.display = 'block';
      svg.style.margin = '0 auto';

      tasks.push(
        svgToPngImg(orig, vbW, vbH, targetW, targetH).then(outImg => {
          if (outImg && svg.parentNode) {
            svg.parentNode.replaceChild(outImg, svg);
          }
        })
      );
    });
    return Promise.all(tasks);
  }

  function shouldSkipInput(el) {
    const t = (el.type || '').toLowerCase();
    return t === 'checkbox' || t === 'radio' || t === 'hidden' || t === 'button' || t === 'submit' || t === 'reset';
  }

  function buildCleanPdfClone(sourceRoot) {
    autoResizeAll(sourceRoot);
    const srcRect = sourceRoot.getBoundingClientRect();
    const srcW = srcRect.width > 0 ? srcRect.width : DEFAULT_PDF_WIDTH_PX;
    const scaleRatio = DEFAULT_PDF_WIDTH_PX / srcW;

    const clone = sourceRoot.cloneNode(true);

    // Rimuove tutti gli ID nel clone per impedire qualsiasi collisione con il DOM originale
    clone.removeAttribute('id');
    clone.setAttribute('data-pdf-clone', '1');
    clone.querySelectorAll('[id]').forEach(el => {
      el.setAttribute('data-orig-id', el.getAttribute('id'));
      el.removeAttribute('id');
    });

    // Rimuove barre e toast eventualmente dentro il root
    clone.querySelectorAll('.no-print, .action-toolbar, .app-topbar, .toast, .argon-toast').forEach(el => el.remove());

    // Normalizza il contenitore A4
    clone.style.width = DEFAULT_PDF_WIDTH_PX + 'px';
    clone.style.maxWidth = DEFAULT_PDF_WIDTH_PX + 'px';
    clone.style.minWidth = '0';
    clone.style.boxSizing = 'border-box';
    clone.style.margin = '0';
    clone.style.padding = '0';
    clone.style.boxShadow = 'none';
    clone.style.border = 'none';
    clone.style.borderRadius = '0';
    clone.style.background = '#ffffff';
    clone.style.overflow = 'visible';

    // Nasconde la riga tratteggiata dei .page-break mantenendo l'interruzione pagina CSS
    clone.querySelectorAll('.page-break').forEach(pb => {
      pb.style.border = 'none';
      pb.style.borderTop = 'none';
      pb.style.margin = '0';
      pb.style.padding = '0';
      pb.style.height = '0';
    });

    // Celle e tabelle anti-taglio
    clone.querySelectorAll('table').forEach(tbl => {
      tbl.style.width = '100%';
      tbl.style.maxWidth = '100%';
      tbl.style.boxSizing = 'border-box';
    });
    clone.querySelectorAll('td, th').forEach(cell => {
      cell.style.overflow = 'visible';
      cell.style.overflowWrap = 'break-word';
      cell.style.wordWrap = 'break-word';
      cell.style.verticalAlign = 'top';
    });

    // Sostituisce tutte le textarea con div mirror
    const srcTAs = Array.from(sourceRoot.querySelectorAll('textarea'));
    const tgtTAs = Array.from(clone.querySelectorAll('textarea'));
    tgtTAs.forEach((ta, idx) => {
      const orig = srcTAs[idx];
      if (!orig) return;
      const origW = orig.getBoundingClientRect().width;
      const estW = origW > 0 ? origW * scaleRatio : DEFAULT_PDF_WIDTH_PX;
      const mirror = createTextareaMirror(orig, document, estW, true);
      ta.parentNode.replaceChild(mirror, ta);
    });

    // Sostituisce tutti gli input con div/span mirror
    const srcInputs = Array.from(sourceRoot.querySelectorAll('input'));
    const tgtInputs = Array.from(clone.querySelectorAll('input'));
    tgtInputs.forEach((inp, idx) => {
      const orig = srcInputs[idx];
      if (!orig || shouldSkipInput(orig)) return;
      const origW = orig.getBoundingClientRect().width;
      const parentW = orig.parentElement ? orig.parentElement.getBoundingClientRect().width : 0;
      const isFull = isBlockTableOrFullInput(orig, window.getComputedStyle(orig));
      const baseW = isFull && parentW > 0 ? parentW : origW;
      const estW = baseW > 0 ? baseW * scaleRatio : 240;
      const mirror = createInputMirror(orig, document, estW, true);
      inp.parentNode.replaceChild(mirror, inp);
    });

    // Sostituisce eventuali select
    const srcSelects = Array.from(sourceRoot.querySelectorAll('select'));
    const tgtSelects = Array.from(clone.querySelectorAll('select'));
    tgtSelects.forEach((sel, idx) => {
      const orig = srcSelects[idx];
      if (!orig) return;
      const mirror = createSelectMirror(orig, document);
      sel.parentNode.replaceChild(mirror, sel);
    });

    // Sistema dimensioni esplicite SVG e rasterizza via Canvas (Chromium) per evitare ritagli in html2canvas
    const svgReady = fixSvgSizes(clone, sourceRoot, scaleRatio);

    return svgReady.then(() => {
      // Misura temporaneamente le altezze dei blocchi conclusione/domande per evitare spezzature inutili
      // ma permettendo il break naturale se un blocco è più alto di mezza pagina A4
      const measurer = document.createElement('div');
      measurer.style.cssText = `position:fixed; left:-10000px; top:0; width:${DEFAULT_PDF_WIDTH_PX}px; visibility:hidden; pointer-events:none; background:#fff; z-index:-1;`;
      measurer.appendChild(clone);
      document.body.appendChild(measurer);
      try {
        clone.querySelectorAll('.conclusion-item, .question-box, .question-block, .rubric-box, .report-section').forEach(block => {
          const h = block.getBoundingClientRect().height;
          if (h > 0 && h < 560) {
            block.classList.add('pdf-keep-together');
            block.style.breakInside = 'avoid';
            block.style.pageBreakInside = 'avoid';
          }
        });
      } finally {
        if (measurer.parentNode) measurer.parentNode.removeChild(measurer);
      }

      return clone;
    });
  }

  function exportPdf(options) {
    const opts = options || {};
    const rootId = opts.rootId || 'print-area';
    const sourceRoot = document.getElementById(rootId);
    if (!sourceRoot) {
      if (typeof opts.onError === 'function') opts.onError(new Error('print-area non trovato'));
      else window.print();
      return Promise.resolve();
    }

    if (!window.html2pdf) {
      window.print();
      return Promise.resolve();
    }

    const filename = opts.filename || 'Relazione_Laboratorio.pdf';
    const margin = opts.margin || [8, 8, 8, 8];
    const avoid = opts.avoid || ['.report-header-box', '.apparatus-box', '.calc-step', '.calc-result-box', '.rubric-box', 'tr', '.sheet-footer', '.pdf-keep-together'];

    const prevScrollY = window.scrollY;
    const prevScrollX = window.scrollX;

    const fontsReady = (document.fonts && document.fonts.ready)
      ? Promise.race([document.fonts.ready, new Promise(res => setTimeout(res, 1500))])
      : Promise.resolve();

    return fontsReady.then(() => {
      window.scrollTo(0, 0);
      return buildCleanPdfClone(sourceRoot);
    }).then((cleanClone) => {

      const h2pOpt = {
        margin,
        filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
          scrollX: 0,
          scrollY: 0,
          logging: false
        },
        pagebreak: {
          mode: ['css', 'legacy'],
          avoid
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            window.html2pdf().set(h2pOpt).from(cleanClone).save()
              .then(() => {
                window.scrollTo(prevScrollX, prevScrollY);
                if (typeof opts.onSuccess === 'function') opts.onSuccess();
                resolve();
              })
              .catch(err => {
                console.error('[RelazionePdfExport] Errore html2pdf:', err);
                window.scrollTo(prevScrollX, prevScrollY);
                if (typeof opts.onError === 'function') opts.onError(err);
                else window.print();
                reject(err);
              });
          } catch (err) {
            console.error('[RelazionePdfExport] Eccezione exportPdf:', err);
            window.scrollTo(prevScrollX, prevScrollY);
            if (typeof opts.onError === 'function') opts.onError(err);
            else window.print();
            reject(err);
          }
        }, 60);
      });
    }).catch(() => {});
  }

  function initPrintMirrors(rootId) {
    const id = rootId || 'print-area';
    const root = document.getElementById(id);
    if (!root) return;

    autoResizeAll(root);

    root.addEventListener('input', (e) => {
      if (e.target && e.target.tagName === 'TEXTAREA') {
        autoResizeTextarea(e.target);
      }
    });

    window.addEventListener('resize', () => {
      autoResizeAll(root);
    });

    let activePrintMirrors = [];

    window.addEventListener('beforeprint', () => {
      autoResizeAll(root);
      // Pulizia di sicurezza nel caso beforeprint parta due volte
      if (activePrintMirrors.length) {
        activePrintMirrors.forEach(({ el, mirror }) => {
          el.classList.remove('print-hidden-source');
          if (mirror.parentNode) mirror.parentNode.removeChild(mirror);
        });
        activePrintMirrors = [];
      }

      root.querySelectorAll('textarea').forEach(ta => {
        const mirror = createTextareaMirror(ta, document, 0, false);
        ta.classList.add('print-hidden-source');
        ta.parentNode.insertBefore(mirror, ta.nextSibling);
        activePrintMirrors.push({ el: ta, mirror });
      });

      root.querySelectorAll('input').forEach(inp => {
        if (shouldSkipInput(inp)) return;
        const mirror = createInputMirror(inp, document, 0, false);
        inp.classList.add('print-hidden-source');
        inp.parentNode.insertBefore(mirror, inp.nextSibling);
        activePrintMirrors.push({ el: inp, mirror });
      });

      root.querySelectorAll('select').forEach(sel => {
        const mirror = createSelectMirror(sel, document);
        sel.classList.add('print-hidden-source');
        sel.parentNode.insertBefore(mirror, sel.nextSibling);
        activePrintMirrors.push({ el: sel, mirror });
      });
    });

    window.addEventListener('afterprint', () => {
      activePrintMirrors.forEach(({ el, mirror }) => {
        el.classList.remove('print-hidden-source');
        if (mirror.parentNode) mirror.parentNode.removeChild(mirror);
      });
      activePrintMirrors = [];
    });
  }

  window.RelazionePdfExport = {
    autoResizeTextarea,
    autoResizeAll,
    breakOnlyLongUnbrokenTokens,
    createTextareaMirror,
    createInputMirror,
    createSelectMirror,
    buildCleanPdfClone,
    exportPdf,
    initPrintMirrors
  };
})();
