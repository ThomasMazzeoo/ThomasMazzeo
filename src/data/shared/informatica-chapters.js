// Capitoli condivisi tra le classi di Informatica (parametrizzati per classe)

export function createSicurezzaChapter(classe) {
  return {
    "title": "Sicurezza informatica",
    "topics": [
      {
        "title": "Slide 1: Autenticazione e Protezione dell'Identità Digitale",
        "desc": "Modulo 1 con simulatori: potenza GPU per attacchi brute force, data breach, gestione password vault e 2FA TOTP.",
        "url": `/informatica/sicurezza/sicurezza-informatica-1.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio Pratico: Cyber-Security Audit — Analisi delle Vulnerabilità",
        "desc": "Attività pratica guidata: test di forza bruta, sfida Master Passphrase, indagine sui Data Breach e consegna Report di Vulnerabilità in PDF compatto.",
        "url": `/informatica/sicurezza/laboratorio-cybersecurity-audit.html?classe=${classe}`
      },
      {
        "title": "Slide 2: Ingegneria Sociale e Phishing",
        "desc": "Modulo 2 con simulatori: la mente umana come bersaglio, leve psicologiche (urgenza, autorità, paura), spoofing ed email malevole.",
        "url": `/informatica/sicurezza/sicurezza-informatica-2.html?classe=${classe}`
      },
      {
        "title": "🛡️ Laboratorio 2: SOC Analyst — Red Team vs Blue Team",
        "desc": "Laboratorio operativo per analisti SOC in 4 missioni: triage e raggi X sugli URL contraffatti (Blue Team), creazione dell'esca smishing (Red Team), verifica Zero Trust e gestione allarme SIEM con protocollo di contenimento; con generazione e consegna del report operativo in PDF A4.",
        "url": `/informatica/sicurezza/laboratorio-soc-analyst.html?classe=${classe}`
      },
      {
        "title": "Slide 3: I Permessi dello Smartphone e la Tua Privacy",
        "desc": "Modulo 3 con simulatori: modello di business delle app gratuite, data broker, analisi permessi (microfono, GPS, contatti) e privacy settings.",
        "url": `/informatica/sicurezza/sicurezza-informatica-3.html?classe=${classe}`
      },
      {
        "title": "📱 Laboratorio 3: Privacy Inspector — Caccia all'App Spia",
        "desc": "Laboratorio operativo per analisti della privacy in 4 missioni: App Store Audit (Filtro 3 Passi), ingegneria dell'app esca (Red Team), economia invisibile dei Data Broker e bonifica dello smartphone con il principio del minimo privilegio; con report operativo in PDF A4.",
        "url": `/informatica/sicurezza/laboratorio-privacy-inspector.html?classe=${classe}`
      },
      {
        "title": "Slide 4: Navigazione Invisibile e Reti Pubbliche",
        "desc": "Modulo 4 con simulatori: pericoli del Wi-Fi pubblico aperto, scanner tracciatori X-Ray, Man-in-the-Middle 'Il Postino Curioso', HTTPS e VPN.",
        "url": `/informatica/sicurezza/sicurezza-informatica-4.html?classe=${classe}`
      },
      {
        "title": "📡 Laboratorio 4: NetGuard — Navigazione Sicura & Wi-Fi Defense",
        "desc": "Laboratorio operativo sulle reti in 5 missioni: Traffico in Chiaro vs Crittografato con terminale Wireshark sniffer, analisi HTTP vs HTTPS e certificati SSL/TLS, simulatore attacco Man-in-the-Middle ed Evil Twin, protocolli di difesa con VPN e caso forense di studio Sara; con report operativo in PDF A4.",
        "url": `/informatica/sicurezza/laboratorio-netguard.html?classe=${classe}`
      },
      {
        "title": "Slide 5: Resilienza Digitale (Backup e Aggiornamenti)",
        "desc": "Modulo 5 con simulatori: sincronizzazione vs backup effettivo, la regola 3-2-1, allarme vulnerabilità Zero-Day e patch di sicurezza.",
        "url": `/informatica/sicurezza/sicurezza-informatica-5.html?classe=${classe}`
      },
      {
        "title": "💾 Laboratorio 5: Data Defense — Sincronizzazione, Backup 3-2-1 & Zero-Day",
        "desc": "Laboratorio operativo sulla resilienza dei dati e incident response: trappola del sync, backup immutabile, simulatore interattivo Regola 3-2-1, sequenza Zero-Day e caso studio Ransomware da 800.000 €; con report operativo in PDF A4.",
        "url": `/informatica/sicurezza/laboratorio-data-defense.html?classe=${classe}`
      }
    ]
  };
}

export function createWebDesignChapter(classe) {
  return {
    "title": "Web Design & Digital Marketing (Google Sites)",
    "topics": [
      {
        "title": "🌐 Lezione 1: Teoria & Strategia — Dalla Presenza Online a Google Sites",
        "desc": "1ª Ora Teoria LIM: Obiettivi di business, le 4 tappe evolutive dell'E-Commerce, B2B vs B2C, hosting e cloud SaaS 'sotto il cofano', e alberatura logica (sitemap a 4 pagine). Con lavagna LIM e checkpoint quiz.",
        "url": `/informatica/web/lezione-1-google-sites-marketing.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 1: Costruzione Sito Aziendale — Caso EcoPack S.p.A.",
        "desc": "2ª Ora Laboratorio al PC: Creazione guidata a 5 step del sito aziendale (Home, Chi Siamo, Prodotti, Contatti), tema coordinato, blocchi di layout, link interni, test mobile e consegna Google Drive su Classroom.",
        "url": `/informatica/web/laboratorio-1-google-sites.html?classe=${classe}`
      },
      {
        "title": "🌐 Lezione 2: Teoria LIM — Storytelling ESG, Catalogo B2B & Lead Generation",
        "desc": "1ª Ora Teoria LIM: Strutturare le pagine interne 'Chi Siamo' (Mission, ESG, ISO 14001), catalogo prodotti orientato ai benefici commerciali, integrazione Google Moduli & Maps per la lead generation aziendale.",
        "url": `/informatica/web/lezione-2-google-sites-marketing.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 2: Costruzione Pagine Interne — Caso EcoPack S.p.A.",
        "desc": "2ª Ora Laboratorio al PC: Creazione delle 3 pagine interne (Chi Siamo ESG, Catalogo Prodotti B2B, Contatti con Google Moduli e Maps), verifica dei collegamenti interni e consegna Google Drive su Classroom.",
        "url": `/informatica/web/laboratorio-2-google-sites.html?classe=${classe}`
      },
      {
        "title": "🌐 Lezione 3: Teoria LIM — Avviare un E-Commerce: Normativa, Pagamenti & Sicurezza",
        "desc": "1ª Ora Teoria LIM (Libro Unità 5, L1 pag. 222–230): Vantaggi/svantaggi B2C, iter burocratico (SCIA e Comunicazione Unica), contratto telematico, DSA/DMA, sistemi di pagamento online e sicurezza delle transazioni (SET, PSP, 2FA).",
        "url": `/informatica/web/lezione-3-ecommerce-normativa-pagamenti.html?classe=${classe}`
      },
      {
        "title": "✨ Lezione 3.1: Teoria LIM — Avviare un E-Commerce (Edizione Interattiva Taste Design)",
        "desc": "Versione interattiva ridisegnata con stile Soft Structuralism (Plus Jakarta Sans & Instrument Serif, card Double-Bezel, roadmap 8 passi cliccabile, selettore B2C, pagamenti, 2FA, scenari LIM e gioco 6 fasi).",
        "url": `/informatica/web/lezione-3-1-ecommerce-taste.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 3: E-Commerce a Norma — Pagamenti, Recesso, Accessibilità & Registro Ordini",
        "desc": "2ª Ora Laboratorio al PC (60 min): Footer legale globale, Alt Text (Accessibilità UE 2025), pagina 'Come Acquistare', sottopagina 'Condizioni & Recesso' con gruppi comprimibili, upgrade Google Moduli e collegamento a Google Fogli con 2 ordini di test.",
        "url": `/informatica/web/laboratorio-3-google-sites.html?classe=${classe}`
      },
      {
        "title": "🌐 Lezione 4: Teoria LIM — Social Network, Web 1.0–3.0 & Social Media Advertising",
        "desc": "1ª Ora Teoria LIM (Libro Unità 5, L2 pag. 231–238): Social network vs social media, SNA, evoluzione Web 1.0–3.0 (CMS, Wiki, Feed RSS, Web semantico), studio Alkemy, prosumer, marketing collaborativo e Social Media Advertising con simulatore ROI.",
        "url": `/informatica/web/lezione-4-social-web-advertising.html?classe=${classe}`
      },
      {
        "title": "✨ Lezione 4.1: Teoria LIM — Social Network, Web 1.0–3.0 & Ads (Taste Design)",
        "desc": "Versione interattiva ridisegnata con stile Editorial Warm Cream (Plus Jakarta Sans & Instrument Serif, card Double-Bezel, selettore Web 1.0–3.0, simulatore ROI Social Ads, Vero/Falso e Quiz dal manuale).",
        "url": `/informatica/web/lezione-4-1-social-taste.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 4: EcoPack Full Digital — Community & Social, Dashboard Marketing & ROI Ads",
        "desc": "2ª Ora Laboratorio al PC (70 min): Pagina 'Community & Social' (3 recensioni Prosumer, Link ai social, video YouTube e pulsante Campione Gratuito), Mini-CRM su Google Fogli, Dashboard Marketing (CONTA.SE, SOMMA.SE, 2 Grafici), Simulatore Social Ads ROI (=SE + colori condizionali), grafico live sul sito e collaudo in anteprima.",
        "url": `/informatica/web/laboratorio-4-google-sites.html?classe=${classe}`
      },
      {
        "title": "🌐 Lezione 5: Teoria LIM — SEO, Motori di Ricerca, Web Analytics & AI nel Marketing",
        "desc": "1ª Ora Teoria LIM: Come funziona Google (Crawling, Indicizzazione, Ranking), SEO vs SEM e anatomia SERP, SEO On-Page & Mobile-First, Web Analytics con simulatore Funnel EcoPack e uso critico dell'AI nel Digital Marketing.",
        "url": `/informatica/web/lezione-5-seo-analytics-ai.html?classe=${classe}`
      },
      {
        "title": "✨ Lezione 5.1: Teoria LIM — SEO, Web Analytics & AI (Taste Design)",
        "desc": "Versione interattiva ridisegnata con stile Mineral Ivory (Plus Jakarta Sans & Instrument Serif, card Double-Bezel, pipeline Crawling/Indicizzazione/Ranking, SERP interattiva, sfida SEO, simulatore Funnel, Vero/Falso e Quiz).",
        "url": `/informatica/web/lezione-5-1-seo-taste.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 5: Blog SEO, Mobile-First, Audit UX & Funnel Analytics",
        "desc": "2ª Ora Laboratorio al PC (70 min): Pagina 'Blog & Guide Eco' (SEO H1/H2, 2 FAQ comprimibili, pulsante CTA), Audit Mobile-First in Anteprima Smartphone, 3ª scheda 'Funnel & Audit SEO' su Google Fogli (CONTA.SE, SE, Grafico a barre), sfida Fact-Checking AI e consegna finale via Drive.",
        "url": `/informatica/web/laboratorio-5-google-sites.html?classe=${classe}`
      },
      {
        "title": "🎄 Progetto Natalizio Valutato (Scadenza 7 Gennaio): Sito Personale su Google Sites",
        "desc": "Presentazione LIM ad alta leggibilità (Taste Design): 3 tracce personali (P.IVA, Azienda o Progetto Libero), integrazione completa Google Sites + Fogli (CONTA.SE, SOMMA.SE, SE, grafici live) + strategia L1–L5, griglia di valutazione e regole tassative (zero ritardi = 2 scritto e debito automatico 1° Q.).",
        "url": `/informatica/web/progetto-natalizio-google-sites.html?classe=${classe}`
      }
    ]
  };
}

export function createFogliGoogleChapter(classe) {
  return {
    "title": "Fogli Google — Calcolo & Gestione Aziendale",
    "defaultOpen": true,
    "topics": [
      {
        "title": "📊 Lezione 1: Teoria LIM — Fogli Google (Basi, Formule & Formattazione)",
        "desc": "1ª Ora Teoria LIM (8 slide in stile Retro Windows 95 verde): foglio elettronico e Google Drive in cloud, esploratore interfaccia a 10 punti, celle/intervalli, tipi di dati e date seriali, riempimento automatico e ordinamento, operatori e precedenza con demo LIM, simulatore riferimenti relativi vs assoluti ($/F4), formattazione aziendale, trappola del %, stampa A4 e Checkpoint Finale (5 domande).",
        "url": `/informatica/fogli/lezione-1-fogli-google-teoria.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 1: Fogli Google al PC — Esercizio Guidato + 3 Esercizi",
        "desc": "Laboratorio operativo individuale in stile Retro Windows 95 verde con 4 screenshot reali: Esercizio 1 guidato passo-passo (Preventivo merci e sconto con $B$2), Esercizio 2 (Flussi di cassa, quote e scadenze fatture), Esercizio 3 (Provvigioni agenti e ordinamento Z→A), Esercizio 4 (Costo complessivo acquisto merci con 2 parametri fissi) e guida consegna su Google Classroom.",
        "url": `/informatica/fogli/laboratorio-1-fogli-google.html?classe=${classe}`
      },
      {
        "title": "📊 Lezione 2: Teoria LIM — Fogli Google (Funzioni, Criteri Condizionali & Formule 3D)",
        "desc": "1ª Ora Teoria LIM (9 slide in stile Retro Windows 95 verde): sintassi (: vs ;) ed errori #, inserimento funzioni da Σ con screenshot reale, SOMMA e ARROTONDA (regola del % con ;4) con demo LIM, statistiche (MEDIA, MIN, MAX, CONTA.*) e testo (MAIUSC.*), criteri singoli (CONTA.SE, SOMMA.SE, MEDIA.SE), simulatore interattivo multi-criterio (SOMMA.PIÙ.SE / CONTA.PIÙ.SE), consolidamento 3D tra fogli con screenshot reale, 5 errori comuni e ponte al Lab 2.",
        "url": `/informatica/fogli/lezione-2-fogli-google-funzioni.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 2: Fogli Google al PC — Funzioni, Criteri & Formule 3D",
        "desc": "Laboratorio operativo individuale in stile Retro Windows 95 verde con 4 screenshot reali: Esercizio 1 guidato passo-passo (Resoconto vendite con SOMMA, ARROTONDA su % e statistiche), Esercizio 2 (Fatturato agenzie con SOMMA.SE, CONTA.SE e *.PIÙ.SE), Esercizio 3 (Retribuzioni con MAIUSC.*, statistiche e MEDIA.SE), Esercizio 4 (Consolidamento 3D su 3 schede) e guida consegna su Google Classroom.",
        "url": `/informatica/fogli/laboratorio-2-fogli-google.html?classe=${classe}`
      },
      {
        "title": "📊 Lezione 3: Teoria LIM — Fogli Google (Funzioni Logiche SE/E/O, Formattazione Condizionale & Grafici)",
        "desc": "1ª Ora Teoria LIM (9 slide in stile Retro Windows 95 verde, senza laser, con link diretto al Lab 3): operatori relazionali, SE (IF) e stringa nulla \"\", simulatore interattivo E/O dentro SE, formattazione condizionale con screenshot reale, 4 tipi di grafici, Editor grafici con screenshot reale, simulatore SVG scelta grafico, immagini, SPARKLINE e ponte al Lab 3.",
        "url": `/informatica/fogli/lezione-3-fogli-google-logica-grafici.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 3: Fogli Google al PC — Funzioni Logiche, Formattazione Condizionale & Grafici",
        "desc": "Laboratorio operativo individuale in stile Retro Windows 95 verde con 4 screenshot reali: Esercizio 1 guidato passo-passo (Squadre con SE, stringa nulla \"\", formattazione condizionale e grafico a torta), Esercizio 2 (Promozioni clienti con E/O dentro SE), Esercizio 3 (Flussi con grafico a colonne e a torta), Esercizio 4 (Dashboard semestrale con SPARKLINE e grafico a linee) e guida consegna su Google Classroom.",
        "url": `/informatica/fogli/laboratorio-3-fogli-google.html?classe=${classe}`
      },
      {
        "title": "📊 Lezione 4: Teoria LIM — Fogli Google (Gestione Fogli, Convalida Dati, Protezione & Modelli di Fattura)",
        "desc": "1ª Ora Teoria LIM (9 slide in stile Retro Windows 95 verde, senza laser): gestione schede foglio, protezione con 'Tranne alcune celle' e screenshot reale, intervalli denominati e menu a discesa (Convalida dati) con screenshot reale, modelli predefiniti vs personalizzati, automazione fattura semplice (SE annidata con E) e multi-aliquota (SOMMA.SE e riparto spese) con 2 simulatori LIM, ordinamento multi-livello e ponte al Lab 4.",
        "url": `/informatica/fogli/lezione-4-fogli-google-modelli-fattura.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 4: Fogli Google al PC — Gestione Fogli, Convalida Dati, Protezione & Modelli di Fattura",
        "desc": "Laboratorio operativo individuale in stile Retro Windows 95 verde con 4 screenshot reali: Esercizio 1 guidato passo-passo (Fattura semplice con convalida IVA, SE/ARROTONDA e protezione con eccezioni), Esercizio 2 (Fattura multi-aliquota con SOMMA.SE, riparto spese e rate), Esercizio 3 (Vendite regionali con foglio Origine_Dati nascosto e nomi Nord/Centro/Sud), Esercizio 4 (Corsi lingua con ordinamento a 4 livelli e SOMMA.PIÙ.SE) e guida consegna su Google Classroom.",
        "url": `/informatica/fogli/laboratorio-4-fogli-google.html?classe=${classe}`
      },
      {
        "title": "📊 Lezione 5: Teoria LIM — Fogli Google (Ricerca CERCA.VERT/INDICE/CERCA.X, Riferimenti Misti, Formati & Tabelle Pivot)",
        "desc": "1ª Ora Teoria LIM (9 slide in stile Retro Windows 95 verde, senza laser): riferimenti misti ($A1/A$1) con simulatore matrice, CERCA.VERT con screenshot reale, CERCA.ORIZZ, INDICE+CONFRONTA e CERCA.X con simulatore listino, formati Numero/Valuta/Contabilità e stili cella, grafici avanzati (legenda, etichette, combinati), Tabelle Pivot con screenshot reale e ponte al Lab 5.",
        "url": `/informatica/fogli/lezione-5-fogli-google-ricerca-pivot.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 5: Fogli Google al PC — Ricerca Dati, Riferimenti Misti, Formati & Tabelle Pivot",
        "desc": "Laboratorio operativo individuale in stile Retro Windows 95 verde con 4 screenshot reali: Esercizio 1 guidato passo-passo (Listino e modulo ordine con CERCA.VERT, SE.ERRORE, Contabilità e Colori alternati), Esercizio 2 (Matrice sconti con riferimenti misti e grafico avanzato), Esercizio 3 (INDICE+CONFRONTA, CERCA.X, CERCA.ORIZZ e grafico combinato), Esercizio 4 (Tabella Pivot vendite per Articolo/Venditore/Città) e guida consegna su Google Classroom.",
        "url": `/informatica/fogli/laboratorio-5-fogli-google.html?classe=${classe}`
      },
      {
        "title": "📊 Lezione 6: Teoria LIM — Fogli Google (Analisi What-If, Funzione RATA, Ricerca Obiettivo & Scenari)",
        "desc": "1ª Ora Teoria LIM (9 slide in stile Retro Windows 95 verde, senza laser): analisi di simulazione What-If, funzione finanziaria RATA (/12 e segno negativo), tabelle dati a 1 e 2 variabili con screenshot reale, simulatore LIM matrice utili, Ricerca Obiettivo (Goal Seek) e Break-Even con demo LIM, Gestione Scenari con screenshot reale e ponte al Lab 6.",
        "url": `/informatica/fogli/lezione-6-fogli-google-simulazione-scenari.html?classe=${classe}`
      },
      {
        "title": "🧪 Laboratorio 6: Fogli Google al PC — Analisi What-If, RATA, Ricerca Obiettivo & Scenari",
        "desc": "Laboratorio operativo individuale in stile Retro Windows 95 verde con 4 screenshot reali: Esercizio 1 guidato passo-passo (Finanziamento Ago & Filo con RATA, simulazione 1D e matrice 2D), Esercizio 2 (Matrici utili 2D Inventio con formattazione condizionale), Esercizio 3 (Ricerca Obiettivo e Break-Even con grafico), Esercizio 4 (Gestione Scenari dinamica EduSub con Convalida dati e INDICE+CONFRONTA) e guida consegna su Google Classroom.",
        "url": `/informatica/fogli/laboratorio-6-fogli-google.html?classe=${classe}`
      }
    ]
  };
}
