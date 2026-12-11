/* ==========================================================================
   [LLM01] Corso Completo "Da Zero a 30L" — 60 Slide (Libro di Quinta Superiore)
   ========================================================================== */

(() => {
  "use strict";

  const SLIDES = [
    // ========================================================================
    // CAP. 1 — LE BASI DI MATEMATICA & INFORMATICA PER L'IA (SLIDE 1–8)
    // ========================================================================
    {
      chapter: "Cap. 1 · Basi da Zero",
      title: "[LLM01] Da Zero a 30L — Edizione Libro di Quinta Superiore",
      lead: "60 slide spiegate passo dopo passo, senza dare nulla per scontato: dalla matematica di base fino a ogni esperimento del tuo progetto d'esame.",
      hero: true,
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Cosa troverai in queste 60 slide</h3>
            <ul class="slide-list">
              <li><strong>Cap. 1–3 (Slide 1–24):</strong> Vettori, derivate, Gradient Descent, Feature Scaling, Metriche e Accuracy Paradox.</li>
              <li><strong>Cap. 4–5 (Slide 25–38):</strong> Reti Neurali, Backprop, Token, Embedding, Attention, Encoder vs Decoder.</li>
              <li><strong>Cap. 6–8 (Slide 39–60):</strong> Tutto il progetto <code>[LLM01]</code>, grafico per grafico, numero per numero.</li>
            </ul>
          </div>
          <div class="card-box dark">
            <h3>Come studiare al meglio</h3>
            <p>Ogni concetto difficile ha un box <strong>Analogia</strong> ("Immagina così") e un box <strong>Esempio svolto coi numeri</strong>.</p>
            <p>Comandi: <code>&larr;</code>/<code>&rarr;</code> o <code>Spazio</code> per scorrere, <code>O</code> per l'Indice, <code>N</code> per le Note Tutor, <code>F</code> Schermo Intero.</p>
          </div>
        </div>`,
      tutorNote: "Prenditi il tuo tempo sui Capitoli 1–5: quando li avrai capiti come un libro di quinta superiore, il progetto [LLM01] ti sembrerà semplicissimo.",
    },
    {
      chapter: "Cap. 1 · Basi da Zero",
      title: "Mappa del Viaggio: gli 8 Capitoli",
      lead: "Prima di partire, guardiamo dall'alto tutto il percorso che faremo insieme.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Prima Metà: Le Fondamenta</h3>
            <ul class="slide-list">
              <li><strong>Cap. 1 (1–8):</strong> Basi matematiche (vettori, medie, derivate, logaritmi).</li>
              <li><strong>Cap. 2 (9–17):</strong> Machine Learning (Model + Loss + Optimizer, Gradient Descent, Softmax).</li>
              <li><strong>Cap. 3 (18–24):</strong> Overfitting, Anti-Leakage, Confusion Matrix, Macro-F1 e ROC-AUC.</li>
              <li><strong>Cap. 4 (25–30):</strong> Deep Learning (Neuroni, Backprop, AdamW, Early Stopping, bf16).</li>
            </ul>
          </div>
          <div class="card-box">
            <h3>Seconda Metà: Transformer & Progetto</h3>
            <ul class="slide-list">
              <li><strong>Cap. 5 (31–38):</strong> Transformer & LLM (Token, Embedding, Q/K/V Attention, Encoder vs Decoder).</li>
              <li><strong>Cap. 6 (39–47):</strong> Progetto <code>[LLM01]</code>: Dataset, TF-IDF, Log-Prob, Over-Prompting & Retrieval.</li>
              <li><strong>Cap. 7 (48–53):</strong> Transfer Learning: DistilRoBERTa vs QLoRA 4-bit, Curve e Sweep LR.</li>
              <li><strong>Cap. 8 (54–60):</strong> Error Analysis, Decisioni, Trabocchetti e Riepilogo Orale.</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Puoi saltare in qualsiasi capitolo in ogni momento premendo il tasto O sulla tastiera.",
    },
    {
      chapter: "Cap. 1 · Basi da Zero",
      title: "Programmazione Classica vs. Machine Learning",
      lead: "Da studente di informatica scrivi funzioni con if/else. Perché per capire le emozioni nei tweet non funziona?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Programmazione Classica</h3>
            <div class="formula-box">Dati + Regole (scritte da te) &rarr; Risposte</div>
            <p>Se scrivi <code>if "felice" in testo: return "joy"</code>, appena qualcuno scrive <em>"non vedo l'ora che finisca"</em> o usa sarcasmo, la tua regola sbaglia. Il linguaggio umano ha troppe sfumature.</p>
          </div>
          <div class="card-box dark">
            <h3>Machine Learning</h3>
            <div class="formula-box">Dati + Risposte (esempi) &rarr; Regole (pesi)</div>
            <p>Mostriamo al PC 15.953 tweet già etichettati da esseri umani e gli facciamo trovare automaticamente una formula matematica che associa le parole all'emozione giusta.</p>
          </div>
        </div>
        <div class="analogy-box">
          <strong>Immagina così:</strong> imparare ad andare in bicicletta non si fa leggendo un elenco di <code>if (inclinazione &gt; 5&deg;) gira_manubrio()</code>, ma provando e correggendo gli errori!
        </div>`,
      tutorNote: "Questa è la base assoluta: nel ML non programmiamo la soluzione, programmiamo il meccanismo con cui il computer impara la soluzione dai dati.",
    },
    {
      chapter: "Cap. 1 · Basi da Zero",
      title: "Cos'è un Dataset: Righe, Feature ed Etichette",
      lead: "Prima di dare i dati a un algoritmo, dobbiamo capire come sono organizzati in memoria.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Come una tabella Excel</h3>
            <ul class="slide-list">
              <li><strong>Riga (Esempio / Campione):</strong> un singolo oggetto da valutare (es. un tweet).</li>
              <li><strong>Colonna di Input (Feature <code>x</code>):</strong> le caratteristiche numeriche che descrivono quell'esempio.</li>
              <li><strong>Etichetta (Target <code>y</code>):</strong> la risposta corretta che vogliamo imparare a predire.</li>
            </ul>
          </div>
          <div class="example-box">
            <strong>Esempio concreto (3 righe):</strong>
            <table class="deck-table" style="margin-top:0.5rem">
              <thead><tr><th>ID</th><th>Parola "happy" (x1)</th><th>Parola "cry" (x2)</th><th>Emozione (y)</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>2 volte</td><td>0 volte</td><td><strong>joy</strong></td></tr>
                <tr><td>2</td><td>0 volte</td><td>3 volte</td><td><strong>sadness</strong></td></tr>
                <tr><td>3</td><td>1 volta</td><td>0 volte</td><td><strong>love</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>`,
      tutorNote: "Quando senti dire 'd=384 feature' significa semplicemente che ogni frase è descritta da una riga di 384 numeri.",
    },
    {
      chapter: "Cap. 1 · Basi da Zero",
      title: "Vettori e Prodotto Scalare (Svolto coi Numeri)",
      lead: "Tutta l'Intelligenza Artificiale si riduce a liste di numeri (vettori) moltiplicate tra loro.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Cos'è un Vettore?</h3>
            <p>È semplicemente un array ordinato di numeri: <code>x = [x_1, x_2]</code>. In geometria è una freccia che parte dall'origine.</p>
            <h3>Cos'è il Prodotto Scalare (Dot Product)?</h3>
            <p>Prendi due vettori lunghi uguali, moltiplichi gli elementi nella stessa posizione e sommi tutto. Restituisce <strong>un solo numero</strong>!</p>
            <div class="formula-box">w &middot; x = w_1&middot;x_1 + w_2&middot;x_2</div>
          </div>
          <div class="example-box">
            <strong>Esempio svolto:</strong><br>
            Supponiamo che il tweet abbia <code>x = [2, 3]</code> (2 parole positive, 3 punti esclamativi) e i pesi di "Gioia" siano <code>w = [4, 1]</code>.<br><br>
            <code>w &middot; x = (4 &times; 2) + (1 &times; 3) = 8 + 3 = 11</code>.<br><br>
            Se i pesi e le feature puntano nella stessa direzione, il prodotto scalare è <strong>grande e positivo</strong>!
          </div>
        </div>`,
      tutorNote: "Il prodotto scalare è il mattone numero 1 dell'IA: lo ritroverai nei modelli lineari, nei neuroni delle reti neurali e perfino nella Self-Attention dei Transformer!",
    },
    {
      chapter: "Cap. 1 · Basi da Zero",
      title: "Media, Deviazione Standard e Standardizzazione",
      lead: "Come mettiamo sullo stesso piano numeri molto grandi (es. 1500) e numeri molto piccoli (es. 0.5)?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Due misure fondamentali</h3>
            <ul class="slide-list">
              <li><strong>Media (&mu;):</strong> il centro dei dati (somma diviso quanti sono).</li>
              <li><strong>Deviazione Standard (&sigma;):</strong> quanto i dati sono sparpagliati attorno alla media.</li>
            </ul>
            <div class="formula-box">Standardizzazione (Z-score): z = (x - &mu;) / &sigma;</div>
            <p>Dopo la trasformazione, la nuova media è sempre <code>0</code> e la nuova deviazione standard è <code>1</code>!</p>
          </div>
          <div class="example-box">
            <strong>Esempio svolto su [10, 20, 30]:</strong><br>
            1. Media: <code>&mu; = (10 + 20 + 30) / 3 = 20</code>.<br>
            2. Deviazione standard: <code>&sigma; &approx; 8.16</code>.<br>
            3. Trasformo <code>x = 30</code>:<br>
            <code>z = (30 - 20) / 8.16 = +1.22</code>.<br>
            Trasformo <code>x = 10</code>: <code>z = -1.22</code>.<br>
            Ora tutte le colonne vivono nella stessa scala!
          </div>
        </div>`,
      tutorNote: "Questo è esattamente ciò che fa StandardScaler in scikit-learn prima del Gradient Descent!",
    },
    {
      chapter: "Cap. 1 · Basi da Zero",
      title: "Cos'è una Derivata e Cos'è un Gradiente?",
      lead: "In quinta superiore si studia la derivata come pendenza della retta tangente. Nell'IA è la nostra bussola.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Derivata (1 variabile)</h3>
            <p>Se hai una funzione <code>f(x)</code> (es. una parabola), la derivata <code>f'(x)</code> ti dice <strong>quanto è ripida la salita</strong> in quel punto e da che parte sale.</p>
            <div class="formula-box">f(x) = x^2  &rArr;  f'(x) = 2x</div>
          </div>
          <div class="example-box">
            <strong>Esempio svolto a x = 3:</strong><br>
            <code>f'(3) = 2 &times; 3 = +6</code> (positivo &rarr; salendo verso destra!).<br>
            Quindi per scendere verso il minimo (<code>x = 0</code>), devo andare dalla parte <strong>opposta</strong> (cioè sottrarre!).<br><br>
            <strong>Gradiente (&nabla;J):</strong> è semplicemente il vettore che raccoglie tutte le derivate quando hai più pesi <code>w_1, w_2, ...</code> invece di una sola <code>x</code>!
          </div>
        </div>`,
      tutorNote: "Tutto qui: la derivata indica la salita, quindi il segno MENO (- gradiente) indica la discesa verso l'errore più basso.",
    },
    {
      chapter: "Cap. 1 · Basi da Zero",
      title: "Esponenziale, Logaritmo e Probabilità",
      lead: "Tre strumenti che compaiono in ogni formula moderna (Softmax, Cross-Entropy, Log-Probabilità).",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>Esponenziale (e^x)</h3>
            <p>Numero di Eulero <code>e &approx; 2.718</code>. Caratteristica magica: <code>e^x</code> è <strong>sempre positivo</strong> anche se <code>x</code> è negativo (<code>e^-2 = 0.135 &gt; 0</code>)!</p>
          </div>
          <div class="card-box">
            <h3>Logaritmo naturale (log x)</h3>
            <p>È l'inverso di <code>e^x</code>. Trasforma moltiplicazioni di probabilità minuscole (es. <code>0.001 &times; 0.002</code>) in somme comode da gestire senza underflow!</p>
          </div>
          <div class="card-box dark">
            <h3>Distribuzione di Probabilità</h3>
            <p>Un elenco di numeri <code>p_1, ..., p_K</code> dove ogni numero è tra <code>0</code> e <code>1</code> e la somma totale fa esattamente <strong>1.0 (100%)</strong>.</p>
          </div>
        </div>`,
      tutorNote: "Ecco perché la Softmax usa e^x: perché trasforma punteggi anche negativi in numeri positivi, e poi dividendo per la somma li fa sommare esattamente a 1.",
    },

    // ========================================================================
    // CAP. 2 — MACHINE LEARNING PASSO-PASSO (SLIDE 9–17)
    // ========================================================================
    {
      chapter: "Cap. 2 · Machine Learning",
      title: "I 3 Paradigmi del Machine Learning",
      lead: "Come impara una macchina a seconda di che tipo di dati abbiamo a disposizione.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>1. Supervised Learning</h3>
            <p>Hai un "maestro" (le etichette). Es. 15.953 tweet dove un umano ha già scritto l'emozione corretta. Il nostro progetto è Supervised!</p>
          </div>
          <div class="card-box">
            <h3>2. Unsupervised Learning</h3>
            <p>Nessuna etichetta. Il PC raggruppa dati simili da solo (es. raggruppare clienti con acquisti simili con K-Means).</p>
          </div>
          <div class="card-box">
            <h3>3. Reinforcement Learning</h3>
            <p>Nessuna etichetta fissa, ma prove ed errori con premi/punizioni (es. un'IA che impara a giocare a scacchi o un robot che cammina).</p>
          </div>
        </div>`,
      tutorNote: "Ricorda: il Supervised Learning è quello più usato in azienda per classificazione e previsioni.",
    },
    {
      chapter: "Cap. 2 · Machine Learning",
      title: "La Ricetta Universale: Model + Loss + Optimizer",
      lead: "Qualunque algoritmo di ML/DL si costruisce assemblando sempre questi tre mattoni.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>1. Model (Il Cervello)</h3>
            <p>La funzione matematica con parametri regolabili (es. retta <code>w^T x + b</code> oppure una rete neurale).</p>
          </div>
          <div class="card-box">
            <h3>2. Loss (Il Giudice)</h3>
            <p>Un numero che misura quanto il modello sta sbagliando. Più è alto, peggio sta andando. Obiettivo: <strong>portarlo vicino a 0</strong>.</p>
          </div>
          <div class="card-box dark">
            <h3>3. Optimizer (L'Allenatore)</h3>
            <p>L'algoritmo che guarda la Loss e modifica i pesi del Model per ridurre l'errore (es. Gradient Descent o AdamW).</p>
          </div>
        </div>`,
      tutorNote: "Se all'orale vai in confusione su un modello, parti da questa triade: Model, Loss, Optimizer. Rimette subito ordine al discorso.",
    },
    {
      chapter: "Cap. 2 · Machine Learning",
      title: "Modello Lineare e Loss MSE (Svolto coi Numeri)",
      lead: "Vediamo come il modello fa una previsione e come il Giudice (MSE) calcola l'errore.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Formula del Modello & della Loss</h3>
            <div class="formula-box">Predizione: y_hat = w&middot;x + b</div>
            <div class="formula-box">MSE Loss: J = (1 / 2n) &sum; (y_hat_i - y_i)^2</div>
            <p>Eleviamo al quadrato così gli errori positivi e negativi non si cancellano e gli errori grandi pesano di più. Il <code>1/2</code> semplifica la derivata!</p>
          </div>
          <div class="example-box">
            <strong>Esempio svolto con w = 2, b = 0:</strong><br>
            Punto 1: <code>x=1</code>, vero <code>y=3</code> &rarr; <code>y_hat = 2&times;1 = 2</code>, errore <code>(2-3)^2 = 1</code>.<br>
            Punto 2: <code>x=2</code>, vero <code>y=4</code> &rarr; <code>y_hat = 2&times;2 = 4</code>, errore <code>(4-4)^2 = 0</code>.<br>
            <code>MSE = (1 + 0) / (2 &times; 2) = 0.25</code>.
          </div>
        </div>`,
      tutorNote: "Tutto il training consiste nel trovare w e b che rendono quel 0.25 il più piccolo possibile.",
    },
    {
      chapter: "Cap. 2 · Machine Learning",
      title: "Gradient Descent Svolto Mano per Mano",
      lead: "Facciamo finta di essere il computer ed eseguiamo un passo reale di aggiornamento dei pesi.",
      html: `
        <div class="grid-2">
          <div class="example-box">
            <strong>Esercizio reale:</strong><br>
            Supponiamo <code>J(w) = (w - 5)^2</code>. Chiaramente il minimo è a <code>w = 5</code> (dove <code>J=0</code>).<br>
            Partiamo da un peso sbagliato <code>w = 1</code> e scegliamo Learning Rate <code>&alpha; = 0.1</code>.<br><br>
            1. Calcolo la derivata: <code>J'(w) = 2(w - 5)</code>.<br>
            2. A <code>w = 1</code>: <code>J'(1) = 2(1 - 5) = -8</code>.<br>
            3. Aggiorno: <code>w_new = 1 - 0.1 &times; (-8) = 1 + 0.8 = 1.8</code>!
          </div>
          <div class="card-box dark">
            <h3>Guarda cos'è successo!</h3>
            <p>Eravamo a <code>w = 1</code> e dovevamo arrivare a <code>5</code>. La regola <code>w &larr; w - &alpha;&nabla;J</code> ci ha spostati automaticamente a <code>1.8</code>, più vicini al 5!</p>
            <p>Al passo dopo arriveremo a <code>2.44</code>, poi <code>2.95</code>, fino a convergere a <code>5.00</code>.</p>
          </div>
        </div>`,
      tutorNote: "Se capisci questo singolo conto numerico (1 -> 1.8 -> 2.44 -> 5), hai capito il cuore dell'addestramento di qualsiasi IA al mondo.",
    },
    {
      chapter: "Cap. 2 · Machine Learning",
      title: "Cos'è il Learning Rate (&alpha;)? Troppo Basso vs Troppo Alto",
      lead: "È il singolo iperparametro più importante di tutto il Deep Learning.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>&alpha; troppo piccolo (es. 5e-6)</h3>
            <p>Passi microscopici. Dopo 10 epoche sei ancora lontano dal minimo (<strong>Underfitting</strong>). Nel nostro progetto: F1 ferma a <code>0.164</code>.</p>
          </div>
          <div class="card-box dark">
            <h3>&alpha; giusto (es. 3e-5)</h3>
            <p>Passi ben proporzionati: la Loss scende liscia e si ferma sul fondo della valle. Nel progetto: stabile a <code>0.633</code>.</p>
          </div>
          <div class="card-box">
            <h3>&alpha; troppo grande (es. 5e-4)</h3>
            <p>Fai balzi giganteschi, scavalchi il minimo e rimbalzi sempre più in alto (<strong>Divergenza / Collasso</strong>). Nel progetto: F1 crolla a <code>0.086</code>!</p>
          </div>
        </div>`,
      tutorNote: "Nell'esempio precedente con J(w)=(w-5)^2, se scegliessi alpha=1.5 da w=1 salteresti a w=1 - 1.5*(-8) = 13, poi -11, poi +37: esplode all'infinito!",
    },
    {
      chapter: "Cap. 2 · Machine Learning",
      title: "Feature Scaling: Valle Stretta vs Cratere Rotondo",
      lead: "Perché il Gradient Descent impazzisce se non normalizziamo le colonne prima di iniziare?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Senza Feature Scaling</h3>
            <p>Se <code>x_1</code> vale <code>0.001</code> e <code>x_2</code> vale <code>1.5</code>, la Loss forma una <strong>gola strettissima e ripidissima</strong>. Qualsiasi Learning Rate abbastanza grande per muoversi lungo <code>x_1</code> fa esplodere <code>x_2</code>!</p>
          </div>
          <div class="card-box dark">
            <h3>Con StandardScaler</h3>
            <p>Riportando tutte le feature a media 0 e deviazione standard 1, la valle diventa un <strong>cratere perfettamente rotondo</strong>: ogni passo punta dritto verso il centro!</p>
          </div>
        </div>
        <div class="analogy-box">
          <strong>Domanda annunciata da Pivi (Lez. 2 Dic, 01:12:38):</strong> <em>"Ve lo chiedo all'orale: vedrete un'oscillazione quando le feature non sono scalate, mentre scende quasi dritto quando sono scalate."</em>
        </div>`,
      tutorNote: "Questa slide risponde esattamente alla domanda che Pivi ha preannunciato a lezione.",
    },
    {
      chapter: "Cap. 2 · Machine Learning",
      title: "Il Nostro Esperimento Reale: Rapporto di Scala 1497.1x",
      lead: "Abbiamo costruito l'esperimento controllato in Python proprio per verificare dal vivo la teoria di Pivi.",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Cosa mostra il grafico</h3>
              <ul class="slide-list">
                <li>Rapporto tra scala massima e minima delle feature: <strong>1497.1x</strong>.</li>
                <li><strong>Linee tratteggiate (Non Scalato):</strong> la Loss schizza fuori scala in 2 iterazioni (<code>F1 0.011–0.075</code>).</li>
                <li><strong>Linee continue (Standardizzato):</strong> scende liscia e raggiunge <code>F1 0.382–0.392</code>.</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig1_feature_scaling_gd.png" alt="Confronto convergenza Gradient Descent con e senza feature scaling">
          </div>
        </div>`,
      tutorNote: "Ricorda il numero 1497.1x: dimostra a Pivi che hai implementato e misurato davvero il fenomeno.",
    },
    {
      chapter: "Cap. 2 · Machine Learning",
      title: "Dalla Regressione alla Classificazione: Sigmoide",
      lead: "La regressione prevede numeri qualsiasi (es. prezzi). Come prevediamo invece una classe SÌ/NO?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Il problema dello scalino</h3>
            <p>Se usassimo <code>if z &gt; 0 then 1 else 0</code>, la derivata sarebbe 0 ovunque e il Gradient Descent sarebbe cieco! Serve una curva morbida e derivabile: la <strong>Sigmoide</strong>.</p>
            <div class="formula-box">&sigma;(z) = 1 / (1 + e^-z)</div>
          </div>
          <div class="example-box">
            <strong>Proprietà chiave della Sigmoide:</strong><br>
            &bull; Se <code>z = 0</code> &rarr; <code>&sigma;(0) = 0.50</code> (50%)<br>
            &bull; Se <code>z = +5</code> &rarr; <code>&sigma;(5) = 0.993</code> (99.3%)<br>
            &bull; Se <code>z = -5</code> &rarr; <code>&sigma;(-5) = 0.007</code> (0.7%)<br>
            Schiaccia qualsiasi numero reale nell'intervallo <code>(0, 1)</code>: una probabilità!
          </div>
        </div>`,
      tutorNote: "Questa è la Logistic Regression: un modello lineare seguito dalla funzione sigmoide.",
    },
    {
      chapter: "Cap. 2 · Machine Learning",
      title: "Cross-Entropy & Softmax Multiclasse (Svolto coi Numeri)",
      lead: "Nel nostro progetto le classi sono 6 (non 2): usiamo la Softmax e la Cross-Entropy.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Softmax: da Logit a Percentuali</h3>
            <div class="formula-box">p_c = exp(z_c) / &sum;_j exp(z_j)</div>
            <p><strong>Cross-Entropy Loss:</strong> <code>L = -log(p_vera)</code>. Se la classe vera ha probabilità <code>0.99</code>, la Loss è <code>0.01</code>; se ha <code>0.01</code>, la Loss esplode a <code>4.6</code>!</p>
          </div>
          <div class="example-box">
            <strong>Esempio svolto su 3 classi [2, 1, 0]:</strong><br>
            1. Esponenziali: <code>e^2 = 7.39</code>, <code>e^1 = 2.72</code>, <code>e^0 = 1.00</code>.<br>
            2. Somma: <code>7.39 + 2.72 + 1.00 = 11.11</code>.<br>
            3. Probabilità:<br>
            &bull; Classe 1: <code>7.39 / 11.11 = 66.5%</code><br>
            &bull; Classe 2: <code>2.72 / 11.11 = 24.5%</code><br>
            &bull; Classe 3: <code>1.00 / 11.11 = 9.0%</code> (Somma = 100%!)
          </div>
        </div>`,
      tutorNote: "Ecco esattamente come sia DistilRoBERTa sia Qwen2.5-3B trasformano i loro punteggi grezzi in probabilità per le 6 emozioni.",
    },

    // ========================================================================
    // CAP. 3 — GENERALIZZAZIONE, ANTI-LEAKAGE & METRICHE (SLIDE 18–24)
    // ========================================================================
    {
      chapter: "Cap. 3 · Generalizzazione & Metriche",
      title: "Underfitting, Overfitting e Bias–Variance Trade-off",
      lead: "L'obiettivo dell'IA non è andare bene sugli esempi già visti, ma su quelli nuovi del mondo reale.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Underfitting (Alto Bias)</h3>
            <p>Modello troppo rigido: non riesce a catturare nemmeno gli esempi di training. Errore alto ovunque.</p>
            <h3>Overfitting (Alta Varianza)</h3>
            <p>Modello troppo potente rispetto ai dati: impara a memoria il training (errore 0%), ma crolla sui dati nuovi!</p>
          </div>
          <div class="analogy-box">
            <strong>Analogia dello studente:</strong><br>
            &bull; <strong>Underfitting:</strong> non apre libro &rarr; bocciato alle simulazioni e bocciato all'esame.<br>
            &bull; <strong>Overfitting:</strong> impara a memoria le risposte esatte delle 10 simulazioni senza capire la teoria &rarr; 100% sulle simulazioni, bocciato appena cambia una parola all'esame!
          </div>
        </div>`,
      tutorNote: "Con pochi dati (N=5 o N=10 per classe), il rischio principale delle reti grandi è proprio l'overfitting.",
    },
    {
      chapter: "Cap. 3 · Generalizzazione & Metriche",
      title: "Train / Validation / Test Set & Data Leakage",
      lead: "Come simuliamo un esame onesto mentre sviluppiamo il nostro modello?",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>Train Set (15.953)</h3>
            <p>Il libro di testo su cui il modello studia e aggiorna i pesi.</p>
          </div>
          <div class="card-box">
            <h3>Validation Set (1.995)</h3>
            <p>Le simulazioni d'esame: ci servono per scegliere il Learning Rate migliore e decidere quando fermarci.</p>
          </div>
          <div class="card-box dark">
            <h3>Test Set (2.000)</h3>
            <p>L'esame ufficiale finale: <strong>chiuso in cassaforte</strong> fino alla valutazione finale, mai usato per fare scelte!</p>
          </div>
        </div>
        <div class="takeaway-bar">
          <strong>Cos'è il Data Leakage?</strong> È quando una qualunque informazione del Test entra nel Train o nel preprocessing (es. tweet duplicati in entrambi o <code>StandardScaler</code> fittato su tutto il dataset). Noi abbiamo verificato <strong>zero overlap</strong>!
        </div>`,
      tutorNote: "Pivi e Gurioli controllano sempre che Validation e Test non vengano mai mescolati.",
    },
    {
      chapter: "Cap. 3 · Generalizzazione & Metriche",
      title: "La Confusion Matrix Spiegata su 100 Casi",
      lead: "Prima di calcolare qualunque numero, guardiamo in faccia gli errori del classificatore.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>I 4 quadranti (es. classe "Surprise")</h3>
            <ul class="slide-list">
              <li><strong>TP (True Positive):</strong> era Surprise, ho detto Surprise. (Bene!)</li>
              <li><strong>TN (True Negative):</strong> non era Surprise, ho detto Non Surprise. (Bene!)</li>
              <li><strong>FP (False Positive):</strong> falso allarme! Non era Surprise, ma ho detto Surprise.</li>
              <li><strong>FN (False Negative):</strong> mancato! Era Surprise, ma l'ho perso.</li>
            </ul>
          </div>
          <div class="example-box">
            <strong>Esempio su 100 tweet (10 Surprise reali, 90 Altri):</strong>
            <table class="deck-table" style="margin-top:0.5rem">
              <thead><tr><th></th><th>Predetto SÌ</th><th>Predetto NO</th></tr></thead>
              <tbody>
                <tr><td><strong>Vero SÌ (10)</strong></td><td>TP = <strong>8</strong></td><td>FN = <strong>2</strong></td></tr>
                <tr><td><strong>Vero NO (90)</strong></td><td>FP = <strong>4</strong></td><td>TN = <strong>86</strong></td></tr>
              </tbody>
            </table>
            <p style="margin-top:0.5rem">Accuracy = (8+86)/100 = <strong>94%</strong>.</p>
          </div>
        </div>`,
      tutorNote: "Ogni riga della matrice rappresenta la verità reale; ogni colonna rappresenta ciò che ha predetto il modello.",
    },
    {
      chapter: "Cap. 3 · Generalizzazione & Metriche",
      title: "Precision, Recall e F1-Score (Svolti sui 100 Casi)",
      lead: "Calcoliamo passo-passo le tre metriche fondamentali sulla tabella della slide precedente.",
      html: `
        <div class="grid-2">
          <div class="example-box">
            <strong>Conti sugli stessi numeri (TP=8, FP=4, FN=2):</strong><br><br>
            1. <strong>Precision</strong> (affidabilità quando dico SÌ):<br>
            <code>TP / (TP + FP) = 8 / (8 + 4) = 8 / 12 = 66.7%</code><br><br>
            2. <strong>Recall</strong> (quanti veri SÌ ho catturato):<br>
            <code>TP / (TP + FN) = 8 / (8 + 2) = 8 / 10 = 80.0%</code><br><br>
            3. <strong>F1-Score</strong> (media armonica tra Precision e Recall):<br>
            <code>2 &times; P &times; R / (P + R) = 2 &times; 0.667 &times; 0.80 / 1.467 = 72.7%</code>
          </div>
          <div class="card-box dark">
            <h3>Perché media armonica e non normale?</h3>
            <p>Se un modello ha Precision 100% ma Recall 1%, la media normale direbbe 50.5% (troppo generosa!). La media armonica crolla a <strong>1.98%</strong>: costringe il modello a essere bravo su <em>entrambe</em>!</p>
          </div>
        </div>`,
      tutorNote: "Questa è una domanda classica: la F1 punisce severamente gli sbilanciamenti tra Precision e Recall.",
    },
    {
      chapter: "Cap. 3 · Generalizzazione & Metriche",
      title: "Accuracy Paradox & Macro-F1 (Requisito Obbligatorio!)",
      lead: "Ecco perché guardare solo l'Accuracy su dataset sbilanciati ti fa bocciare all'esame.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Il Paradosso</h3>
            <p>Su <code>dair-ai/emotion</code>, <code>joy</code> e <code>sadness</code> sono oltre il 60% dei dati, mentre <code>surprise</code> è solo il <strong>3.3%</strong>.</p>
            <p>Un modello finto che risponde sempre <code>joy</code> azzecca il <strong>34.7%</strong> dei tweet (Accuracy 0.347), ma fa <code>0.00</code> su tutte le altre 5 emozioni!</p>
          </div>
          <div class="card-box dark">
            <h3>La Soluzione: Macro-F1</h3>
            <div class="formula-box">Macro-F1 = (F1_1 + F1_2 + ... + F1_6) / 6</div>
            <p>Dando lo stesso identico peso (1/6) anche a <code>surprise</code>, il Dummy crolla da <code>0.347</code> Accuracy a <strong><code>0.086</code> Macro-F1</strong>!</p>
          </div>
        </div>`,
      tutorNote: "Pivi nella lezione del 2 dicembre (01:26:12) ha detto testualmente che guardare solo l'Accuracy è 'sbagliatissimo'.",
    },
    {
      chapter: "Cap. 3 · Generalizzazione & Metriche",
      title: "Curva ROC e AUC Spiegate da Zero",
      lead: "Come valutiamo se un modello dà probabilità ben separate, indipendentemente dalla soglia scelta?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Cos'è la Curva ROC?</h3>
            <p>Invece di fissare la soglia a <code>0.50</code>, la facciamo scorrere da <code>0.0</code> a <code>1.0</code>. Per ogni soglia disegniamo un punto con:</p>
            <ul class="slide-list">
              <li>Asse Y: <strong>TPR (Recall)</strong> — quanti positivi veri prendo.</li>
              <li>Asse X: <strong>FPR</strong> — quanti falsi allarmi faccio.</li>
            </ul>
          </div>
          <div class="card-box dark">
            <h3>Cos'è l'AUC (Area Under Curve)?</h3>
            <p>È l'area sotto quella curva (tra 0 e 1):</p>
            <ul class="slide-list">
              <li><code>AUC = 0.50</code> &rarr; diagonale casuale (monetina).</li>
              <li><code>AUC = 1.00</code> &rarr; rettangolo perfetto (angolo in alto a sinistra).</li>
            </ul>
            <p>Significato intuitivo: probabilità che il modello dia un punteggio più alto a un vero positivo rispetto a un vero negativo.</p>
          </div>
        </div>`,
      tutorNote: "Ricorda: la curva ROC richiede le probabilità continue in uscita dal modello, non solo l'etichetta finale!",
    },
    {
      chapter: "Cap. 3 · Generalizzazione & Metriche",
      title: "Come Estendiamo ROC-AUC a 6 Classi? (One-vs-Rest)",
      lead: "La curva ROC nasce per 2 classi (Sì/No). Con 6 emozioni come si calcola?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Strategia One-vs-Rest (OvR)</h3>
            <ol class="slide-list">
              <li>Prendiamo la classe <code>sadness</code> come "Positivo" e tutte le altre 5 insieme come "Negativo", e calcoliamo la sua AUC.</li>
              <li>Ripetiamo per <code>joy</code>, <code>love</code>, <code>anger</code>, <code>fear</code>, <code>surprise</code> (6 curve ROC).</li>
              <li>Facciamo la media aritmetica delle 6 AUC (<strong>Macro-Average OvR ROC-AUC</strong>).</li>
            </ol>
          </div>
          <div class="example-box">
            <strong>I nostri risultati reali nel progetto:</strong><br><br>
            &bull; Dummy: <code>0.500</code><br>
            &bull; Qwen2.5-3B Zero-Shot: <code>0.804</code><br>
            &bull; Qwen2.5-3B Retrieval-12: <code>0.901</code><br>
            &bull; DistilRoBERTa N=50: <code>0.927</code><br>
            &bull; DistilRoBERTa Full: <strong><code>0.997</code></strong>
          </div>
        </div>`,
      tutorNote: "Nel pannello (b) della Figura 4 mostriamo proprio le 6 curve One-vs-Rest individuali per Retrieval-12!",
    },

    // ========================================================================
    // CAP. 4 — DEEP LEARNING: RETI NEURALI DA ZERO (SLIDE 25–30)
    // ========================================================================
    {
      chapter: "Cap. 4 · Deep Learning",
      title: "Cos'è un Neurone Artificiale (Percettrone)?",
      lead: "Costruiamo una rete neurale partendo dal suo singolo mattone elementare.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>3 Operazioni Semplici</h3>
            <ol class="slide-list">
              <li>Riceve degli ingressi <code>x_1, x_2, ...</code></li>
              <li>Fa una somma pesata + bias: <code>z = w^T x + b</code>.</li>
              <li>Applica una funzione di attivazione <code>f(z)</code>.</li>
            </ol>
            <div class="formula-box">uscita = f(w_1 x_1 + w_2 x_2 + b)</div>
          </div>
          <div class="analogy-box">
            <strong>Immagina così:</strong> devi decidere se andare al mare (<code>uscita=1</code>). Guardi meteo (<code>x_1</code>, peso alto), temperatura (<code>x_2</code>, peso medio) e traffico (<code>x_3</code>, peso negativo). Se la somma supera la tua soglia, ci vai!
          </div>
        </div>`,
      tutorNote: "Un singolo neurone è identico a una Logistic Regression. La magia del Deep Learning nasce quando colleghiamo migliaia di neuroni in più strati.",
    },
    {
      chapter: "Cap. 4 · Deep Learning",
      title: "Attivazioni Non Lineari (ReLU) & Reti MLP",
      lead: "Perché non possiamo semplicemente impilare 10 strati lineari uno dopo l'altro?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Il trucco della Non-Linearità</h3>
            <p>In algebra, moltiplicare due matrici lineari dà un'altra matrice lineare: 100 strati senza attivazione varrebbero quanto 1 strato solo! Inserendo <strong>ReLU</strong> (o <strong>GELU</strong> nei Transformer), la rete può piegarsi e approssimare qualsiasi funzione complessa.</p>
            <div class="formula-box">ReLU(z) = max(0, z)</div>
          </div>
          <div class="example-box">
            <strong>Esempio:</strong><br>
            &bull; <code>ReLU(+3.5) = 3.5</code> (passa!)<br>
            &bull; <code>ReLU(-2.1) = 0</code> (neurone spento!)<br><br>
            In un <strong>MLP (Multi-Layer Perceptron)</strong> i primi strati riconoscono mattoni semplici e gli strati profondi combinano concetti complessi.
          </div>
        </div>`,
      tutorNote: "ReLU è così veloce e semplice (solo un max(0, z)) che ha permesso di addestrare reti molto profonde senza far sparire i gradienti.",
    },
    {
      chapter: "Cap. 4 · Deep Learning",
      title: "Forward Pass & Backpropagation (Svolto coi Numeri)",
      lead: "Come impara una rete a più strati? Prima prova (Forward), poi corregge all'indietro (Backward).",
      html: `
        <div class="grid-2">
          <div class="example-box">
            <strong>Mini-rete a 2 passi:</strong> <code>x=2</code> &rarr; <code>h = w_1 &middot; x</code> &rarr; <code>y = w_2 &middot; h</code>.<br>
            Pesi iniziali: <code>w_1 = 3</code>, <code>w_2 = 4</code>. Target vero: <code>20</code>.<br>
            1. <strong>Forward:</strong> <code>h = 3&times;2 = 6</code>, <code>y = 4&times;6 = 24</code>. Errore = <code>24 - 20 = +4</code>.<br>
            2. <strong>Backward (Chain Rule):</strong> quanto ha contribuito <code>w_1</code>? Moltiplico l'errore in uscita per <code>w_2</code> e per <code>x</code>: <code>4 &times; 4 &times; 2</code> &rarr; riduco sia <code>w_2</code> che <code>w_1</code>!
          </div>
          <div class="card-box dark">
            <h3>Perché è fondamentale?</h3>
            <p>Senza Backpropagation dovresti ricalcolare la rete milioni di volte (una per ogni peso!). Con la Chain Rule bastano <strong>un passaggio avanti e uno indietro</strong> per aggiornare tutti gli 82 milioni di pesi di DistilRoBERTa!</p>
          </div>
        </div>`,
      tutorNote: "In PyTorch tutta questa catena di derivate parziali è costruita automaticamente dal motore Autograd.",
    },
    {
      chapter: "Cap. 4 · Deep Learning",
      title: "Mini-Batch, Epoca e Optimizer AdamW",
      lead: "I tre termini che sentirai nominare in ogni progetto di Deep Learning.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>Mini-Batch</h3>
            <p>Invece di calcolare il gradiente su tutti i 15.953 tweet insieme, ne prendiamo un pacchetto alla volta (es. <strong>16</strong> o <strong>32</strong>): entra in GPU ed è molto più veloce.</p>
          </div>
          <div class="card-box">
            <h3>Epoca (Epoch)</h3>
            <p>Un giro completo in cui la rete ha visto una volta tutto il training set (tutti i mini-batch). Nel nostro progetto: max 10–15 epoche in few-shot.</p>
          </div>
          <div class="card-box dark">
            <h3>AdamW</h3>
            <p>Evoluzione intelligente del Gradient Descent: ricorda la direzione media (momentum) e adatta la velocità per ciascun peso, applicando un piccolo freno ai pesi enormi (weight decay).</p>
          </div>
        </div>`,
      tutorNote: "Se hai 300 esempi e batch_size = 16, quanti step ci sono in 1 epoca? 300 / 16 = circa 19 aggiornamenti dei pesi per epoca!",
    },
    {
      chapter: "Cap. 4 · Deep Learning",
      title: "Combattere l'Overfitting: Dropout, Cosine Schedule & Early Stopping",
      lead: "Quando hai solo 300 esempi e una rete da 82 milioni di pesi, la rete può memorizzare tutto in 3 epoche!",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>Dropout</h3>
            <p>Durante il training spegne casualmente il 10% dei neuroni a ogni passo: costringe la rete a non dipendere da un singolo percorso.</p>
          </div>
          <div class="card-box">
            <h3>Warmup + Cosine Decay</h3>
            <p>Il Learning Rate sale dolcemente all'inizio (warmup) e poi scende seguendo un coseno fino a 0 per stabilizzarsi nel minimo.</p>
          </div>
          <div class="card-box dark">
            <h3>Early Stopping</h3>
            <p>Monitoriamo la <strong>validation loss</strong> a ogni epoca: se smette di migliorare per <code>patience = 5</code> epoche, fermiamo tutto e teniamo i pesi migliori!</p>
          </div>
        </div>`,
      tutorNote: "Ricorda la regola d'oro: l'Early Stopping guarda la Validation Loss, MAI la Test Loss.",
    },
    {
      chapter: "Cap. 4 · Deep Learning",
      title: "GPU VRAM e Precisione bfloat16",
      lead: "Perché serve una scheda video con 12 GB di VRAM e cosa significa bfloat16?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Perché la GPU (RTX 4070 Ti)?</h3>
            <p>Una CPU ha 8–16 core potenti per logica sequenziale; una GPU ha migliaia di core piccoli che fanno <strong>migliaia di moltiplicazioni tra matrici in parallelo</strong>.</p>
          </div>
          <div class="card-box dark">
            <h3>FP32 vs FP16 vs bfloat16</h3>
            <ul class="slide-list">
              <li><strong>FP32 (32 bit):</strong> precisissimo, ma occupa troppa VRAM.</li>
              <li><strong>FP16 (16 bit):</strong> metà memoria, ma range ristretto (rischio overflow).</li>
              <li><strong>bfloat16 (16 bit):</strong> metà memoria, ma mantiene gli stessi 8 bit di esponente di FP32: <strong>veloce e stabile!</strong></li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Un modello da 3 miliardi di parametri in FP32 occupa 12 GB solo per stare in memoria (0 spazio per i dati!); in bf16 scende a 6 GB, e in 4-bit NF4 a ~1.8 GB!",
    },

    // ========================================================================
    // CAP. 5 — COME FUNZIONANO I TRANSFORMER E GLI LLM (SLIDE 31–38)
    // ========================================================================
    {
      chapter: "Cap. 5 · Transformer & LLM",
      title: "Come un PC Legge il Testo: Tokenizzazione (BPE)",
      lead: "I Transformer non vedono lettere o parole intere: vedono numeri interi chiamati Token ID.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Perché non dividere semplicemente per spazi?</h3>
            <p>Il vocabolario esploderebbe (mangiare, mangiavo, mangiando...) e ogni parola nuova sarebbe "Sconosciuta". La <strong>Subword Tokenization (BPE)</strong> spezza le parole rare in pezzi frequenti.</p>
            <div class="formula-box">"overwhelmed" &rarr; ["over", "whelmed"] &rarr; [2341, 18920]</div>
          </div>
          <div class="example-box">
            <strong>Collegamento diretto al progetto:</strong><br>
            Le nostre 6 etichette (<code>sadness</code>, <code>joy</code>, <code>love</code>, <code>anger</code>, <code>fear</code>, <code>surprise</code>) sono scelte così che corrispondano a token puliti e ben definiti nel vocabolario di <code>Qwen2.5-3B</code>!
          </div>
        </div>`,
      tutorNote: "Questo spiega anche perché in ChatGPT o Qwen le parole lunghe costano più token di quelle corte.",
    },
    {
      chapter: "Cap. 5 · Transformer & LLM",
      title: "Embedding e Similarità Coseno (Frecce nello Spazio)",
      lead: "Come fa il computer a sapere che 'felice' e 'gioioso' vogliono dire quasi la stessa cosa?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Embedding in R^d</h3>
            <p>Ogni token (o frase) viene trasformato in un vettore di numeri (es. 384 numeri in <code>all-MiniLM-L6-v2</code>). Durante il pre-training, concetti simili finiscono in punti vicini dello spazio!</p>
          </div>
          <div class="card-box dark">
            <h3>Similarità Coseno</h3>
            <div class="formula-box">cos(&theta;) = (A &middot; B) / (||A|| ||B||) &isin; [-1, +1]</div>
            <p>Misura l'angolo tra due frecce: <code>+1</code> = identiche (angolo 0&deg;), <code>0</code> = indipendenti (90&deg;). È esattamente così che funziona il nostro <strong>Retrieval Semantico</strong>!</p>
          </div>
        </div>`,
      tutorNote: "La similarità coseno guarda la direzione delle frecce, ignorando la lunghezza del testo: ideale per confrontare tweet brevi e lunghi.",
    },
    {
      chapter: "Cap. 5 · Transformer & LLM",
      title: "Dai Limiti delle RNN alla Genialità della Self-Attention",
      lead: "Come leggevano il testo le reti prima del 2017 e cosa è cambiato con 'Attention Is All You Need'?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Vecchie RNN / LSTM</h3>
            <p>Leggevano una parola alla volta in un ciclo <code>for</code>: lente (non parallelizzabili) e a fine frase avevano già dimenticato le prime parole.</p>
          </div>
          <div class="card-box dark">
            <h3>Transformer (Self-Attention)</h3>
            <p>Elabora <strong>tutte le parole della frase insieme in parallelo</strong>. Ogni parola crea un ponte diretto verso qualsiasi altra parola rilevante, anche lontana 100 posizioni!</p>
          </div>
        </div>
        <div class="analogy-box">
          <strong>Immagina così:</strong> in una frase come <em>"Il cane che ho adottato ieri era felicissimo"</em>, per capire chi era <code>felicissimo</code>, la parola si collega istantaneamente a <code>cane</code> saltando tutto ciò che c'è in mezzo.
        </div>`,
      tutorNote: "Da informatico pensa alla complessità del percorso tra due parole: nelle RNN è O(n) passi sequenziali; nel Transformer è O(1) grazie alla matrice di attenzione.",
    },
    {
      chapter: "Cap. 5 · Transformer & LLM",
      title: "Query (Q), Key (K), Value (V): L'Analogia della Biblioteca",
      lead: "I tre nomi più famosi dei Transformer spiegati senza alcun mistero.",
      html: `
        <div class="analogy-box">
          <strong>Immagina di entrare in biblioteca per cercare un libro sulle emozioni:</strong>
          <ul class="slide-list">
            <li><strong>Query (Q):</strong> la domanda che hai in testa ("cerco qualcosa su gioia e felicità").</li>
            <li><strong>Key (K):</strong> l'etichetta sul dorso di ogni libro sullo scaffale ("romanzo", "emozioni", "cucina").</li>
            <li><strong>Value (V):</strong> il contenuto vero delle pagine dentro ciascun libro.</li>
          </ul>
          <p style="margin-top:0.6rem">Confronti la tua <strong>Q</strong> con tutte le <strong>K</strong> (prodotto scalare!), dai peso alto ai libri che corrispondono di più, e ne estrai una sintesi dei loro <strong>V</strong>!</p>
        </div>`,
      tutorNote: "Ogni token nella frase genera un suo Q, un suo K e un suo V moltiplicando il proprio embedding per tre matrici apprese durante il training.",
    },
    {
      chapter: "Cap. 5 · Transformer & LLM",
      title: "La Formula della Scaled Dot-Product Attention",
      lead: "Mettiamo insieme biblioteca, prodotto scalare e Softmax in una sola equazione.",
      html: `
        <div class="card-box">
          <div class="formula-box">Attention(Q, K, V) = softmax( (Q K^T) / &radic;d_k ) &middot; V</div>
          <ul class="slide-list">
            <li><strong>Passo 1 (Q K^T):</strong> prodotto scalare tra ogni parola e tutte le altre &rarr; matrice di punteggi di affinità.</li>
            <li><strong>Passo 2 (/ &radic;d_k):</strong> se <code>d_k = 64</code>, dividiamo per <code>8</code>. Perché? Senza dividere, i numeri grandi mandano la Softmax a <code>0</code> e <code>1</code> secchi, uccidendo i gradienti!</li>
            <li><strong>Passo 3 (Softmax &middot; V):</strong> trasformiamo i punteggi in percentuali che sommano a 1 e facciamo la media pesata dei Value.</li>
          </ul>
        </div>`,
      tutorNote: "Questa è la formula esatta chiesta spesso all'orale nella parte di Deep Learning (Lecture 2).",
    },
    {
      chapter: "Cap. 5 · Transformer & LLM",
      title: "Encoder Bidirezionale vs. Decoder Causale",
      lead: "Due modi opposti di usare la matrice di attenzione — ed è il segreto di tutto il nostro progetto!",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Encoder (DistilRoBERTa)</h3>
            <p>La matrice di attenzione è <strong>piena</strong>: ogni parola guarda sia a sinistra sia a destra (<em>bidirezionale</em>).</p>
            <p>Ideale per leggere un tweet intero e classificarlo in 6 categorie.</p>
          </div>
          <div class="card-box dark">
            <h3>Decoder (Qwen2.5-3B)</h3>
            <p>Sopra la diagonale mettiamo <strong>&minus;&infin;</strong> prima della Softmax (così <code>e^-&infin; = 0</code>): ogni token guarda <strong>solo al passato</strong> (<em>maschera causale</em>).</p>
            <p>Ideale per generare testo da sinistra a destra senza barare!</p>
          </div>
        </div>`,
      tutorNote: "Ecco perché DistilRoBERTa (82M) riesce a battere QLoRA 3B a N=50: la bidirezionalità è un vantaggio strutturale enorme nella classificazione di frasi brevi.",
    },
    {
      chapter: "Cap. 5 · Transformer & LLM",
      title: "Come Nasce un LLM: Pre-Training + Instruction Tuning",
      lead: "Perché Qwen2.5-3B sa già rispondere a domande senza aver mai visto dair-ai/emotion?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Fase A: Pre-Training</h3>
            <p>Il modello legge trilioni di token da libri, codice e web con un unico gioco: <em>"Indovina la parola successiva"</em>. Così assorbe grammatica, logica e semantica delle emozioni.</p>
          </div>
          <div class="card-box">
            <h3>Fase B: Instruction Tuning</h3>
            <p>Viene rifinito su migliaia di coppie <code>(Istruzione umana, Risposta utile)</code> per trasformarlo in un assistente capace di seguire prompt strutturati (<code>-Instruct</code>).</p>
          </div>
        </div>`,
      tutorNote: "Noi usiamo Qwen2.5-3B-Instruct proprio perché l'Instruction Tuning lo rende capace di eseguire istruzioni Zero-Shot.",
    },
    {
      chapter: "Cap. 5 · Transformer & LLM",
      title: "Due Modi di Adattare un LLM: ICL vs. Fine-Tuning",
      lead: "Arrivati qui abbiamo tutto chiaro: ecco il bivio centrale della Traccia 5.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>In-Context Learning (Training-Free)</h3>
            <p>I pesi della rete restano <strong>congelati al 100%</strong>. Mettiamo istruzioni ed esempi dentro il testo del prompt (finestra di contesto).</p>
            <p>Pro: immediato, 0 GPU per training. Contro: lento in inferenza se il prompt è lungo.</p>
          </div>
          <div class="card-box dark">
            <h3>Transfer Learning (Fine-Tuning / QLoRA)</h3>
            <p>Calcoliamo la Loss sui dati etichettati e <strong>aggiorniamo i pesi</strong> (tutti o solo adattatori LoRA) con Backpropagation.</p>
            <p>Pro: specializzato e velocissimo a regime. Contro: servono abbastanza esempi (es. N&ge;50).</p>
          </div>
        </div>`,
      tutorNote: "Tutta la seconda metà del corso (Slide 39–60) mette alla prova questi due mondi sul campo con esperimenti reali!",
    },

    // ========================================================================
    // CAP. 6 — IL PROGETTO [LLM01]: DATASET, BASELINES & ICL (SLIDE 39–47)
    // ========================================================================
    {
      chapter: "Cap. 6 · Progetto [LLM01] & ICL",
      title: "La Traccia 5 ([LLM01]) e le 3 Domande di Ricerca",
      lead: "Progetto individuale di Thomas Mazzeo sulla traccia proposta da Andrea Gurioli.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>RQ1: ICL & Retrieval</h3>
            <p>Aggiungere più esempi statici migliora davvero <code>Qwen2.5-3B</code> o il <strong>retrieval semantico</strong> risolve l'over-prompting?</p>
          </div>
          <div class="card-box">
            <h3>RQ2: Ordine & Bias</h3>
            <p>Quanto influiscono l'ordine degli esempi nel prompt e i bias a priori sulle etichette?</p>
          </div>
          <div class="card-box dark">
            <h3>RQ3: Transfer Parity</h3>
            <p>Tra 30 e 300 esempi etichettati, conviene <strong>QLoRA 4-bit</strong> sull'LLM o un encoder compatto (<strong>DistilRoBERTa</strong>)?</p>
          </div>
        </div>`,
      tutorNote: "Ogni esperimento few-shot è eseguito su 3 seed casuali stratificati (42, 123, 456) per misurare la media e la deviazione standard reale.",
    },
    {
      chapter: "Cap. 6 · Progetto [LLM01] & ICL",
      title: "Il Dataset dair-ai/emotion & Anti-Leakage",
      lead: "Tweet inglesi in 6 classi emotive con forte sbilanciamento naturale (~9.3x tra joy e surprise).",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Controlli di Qualità</h3>
              <ul class="slide-list">
                <li>Rimozione duplicati e verifica <strong>zero leakage</strong> tra partizioni.</li>
                <li>Train: <strong>15.953</strong> | Val: <strong>1.995</strong> | Test: <strong>2.000</strong>.</li>
                <li>Classi dominanti: <code>joy</code> (33.5%) e <code>sadness</code> (29.2%).</li>
                <li>Classe più rara: <code>surprise</code> (<strong>3.3%</strong> sul test).</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig0_class_distribution.png" alt="Distribuzione delle 6 classi emotive negli split puliti">
          </div>
        </div>`,
      tutorNote: "Lo sbilanciamento naturale è il motivo per cui usiamo Macro-F1 invece della sola Accuracy.",
    },
    {
      chapter: "Cap. 6 · Progetto [LLM01] & ICL",
      title: "Stack Hardware & I Modelli del Progetto",
      lead: "100% riproducibile in locale su singola GPU consumer (12 GB VRAM) con modelli open-weights.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Ambiente & Strumenti</h3>
            <ul class="slide-list">
              <li>GPU: <strong>NVIDIA RTX 4070 Ti (12 GB)</strong>.</li>
              <li>PyTorch <code>2.14.1+cu126</code> in precisione <code>bfloat16</code>.</li>
              <li>Orchestratore unico: <code>run_all.py</code> + test <code>pytest</code>.</li>
            </ul>
          </div>
          <div class="card-box">
            <h3>Modelli Open-Weights</h3>
            <ul class="slide-list">
              <li><strong>Decoder LLM:</strong> <code>Qwen/Qwen2.5-3B-Instruct</code>.</li>
              <li><strong>Encoder Transfer:</strong> <code>distilroberta-base</code> (82M).</li>
              <li><strong>Embedding:</strong> <code>all-MiniLM-L6-v2</code> (384 dim).</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Tutti i modelli sono non-gated su Hugging Face: chiunque scarica il codice può eseguirlo senza token privati.",
    },
    {
      chapter: "Cap. 6 · Progetto [LLM01] & ICL",
      title: "Cos'è TF-IDF? (Spiegato con un Esempio Pratico)",
      lead: "Prima dei modelli neurali, usiamo il metodo classico per trasformare parole in numeri.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Due componenti</h3>
            <ul class="slide-list">
              <li><strong>TF (Term Frequency):</strong> quante volte appare la parola in <em>questo</em> tweet.</li>
              <li><strong>IDF (Inverse Document Frequency):</strong> penalizza parole banali che appaiono ovunque ("the", "feel") e premia parole rare e specifiche ("furious", "shocked")!</li>
            </ul>
          </div>
          <div class="example-box">
            <strong>Perché TF-IDF + LogReg fa 0.8394?</strong><br>
            Su tutti i 15.953 tweet di training, le parole emotive esplicite sono segnali chiarissimi! Quindi un classificatore lineare TF-IDF raggiunge <strong>0.8394 Macro-F1</strong> (0.986 AUC) in meno di <strong>0.01 ms/esempio</strong>.<br><br>
            <em>Ma attenzione:</em> con soli 5 esempi per classe crolla a <code>0.161</code>!
          </div>
        </div>`,
      tutorNote: "Saper spiegare TF-IDF in 20 secondi è utilissimo per difendere la scelta delle baseline classiche.",
    },
    {
      chapter: "Cap. 6 · Progetto [LLM01] & ICL",
      title: "Confronto delle Baseline Classiche (Full Dataset)",
      lead: "I tre punti di riferimento costruiti prima di toccare i modelli LLM e Transformer.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>Dummy Majority</h3>
            <p>Acc: <code>0.347</code></p>
            <p><strong>Macro-F1: <code>0.086</code></strong></p>
            <p>AUC: <code>0.500</code></p>
          </div>
          <div class="card-box">
            <h3>MiniLM Linear Probe</h3>
            <p>Acc: <code>0.678</code></p>
            <p><strong>Macro-F1: <code>0.590</code></strong></p>
            <p>AUC: <code>0.908</code> (0.49 ms/es)</p>
          </div>
          <div class="card-box dark">
            <h3>TF-IDF + LogReg</h3>
            <p>Acc: <code>0.882</code></p>
            <p><strong>Macro-F1: <code>0.839</code></strong></p>
            <p>AUC: <code>0.986</code> (&lt;0.01 ms/es)</p>
          </div>
        </div>`,
      tutorNote: "Nota che il MiniLM Linear Probe usa embedding generici congelati: senza adattare i pesi alla classificazione emotiva si ferma a 0.590 anche con 15.953 esempi!",
    },
    {
      chapter: "Cap. 6 · Progetto [LLM01] & ICL",
      title: "Scoring Deterministico su Log-Probabilità (96% Accordo)",
      lead: "Come valutiamo Qwen2.5-3B in modo pulito, riproducibile e compatibile con la ROC-AUC.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Il Problema & La Soluzione</h3>
            <p>Se chiedi al modello di scrivere testo libero, a volte risponde <em>"The emotion is joy."</em> rendendo fragile il parsing e impossibile la ROC-AUC.</p>
            <p>Noi leggiamo invece le <strong>log-probabilità esatte del token successivo</strong> sui 6 verbalizzatori e normalizziamo con Softmax.</p>
          </div>
          <div class="card-box dark">
            <h3>Validazione</h3>
            <p>Su 100 esempi di validation abbiamo confrontato le predizioni argmax delle log-probabilità contro la generazione greedy reale:</p>
            <p class="mono" style="font-size:1.4rem"><strong>96% di accordo esatto!</strong></p>
          </div>
        </div>`,
      tutorNote: "Questo garantisce zero errori di formattazione su tutti i 2.000 tweet di test in ogni esperimento.",
    },
    {
      chapter: "Cap. 6 · Progetto [LLM01] & ICL",
      title: "RQ1: Over-Prompting nell'ICL Statico (Figura 1)",
      lead: "Più esempi casuali inseriamo nel prompt di Qwen2.5-3B, peggio funziona!",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>I Numeri Reali (Media su 3 Seed)</h3>
              <ul class="slide-list">
                <li>Zero-Shot (0 demo): <strong><code>0.4812</code></strong> (13.3 ms)</li>
                <li>1-Shot totale: <strong><code>0.4884</code></strong> (11.2 ms)</li>
                <li>1-Shot/classe (6 demo): <code>0.4397</code></li>
                <li>3-Shot/classe (18 demo): <code>0.4331</code></li>
                <li>5-Shot/classe (30 demo): <strong><code>0.3685</code></strong> (<strong>126.7 ms/es</strong>!)</li>
              </ul>
              <p style="margin-top:0.5rem"><strong>Causa:</strong> diluizione dell'attenzione dall'istruzione iniziale, recency bias e prefill quadratico quasi 10x più lento.</p>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig1_icl_ablation.png" alt="Ablazione ICL statico vs Retrieval semantico e ordine">
          </div>
        </div>`,
      tutorNote: "Questo fenomeno di degradazione non monotonica si chiama Over-Prompting o Context Distraction.",
    },
    {
      chapter: "Cap. 6 · Progetto [LLM01] & ICL",
      title: "KATE: Il Retrieval Semantico Inverte la Curva",
      lead: "Se invece di 12 esempi a caso scegliamo i 12 esempi del Train più simili al tweet corrente?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Algoritmo (Liu et al., 2022)</h3>
            <ol class="slide-list">
              <li>Indicizziamo il Train con <code>all-MiniLM-L6-v2</code> (zero leakage).</li>
              <li>Per ogni test tweet, cerchiamo i <code>k</code> vicini più prossimi per similarità coseno.</li>
              <li>Costruiamo un prompt su misura con quei <code>k</code> esempi!</li>
            </ol>
          </div>
          <div class="card-box dark">
            <h3>Salto Enorme Senza Training</h3>
            <ul class="slide-list">
              <li>Random-6: <code>0.4346</code></li>
              <li>Retrieval-6: <strong><code>0.5874</code></strong> (<code>+0.1528</code>!)</li>
              <li><strong>Retrieval-12:</strong> <strong><code>0.6002</code> Macro-F1</strong>, <code>0.697</code> Acc, <code>0.9012</code> ROC-AUC (43.4 ms/es).</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Retrieval-12 batte lo Zero-Shot di +0.1190 punti di Macro-F1 senza modificare neanche un peso della rete.",
    },
    {
      chapter: "Cap. 6 · Progetto [LLM01] & ICL",
      title: "RQ2: Sensibilità all'Ordine & Calibrazione Contestuale",
      lead: "Due verifiche fondamentali sull'affidabilità dei prompt senza addestramento.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Order Sensitivity (Lu et al., 2022)</h3>
            <p>Permutando gli <strong>stessi identici 6 esempi</strong> (seed 42) in 4 ordini diversi, la Macro-F1 oscilla tra <code>0.423</code> e <code>0.458</code>:</p>
            <p class="mono"><strong>Spread = 0.0343 Macro-F1</strong></p>
            <p>Prova diretta del <em>recency bias</em> verso gli ultimi esempi del prompt.</p>
          </div>
          <div class="card-box dark">
            <h3>Contextual Calibration (Zhao et al., 2021)</h3>
            <p>Misuriamo il bias a priori del modello su un input neutro (<code>"N/A"</code>) e dividiamo le probabilità di test per quel prior:</p>
            <div class="formula-box">p_hat(y|x) &prop; p(y|x) / p_cf(y)</div>
            <p>Zero-Shot sale da <code>0.4812</code> a <strong><code>0.5050</code> (+0.0238)</strong> a costo zero per campione!</p>
          </div>
        </div>`,
      tutorNote: "La Calibrazione Contestuale è uno dei trucchi più eleganti in letteratura: migliora l'accuratezza bilanciando i prior con un solo forward pass su 'N/A'.",
    },

    // ========================================================================
    // CAP. 7 — TRANSFER LEARNING FEW-SHOT: DISTILROBERTA VS QLORA (SLIDE 48–53)
    // ========================================================================
    {
      chapter: "Cap. 7 · Transfer Learning",
      title: "Fine-Tuning di DistilRoBERTa (82M)",
      lead: "Quando abbiamo dai 30 ai 300 esempi etichettati, conviene adattare i pesi di un encoder compatto.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Setup Tecnico</h3>
            <ul class="slide-list">
              <li>Backbone: <code>distilroberta-base</code> (attention bidirezionale).</li>
              <li>Testa di classificazione lineare a 6 uscite.</li>
              <li><code>AdamW (lr=3e-5)</code>, cosine warmup, <code>batch_size=16</code>, <code>max_length=128</code>.</li>
              <li>Early Stopping su validation loss (<code>patience=5</code>).</li>
            </ul>
          </div>
          <div class="card-box dark">
            <h3>Riferimento Upper Bound (Full Train)</h3>
            <p>Addestrato su tutti i 15.953 esempi (4 epoche):</p>
            <ul class="slide-list">
              <li>Accuracy: <code>0.927</code></li>
              <li><strong>Macro-F1: <code>0.8854</code></strong></li>
              <li><strong>ROC-AUC: <code>0.9966</code></strong></li>
              <li>Latenza: <strong><code>0.15 ms/esempio</code></strong></li>
            </ul>
          </div>
        </div>`,
      tutorNote: "0.8854 è il nostro limite superiore (upper bound) su questo dataset.",
    },
    {
      chapter: "Cap. 7 · Transfer Learning",
      title: "Cos'è LoRA? (Spiegato con un Esempio Numerico)",
      lead: "Come modifichiamo un modello da miliardi di parametri senza riscrivere tutta la matrice dei pesi?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Decomposizione a Basso Rango (Hu et al., 2022)</h3>
            <p>Congeliamo la matrice gigante <code>W_0</code> e le sommiamo il prodotto di due matrici sottili <code>B &times; A</code> di rango <code>r</code>:</p>
            <div class="formula-box">W = W_0 + (&alpha; / r) &middot; B A</div>
          </div>
          <div class="example-box">
            <strong>Conto reale su una matrice 1000 &times; 1000:</strong><br>
            &bull; Fine-tuning completo: <code>1.000 &times; 1.000 = 1.000.000</code> pesi!<br>
            &bull; LoRA con <code>r = 16</code>: <code>B</code> è <code>1000&times;16</code> + <code>A</code> è <code>16&times;1000</code> = <strong>solo <code>32.000</code> pesi</strong>!<br><br>
            Risparmio del <strong>96.8%</strong> dei parametri da aggiornare!
          </div>
        </div>`,
      tutorNote: "Questa intuizione matematica (scomporre una matrice grande in due matrici sottili di rango r) è il motivo per cui oggi si può fare fine-tuning su GPU normali.",
    },
    {
      chapter: "Cap. 7 · Transfer Learning",
      title: "Cos'è QLoRA (4-bit NF4)?",
      lead: "LoRA riduce i gradienti, ma la matrice W_0 congelata occupa ancora troppa VRAM. QLoRA risolve anche questo!",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>3 Innovazioni di Dettmers et al. (2023)</h3>
            <ul class="slide-list">
              <li><strong>4-bit NormalFloat (NF4):</strong> comprime ogni peso congelato da 16 bit a 4 bit ottimali per pesi gaussiani.</li>
              <li><strong>Doppia Quantizzazione:</strong> quantizza persino le costanti di scala.</li>
              <li><strong>Calcolo in bfloat16:</strong> dequantizza al volo durante i calcoli per non perdere precisione nei gradienti LoRA.</li>
            </ul>
          </div>
          <div class="card-box dark">
            <h3>Configurazione su Qwen2.5-3B</h3>
            <ul class="slide-list">
              <li>Rango <code>r = 16</code>, <code>&alpha; = 32</code>, dropout <code>0.05</code>.</li>
              <li>Moduli: <code>q/k/v/o_proj</code> + testa <code>score</code>.</li>
              <li><strong>Parametri addestrabili: appena lo <code>0.433%</code>!</strong></li>
              <li><code>AdamW (lr=2e-4)</code>, <code>max_length=96</code>.</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Ricorda lo 0.433%: dimostra quanto è efficiente in memoria, anche se con pochi esempi non basta a battere DistilRoBERTa.",
    },
    {
      chapter: "Cap. 7 · Transfer Learning",
      title: "RQ3: Curve Few-Shot (N=5..50) & Sorpasso (Figura 2)",
      lead: "Confrontiamo tutti i metodi a parità esatta di esempi etichettati: 30 (N=5), 60 (N=10), 120 (N=20), 300 (N=50).",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Risultati Macro-F1 (3 Seed)</h3>
              <ul class="slide-list">
                <li><strong>N=5 (30 es.):</strong> Retrieval-12 (<code>0.600</code>) vince facile; DistilRoBERTa <code>0.215</code>, QLoRA <code>0.169</code>.</li>
                <li><strong>N=10 / N=20:</strong> DistilRoBERTa sale <code>0.346 &rarr; 0.413</code>; QLoRA resta indietro (<code>0.191 &rarr; 0.198</code>).</li>
                <li><strong>N=50 (300 es.):</strong> <strong>DistilRoBERTa tocca <code>0.6466</code></strong> (sorpassa Retrieval-12!), QLoRA <code>0.3940</code>.</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig2_fewshot_vs_transfer.png" alt="Curve Few-Shot Scaling e trade-off accuratezza-latenza">
          </div>
        </div>`,
      tutorNote: "Il punto chiave è tra N=20 e N=50: finché hai pochissimi dati vince l'ICL con Retrieval; a 50 esempi/classe vince l'encoder fine-tuned.",
    },
    {
      chapter: "Cap. 7 · Transfer Learning",
      title: "Frontiera di Pareto: 60x e 289x Più Veloce",
      lead: "Guardando il pannello (b) della Figura 2: l'angolo in alto a sinistra è il paradiso dell'ingegnere!",
      html: `
        <div class="grid-3">
          <div class="card-box dark">
            <h3>DistilRoBERTa (N=50)</h3>
            <p class="mono"><strong>0.15 ms / tweet</strong></p>
            <p><strong>0.6466 Macro-F1</strong>. Massima qualità few-shot e costo computazionale minuscolo.</p>
          </div>
          <div class="card-box">
            <h3>QLoRA 3B (N=50)</h3>
            <p class="mono"><strong>9.05 ms / tweet</strong></p>
            <p><strong>60x più lento</strong> di DistilRoBERTa e <code>-0.253</code> F1 in meno (<code>0.3940</code>).</p>
          </div>
          <div class="card-box">
            <h3>Retrieval-12 ICL</h3>
            <p class="mono"><strong>43.4 ms / tweet</strong></p>
            <p><strong>289x più lento</strong> di DistilRoBERTa perché ogni tweet richiede 12 esempi nel prefisso.</p>
          </div>
        </div>`,
      tutorNote: "Perché accade? Perché DistilRoBERTa usa attention bidirezionale nativa per classificare e adatta tutti i suoi 82M pesi.",
    },
    {
      chapter: "Cap. 7 · Transfer Learning",
      title: "Sweep Learning Rate (Figura 5): Isolare una Variabile",
      lead: "Come richiesto da Lecture 2 Slide 92, cambiamo SOLO il Learning Rate su DistilRoBERTa N=50 (10 epoche).",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Pannello (a): I 4 Learning Rate</h3>
              <ul class="slide-list">
                <li><code>5e-6</code>: troppo lento, underfitting (<strong>F1 0.164</strong>).</li>
                <li><code>3e-5</code>: curva regolare e stabile (<strong>F1 0.633</strong>).</li>
                <li><code>1e-4</code>: picco <strong>F1 0.685</strong> ma picco di instabilità all'epoca 5.</li>
                <li><code>5e-4</code>: troppo alto! Collassa sulla classe maggioritaria (<strong>F1 0.086</strong>).</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig5_training_dynamics_scaling.png" alt="Sweep Learning Rate su DistilRoBERTa e Feature Scaling GD">
          </div>
        </div>`,
      tutorNote: "Questa singola figura riassume sia la sensibilità al learning rate (Lecture 2) sia il feature scaling (Lecture 1).",
    },

    // ========================================================================
    // CAP. 8 — ERROR ANALYSIS, DECISIONI & SCUDO FINALE ORALE (SLIDE 54–60)
    // ========================================================================
    {
      chapter: "Cap. 8 · Error Analysis & Orale",
      title: "Matrici di Confusione & Transizioni degli Errori (Figura 3)",
      lead: "Contiamo esattamente quanti errori vengono guariti passando da Zero-Shot a Retrieval-12 a DistilRoBERTa.",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Bilancio sui 2.000 Test</h3>
              <ul class="slide-list">
                <li><strong>302 errori</strong> dello Zero-Shot risolti da <code>Retrieval-12</code>.</li>
                <li><strong>228 errori</strong> di Retrieval-12 risolti da <code>DistilRoBERTa (N=50)</code>.</li>
                <li>Solo <strong>51 esempi (2.55%)</strong> sbagliati da tutti i modelli!</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig3_confusion_matrices.png" alt="Matrici di confusione su Zero-Shot, Retrieval-12 e DistilRoBERTa Full">
          </div>
        </div>`,
      tutorNote: "Nota visivamente come la diagonale principale diventa sempre più netta spostandosi verso destra.",
    },
    {
      chapter: "Cap. 8 · Error Analysis & Orale",
      title: "Curve ROC-AUC: Separabilità Crescente (Figura 4)",
      lead: "Come presentare questo grafico ai tutor in 20 secondi netti.",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Pannello (a) &amp; (b)</h3>
              <ul class="slide-list">
                <li><strong>Macro-Average:</strong> Dummy (<code>0.500</code>) &rarr; Zero-Shot (<code>0.804</code>) &rarr; Retrieval-12 (<code>0.901</code>) &rarr; DistilRoBERTa-50 (<code>0.927</code>) &rarr; Full (<strong><code>0.997</code></strong>).</li>
                <li><strong>Per-Classe (Ret-12):</strong> tutte sopra <code>0.86</code> AUC; <code>surprise</code> (<code>0.863</code>) e <code>love</code> (<code>0.878</code>) restano le più ostiche.</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig4_roc_curves.png" alt="Curve ROC macro-mediate e per singola classe">
          </div>
        </div>`,
      tutorNote: "Ricorda la regola visiva: più la curva abbraccia l'angolo in alto a sinistra, più il modello distingue bene le classi.",
    },
    {
      chapter: "Cap. 8 · Error Analysis & Orale",
      title: "F1 per Singola Classe: Dove Nasce il Divario (Figura 6)",
      lead: "Le classi maggioritarie sono facili per tutti; la vera battaglia si gioca su love e surprise.",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Cosa ci insegna il grafico</h3>
              <ul class="slide-list">
                <li>Su <code>joy</code> (34.8%) e <code>sadness</code> (29.1%) anche lo Zero-Shot si difende bene.</li>
                <li>Su <code>anger</code>, <code>fear</code>, <code>love</code> e soprattutto <code>surprise</code> (3.3%), lo Zero-Shot e lo Static 5-Shot crollano, mentre Retrieval-12 e DistilRoBERTa recuperano!</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig6_per_class_f1_breakdown.png" alt="Breakdown F1 per ciascuna delle 6 classi emotive">
          </div>
        </div>`,
      tutorNote: "Questo grafico dimostra visivamente perché la Macro-F1 era indispensabile: senza di essa il crollo su surprise sarebbe passato inosservato.",
    },
    {
      chapter: "Cap. 8 · Error Analysis & Orale",
      title: "Analisi Qualitativa: 3 Tweet Reali dal Test Set",
      lead: "Leggiamo 3 frasi concrete per capire perché i modelli sbagliano o migliorano.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>1. Risolto da Ret-12</h3>
            <p class="mono">"i feel more gentle that way wth"</p>
            <p>Vero: <strong>love</strong>. Zero-Shot dice <code>joy</code>; Retrieval-12 trova tweet simili con <em>gentle</em> e azzecca <strong>love</strong>!</p>
          </div>
          <div class="card-box">
            <h3>2. Risolto da Transfer</h3>
            <p class="mono">"i feel overwhelmed how about you"</p>
            <p>Vero: <strong>surprise</strong>. ZS dice <code>sadness</code>, Ret-12 dice <code>fear</code>; solo <code>DistilRoBERTa-50</code> impara il confine di <strong>surprise</strong>.</p>
          </div>
          <div class="card-box dark">
            <h3>3. Tutti Errati</h3>
            <p class="mono">"i also do feel passionate about teaching"</p>
            <p>Vero: <strong>love</strong>. Tutti predicono <code>joy</code>: reale ambiguità semantica tra passione/gioia e amore.</p>
          </div>
        </div>`,
      tutorNote: "Citare uno di questi 3 tweet reali all'orale fa un'impressione eccellente perché mostra analisi qualitativa autentica.",
    },
    {
      chapter: "Cap. 8 · Error Analysis & Orale",
      title: "Benchmark Completo & 3 Regole Decisionali Pratiche",
      lead: "Tutta la tabella ufficiale dei risultati e la guida operativa su cosa scegliere in produzione.",
      html: `
        <div class="grid-2">
          <div class="slide-table-wrap card-box">
            <table class="deck-table">
              <thead><tr><th>Modello</th><th>Budget</th><th>F1</th><th>AUC</th><th>ms</th></tr></thead>
              <tbody>
                <tr><td>Dummy</td><td>Full</td><td>0.086</td><td>0.500</td><td>&lt;0.01</td></tr>
                <tr><td>TF-IDF+LR</td><td>Full</td><td>0.839</td><td>0.986</td><td>&lt;0.01</td></tr>
                <tr><td>DistilRoBERTa</td><td>Full</td><td><strong>0.885</strong></td><td><strong>0.997</strong></td><td>0.15</td></tr>
                <tr><td>Qwen ZS / Cal.</td><td>0 demo</td><td>0.481 / 0.505</td><td>0.808</td><td>13.3</td></tr>
                <tr><td>Qwen Static 5S</td><td>30 demo</td><td>0.368</td><td>0.785</td><td>126.7</td></tr>
                <tr><td>Qwen Ret-12</td><td>12 din.</td><td><strong>0.600</strong></td><td>0.901</td><td>43.4</td></tr>
                <tr><td>QLoRA 3B</td><td>N=50</td><td>0.394</td><td>0.778</td><td>9.05</td></tr>
                <tr><td>DistilRoBERTa</td><td>N=50</td><td><strong>0.647</strong></td><td>0.927</td><td>0.15</td></tr>
              </tbody>
            </table>
          </div>
          <div class="card-box">
            <h3>Albero Decisionale</h3>
            <ul class="slide-list">
              <li><strong>0–30 esempi (N&le;5):</strong> <strong>Retrieval-12 ICL</strong> (<code>0.600</code>) o Zero-Shot Calibrato (<code>0.505</code>).</li>
              <li><strong>N&ge;50 esempi/classe:</strong> <strong>DistilRoBERTa</strong> (<code>0.647</code>, 289x più veloce).</li>
              <li><strong>N&gt;1000 o solo CPU:</strong> prima <strong>TF-IDF + LogReg</strong> (<code>0.8394</code>).</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Tieni questa tabella come riferimento rapido durante l'esame.",
    },
    {
      chapter: "Cap. 8 · Error Analysis & Orale",
      title: "Limiti Onesti, Riproducibilità & 4 Trabocchetti",
      lead: "Difesa critica del lavoro e risposte automatiche alle 4 domande insidiose dei tutor.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Limiti & Riproducibilità</h3>
            <ul class="slide-list">
              <li><strong>Limiti:</strong> singolo dataset breve inglese; LLM limitato a 3B per GPU 12 GB (modelli &ge;70B o generativi scalano diversamente).</li>
              <li><strong>Riproducibilità:</strong> <code>run_all.py</code>, zero leakage, 3 seed, suite <code>pytest</code> verde, 2 report NeurIPS 2026 (EN+IT).</li>
            </ul>
          </div>
          <div class="card-box dark">
            <h3>4 Trabocchetti & Risposte</h3>
            <ul class="slide-list">
              <li><strong>TF-IDF 0.839 vs ICL?</strong> A N=5 TF-IDF fa 0.161! Confronto equo solo a parità di budget.</li>
              <li><strong>126.7 ms a 30 demo?</strong> Prefill quadratico sulla lunghezza del contesto.</li>
              <li><strong>Seed su Full/Sweep?</strong> 3 seed su few-shot; seed 42 su Full/LR per isolare 1 variabile.</li>
              <li><strong>Errori parsing?</strong> Log-probabilità esatte (96% accordo greedy).</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Se rispondi subito a 'parità di budget' e 'prefill quadratico', dimostri padronanza totale.",
    },
    {
      chapter: "Cap. 8 · Error Analysis & Orale",
      title: "Riepilogo Finale Da Zero a 30L",
      lead: "Hai completato tutte le 60 slide! Ecco i 5 concetti chiave da ricordare prima di collegarti su Teams.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>I 5 Pilastri dell'Orale</h3>
            <ol class="slide-list">
              <li><strong>Feature Scaling:</strong> rapporto <code>1497.1x</code> (ellissi vs cerchi).</li>
              <li><strong>Accuracy Paradox:</strong> Dummy <code>0.347</code> Acc vs <code>0.086</code> Macro-F1.</li>
              <li><strong>Over-Prompting vs Retrieval:</strong> <code>0.488 &rarr; 0.368</code> vs <strong><code>0.6002</code></strong> (+ Calibrazione <code>0.5050</code>).</li>
              <li><strong>Transfer Parity:</strong> a <code>N=50</code>, <strong>DistilRoBERTa</strong> (<code>0.6466</code>) batte QLoRA (<code>0.3940</code>) ed è <code>60x/289x</code> più veloce.</li>
              <li><strong>Error Analysis:</strong> <code>302</code> / <code>228</code> / <code>51</code> irrisolti (2.55%).</li>
            </ol>
          </div>
          <div class="card-box dark">
            <h3>E adesso?</h3>
            <p>Apri lo <strong>Study Lab Interattivo</strong> (<code>study/index.html</code>) per giocare con i 6 simulatori animati e metterti alla prova con il timer sulle <strong>24 Domande d'Esame</strong>.</p>
            <p style="margin-top:0.75rem"><a class="dock-btn primary" href="../study/index.html" style="text-decoration:none">Vai allo Study Lab Interattivo &rarr;</a></p>
          </div>
        </div>`,
      tutorNote: "In bocca al lupo Thomas: hai tutta la teoria dalla quinta superiore fino a QLoRA e tutti i numeri verificati del progetto!",
    },
  ];

  /* ------------------------------------------------------------------------
     Runtime State, Navigation, TOC Dialog, Tutor Notes & Print Deck
     ------------------------------------------------------------------------ */
  let currentIndex = readInitialIndex();
  const stageEl = document.getElementById("slide-stage");
  const counterEl = document.getElementById("slide-counter");
  const chapterEl = document.getElementById("chapter-pill");
  const progressFill = document.getElementById("top-progress-fill");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnToc = document.getElementById("btn-toc");
  const btnNotes = document.getElementById("btn-notes");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const btnPrint = document.getElementById("btn-print");
  const tutorDrawer = document.getElementById("tutor-drawer");
  const tutorText = document.getElementById("tutor-note-text");
  const tutorCloseBtn = document.getElementById("tutor-close-btn");
  const tocDialog = document.getElementById("toc-dialog");
  const tocCloseBtn = document.getElementById("toc-close-btn");
  const tocGrid = document.getElementById("toc-grid");
  const printDeck = document.getElementById("print-deck");

  function readInitialIndex() {
    const m = /^#slide-(\d+)$/.exec(window.location.hash);
    if (m) {
      const idx = Number(m[1]) - 1;
      if (idx >= 0 && idx < SLIDES.length) return idx;
    }
    return 0;
  }

  function renderSlideHTML(slide, idx) {
    const numStr = String(idx + 1).padStart(2, "0");
    return `
      <div class="slide-kicker">Slide ${numStr} / ${SLIDES.length} &middot; ${slide.chapter}</div>
      <h1 class="slide-title ${slide.hero ? "hero-xl" : ""}">${slide.title}</h1>
      <p class="slide-lead">${slide.lead}</p>
      ${slide.html}
    `;
  }

  function renderCurrentSlide() {
    window.CourseInteractives?.cleanup();
    const slide = SLIDES[currentIndex];
    const numStr = String(currentIndex + 1).padStart(2, "0");
    stageEl.innerHTML = `<article class="slide-canvas entering">${renderSlideHTML(slide, currentIndex)}</article>`;
    window.CourseInteractives?.mount(currentIndex + 1, stageEl.querySelector(".slide-canvas"));
    counterEl.textContent = `${numStr} / ${SLIDES.length}`;
    chapterEl.textContent = slide.chapter;
    progressFill.style.width = `${(((currentIndex + 1) / SLIDES.length) * 100).toFixed(2)}%`;
    tutorText.textContent = slide.tutorNote;
    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === SLIDES.length - 1;
    window.history.replaceState(null, "", `#slide-${currentIndex + 1}`);
    renderTOC();
  }

  function goToSlide(idx) {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, idx));
    if (clamped !== currentIndex) {
      currentIndex = clamped;
      renderCurrentSlide();
    }
  }
  window.goToCourseSlide = goToSlide;

  function toggleNotes() {
    const isHidden = tutorDrawer.hidden;
    tutorDrawer.hidden = !isHidden;
    btnNotes.setAttribute("aria-expanded", String(isHidden));
  }

  function renderTOC() {
    tocGrid.innerHTML = "";
    SLIDES.forEach((s, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `toc-item ${idx === currentIndex ? "is-current" : ""}`;
      btn.innerHTML = `
        <span class="t-num">Slide ${String(idx + 1).padStart(2, "0")} &middot; ${s.chapter}</span>
        <span class="t-title">${s.title}</span>
      `;
      btn.addEventListener("click", () => {
        goToSlide(idx);
        tocDialog.close();
      });
      tocGrid.appendChild(btn);
    });
  }

  function buildPrintDeck() {
    if (printDeck.childElementCount > 0) return;
    printDeck.innerHTML = SLIDES.map(
      (s, idx) => `<article class="print-slide-page">${renderSlideHTML(s, idx)}</article>`
    ).join("");
  }

  btnPrev.addEventListener("click", () => goToSlide(currentIndex - 1));
  btnNext.addEventListener("click", () => goToSlide(currentIndex + 1));
  btnNotes.addEventListener("click", toggleNotes);
  tutorCloseBtn.addEventListener("click", toggleNotes);
  btnToc.addEventListener("click", () => tocDialog.showModal());
  tocCloseBtn.addEventListener("click", () => tocDialog.close());

  btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  btnPrint.addEventListener("click", () => {
    buildPrintDeck();
    window.print();
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (e) => {
      const r = tocDialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    tocDialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    tocDialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) tocDialog.close();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (tocDialog.open || document.querySelector("dialog[open]")) return;
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
      case " ":
        e.preventDefault();
        goToSlide(currentIndex + 1);
        break;
      case "ArrowLeft":
      case "PageUp":
        e.preventDefault();
        goToSlide(currentIndex - 1);
        break;
      case "Home":
        e.preventDefault();
        goToSlide(0);
        break;
      case "End":
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
        break;
      case "n":
      case "N":
        e.preventDefault();
        toggleNotes();
        break;
      case "o":
      case "O":
        e.preventDefault();
        tocDialog.showModal();
        break;
      case "f":
      case "F":
        e.preventDefault();
        btnFullscreen.click();
        break;
    }
  });

  window.addEventListener("beforeprint", buildPrintDeck);
  renderCurrentSlide();
})();
