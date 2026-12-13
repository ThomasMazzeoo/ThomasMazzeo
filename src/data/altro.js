export const altroMateria = {
  "id": "altro",
  "label": "Altro",
  "icon": "🌟",
  "color": "var(--color-yellow)",
  "colorRgb": "255, 238, 0",
  "desc": "Metodo di studio, risorse utili, strumenti e guide varie.",
  "sections": [
    {
      "id": "cpp-basi",
      "title": "Le basi del C++",
      "icon": "⌨️",
      "hidden": true,
      "desc": "Esercizi pratici e simulatori interattivi di codice.",
      "chapters": [
        {
          "title": "Livello 0 — Basi (Hello C++)",
          "topics": [
            {
              "title": "Consegna",
              "desc": "L'obiettivo dell'esercizio: struttura base, main() e std::cout.",
              "url": "/esercizi-cpp/Livello_00_Basi/consegna.html"
            },
            {
              "title": "Soluzione",
              "desc": "Simulatore CRT interattivo e spiegazione passo-passo.",
              "url": "/esercizi-cpp/Livello_00_Basi/soluzione.html"
            }
          ]
        },
        {
          "title": "Livello 1 — Variabili",
          "variants": [
            {
              "id": "1.0",
              "badge": "BASE",
              "name": "1.0 — Statistiche Eroe",
              "desc": "Dichiarazione di variabili di diversi tipi di dato (nome, livello, salute).",
              "topics": [
                {
                  "title": "Consegna (Base)",
                  "desc": "L'obiettivo dell'esercizio base con le statistiche dell'eroe.",
                  "url": "/esercizi-cpp/Livello_01_Variabili/consegna.html"
                },
                {
                  "title": "Soluzione (Base)",
                  "desc": "Simulatore interattivo passo-passo con RAM.",
                  "url": "/esercizi-cpp/Livello_01_Variabili/soluzione.html"
                }
              ]
            },
            {
              "id": "1.1",
              "badge": "VARIANTE 1.1",
              "name": "1.1 — Telemetria Drone Spaziale",
              "desc": "Gestione telemetria con string, int, double e bool (senza char).",
              "topics": [
                {
                  "title": "Consegna (1.1)",
                  "desc": "L'obiettivo della variante 1.1 (Drone Scout-X).",
                  "url": "/esercizi-cpp/Livello_01_1_Variabili/consegna.html"
                },
                {
                  "title": "Soluzione (1.1)",
                  "desc": "Simulatore interattivo passo-passo con RAM e telemetria.",
                  "url": "/esercizi-cpp/Livello_01_1_Variabili/soluzione.html"
                }
              ]
            }
          ]
        },
        {
          "title": "Livello 2 — Input & Math",
          "variants": [
            {
              "id": "2.0",
              "badge": "BASE",
              "name": "2.0 — Danni Eroe",
              "desc": "Lettura da tastiera con cin e calcolo somma dei danni (attacco + bonus).",
              "topics": [
                {
                  "title": "Consegna (Base)",
                  "desc": "L'obiettivo dell'esercizio base (attacco + bonus).",
                  "url": "/esercizi-cpp/Livello_02_Input_Math/consegna.html"
                },
                {
                  "title": "Soluzione (Base)",
                  "desc": "Simulatore interattivo con RAM e cin.",
                  "url": "/esercizi-cpp/Livello_02_Input_Math/soluzione.html"
                }
              ]
            },
            {
              "id": "2.1",
              "badge": "VARIANTE 2.1",
              "name": "2.1 — Propulsione Iperspaziale",
              "desc": "Calcolo consumo carburante e riserva per salto spaziale (senza char).",
              "topics": [
                {
                  "title": "Consegna (2.1)",
                  "desc": "L'obiettivo della variante 2.1 (Distanza, consumo e riserva).",
                  "url": "/esercizi-cpp/Livello_02_1_Input_Math/consegna.html"
                },
                {
                  "title": "Soluzione (2.1)",
                  "desc": "Simulatore interattivo con formula aritmetica e RAM.",
                  "url": "/esercizi-cpp/Livello_02_1_Input_Math/soluzione.html"
                }
              ]
            }
          ]
        },
        {
          "title": "Livello 3 — Condizioni",
          "variants": [
            {
              "id": "3.0",
              "badge": "BASE",
              "name": "3.0 — Punti Vita Eroe",
              "desc": "Controllo se l'eroe è vivo o morto con if/else sui Punti Vita (HP).",
              "topics": [
                {
                  "title": "Consegna (Base)",
                  "desc": "L'obiettivo dell'esercizio base con HP.",
                  "url": "/esercizi-cpp/Livello_03_Condizioni/consegna.html"
                },
                {
                  "title": "Soluzione (Base)",
                  "desc": "Simulatore interattivo con ALU e bivi condizionali.",
                  "url": "/esercizi-cpp/Livello_03_Condizioni/soluzione.html"
                }
              ]
            },
            {
              "id": "3.1",
              "badge": "VARIANTE 3.1",
              "name": "3.1 — Monitor Reattore a Fusione",
              "desc": "Diagnostica termica a 3 stati con if, else if ed else (senza char).",
              "topics": [
                {
                  "title": "Consegna (3.1)",
                  "desc": "L'obiettivo della variante 3.1 (Allarme sovraccarico / soglia minima).",
                  "url": "/esercizi-cpp/Livello_03_1_Condizioni/consegna.html"
                },
                {
                  "title": "Soluzione (3.1)",
                  "desc": "Simulatore interattivo con comparatore logico ALU.",
                  "url": "/esercizi-cpp/Livello_03_1_Condizioni/soluzione.html"
                }
              ]
            }
          ]
        },
        {
          "title": "Livello 4 — Cicli (While)",
          "variants": [
            {
              "id": "4.0",
              "badge": "BASE",
              "name": "4.0 — Conto alla Rovescia",
              "desc": "Countdown da 3 a 1 e annuncio di partenza con ciclo while.",
              "topics": [
                {
                  "title": "Consegna (Base)",
                  "desc": "L'obiettivo del countdown con while.",
                  "url": "/esercizi-cpp/Livello_04_Cicli_While/consegna.html"
                },
                {
                  "title": "Soluzione (Base)",
                  "desc": "Simulatore interattivo con loop arrow e decremento.",
                  "url": "/esercizi-cpp/Livello_04_Cicli_While/soluzione.html"
                }
              ]
            },
            {
              "id": "4.1",
              "badge": "VARIANTE 4.1",
              "name": "4.1 — Ricarica Scudi (+20%)",
              "desc": "Ricarica progressiva degli scudi fino al 100% con SOLO ciclo while.",
              "topics": [
                {
                  "title": "Consegna (4.1)",
                  "desc": "L'obiettivo della variante 4.1 (Ricarica a passi di +20).",
                  "url": "/esercizi-cpp/Livello_04_1_Cicli_While/consegna.html"
                },
                {
                  "title": "Soluzione (4.1)",
                  "desc": "Simulatore interattivo con iterazioni del while.",
                  "url": "/esercizi-cpp/Livello_04_1_Cicli_While/soluzione.html"
                }
              ]
            }
          ]
        },
        {
          "title": "Livello 4.5 — Pratica (While)",
          "variants": [
            {
              "id": "4.5.1",
              "badge": "PRATICA 1",
              "name": "4.5.1 — Somma fino a Zero",
              "desc": "Continuare a sommare valori in input finché non si inserisce lo 0 (Sentinella).",
              "topics": [
                {
                  "title": "Consegna (1)",
                  "desc": "Somma continua di numeri con blocco allo 0.",
                  "url": "/esercizi-cpp/Livello_04b_1_Somma_Zero/consegna.html"
                },
                {
                  "title": "Soluzione (1)",
                  "desc": "Simulatore interattivo.",
                  "url": "/esercizi-cpp/Livello_04b_1_Somma_Zero/soluzione.html"
                }
              ]
            },
            {
              "id": "4.5.2",
              "badge": "PRATICA 2",
              "name": "4.5.2 — Indovina il Numero Segreto",
              "desc": "Continuare a chiedere un tentativo finché non si indovina il numero.",
              "topics": [
                {
                  "title": "Consegna (2)",
                  "desc": "Trova il codice segreto.",
                  "url": "/esercizi-cpp/Livello_04b_2_Indovina_Numero/consegna.html"
                },
                {
                  "title": "Soluzione (2)",
                  "desc": "Simulatore interattivo.",
                  "url": "/esercizi-cpp/Livello_04b_2_Indovina_Numero/soluzione.html"
                }
              ]
            },
            {
              "id": "4.5.3",
              "badge": "PRATICA 3",
              "name": "4.5.3 — Potenze di Due (< 1000)",
              "desc": "Raddoppiare iterativamente un valore finché è minore di 1000.",
              "topics": [
                {
                  "title": "Consegna (3)",
                  "desc": "Algoritmo per il raddoppio.",
                  "url": "/esercizi-cpp/Livello_04b_3_Potenze_Di_Due/consegna.html"
                },
                {
                  "title": "Soluzione (3)",
                  "desc": "Simulatore interattivo.",
                  "url": "/esercizi-cpp/Livello_04b_3_Potenze_Di_Due/soluzione.html"
                }
              ]
            },
            {
              "id": "4.5.4",
              "badge": "PRATICA 4",
              "name": "4.5.4 — Password Sicura",
              "desc": "Continuare a richiedere l'inserimento finché la stringa non è lunga almeno 8 caratteri.",
              "topics": [
                {
                  "title": "Consegna (4)",
                  "desc": "Controllo lunghezza su input stringa.",
                  "url": "/esercizi-cpp/Livello_04b_4_Password_Sicura/consegna.html"
                },
                {
                  "title": "Soluzione (4)",
                  "desc": "Simulatore interattivo.",
                  "url": "/esercizi-cpp/Livello_04b_4_Password_Sicura/soluzione.html"
                }
              ]
            },
            {
              "id": "4.5.5",
              "badge": "PRATICA 5",
              "name": "4.5.5 — Prelievi dal Bancomat",
              "desc": "Prelevare finché ci sono fondi (saldo > 0).",
              "topics": [
                {
                  "title": "Consegna (5)",
                  "desc": "Sottrazione continua su un saldo limitato.",
                  "url": "/esercizi-cpp/Livello_04b_5_Bancomat/consegna.html"
                },
                {
                  "title": "Soluzione (5)",
                  "desc": "Simulatore interattivo.",
                  "url": "/esercizi-cpp/Livello_04b_5_Bancomat/soluzione.html"
                }
              ]
            }
          ]
        },
        {
          "title": "Livello 5 — Statistiche",
          "variants": [
            {
              "id": "5.0",
              "badge": "BASE",
              "name": "5.0 — Il Raccoglitore d'Oro",
              "desc": "Accumulatore += e contatore ++ per il conteggio dei bauli aperti.",
              "topics": [
                {
                  "title": "Consegna (Base)",
                  "desc": "L'obiettivo dell'esercizio base sui bauli.",
                  "url": "/esercizi-cpp/Livello_05_Statistiche/consegna.html"
                },
                {
                  "title": "Soluzione (Base)",
                  "desc": "Simulatore interattivo con accumulatori.",
                  "url": "/esercizi-cpp/Livello_05_Statistiche/soluzione.html"
                }
              ]
            },
            {
              "id": "5.1",
              "badge": "VARIANTE 5.1",
              "name": "5.1 — Scanner Risorse (Solo While)",
              "desc": "Scanner minerario con sentinella 0 usando SOLO ciclo while (senza do-while, senza char).",
              "topics": [
                {
                  "title": "Consegna (5.1)",
                  "desc": "L'obiettivo della variante 5.1 con solo while.",
                  "url": "/esercizi-cpp/Livello_05_1_Statistiche/consegna.html"
                },
                {
                  "title": "Soluzione (5.1)",
                  "desc": "Simulatore interattivo con sentinella e accumulatore nel while.",
                  "url": "/esercizi-cpp/Livello_05_1_Statistiche/soluzione.html"
                }
              ]
            }
          ]
        },
        {
          "title": "Livello A — Sfide (Avanzate)",
          "variants": [
            {
              "id": "A.0",
              "badge": "BASE",
              "name": "A.0 — Il Torneo Scolastico",
              "desc": "Gestione di un torneo con regole matematiche.",
              "topics": [
                {
                  "title": "Consegna (Base)",
                  "desc": "L'obiettivo dell'esercizio del torneo.",
                  "url": "/esercizi-cpp/Livello_A_Torneo/consegna.html"
                },
                {
                  "title": "Soluzione (Base)",
                  "desc": "Simulatore e spiegazione passo-passo.",
                  "url": "/esercizi-cpp/Livello_A_Torneo/soluzione.html"
                }
              ]
            },
            {
              "id": "A.1",
              "badge": "VARIANTE A.1",
              "name": "A.1 — Gestione Negozio",
              "desc": "Sconti e tasse basati sulle quantità e sulle categorie.",
              "topics": [
                {
                  "title": "Consegna (A.1)",
                  "desc": "L'obiettivo dell'esercizio del negozio.",
                  "url": "/esercizi-cpp/Livello_A1_Negozio/consegna.html"
                },
                {
                  "title": "Soluzione (A.1)",
                  "desc": "Simulatore e spiegazione passo-passo.",
                  "url": "/esercizi-cpp/Livello_A1_Negozio/soluzione.html"
                }
              ]
            },
            {
              "id": "A.2",
              "badge": "VARIANTE A.2",
              "name": "A.2 — Flotta Spaziale",
              "desc": "Calcolo carburante in base a equipaggio e missioni.",
              "topics": [
                {
                  "title": "Consegna (A.2)",
                  "desc": "L'obiettivo dell'esercizio della flotta.",
                  "url": "/esercizi-cpp/Livello_A2_Flotta/consegna.html"
                },
                {
                  "title": "Soluzione (A.2)",
                  "desc": "Simulatore e spiegazione passo-passo.",
                  "url": "/esercizi-cpp/Livello_A2_Flotta/soluzione.html"
                }
              ]
            },
            {
              "id": "A.3",
              "badge": "VARIANTE A.3",
              "name": "A.3 — Pronto Soccorso",
              "desc": "Attribuzione priorità per il triage ospedaliero.",
              "topics": [
                {
                  "title": "Consegna (A.3)",
                  "desc": "L'obiettivo dell'esercizio del pronto soccorso.",
                  "url": "/esercizi-cpp/Livello_A3_Ospedale/consegna.html"
                },
                {
                  "title": "Soluzione (A.3)",
                  "desc": "Simulatore e spiegazione passo-passo.",
                  "url": "/esercizi-cpp/Livello_A3_Ospedale/soluzione.html"
                }
              ]
            },
            {
              "id": "A.4",
              "badge": "VARIANTE A.4",
              "name": "A.4 — Smart City",
              "desc": "Calcolo consumi energetici per vari edifici.",
              "topics": [
                {
                  "title": "Consegna (A.4)",
                  "desc": "L'obiettivo dell'esercizio della smart city.",
                  "url": "/esercizi-cpp/Livello_A4_Citta/consegna.html"
                },
                {
                  "title": "Soluzione (A.4)",
                  "desc": "Simulatore e spiegazione passo-passo.",
                  "url": "/esercizi-cpp/Livello_A4_Citta/soluzione.html"
                }
              ]
            }
          ]
        },
        {
          "title": "Livello 10 — Mega Quiz",
          "topics": [
            {
              "title": "Esercizio Domande Risposta Multipla",
              "desc": "Mettiti alla prova con 80 domande a risposta multipla interattive.",
              "url": "/esercizi-cpp/Livello_Quiz_Risposte/consegna.html"
            }
          ]
        }
      ]
    },
    {
      "id": "info-regole",
      "title": "Info & Regole",
      "icon": "📋",
      "desc": "Informazioni generali, regolamento del corso e struttura delle verifiche.",
      "chapters": [
        {
          "title": "Struttura verifica",
          "topics": [
            {
              "title": "Composizione della Prova",
              "desc": "Schema grafico interattivo della verifica di teoria del PC: intestazione, risorse utili, domande aperte (70%) e risposta multipla (30%).",
              "url": "/info-regole/struttura-verifica.html"
            },
            {
              "title": "Suggerimenti per la Verifica",
              "desc": "3 suggerimenti fondamentali per la teoria informatica: risposte complete sui componenti del PC, gestione del tempo e tentare sempre.",
              "url": "/info-regole/consigli-verifica.html"
            },
            {
              "title": "Il Meccanismo dei +",
              "desc": "Come guadagnare fino a +1 punto bonus sulla verifica di teoria: appunti a mano a fine lezione, 1 '+' a settimana e rispetto delle regole.",
              "url": "/info-regole/meccanismo-piu.html"
            }
          ]
        }
      ]
    },
    {
      "id": "giochi-lim",
      "title": "Giochi & Attività LIM",
      "icon": "🎮",
      "desc": "Giochi interattivi pensati per la lavagna interattiva (LIM) e sfide di classe.",
      "chapters": [
        {
          "title": "Giochi Didattici per LIM",
          "topics": [
            {
              "title": "🎯 Il Gioco dell'Impiccato (Edizione LIM)",
              "desc": "Gioco interattivo 100vh per la LIM con 79 parole divise in 5 categorie, modalità 'Inventano Loro' con tastiera touch mascherata sulla LIM, sfida a 2 Squadre, Jolly, indizi, effetti sonori e tastiera gigante A-Z / QWERTY.",
              "url": "/altro/impiccato-lim.html"
            }
          ]
        }
      ]
    },
    {
      "id": "prove-esame",
      "title": "Prove & Prototipi Esame",
      "icon": "🧪",
      "desc": "Ambienti di test e prototipi per verifiche pratiche al computer.",
      "chapters": [
        {
          "title": "Prototipo Verifica Blindata",
          "topics": [
            {
              "title": "🔒 Verifica Pratica Blindata su Fogli Google (Prova)",
              "desc": "Ambiente di prova con schermo intero obbligatorio, iframe Foglio Google/Sandbox, timer 50 min, anti-cheating (visibilitychange, fullscreenchange, blur con filtro iframe) e log docente simulato.",
              "url": "/altro/prova-verifica-sheets.html"
            }
          ]
        }
      ]
    },
    {
      "id": "studio-personale",
      "title": "Studio Personale",
      "icon": "🎓",
      "desc": "Materiali di formazione e preparazione all'esame orale di Intelligenza Artificiale (07158 - LLM01).",
      "chapters": [
        {
          "title": "07158 - Intelligenza Artificiale (LLM01)",
          "defaultOpen": true,
          "topics": [
            {
              "title": "📊 Corso Completo \"Da Zero a 30L\" (60 Slide Interattive)",
              "desc": "Presentazione interattiva in 60 slide (8 capitoli, Edizione Quinta Superiore) con widget e simulazioni integrate dalle basi di ML, Deep Learning e Transformer fino al progetto [LLM01], note tutor, indice e stampa PDF.",
              "url": "/altro/studio-personale/slides_corso/index.html"
            },
            {
              "title": "🧪 Study Lab Interattivo (6 Simulatori Visivi + 24 Q&A)",
              "desc": "Laboratorio interattivo per l'orale con 6 simulatori visivi animati, 6 moduli teorici (Pivi & Gurioli), simulatore orale con 24 domande d'esame e cheat-sheet.",
              "url": "/altro/studio-personale/study/index.html"
            }
          ]
        }
      ]
    },
    {
      "id": "animazioni-3b1b",
      "title": "Animazioni Matematiche (3Blue1Brown)",
      "icon": "📐",
      "desc": "Dimostrazioni grafiche e visualizzazioni interattive realizzate con la libreria manim-web (stile 3Blue1Brown).",
      "chapters": [
        {
          "title": "Geometria & Dimostrazioni Visive",
          "defaultOpen": true,
          "topics": [
            {
              "title": "📐 Dimostrazione Grafica del Teorema di Pitagora (Manim 3B1B)",
              "desc": "Dimostrazione geometrica animata per riarrangiamento di Bhaskara con manim-web (WebGPU/Canvas2D), cateti a e b personalizzabili, controlli Play/Pausa ed export PNG/SVG.",
              "url": "/altro/teorema-pitagora-3b1b.html"
            },
            {
              "title": "⭕ Area del Cerchio: Perché A = πR²? (Sbucciatura a Cipolla)",
              "desc": "Iconica dimostrazione di Essence of Calculus: sbucciatura in anelli concentrici srotolati in un triangolo rettangolo di base 2πR e altezza R.",
              "url": "/altro/area-cerchio-3b1b.html"
            },
            {
              "title": "🟦 Quadrato di un Binomio: (a + b)² = a² + 2ab + b²",
              "desc": "Scomposizione geometrica lenta e interattiva del quadrato nei 4 blocchi a², b² e 2ab con cateti personalizzabili.",
              "url": "/altro/quadrato-binomio-3b1b.html"
            },
            {
              "title": "🟨 Somma dei Numeri Dispari: 1 + 3 + ... + (2n−1) = n²",
              "desc": "Dimostrazione visiva a gnomoni (L colorate) che costruiscono passo-passo un quadrato perfetto n × n.",
              "url": "/altro/somma-dispari-3b1b.html"
            }
          ]
        }
      ]
    },
    {
      "id": "bozze",
      "title": "Bozze",
      "icon": "📦",
      "desc": "Materiali didattici in bozza: C++, Office Excel, Sicurezza informatica e Vettori di Fisica.",
      "subsections": [
        {
          "id": "cpp",
          "title": "Linguaggio C++",
          "icon": "⚙️",
          "desc": "Dalle basi alla programmazione ad oggetti in C++.",
          "chapters": [
            {
              "title": "Capitolo 0 — Introduzione Informatica",
              "topics": [
                {
                  "title": "Slide Interattive: Hardware, Software e Società",
                  "desc": "Presentazione multimediale completa: origini e architettura del computer, sistema operativo, software, dati e impatto digitale.",
                  "url": "/informatica/introduzione-informatica.html"
                }
              ]
            },
            {
              "title": "Capitolo 1 — Introduzione al C++",
              "topics": [
                {
                  "title": "Cos'è il C++ e la sua storia",
                  "desc": "Origini, evoluzione da C, standard ISO e versioni moderne (C++11, 14, 17, 20)."
                },
                {
                  "title": "Ambiente di sviluppo",
                  "desc": "Installazione di un compilatore (GCC, Clang, MSVC), IDE consigliati e configurazione."
                },
                {
                  "title": "Il primo programma: Hello World",
                  "desc": "Struttura base di un programma C++, #include, main(), cout e compilazione."
                },
                {
                  "title": "Compilazione e linking",
                  "desc": "Preprocessore, compilazione, assemblaggio, linking. Differenza tra file .cpp e .h."
                }
              ]
            },
            {
              "title": "Capitolo 2 — Variabili e Tipi di Dato",
              "topics": [
                {
                  "title": "Tipi fondamentali",
                  "desc": "int, float, double, char, bool, void. Dimensioni e range."
                },
                {
                  "title": "Variabili e costanti",
                  "desc": "Dichiarazione, inizializzazione, const, constexpr, auto."
                },
                {
                  "title": "Operatori",
                  "desc": "Aritmetici, relazionali, logici, bitwise, assegnamento e operatore ternario."
                },
                {
                  "title": "Casting e conversioni",
                  "desc": "Conversioni implicite, static_cast, dynamic_cast, reinterpret_cast."
                }
              ]
            },
            {
              "title": "Capitolo 3 — Strutture di Controllo",
              "topics": [
                {
                  "title": "Condizionali: if, else, switch",
                  "desc": "Costrutti condizionali, operatore ternario, switch-case con break e default."
                },
                {
                  "title": "Cicli: for, while, do-while",
                  "desc": "Iterazione, range-based for, cicli annidati e controllo del flusso."
                },
                {
                  "title": "Break, continue e goto",
                  "desc": "Istruzioni di salto, quando usarle e quando evitarle."
                }
              ]
            },
            {
              "title": "Capitolo 4 — Funzioni",
              "topics": [
                {
                  "title": "Dichiarazione e definizione",
                  "desc": "Prototipi, parametri, valore di ritorno, void functions."
                },
                {
                  "title": "Passaggio per valore e per riferimento",
                  "desc": "Differenze, reference (&), const reference, quando usare quale."
                },
                {
                  "title": "Overloading delle funzioni",
                  "desc": "Funzioni con lo stesso nome ma parametri diversi, risoluzione."
                },
                {
                  "title": "Funzioni inline e ricorsione",
                  "desc": "Keyword inline, funzioni ricorsive, stack overflow e ottimizzazione."
                }
              ]
            },
            {
              "title": "Capitolo 5 — Array e Puntatori",
              "topics": [
                {
                  "title": "Array statici e multidimensionali",
                  "desc": "Dichiarazione, accesso, iterazione, limiti degli array C-style."
                },
                {
                  "title": "Puntatori: concetti base",
                  "desc": "Indirizzo di memoria, operatore &, dereferenziazione *, puntatori null."
                },
                {
                  "title": "Aritmetica dei puntatori",
                  "desc": "Incremento, decremento, differenza tra puntatori, relazione array-puntatori."
                },
                {
                  "title": "Allocazione dinamica: new e delete",
                  "desc": "Heap vs stack, new, delete, memory leak, array dinamici."
                }
              ]
            },
            {
              "title": "Capitolo 6 — Classi e OOP",
              "topics": [
                {
                  "title": "Classi e oggetti",
                  "desc": "Definizione di classe, attributi, metodi, istanziazione di oggetti."
                },
                {
                  "title": "Costruttori e distruttori",
                  "desc": "Costruttore di default, parametrizzato, di copia. Distruttore e RAII."
                },
                {
                  "title": "Incapsulamento",
                  "desc": "Access specifiers: public, private, protected. Getter e setter."
                },
                {
                  "title": "Ereditarietà",
                  "desc": "Classi derivate, ereditarietà singola e multipla, virtual, override."
                },
                {
                  "title": "Polimorfismo",
                  "desc": "Funzioni virtuali, classi astratte, vtable, dynamic dispatch."
                }
              ]
            }
          ]
        },
        {
          "id": "excel",
          "title": "Office Excel & Fogli",
          "icon": "📊",
          "desc": "Dalle basi ai fogli di calcolo avanzati con Microsoft Excel e Google Workspace.",
          "chapters": [
            {
              "title": "Lezione 1 — Le Basi di Excel",
              "topics": [
                {
                  "title": "Tutorial Interattivo",
                  "desc": "Impara l'interfaccia, le celle, le formule e la formattazione con un simulatore animato passo-passo.",
                  "url": "/office-excel/Lezione_01_Basi/lezione.html"
                }
              ]
            },
            {
              "title": "Lezione 2 — Grafici di Fisica con Google Fogli & Documenti",
              "topics": [
                {
                  "title": "Tutorial Interattivo: Grafici s(t), v(t) e Relazione",
                  "desc": "Guida passo-passo: dispersione scatter, retta di interpolazione lineare (andata/ritorno), formule di velocità, grafico v(t) e collegamento dinamico su Google Documenti.",
                  "url": "/office-excel/Lezione_02_Grafici_Fisica/lezione.html"
                }
              ]
            }
          ]
        },
        {
          "id": "sicurezza-informatica",
          "title": "Sicurezza informatica",
          "icon": "🛡️",
          "desc": "Principi di cybersecurity, crittografia, minacce digitali, protezione dei dati e reti sicure.",
          "chapters": [
            {
              "title": "Capitolo 1 — Fondamenti di Sicurezza",
              "topics": [
                {
                  "title": "Slide Interattive: Fondamenti di Cybersecurity",
                  "desc": "Presentazione multimediale completa: la Triade CIA, minacce digitali, malware, crittografia, sicurezza delle reti e buone pratiche.",
                  "url": "/informatica/sicurezza-informatica.html"
                },
                {
                  "title": "La Triade CIA",
                  "desc": "I tre pilastri della sicurezza: Riservatezza (Confidentiality), Integrità (Integrity) e Disponibilità (Availability)."
                },
                {
                  "title": "Principi di protezione",
                  "desc": "Privilegio minimo (Least Privilege), difesa in profondità (Defense in Depth) e fail-safe defaults."
                },
                {
                  "title": "Vulnerabilità, minacce e rischio",
                  "desc": "Differenza tra minaccia, vulnerabilità ed exploit. Analisi della superficie di attacco."
                }
              ]
            },
            {
              "title": "Capitolo 2 — Minacce e Malware",
              "topics": [
                {
                  "title": "Tipologie di Malware",
                  "desc": "Virus, worm, trojan, spyware, ransomware, rootkit e botnet: caratteristiche e modalità di diffusione."
                },
                {
                  "title": "Ransomware ed Estorsione Digitale",
                  "desc": "Cifratura dei file, richiesta di riscatto, vettori di infezione e strategie di backup."
                },
                {
                  "title": "Ingegneria Sociale e Phishing",
                  "desc": "Manipolazione psicologica: phishing, spear phishing, smishing, vishing e spoofing dell'identità."
                },
                {
                  "title": "Attacchi DoS e DDoS",
                  "desc": "Denial of Service, reti botnet, attacchi volumetrici e tecniche di mitigazione."
                }
              ]
            },
            {
              "title": "Capitolo 3 — Crittografia e Protezione Dati",
              "topics": [
                {
                  "title": "Crittografia Simmetrica e Asimmetrica",
                  "desc": "Cifrari a chiave segreta (AES) e a coppia di chiavi pubblica/privata (RSA, ECC)."
                },
                {
                  "title": "Funzioni di Hash e Integrità",
                  "desc": "Algoritmi unidirezionali (SHA-256), checksum e garanzia di non alterazione dei file."
                },
                {
                  "title": "Firma Digitale e Certificati X.509",
                  "desc": "Infrastruttura a chiave pubblica (PKI), Certification Authority (CA) e non ripudio."
                },
                {
                  "title": "Protocolli Web Sicuri: HTTPS e TLS/SSL",
                  "desc": "Handshake crittografico, certificati SSL/TLS e navigazione web protetta."
                }
              ]
            },
            {
              "title": "Capitolo 4 — Sicurezza delle Reti",
              "topics": [
                {
                  "title": "Firewall e Zonizzazione DMZ",
                  "desc": "Filtraggio dei pacchetti, stateful inspection, next-generation firewall e segmentazione di rete."
                },
                {
                  "title": "Sistemi IDS e IPS",
                  "desc": "Intrusion Detection e Prevention: rilevamento basato su firme e su anomalie di traffico."
                },
                {
                  "title": "Reti Private Virtuali (VPN)",
                  "desc": "Tunneling cifrato, protocolli IPsec e OpenVPN, protezione delle comunicazioni remote."
                },
                {
                  "title": "Sicurezza Wi-Fi",
                  "desc": "Protocolli WPA2 e WPA3, crittografia radio, rischi degli hotspot pubblici e attacchi Evil Twin."
                }
              ]
            },
            {
              "title": "Capitolo 5 — Autenticazione e Password",
              "topics": [
                {
                  "title": "Password Sicure ed Entropia",
                  "desc": "Criteri di robustezza, entropia, attacchi brute-force, dizionario e rainbow tables."
                },
                {
                  "title": "Autenticazione a Più Fattori (MFA / 2FA)",
                  "desc": "Fattori di autenticazione: conoscenza, possesso, inerenza. Codici OTP e token hardware."
                },
                {
                  "title": "Passkey e Standard FIDO2",
                  "desc": "Autenticazione biometrica e crittografia passwordless resistente al phishing."
                },
                {
                  "title": "Password Manager",
                  "desc": "Gestione centralizzata e cifrata delle credenziali, generazione di chiavi casuali uniche."
                }
              ]
            },
            {
              "title": "Capitolo 6 — Privacy, Normative e Buone Pratiche",
              "topics": [
                {
                  "title": "GDPR e Protezione dei Dati Personali",
                  "desc": "Principi fondamentali del regolamento europeo: privacy by design, consenso e diritti degli utenti."
                },
                {
                  "title": "Strategia di Backup 3-2-1",
                  "desc": "Tre copie, due supporti diversi, una copia off-site o cloud per il disaster recovery."
                },
                {
                  "title": "Hacking Etico e Penetration Testing",
                  "desc": "Figure hacker (White Hat, Black Hat), test di penetrazione e divulgazione responsabile delle falle."
                },
                {
                  "title": "Igiene Digitale Quotidiana",
                  "desc": "Aggiornamenti continui, verifica dei link, gestione dei permessi delle app e backup periodici."
                }
              ]
            }
          ]
        },
        {
          "id": "bozze-vettori",
          "title": "I Vettori (Fisica)",
          "icon": "📐",
          "desc": "Lezione interattiva sui vettori nel piano cartesiano, componenti e somma grafica.",
          "chapters": [
            {
              "title": "I Vettori nel Piano",
              "topics": [
                {
                  "title": "Lezione Interattiva — I Vettori nel Piano (1h)",
                  "desc": "Piano cartesiano animato stile 3Blue1Brown: cos'è un vettore, componenti, somma punta-coda, parallelogramma, differenza, moltiplicazione per scalare e quiz finale.",
                  "url": "/fisica/giordano-bruno/vettori.html"
                }
              ]
            }
          ]
        },
        {
          "id": "bozze-fisica-prime-gb",
          "title": "Fisica 1° Classi (Bozze GB)",
          "icon": "🧪",
          "desc": "Materiali precedenti delle classi prime ISS Giordano Bruno spostati in bozza (sicurezza, pendolo, misure indirette, Excel).",
          "chapters": [
            {
              "title": "🛡️ 00. Sicurezza (D.Lgs. 81/08) & Metrologia Base",
              "topics": [
                {
                  "title": "Lezione Interattiva LIM: Sicurezza D.Lgs. 81/08 & Metrologia Base (1h)",
                  "desc": "Presentazione animata per LIM con design Argon: diritti e doveri (Art. 20), fungo rosso interattivo, VIM, le 7 unità SI 2019, convertitore scientifico e simulatore bilancia.",
                  "url": "/fisica/giordano-bruno/sicurezza-metrologia.html"
                }
              ]
            },
            {
              "title": "📏 01. Misure Lineari: Metro, Calibro, Micrometro",
              "topics": [
                {
                  "title": "Lezione Interattiva LIM: Metro, Calibro e Micrometro (1h)",
                  "desc": "Presentazione animata per LIM: confronto metrologico, simulatore interattivo del calibro con nonio ventesimale (0.05 mm), simulatore del micrometro Palmer (0.01 mm), calcolo errore percentuale e sfida finale a quiz.",
                  "url": "/fisica/giordano-bruno/misure-lineari.html"
                }
              ]
            },
            {
              "title": "⏱️ 02. Misure Ripetute e Statistica degli Errori (Pendolo)",
              "topics": [
                {
                  "title": "Lezione Interattiva LIM: Statistica degli Errori & Pendolo Semplice (Slide Deck)",
                  "desc": "Presentazione animata per LIM: tempo di reazione umano (test riflessi live in ms), formule statistiche (media e semidispersione), trucco delle 10 oscillazioni, simulatore live del pendolo armonico, isocronismo di Galileo e sfida finale.",
                  "url": "/fisica/giordano-bruno/statistica-pendolo.html"
                },
                {
                  "title": "Protocollo Sperimentale & Generatore Relazione 2 (Voto 2)",
                  "desc": "Metodologia sperimentale completa: 12 misure con scarto max/min, tabelle m1/m2, verifica isocronismo e compilatore guidato con export PDF.",
                  "url": "/fisica/giordano-bruno/relazione-laboratorio.html"
                }
              ]
            },
            {
              "title": "📦 03. Misure Indirette e Propagazione: Aree e Volumi (Relazione 3 - Voto 3)",
              "topics": [
                {
                  "title": "Lezione Interattiva LIM (SC 1.1.4): Propagazione Errori su Aree e Volumi",
                  "desc": "Slide animate per LIM 100vh: misure dirette vs indirette, analogia dei vagoni sfocati, la cornice fantasma dell'area, volume del parallelepipedo e cilindro (doppio peso del raggio), conversione mm³ in m³ e laboratorio 3D live.",
                  "url": "/fisica/giordano-bruno/misure-indirette-propagazione.html"
                },
                {
                  "title": "Laboratorio Digitale LIM (SC 1.3.5): Trattamento Dati con Excel & Fogli",
                  "desc": "Slide animate per LIM 100vh: la catena di montaggio di Excel, l'incantesimo dell'uguale '=', formule statistiche e di propagazione, autofill magico col quadratino verde, simulatore foglio interattivo con visione a Raggi X e guida tabella Relazione 3.",
                  "url": "/fisica/giordano-bruno/excel-laboratorio-fisica.html"
                },
                {
                  "title": "Compilatore Relazione 3 in Aula & Scheda Stampabile (Voto 3)",
                  "desc": "Modulo pratico per la prova valutata in aula (50 min): acquisizione quote al calibro, calcolo volume e propagazione per parallelepipedo e cilindro, analisi critica, rubrica docente e download automatico del PDF ufficiale.",
                  "url": "/fisica/giordano-bruno/relazione-misure-indirette.html"
                }
              ]
            }
          ]
        },
        {
          "id": "bozze-fisica-seconde-gb",
          "title": "Fisica 2° Classi (Bozze GB)",
          "icon": "📐",
          "desc": "Materiali precedenti delle classi seconde ISS Giordano Bruno spostati in bozza (sicurezza elettrica, dilatazione, calorimetria).",
          "chapters": [
            {
              "title": "🛡️ 00. Sicurezza Elettrica (CEI 64-8/SELV) & Rischio Termico",
              "topics": [
                {
                  "title": "Lezione Interattiva LIM: Sicurezza Elettrica e Rischio Termico (Accoglienza 2°)",
                  "desc": "Presentazione animata 100vh per LIM: norma CEI 64-8 e regime SELV (V < 24 V), simulatore scossa elettrica, corto circuito ed effetto Joule, uso corretto del multimetro (evitare la bruciatura del fusibile), calore latente del vapore a 100°C e i 4 comandamenti.",
                  "url": "/fisica/giordano-bruno/sicurezza-elettrica-termica.html"
                }
              ]
            },
            {
              "title": "🔥 01. Dilatazione Termica Lineare con Comparatore",
              "topics": [
                {
                  "title": "🚀 Lezione Interattiva LIM: Dilatazione Lineare & Comparatore",
                  "desc": "Presentazione animata 100vh per LIM: formula ΔL = λ·L₀·ΔT, simulatore del comparatore centesimale (0.01 mm), vapore, dilatazione di alluminio, rame e ferro, calcolo di λ e sfida finale a squadre.",
                  "url": "/fisica/giordano-bruno/dilatazione-termica.html"
                }
              ]
            },
            {
              "title": "🧪 02. Calorimetria delle Mescolanze e Calore Specifico",
              "topics": [
                {
                  "title": "🌡️ Lezione Interattiva LIM: Calore Specifico & Calorimetro delle Miscele",
                  "desc": "Presentazione animata 100vh per LIM: calore vs temperatura, calore specifico dell'acqua (4186 J/(kg·K)) vs metalli, simulatore live del calorimetro delle miscele (equivalente in acqua me = 15 g), bilancio termico Qced = Qass, identificazione automatica del metallo e sfida LIM.",
                  "url": "/fisica/giordano-bruno/calorimetria-calore-specifico.html"
                },
                {
                  "title": "📄 Relazione 2 Compilabile in Aula (PDF & Scheda A4)",
                  "desc": "Web App compilabile da smartphone/PC o stampabile su foglio A4 per la consegna entro fine ora: raccolta dati sperimentali (m₁, T₁, m₂, T₂, Te), calcolo guidato di cx, identificazione del metallo, 3 quesiti concettuali e griglia di valutazione docente ITP.",
                  "url": "/fisica/giordano-bruno/relazione-calorimetria.html"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
