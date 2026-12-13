/* =========================================
   🕹️ THOMAS MAZZEO — RETRO ARCADE CRT
   Main Application Logic
   ========================================= */

import './style.css';
import { MATERIE } from './src/data/index.js';

// ── Counting Helpers ──
function getChapterTopicCount(chapter) {
  if (chapter.variants && chapter.variants.length > 0) {
    return chapter.variants.reduce((sum, v) => sum + v.topics.length, 0);
  }
  return chapter.topics ? chapter.topics.length : 0;
}

function getSectionChapterCount(sec) {
  if (sec.subsections) {
    return sec.subsections.reduce((sum, sub) => {
      if (sub.subsections) {
        return sum + sub.subsections.reduce((s2, sub2) => s2 + (sub2.chapters ? sub2.chapters.length : 0), 0);
      }
      return sum + (sub.chapters ? sub.chapters.length : 0);
    }, 0);
  }
  return sec.chapters ? sec.chapters.length : 0;
}

function getSectionTopicCount(sec) {
  if (sec.subsections) {
    return sec.subsections.reduce((sum, sub) => {
      if (sub.subsections) {
        return sum + sub.subsections.reduce((s2, sub2) =>
          s2 + (sub2.chapters ? sub2.chapters.reduce((s3, ch) => s3 + getChapterTopicCount(ch), 0) : 0), 0);
      }
      return sum + (sub.chapters ? sub.chapters.reduce((s, ch) => s + getChapterTopicCount(ch), 0) : 0);
    }, 0);
  }
  return sec.chapters ? sec.chapters.reduce((s, ch) => s + getChapterTopicCount(ch), 0) : 0;
}

// ══════════════════════════════════════════
// ── State ──
// ══════════════════════════════════════════

let currentSection = 'home';
let currentView = 'materie'; // 'materie' | 'sections' | 'subsections' | 'chapters'
let selectedMateria = null;
let selectedSectionObj = null;
let selectedSubsectionObj = null;
let selectedSubSubsectionObj = null;

function resetRisorseState() {
  currentView = 'materie';
  selectedMateria = null;
  selectedSectionObj = null;
  selectedSubsectionObj = null;
  selectedSubSubsectionObj = null;
}

// ══════════════════════════════════════════
// ── DOM Elements ──
// ══════════════════════════════════════════

const navBtns = document.querySelectorAll('.nav-btn[data-section]');
const sections = document.querySelectorAll('.section');
const ctaBtn = document.getElementById('cta-explore');
const risorseContainer = document.getElementById('risorse-content');
const breadcrumbContainer = document.getElementById('breadcrumb');

// ══════════════════════════════════════════
// ── Initialize & Routing ──
// ══════════════════════════════════════════

function handleHashRoute() {
  const rawHash = window.location.hash.replace('#', '');
  if (!rawHash) return false;

  for (const materia of MATERIE) {
    if (materia.id === rawHash) {
      selectedMateria = materia;
      selectedSectionObj = null;
      selectedSubsectionObj = null;
      selectedSubSubsectionObj = null;
      currentView = 'sections';
      switchSection('risorse');
      return true;
    }

    for (const sec of materia.sections) {
      if (sec.id === rawHash && !sec.hidden) {
        selectedMateria = materia;
        selectedSectionObj = sec;
        selectedSubsectionObj = null;
        selectedSubSubsectionObj = null;
        currentView = (sec.subsections && sec.subsections.length > 0) ? 'subsections' : 'chapters';
        switchSection('risorse');
        return true;
      }

      if (sec.subsections) {
        for (const sub of sec.subsections) {
          if (sub.id === rawHash) {
            selectedMateria = materia;
            selectedSectionObj = sec;
            selectedSubsectionObj = sub;
            selectedSubSubsectionObj = null;
            currentView = (sub.subsections && sub.subsections.length > 0) ? 'subsections' : 'chapters';
            switchSection('risorse');
            return true;
          }

          if (sub.subsections) {
            for (const subSub of sub.subsections) {
              if (subSub.id === rawHash) {
                selectedMateria = materia;
                selectedSectionObj = sec;
                selectedSubsectionObj = sub;
                selectedSubSubsectionObj = subSub;
                currentView = 'chapters';
                switchSection('risorse');
                return true;
              }
            }
          }
        }
      }
    }
  }

  if (rawHash === 'risorse') {
    switchSection('risorse');
    return true;
  }

  return false;
}

function init() {
  updateStats();
  animateStatsOnLoad();
  setupEventListeners();
  if (!handleHashRoute()) {
    renderRisorseView();
  }
  window.addEventListener('hashchange', handleHashRoute);
}

// ── Stats ──
function updateStats() {
  const totalTopics = MATERIE.reduce((sum, m) =>
    sum + m.sections.filter(s => !s.hidden).reduce((s2, sec) =>
      s2 + getSectionTopicCount(sec), 0), 0);

  const totalSections = MATERIE.reduce((sum, m) =>
    sum + m.sections.filter(s => !s.hidden).reduce((s2, sec) => {
      if (sec.subsections) {
        return s2 + sec.subsections.reduce((s3, sub) => s3 + (sub.subsections ? sub.subsections.length : 1), 0);
      }
      return s2 + 1;
    }, 0), 0);

  document.getElementById('stat-total').textContent = totalTopics;
  document.getElementById('stat-subjects').textContent = MATERIE.length;
  document.getElementById('stat-types').textContent = totalSections;
}

function animateStatsOnLoad() {
  document.querySelectorAll('.stat-box__number').forEach(el => {
    const target = parseInt(el.textContent, 10);
    el.textContent = '0';
    animateNumber(el, 0, target, 800);
  });
}

function animateNumber(el, start, end, duration) {
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + (end - start) * eased);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ══════════════════════════════════════════
// ── Navigation ──
// ══════════════════════════════════════════

function switchSection(section) {
  currentSection = section;
  navBtns.forEach(btn => btn.classList.toggle('nav-btn--active', btn.dataset.section === section));
  sections.forEach(sec => {
    const name = sec.id.replace('section-', '');
    sec.classList.toggle('active', name === section);
  });

  if (section === 'risorse') {
    renderRisorseView();
  }

  const active = document.getElementById(`section-${section}`);
  if (active) {
    active.style.animation = 'none';
    active.offsetHeight;
    active.style.animation = '';
  }

  if (window.refreshLimSnowLedges) {
    window.refreshLimSnowLedges();
  }
}

// ══════════════════════════════════════════
// ── Risorse Rendering ──
// ══════════════════════════════════════════

function renderRisorseView() {
  switch (currentView) {
    case 'materie': renderMaterieView(); break;
    case 'sections': renderSectionsView(); break;
    case 'subsections': renderSubsectionsView(); break;
    case 'chapters': renderChaptersView(); break;
  }
  renderBreadcrumb();
  if (window.refreshLimSnowLedges) {
    window.refreshLimSnowLedges();
  }
}

// ── Breadcrumb ──
function renderBreadcrumb() {
  breadcrumbContainer.innerHTML = '';

  const root = document.createElement('button');
  root.className = 'breadcrumb__item';
  root.innerHTML = '<span class="breadcrumb__icon">🏠</span> MATERIE';
  if (currentView === 'materie') root.classList.add('breadcrumb__item--active');
  root.addEventListener('click', () => {
    resetRisorseState();
    renderRisorseView();
  });
  breadcrumbContainer.appendChild(root);

  if (selectedMateria) {
    const sep1 = document.createElement('span');
    sep1.className = 'breadcrumb__sep';
    sep1.textContent = '►';
    breadcrumbContainer.appendChild(sep1);

    const materiaBtn = document.createElement('button');
    materiaBtn.className = 'breadcrumb__item';
    materiaBtn.style.setProperty('--bc-color', selectedMateria.color);
    materiaBtn.innerHTML = `${selectedMateria.icon} ${selectedMateria.label.toUpperCase()}`;
    if (currentView === 'sections') materiaBtn.classList.add('breadcrumb__item--active');
    materiaBtn.addEventListener('click', () => {
      currentView = 'sections';
      selectedSectionObj = null;
      selectedSubsectionObj = null;
      selectedSubSubsectionObj = null;
      renderRisorseView();
    });
    breadcrumbContainer.appendChild(materiaBtn);
  }

  if (selectedSectionObj) {
    const sep2 = document.createElement('span');
    sep2.className = 'breadcrumb__sep';
    sep2.textContent = '►';
    breadcrumbContainer.appendChild(sep2);

    const secBtn = document.createElement('button');
    secBtn.className = 'breadcrumb__item';
    secBtn.style.setProperty('--bc-color', selectedMateria.color);
    secBtn.innerHTML = `${selectedSectionObj.icon} ${selectedSectionObj.title.toUpperCase()}`;
    if ((currentView === 'subsections' && !selectedSubsectionObj) ||
        (currentView === 'chapters' && !selectedSubsectionObj)) {
      secBtn.classList.add('breadcrumb__item--active');
    }
    secBtn.addEventListener('click', () => {
      if (selectedSectionObj.subsections && selectedSectionObj.subsections.length > 0) {
        currentView = 'subsections';
        selectedSubsectionObj = null;
        selectedSubSubsectionObj = null;
      } else {
        currentView = 'chapters';
      }
      renderRisorseView();
    });
    breadcrumbContainer.appendChild(secBtn);
  }

  if (selectedSubsectionObj) {
    const sep3 = document.createElement('span');
    sep3.className = 'breadcrumb__sep';
    sep3.textContent = '►';
    breadcrumbContainer.appendChild(sep3);

    const subBtn = document.createElement('button');
    subBtn.className = 'breadcrumb__item';
    subBtn.style.setProperty('--bc-color', selectedMateria.color);
    subBtn.innerHTML = `${selectedSubsectionObj.icon} ${selectedSubsectionObj.title.toUpperCase()}`;
    if ((currentView === 'subsections' && selectedSubsectionObj.subsections) ||
        (currentView === 'chapters' && !selectedSubSubsectionObj)) {
      subBtn.classList.add('breadcrumb__item--active');
    }
    subBtn.addEventListener('click', () => {
      if (selectedSubsectionObj.subsections && selectedSubsectionObj.subsections.length > 0) {
        currentView = 'subsections';
        selectedSubSubsectionObj = null;
      } else {
        currentView = 'chapters';
      }
      renderRisorseView();
    });
    breadcrumbContainer.appendChild(subBtn);
  }

  if (selectedSubSubsectionObj) {
    const sep4 = document.createElement('span');
    sep4.className = 'breadcrumb__sep';
    sep4.textContent = '►';
    breadcrumbContainer.appendChild(sep4);

    const subSubBtn = document.createElement('button');
    subSubBtn.className = 'breadcrumb__item breadcrumb__item--active';
    subSubBtn.style.setProperty('--bc-color', selectedMateria.color);
    subSubBtn.innerHTML = `${selectedSubSubsectionObj.icon} ${selectedSubSubsectionObj.title.toUpperCase()}`;
    breadcrumbContainer.appendChild(subSubBtn);
  }
}

// ── View: Materie Selection ──
function renderMaterieView() {
  risorseContainer.innerHTML = '';

  const title = document.createElement('h2');
  title.className = 'view-title pixel-text';
  title.textContent = 'SELEZIONA UNA MATERIA';
  risorseContainer.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'materie-grid';

  MATERIE.forEach((materia, i) => {
    const visibleSections = materia.sections.filter(sec => !sec.hidden);
    const sectionCount = visibleSections.reduce((s, sec) =>
      s + (sec.subsections ? sec.subsections.length : 1), 0);
    const topicCount = visibleSections.reduce((s, sec) =>
      s + getSectionTopicCount(sec), 0);

    const card = document.createElement('button');
    card.className = 'materia-card';
    card.style.setProperty('--card-color', materia.color);
    card.style.setProperty('--card-color-rgb', materia.colorRgb);
    card.style.animationDelay = `${i * 0.12}s`;

    card.innerHTML = `
      <div class="materia-card__icon-wrap">
        <span class="materia-card__icon">${materia.icon}</span>
      </div>
      <h3 class="materia-card__title">${materia.label}</h3>
      <p class="materia-card__desc">${materia.desc}</p>
      <div class="materia-card__stats">
        <span class="materia-card__stat">${sectionCount} ${sectionCount === 1 ? 'sezione' : 'sezioni'}</span>
        <span class="materia-card__stat-sep">·</span>
        <span class="materia-card__stat">${topicCount} argomenti</span>
      </div>
      <span class="materia-card__arrow">►</span>
    `;

    card.addEventListener('click', () => {
      selectedMateria = materia;
      currentView = 'sections';
      renderRisorseView();
    });

    grid.appendChild(card);
  });

  risorseContainer.appendChild(grid);
}

// ── View: Sections of a Materia ──
function renderSectionsView() {
  if (!selectedMateria) return;
  risorseContainer.innerHTML = '';

  const title = document.createElement('h2');
  title.className = 'view-title pixel-text';
  title.style.color = selectedMateria.color;
  title.textContent = `${selectedMateria.icon} ${selectedMateria.label.toUpperCase()}`;
  risorseContainer.appendChild(title);

  const visibleSections = selectedMateria.sections.filter(sec => !sec.hidden);

  if (visibleSections.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `
      <span class="empty-state__icon">📭</span>
      <p class="empty-state__text pixel-text">NESSUNA SEZIONE ANCORA</p>
      <p class="empty-state__sub">Prossimamente...</p>
    `;
    risorseContainer.appendChild(empty);
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'sections-grid';

  visibleSections.forEach((sec, i) => {
    const chapterCount = getSectionChapterCount(sec);
    const topicCount = getSectionTopicCount(sec);
    const badgeLabel = sec.subsections
      ? `${sec.subsections.length} sezioni`
      : `${chapterCount} capitoli`;

    const card = document.createElement('button');
    card.className = 'section-card';
    card.style.setProperty('--card-color', selectedMateria.color);
    card.style.setProperty('--card-color-rgb', selectedMateria.colorRgb);
    card.style.animationDelay = `${i * 0.1}s`;

    card.innerHTML = `
      <div class="section-card__header">
        <span class="section-card__icon">${sec.icon}</span>
        <div>
          <h3 class="section-card__title">${sec.title}</h3>
          <p class="section-card__desc">${sec.desc}</p>
        </div>
      </div>
      <div class="section-card__meta">
        <span class="section-card__badge">${badgeLabel}</span>
        <span class="section-card__badge">${topicCount} risorse</span>
        <span class="section-card__arrow">►</span>
      </div>
    `;

    card.addEventListener('click', () => {
      selectedSectionObj = sec;
      selectedSubsectionObj = null;
      selectedSubSubsectionObj = null;
      currentView = (sec.subsections && sec.subsections.length > 0) ? 'subsections' : 'chapters';
      history.replaceState(null, '', `#${sec.id}`);
      renderRisorseView();
    });

    grid.appendChild(card);
  });

  risorseContainer.appendChild(grid);
}

// ── View: Subsections inside a grouped section ──
function renderSubsectionsView() {
  if (!selectedMateria || !selectedSectionObj) return;
  const parentObj = (selectedSubsectionObj && selectedSubsectionObj.subsections)
    ? selectedSubsectionObj
    : selectedSectionObj;
  if (!parentObj.subsections) return;

  risorseContainer.innerHTML = '';

  const header = document.createElement('div');
  header.className = 'chapters-header';
  header.innerHTML = `
    <div class="chapters-header__left">
      <span class="chapters-header__icon">${parentObj.icon}</span>
      <div>
        <h2 class="chapters-header__title pixel-text" style="color:${selectedMateria.color}">${parentObj.title}</h2>
        <p class="chapters-header__desc">${parentObj.desc}</p>
      </div>
    </div>
  `;
  risorseContainer.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'sections-grid';

  parentObj.subsections.forEach((subSec, i) => {
    const chapterCount = subSec.subsections
      ? subSec.subsections.reduce((s, sub) => s + (sub.chapters ? sub.chapters.length : 0), 0)
      : (subSec.chapters ? subSec.chapters.length : 0);

    const topicCount = subSec.subsections
      ? subSec.subsections.reduce((s, sub) => s + (sub.chapters ? sub.chapters.reduce((s2, ch) => s2 + getChapterTopicCount(ch), 0) : 0), 0)
      : (subSec.chapters ? subSec.chapters.reduce((s, ch) => s + getChapterTopicCount(ch), 0) : 0);

    const card = document.createElement('button');
    card.className = 'section-card';
    card.style.setProperty('--card-color', selectedMateria.color);
    card.style.setProperty('--card-color-rgb', selectedMateria.colorRgb);
    card.style.animationDelay = `${i * 0.1}s`;

    card.innerHTML = `
      <div class="section-card__header">
        <span class="section-card__icon">${subSec.icon}</span>
        <div>
          <h3 class="section-card__title">${subSec.title}</h3>
          <p class="section-card__desc">${subSec.desc}</p>
        </div>
      </div>
      <div class="section-card__meta">
        <span class="section-card__badge">${chapterCount} capitoli</span>
        <span class="section-card__badge">${topicCount} risorse</span>
        <span class="section-card__arrow">►</span>
      </div>
    `;

    card.addEventListener('click', () => {
      if (subSec.subsections && subSec.subsections.length > 0) {
        selectedSubsectionObj = subSec;
        selectedSubSubsectionObj = null;
        currentView = 'subsections';
      } else {
        if (selectedSubsectionObj && selectedSubsectionObj.subsections) {
          selectedSubSubsectionObj = subSec;
        } else {
          selectedSubsectionObj = subSec;
          selectedSubSubsectionObj = null;
        }
        currentView = 'chapters';
      }
      history.replaceState(null, '', `#${subSec.id}`);
      renderRisorseView();
    });

    grid.appendChild(card);
  });

  risorseContainer.appendChild(grid);
}

// ── Helper: Render Topics list ──
function renderTopicsInto(container, topics, color, colorRgb) {
  container.innerHTML = '';

  if (!topics || topics.length === 0) {
    const emptyNotice = document.createElement('div');
    emptyNotice.className = 'empty-topics-notice';
    emptyNotice.innerHTML = `
      <span style="font-size: 1.3rem;">📁</span>
      <p style="margin: 0.35rem 0 0.15rem; font-family: var(--font-pixel); font-size: 0.72rem; color: ${color}; letter-spacing: 0.5px;">IN FASE DI ALLESTIMENTO</p>
      <p style="margin: 0; font-size: 0.8rem; color: var(--color-text-muted);">I materiali didattici, le lezioni ed esercitazioni per questo modulo verranno pubblicati a breve.</p>
    `;
    emptyNotice.style.cssText = 'padding: 1.25rem 1rem; text-align: center; border: 1px dashed rgba(255,255,255,0.12); border-radius: 8px; margin: 0.5rem 0; background: rgba(0,0,0,0.25);';
    container.appendChild(emptyNotice);
    return;
  }

  topics.forEach((topic) => {
    const topicEl = document.createElement(topic.url ? 'a' : 'div');
    topicEl.className = 'topic';
    if (topic.url) {
      topicEl.href = topic.url;
      topicEl.target = '_self';
      topicEl.classList.add('topic--link');
    }
    topicEl.style.setProperty('--card-color', color);
    topicEl.style.setProperty('--card-color-rgb', colorRgb);

    topicEl.innerHTML = `
      <div class="topic__marker" style="background:${color}"></div>
      <div class="topic__content">
        <h4 class="topic__title">${topic.title}</h4>
        <p class="topic__desc">${topic.desc}</p>
      </div>
      ${topic.url ? `<div class="topic__action" style="color:${color}">APRI 🚀</div>` : ''}
    `;

    container.appendChild(topicEl);
  });
}

// ── View: Chapters accordion ──
function renderChaptersView() {
  if (!selectedMateria || !selectedSectionObj) return;
  const activeSection = selectedSubSubsectionObj || selectedSubsectionObj || selectedSectionObj;

  risorseContainer.innerHTML = '';

  const bonusUrl = activeSection.bonusUrl || (selectedSectionObj && selectedSectionObj.bonusUrl);
  const header = document.createElement('div');
  header.className = 'chapters-header';
  header.innerHTML = `
    <div class="chapters-header__left">
      <span class="chapters-header__icon">${activeSection.icon}</span>
      <div>
        <h2 class="chapters-header__title pixel-text" style="color:${selectedMateria.color}">${activeSection.title}</h2>
        <p class="chapters-header__desc">${activeSection.desc}</p>
      </div>
    </div>
    ${bonusUrl ? `
      <div class="chapters-header__actions">
        <a href="${bonusUrl}" class="chapters-bonus-btn" title="Punti bonus delle lezioni validi per la 1ª verifica">
          <span class="chapters-bonus-btn__icon">⭐</span>
          <span class="chapters-bonus-btn__text pixel-text">PUNTI BONUS (+)</span>
          <span class="chapters-bonus-btn__badge">2ª VERIFICA</span>
        </a>
      </div>
    ` : ''}
  `;
  risorseContainer.appendChild(header);

  if (activeSection.chapters.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `
      <span class="empty-state__icon">📁</span>
      <p class="empty-state__text pixel-text">SEZIONE IN FASE DI ALLESTIMENTO</p>
      <p class="empty-state__sub">I materiali didattici, le lezioni e gli esercizi per questa classe verranno pubblicati a breve.</p>
    `;
    risorseContainer.appendChild(empty);
    return;
  }

  const chaptersWrapper = document.createElement('div');
  chaptersWrapper.className = 'chapters-list';

  activeSection.chapters.forEach((chapter, ci) => {
    const chapterEl = document.createElement('div');
    chapterEl.className = 'chapter';
    chapterEl.style.animationDelay = `${ci * 0.08}s`;

    const hasVariants = chapter.variants && chapter.variants.length > 0;
    const countLabel = hasVariants
      ? `${chapter.variants.length} versioni`
      : chapter.topics.length === 0
        ? 'In allestimento'
        : `${chapter.topics.length} argomenti`;

    const chapterHeader = document.createElement('button');
    chapterHeader.className = 'chapter__header';
    chapterHeader.style.setProperty('--card-color', selectedMateria.color);
    chapterHeader.style.setProperty('--card-color-rgb', selectedMateria.colorRgb);
    chapterHeader.innerHTML = `
      <span class="chapter__number" style="color:${selectedMateria.color}">${String(ci + 1).padStart(2, '0')}</span>
      <span class="chapter__title">${chapter.title}</span>
      <span class="chapter__count">${countLabel}</span>
      <span class="chapter__toggle">▼</span>
    `;

    const chapterBody = document.createElement('div');
    chapterBody.className = 'chapter__topics';

    if (hasVariants) {
      const variantSelector = document.createElement('div');
      variantSelector.className = 'chapter__variant-bar';

      const variantLabel = document.createElement('span');
      variantLabel.className = 'variant-bar__label pixel-text';
      variantLabel.textContent = 'SELEZIONA VARIANTE:';
      variantSelector.appendChild(variantLabel);

      const variantTabsWrapper = document.createElement('div');
      variantTabsWrapper.className = 'variant-tabs-wrapper';

      const variantContent = document.createElement('div');
      variantContent.className = 'chapter__variant-content';

      chapter.variants.forEach((v, vi) => {
        const tabBtn = document.createElement('button');
        tabBtn.className = `variant-tab ${vi === 0 ? 'variant-tab--active' : ''}`;
        tabBtn.style.setProperty('--card-color', selectedMateria.color);
        tabBtn.style.setProperty('--card-color-rgb', selectedMateria.colorRgb);
        tabBtn.innerHTML = `
          <span class="variant-tab__badge">${v.badge}</span>
          <span class="variant-tab__name">${v.name}</span>
        `;

        tabBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          variantTabsWrapper.querySelectorAll('.variant-tab').forEach(b => b.classList.remove('variant-tab--active'));
          tabBtn.classList.add('variant-tab--active');
          displayVariant(v, variantContent, selectedMateria.color, selectedMateria.colorRgb);
        });

        variantTabsWrapper.appendChild(tabBtn);
      });

      variantSelector.appendChild(variantTabsWrapper);
      chapterBody.appendChild(variantSelector);
      chapterBody.appendChild(variantContent);

      displayVariant(chapter.variants[0], variantContent, selectedMateria.color, selectedMateria.colorRgb);
    } else {
      const standardTopicsContainer = document.createElement('div');
      renderTopicsInto(standardTopicsContainer, chapter.topics, selectedMateria.color, selectedMateria.colorRgb);
      chapterBody.appendChild(standardTopicsContainer);
    }

    chapterHeader.addEventListener('click', () => {
      const isOpen = chapterEl.classList.contains('chapter--open');
      chaptersWrapper.querySelectorAll('.chapter--open').forEach(el => {
        el.classList.remove('chapter--open');
      });
      if (!isOpen) {
        chapterEl.classList.add('chapter--open');
      }
    });

    chapterEl.appendChild(chapterHeader);
    chapterEl.appendChild(chapterBody);
    chaptersWrapper.appendChild(chapterEl);
  });

  risorseContainer.appendChild(chaptersWrapper);

  const chapterEls = chaptersWrapper.querySelectorAll('.chapter');
  const defaultIdx = activeSection.chapters.findIndex(ch => ch.defaultOpen);
  const targetChapter = defaultIdx >= 0 ? chapterEls[defaultIdx] : chapterEls[0];
  if (targetChapter) targetChapter.classList.add('chapter--open');
}

// ── Helper: Display active variant details ──
function displayVariant(variant, container, color, colorRgb) {
  container.innerHTML = '';

  const infoBox = document.createElement('div');
  infoBox.className = 'variant-desc-box';
  infoBox.style.setProperty('--card-color', color);
  infoBox.style.setProperty('--card-color-rgb', colorRgb);
  infoBox.innerHTML = `
    <span class="variant-desc-badge">${variant.badge}</span>
    <span class="variant-desc-text">${variant.desc}</span>
  `;
  container.appendChild(infoBox);

  const topicsWrap = document.createElement('div');
  topicsWrap.className = 'variant-topics-wrap';
  renderTopicsInto(topicsWrap, variant.topics, color, colorRgb);
  container.appendChild(topicsWrap);
}

// ══════════════════════════════════════════
// ── Event Listeners ──
// ══════════════════════════════════════════

function setupEventListeners() {
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.section === 'risorse') {
        resetRisorseState();
      }
      switchSection(btn.dataset.section);
    });
  });

  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      resetRisorseState();
      switchSection('risorse');
    });
  }
}

// ── Start ──
document.addEventListener('DOMContentLoaded', init);
