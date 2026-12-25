# Graph Report - ThomasMazzeo  (2026-12-25)

## Corpus Check
- 27 files · ~1,036,929 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .gs 1)

## Summary
- 293 nodes · 550 edges · 17 communities (13 shown, 4 thin omitted)
- Extraction: 79% EXTRACTED · 21% INFERRED · 0% AMBIGUOUS · INFERRED: 113 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `57c84513`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- relazione-pdf-export.js
- interactives.js
- index.js
- GEMINI.md
- snow-lim.js
- manim3b1b-core.js
- deploy.yml
- main.js
- app.js
- package.json
- slides.js
- Memoria Tecnica: Automazione Google Sites & Google Workspace nel Browser
- questions.js
- Regole Progetto ThomasMazzeo — Risparmio Token e Qualità
- scheda_laboratorio_A4_d0e14c08.md
- scheda_velocita_A4_116e88e4.md

## God Nodes (most connected - your core abstractions)
1. `createWidget()` - 55 edges
2. `attach3B1B()` - 27 edges
3. `clamp()` - 15 edges
4. `startSnow()` - 11 edges
5. `buildCleanPdfClone()` - 9 edges
6. `goToStep()` - 9 edges
7. `isReducedMotion()` - 9 edges
8. `updatePhysics()` - 9 edges
9. `renderRisorseView()` - 8 edges
10. `createInputMirror()` - 7 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (17 total, 4 thin omitted)

### Community 0 - "relazione-pdf-export.js"
Cohesion: 0.29
Nodes (16): autoResizeAll(), autoResizeTextarea(), breakOnlyLongUnbrokenTokens(), buildCleanPdfClone(), createInputMirror(), createSelectMirror(), createTextareaMirror(), exportPdf() (+8 more)

### Community 1 - "interactives.js"
Cohesion: 0.08
Nodes (58): attach3B1B(), createWidget(), drawAxes(), mountAttention(), mountBackpropFlow(), mountBaselineMetrics(), mountClassGap(), mountCM() (+50 more)

### Community 2 - "index.js"
Cohesion: 0.26
Nodes (7): altroMateria, fisicaMateria, MATERIE, informaticaMateria, createFogliGoogleChapter(), createSicurezzaChapter(), createWebDesignChapter()

### Community 8 - "snow-lim.js"
Cohesion: 0.12
Nodes (39): attachObservers(), buildGroundEnvelopes(), buildLedgeProfile(), buildSpriteAtlas(), createCrystalSprite(), createPowderClumpSprite(), createSoftSprite(), depositGround() (+31 more)

### Community 11 - "manim3b1b-core.js"
Cohesion: 0.12
Nodes (30): attachButton(), clamp(), clearStage(), drawArcAngle(), drawArrow(), drawArrowHead(), drawBar(), drawCurve() (+22 more)

### Community 12 - "deploy.yml"
Cohesion: 0.07
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 17 - "main.js"
Cohesion: 0.15
Nodes (24): animateNumber(), animateStatsOnLoad(), breadcrumbContainer, ctaBtn, displayVariant(), getChapterTopicCount(), getSectionChapterCount(), getSectionTopicCount() (+16 more)

### Community 47 - "app.js"
Cohesion: 0.21
Nodes (10): drawGD(), handleQAMark(), makeQACardHTML(), renderQA(), resetGD(), saveProgress(), stepGD(), stopGD() (+2 more)

### Community 66 - "package.json"
Cohesion: 0.17
Nodes (11): devDependencies, vite@^5.4.10, name, private, scripts, build, dev, preview (+3 more)

### Community 122 - "slides.js"
Cohesion: 0.43
Nodes (5): buildPrintDeck(), goToSlide(), renderCurrentSlide(), renderSlideHTML(), renderTOC()

### Community 123 - "Memoria Tecnica: Automazione Google Sites & Google Workspace nel Browser"
Cohesion: 0.29
Nodes (6): 1. Testo che scompare al cambio di focus (Editor `contenteditable`), 2. Caratteri duplicati durante la digitazione rapida (`keyboard.type`), 3. Gruppi Comprimibili (`Gruppo comprimibile`): la barra flottante copre il Titolo, 4. Selettore Immagini (`OnePick` / `docs.google.com/picker`) con errore 401, 5. Multi-account Google (`/u/1/` vs `/u/2/`) tra Sites e Moduli/Fogli, Memoria Tecnica: Automazione Google Sites & Google Workspace nel Browser

### Community 133 - "questions.js"
Cohesion: 0.29
Nodes (6): qCode, qComp, qDesign, qOrig, questionsData, qWhile

### Community 142 - "Regole Progetto ThomasMazzeo — Risparmio Token e Qualità"
Cohesion: 0.40
Nodes (4): 1. Esplorazione con Graphify, 2. Editing Chirurgico e Memoria (STATE.md), 3. Output Compatto Selettivo, Regole Progetto ThomasMazzeo — Risparmio Token e Qualità

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Should `interactives.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07923497267759563 - nodes in this community are weakly interconnected._
- **Should `snow-lim.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12317073170731707 - nodes in this community are weakly interconnected._
- **Should `manim3b1b-core.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12375533428165007 - nodes in this community are weakly interconnected._
- **Should `deploy.yml` be split into smaller, more focused modules?**
  _Cohesion score 0.06653225806451613 - nodes in this community are weakly interconnected._
- **Should `main.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1452991452991453 - nodes in this community are weakly interconnected._