/* ==========================================================================
   [LLM01] Corso Completo "Da Zero a 30L" — 38 Slide Interattive
   ========================================================================== */

(() => {
  "use strict";

  const SLIDES = [
    // ========================================================================
    // CAPITOLO 1: FONDAMENTI DI MACHINE LEARNING (SLIDE 1–9)
    // ========================================================================
    {
      chapter: "Cap. 1 · Fondamenti ML",
      title: "[LLM01] Corso Completo Da Zero a 30L",
      lead: "Dalle basi assolute di Machine Learning e Deep Learning fino a ogni esperimento, formula e grafico del tuo progetto d'esame.",
      hero: true,
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>Parte 1 (Slide 1–17)</h3>
            <p>Le basi da zero: cos'è un modello, Gradient Descent, Feature Scaling, Reti Neurali, Backprop e Transformer.</p>
          </div>
          <div class="card-box">
            <h3>Parte 2 (Slide 18–32)</h3>
            <p>Il progetto <code>[LLM01]</code>: dataset, log-probabilità, Over-Prompting, Retrieval KATE, Calibrazione, DistilRoBERTa vs QLoRA.</p>
          </div>
          <div class="card-box dark">
            <h3>Parte 3 (Slide 33–38)</h3>
            <p>Error Analysis, curve ROC, linee guida aziendali, limiti onesti e risposte ai trabocchetti dell'orale.</p>
          </div>
        </div>
        <div class="takeaway-bar">
          <strong>Comandi rapidi:</strong> usa <code>&larr;</code> / <code>&rarr;</code> (o <code>Spazio</code>) per scorrere, <code>O</code> per l'Indice, <code>N</code> per le Note Tutor e <code>F</code> per Schermo Intero.
        </div>`,
      tutorNote: "Non dare nulla per scontato: se capisci le prime 17 slide, ogni risultato del tuo progetto (dalla 18 alla 38) diventerà completamente naturale e ovvio.",
    },
    {
      chapter: "Cap. 1 · Fondamenti ML",
      title: "Programmazione Classica vs. Machine Learning",
      lead: "Da studente di informatica sei abituato a scrivere regole esplicite. Nel Machine Learning ribaltiamo il paradigma.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Programmazione Classica (Imperativa)</h3>
            <div class="formula-box">Dati + Regole (scritte da te) &rarr; Risposte</div>
            <p>Esempio: per capire se un tweet esprime <em>gioia</em> dovresti scrivere migliaia di <code>if ("felice" in text)</code>. Basta un'ironia o un sinonimo nuovo e il programma fallisce.</p>
          </div>
          <div class="card-box dark">
            <h3>Machine Learning (Apprendimento dai Dati)</h3>
            <div class="formula-box">Dati + Risposte (etichette) &rarr; Regole (pesi)</div>
            <p>Invece di scrivere gli <code>if</code>, diamo al computer migliaia di esempi già etichettati e gli facciamo <strong>calcolare automaticamente</strong> una funzione matematica che separa le classi.</p>
          </div>
        </div>
        <div class="takeaway-bar">
          <strong>In parole povere:</strong> "addestrare un modello" significa trovare automaticamente i numeri (pesi) giusti dentro una funzione parametrizzata.
        </div>`,
      tutorNote: "Questa è letteralmente la Slide 5 di Lecture 1 di Pivi. Ricorda lo schema: nella programmazione classica l'umano scrive l'algoritmo; nel ML l'algoritmo apprende i parametri dai dati.",
    },
    {
      chapter: "Cap. 1 · Fondamenti ML",
      title: "I 3 Paradigmi e la Ricetta Universale",
      lead: "Quasi tutto il Machine Learning moderno sta dentro tre categorie e una singola ricetta a tre ingredienti.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>1. Supervised Learning</h3>
            <p>Hai coppie <code>(input x, etichetta y)</code>. Esempio: il nostro progetto <code>dair-ai/emotion</code> (tweet &rarr; emozione).</p>
          </div>
          <div class="card-box">
            <h3>2. Unsupervised Learning</h3>
            <p>Hai solo <code>x</code> senza etichette. Cerchi cluster o strutture latenti (es. K-Means, PCA).</p>
          </div>
          <div class="card-box">
            <h3>3. Reinforcement Learning</h3>
            <p>Un agente agisce in un ambiente e impara tramite ricompense (es. giochi, robotica, RLHF negli LLM).</p>
          </div>
        </div>
        <div class="formula-box">Ricetta Universale = Model (architettura) + Loss (quanto sbaglia) + Optimizer (come corregge i pesi)</div>
        <div class="takeaway-bar">
          <strong>Trucco per l'orale:</strong> qualunque modello ti chiedano (Logistic Regression, DistilRoBERTa, QLoRA), descrivilo sempre dicendo qual è il suo Model, la sua Loss e il suo Optimizer.
        </div>`,
      tutorNote: "Pivi insiste molto su questa scomposizione: Model + Loss + Optimizer. Se hai chiari questi tre pezzi, sai spiegare qualsiasi algoritmo del corso.",
    },
    {
      chapter: "Cap. 1 · Fondamenti ML",
      title: "Modelli Lineari, Vettori e Loss MSE",
      lead: "Come trasforma un computer una frase o una tabella di numeri in una predizione numerica?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Dal dato al vettore di feature x</h3>
            <p>Un esempio è un vettore <code>x = [x_1, x_2, ..., x_d]</code>. Ogni numero rappresenta una caratteristica (es. frequenza di una parola).</p>
            <div class="formula-box">h_w(x) = w^T x + b = w_1 x_1 + ... + w_d x_d + b</div>
            <p>I pesi <code>w</code> decidono quanto conta ciascuna feature; <code>b</code> (bias) sposta la soglia.</p>
          </div>
          <div class="card-box">
            <h3>La Loss: misurare l'errore</h3>
            <p>Come sa il modello se <code>w</code> è buono? Calcola la distanza tra predizione e verità su tutto il training set (es. Mean Squared Error per regressione):</p>
            <div class="formula-box">J(w) = (1 / 2n) &sum; (h_w(x_i) - y_i)^2</div>
            <p>Il fattore <code>1/2</code> serve solo a semplificare il <code>2</code> quando facciamo la derivata!</p>
          </div>
        </div>`,
      tutorNote: "Se Pivi chiede 'perché c'è 1/2n nella MSE?', la risposta da 30L è: per pura comodità algebrica, così il 2 dell'esponente si cancella quando derivi rispetto ai pesi.",
    },
    {
      chapter: "Cap. 1 · Fondamenti ML",
      title: "Gradient Descent Passo-Passo",
      lead: "Come troviamo i pesi migliori che minimizzano la Loss J(w)? Scendiamo lungo la pendenza.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>L'algoritmo iterativo</h3>
            <p>Immagina di essere bendato in montagna (la curva della Loss) e voler scendere a valle (errore minimo):</p>
            <ul class="slide-list">
              <li>Calcoli il <strong>gradiente</strong> <code>&nabla;J(w)</code>: indica la direzione di massima salita.</li>
              <li>Fai un passo nella direzione <strong>opposta</strong> (segno meno!).</li>
              <li>La dimensione del passo è il <strong>Learning Rate &alpha;</strong>.</li>
            </ul>
            <div class="formula-box">w &larr; w - &alpha; &nabla;J(w)</div>
          </div>
          <div class="card-box dark">
            <h3>Il ruolo critico di &alpha; (Learning Rate)</h3>
            <ul class="slide-list">
              <li><strong>&alpha; troppo piccolo:</strong> passi minuscoli, addestramento lentissimo o bloccato (<em>underfitting</em>).</li>
              <li><strong>&alpha; giusto:</strong> scende regolare verso il minimo.</li>
              <li><strong>&alpha; troppo grande:</strong> scavalca la valle da un lato all'altro e <strong>diverge</strong>!</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Pivi in aula (minuto 00:40:45) ha insistito tantissimo sul ruolo di alpha. Ricorda che il segno '-' serve per andare in discesa (verso il minimo della loss).",
    },
    {
      chapter: "Cap. 1 · Fondamenti ML",
      title: "Feature Scaling & Gradient Descent (Domanda Garantita!)",
      lead: "Nel progetto abbiamo verificato ciò che Pivi ha promesso di chiedere all'orale: cosa succede quando le feature hanno scale diverse?",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Il problema geometrico</h3>
              <p>Se <code>x_1</code> varia tra <code>0</code> e <code>1</code> mentre <code>x_2</code> varia tra <code>0</code> e <code>1500</code>, le curve di livello della Loss diventano <strong>ellissi schiacciate</strong>. Il gradiente rimbalza sulle pareti ripide invece di puntare al centro.</p>
              <div class="formula-box">StandardScaler: z = (x - &mu;) / &sigma;</div>
              <p><strong>Nel nostro progetto:</strong> rapporto di scala misurato pari a <strong>1497.1x</strong>! Senza scaling il GD diverge (<code>F1 0.011–0.075</code>); standardizzato converge liscio (<code>F1 0.382–0.392</code>).</p>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig1_feature_scaling_gd.png" alt="Grafico Feature Scaling e convergenza Gradient Descent">
          </div>
        </div>`,
      tutorNote: "Questa è LA domanda annunciata da Pivi nella lezione del 2 dicembre (01:12:38). Cita esattamente: ellissi schiacciate vs cerchi, StandardScaler fittato solo su Train, e rapporto 1497.1x.",
    },
    {
      chapter: "Cap. 1 · Fondamenti ML",
      title: "Classificazione: Sigmoide, Cross-Entropy e Softmax",
      lead: "Prevedere categorie discrete (6 emozioni) richiede probabilità tra 0 e 1, non numeri infiniti.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Da lineare a probabilità (2 classi)</h3>
            <p>La funzione gradino non è derivabile (niente Gradient Descent!). Usiamo la <strong>Sigmoide</strong>:</p>
            <div class="formula-box">&sigma;(z) = 1 / (1 + e^-z) &isin; (0, 1)</div>
            <p>La sua derivata è elegante: <code>&sigma;'(z) = &sigma;(z)(1 - &sigma;(z))</code>. La Loss associata è la <strong>Binary Cross-Entropy</strong> (penalizza tantissimo errori fatti con alta sicurezza).</p>
          </div>
          <div class="card-box">
            <h3>Multiclasse (K = 6 emozioni): Softmax</h3>
            <p>Quando le classi sono 6, trasformiamo i 6 punteggi grezzi (<em>logit</em>) in una distribuzione di probabilità che somma a 1:</p>
            <div class="formula-box">p(y=c | x) = exp(z_c) / &sum;_j exp(z_j)</div>
            <p>È esattamente la formula che usiamo sia in <code>DistilRoBERTa</code> sia nello scoring su log-probabilità di <code>Qwen2.5-3B</code>!</p>
          </div>
        </div>`,
      tutorNote: "Nota il collegamento diretto: la Softmax che impari in Lecture 1 è la stessa identica operazione che useremo in Fase 3 per trasformare i logit dell'LLM in probabilità.",
    },
    {
      chapter: "Cap. 1 · Fondamenti ML",
      title: "Generalizzazione, Bias–Variance e Data Split Anti-Leakage",
      lead: "Un modello che memorizza il training set a memoria è inutile se fallisce su dati nuovi mai visti.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>Underfitting (Alto Bias)</h3>
            <p>Modello troppo semplice (es. retta su dati curvi). Va male sia su Train che su Validation.</p>
          </div>
          <div class="card-box">
            <h3>Overfitting (Alta Varianza)</h3>
            <p>Modello troppo complesso: memorizza il rumore del Train (loss ~0) ma crolla su Validation.</p>
          </div>
          <div class="card-box dark">
            <h3>Regola Anti-Leakage</h3>
            <p>Separiamo rigidamente: <strong>Train</strong> (apprende pesi), <strong>Validation</strong> (sceglie iperparametri/early stop), <strong>Test</strong> (toccato UNA sola volta alla fine).</p>
          </div>
        </div>
        <div class="takeaway-bar">
          <strong>Attenzione al Data Leakage:</strong> se calcoli media/deviazione standard o TF-IDF prima di dividere Train e Test, hai "spiato" il Test. Nel nostro progetto abbiamo verificato intersezione nulla su <code>15.953 / 1.995 / 2.000</code> esempi.
        </div>`,
      tutorNote: "Ricorda: la Validation serve per prendere decisioni (learning rate, early stopping); il Test è una cassaforte sigillata fino alla valutazione finale.",
    },
    {
      chapter: "Cap. 1 · Fondamenti ML",
      title: "Metriche Obbligatorie: Confusion Matrix, Macro-F1 e ROC-AUC",
      lead: "Pivi ha avvisato: su dataset sbilanciati, guardare solo l'Accuracy è un errore gravissimo (Accuracy Paradox).",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Accuracy Paradox & Macro-F1</h3>
            <p>Se il 96.7% dei dati NON è <em>sorpresa</em>, un modello stupido che dice sempre "non sorpresa" ha 96.7% di Accuracy ma è inutile.</p>
            <div class="formula-box">Precision = TP/(TP+FP) | Recall = TP/(TP+FN)<br>F1 = 2&middot;P&middot;R / (P+R) | Macro-F1 = media equa sulle K classi</div>
            <p>Nel nostro progetto: <strong>Dummy Majority</strong> fa <code>0.347</code> Accuracy ma crolla a <strong><code>0.086</code> Macro-F1</strong>.</p>
          </div>
          <div class="card-box">
            <h3>Curva ROC e AUC (Area Under Curve)</h3>
            <p>Traccia <strong>TPR (Recall)</strong> contro <strong>FPR</strong> al variare della soglia di classificazione:</p>
            <ul class="slide-list">
              <li><code>AUC = 0.50</code> &rarr; lancio di monetina (Dummy).</li>
              <li><code>AUC = 1.00</code> &rarr; separatore perfetto.</li>
              <li>Per 6 classi usiamo la <strong>ROC-AUC One-vs-Rest macro-mediata</strong>.</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Saper distinguere Precision ('tra quelli che ho detto positivi, quanti erano davvero positivi?') e Recall ('di tutti i positivi veri, quanti ne ho trovati?') è fondamentale.",
    },

    // ========================================================================
    // CAPITOLO 2: DEEP LEARNING & TRANSFORMER DA ZERO (SLIDE 10–17)
    // ========================================================================
    {
      chapter: "Cap. 2 · Deep Learning & Transformer",
      title: "Dal Percettrone alle Reti Neurali Profonde (MLP)",
      lead: "Come passiamo da una singola equazione lineare a una rete capace di capire linguaggio complesso?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Perché un solo strato non basta?</h3>
            <p>Comporre funzioni lineari produce sempre una funzione lineare! Per apprendere confini curvi e concetti astratti servono <strong>non-linearità</strong> (funzioni di attivazione) tra uno strato e l'altro.</p>
            <div class="formula-box">h = ReLU(W_1 x + b_1) = max(0, W_1 x + b_1)</div>
          </div>
          <div class="card-box">
            <h3>Multi-Layer Perceptron (MLP)</h3>
            <ul class="slide-list">
              <li><strong>Input Layer:</strong> riceve il vettore di feature.</li>
              <li><strong>Hidden Layers:</strong> combinano feature semplici in rappresentazioni astratte (es. negazione + parola emotiva).</li>
              <li><strong>Output Layer:</strong> produce i 6 logit finali passati alla Softmax.</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Se ti chiedono 'a cosa serve ReLU/GELU?', rispondi subito: senza funzioni di attivazione non lineari, una rete da 100 strati equivarrebbe matematicamente a una singola regressione lineare.",
    },
    {
      chapter: "Cap. 2 · Deep Learning & Transformer",
      title: "Backpropagation & Chain Rule (Intuizione Chiara)",
      lead: "Come fa una rete con milioni o miliardi di pesi a sapere quale peso modificare e di quanto?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>1. Forward Pass (In avanti)</h3>
            <p>L'input <code>x</code> attraversa tutti gli strati fino a produrre la predizione <code>y_hat</code>, da cui calcoliamo la Loss <code>L</code>.</p>
          </div>
          <div class="card-box dark">
            <h3>2. Backward Pass (All'indietro)</h3>
            <p>Applichiamo la <strong>regola della catena (Chain Rule)</strong> delle derivate dall'uscita verso l'ingresso:</p>
            <div class="formula-box">&part;L / &part;w_1 = (&part;L / &part;y_hat) &middot; (&part;y_hat / &part;h) &middot; (&part;h / &part;w_1)</div>
          </div>
        </div>
        <div class="takeaway-bar">
          <strong>Perché è geniale:</strong> invece di ricalcolare tutto per ogni peso, la backpropagation riutilizza i gradienti già calcolati negli strati successivi in un solo passaggio all'indietro!
        </div>`,
      tutorNote: "In PyTorch questo avviene automaticamente con loss.backward(), ma capire che è la Chain Rule applicata a un grafo computazionale è essenziale per Lecture 2.",
    },
    {
      chapter: "Cap. 2 · Deep Learning & Transformer",
      title: "Ottimizzazione Moderna: AdamW, Cosine Schedule, Early Stop & bf16",
      lead: "Nel Deep Learning reale non usiamo il Gradient Descent puro su tutto il dataset: ecco gli strumenti che usiamo nel progetto.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Mini-Batch, AdamW & Schedule</h3>
            <ul class="slide-list">
              <li><strong>Mini-Batch:</strong> invece di 15.953 esempi insieme (impossibile in VRAM), aggiorniamo su piccoli lotti (es. <code>16</code> o <code>32</code>), guadagnando velocità e generalizzazione.</li>
              <li><strong>AdamW:</strong> adatta il Learning Rate per ogni singolo peso (momentum + varianza) con <em>weight decay</em> disaccoppiato.</li>
              <li><strong>Warmup + Cosine Decay:</strong> parte piano per non rompere i pesi pre-addestrati, poi scende dolcemente a zero.</li>
            </ul>
          </div>
          <div class="card-box">
            <h3>Regolarizzazione & Precisione GPU</h3>
            <ul class="slide-list">
              <li><strong>Dropout:</strong> spegne casualmente una percentuale di neuroni in training per evitare co-adattamenti.</li>
              <li><strong>Early Stopping:</strong> ferma il training se la <em>validation loss</em> non migliora per <code>patience = 5</code> epoche.</li>
              <li><strong>bfloat16:</strong> usa 16 bit invece di 32 dimezzando la VRAM, ma mantiene lo stesso esponente di FP32 evitando overflow!</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Ricorda la differenza tra FP16 e bfloat16: bfloat16 ha lo stesso range numerico di FP32 (8 bit di esponente), quindi è molto più stabile sulle GPU moderne come la RTX 4070 Ti.",
    },
    {
      chapter: "Cap. 2 · Deep Learning & Transformer",
      title: "Come un Computer Legge il Testo: Tokenizzazione ed Embedding",
      lead: "Le reti neurali fanno solo moltiplicazioni tra matrici: prima di elaborare un tweet dobbiamo trasformarlo in numeri.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>1. Tokenizzazione (Subword / BPE)</h3>
            <p>Il testo viene spezzato in unità frequenti chiamate <strong>token</strong> (parole intere o radici/suffissi) mappate a ID interi nel vocabolario.</p>
            <div class="formula-box">"overwhelmed" &rarr; ["over", "whelmed"] &rarr; [2341, 18920]</div>
          </div>
          <div class="card-box">
            <h3>2. Embedding Semantici in R^d</h3>
            <p>Ogni ID diventa un vettore denso di numeri reali (es. 384 o 768 dimensioni). Parole con significato simile finiscono <strong>vicine</strong> nello spazio geometrico!</p>
            <p>È così che <code>all-MiniLM-L6-v2</code> misura la somiglianza tra due tweet usando la <strong>similarità coseno</strong>.</p>
          </div>
        </div>`,
      tutorNote: "Questo spiega anche perché nel nostro progetto scegliamo verbalizzatori da 1 solo token ('sadness', 'joy', ecc.) per leggere la log-probabilità al passo successivo!",
    },
    {
      chapter: "Cap. 2 · Deep Learning & Transformer",
      title: "Dalle RNN alla Self-Attention: Perché Rivoluziona Tutto",
      lead: "Prima del 2017 i testi si leggevano una parola alla volta da sinistra a destra. Poi è arrivato il Transformer.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Il limite delle RNN / LSTM</h3>
            <p>Leggevano sequenzialmente token per token: impossibile parallelizzare sulla GPU e la memoria si "diluiva" sulle frasi lunghe (<em>vanishing gradient</em>).</p>
          </div>
          <div class="card-box dark">
            <h3>L'idea della Self-Attention</h3>
            <p>Ogni parola guarda <strong>tutte le altre parole contemporaneamente</strong> in un solo passo parallelo, decidendo a quali parole prestare attenzione per capire il proprio significato nel contesto.</p>
          </div>
        </div>
        <div class="takeaway-bar">
          <strong>Esempio:</strong> nella frase <em>"i feel overwhelmed how about you"</em>, la parola <code>overwhelmed</code> si lega direttamente a <code>feel</code> per disambiguare lo stato emotivo.
        </div>`,
      tutorNote: "Il vantaggio chiave della Self-Attention per un informatico è il parallelismo totale in fase di training sulla GPU e il percorso O(1) tra qualsiasi coppia di parole.",
    },
    {
      chapter: "Cap. 2 · Deep Learning & Transformer",
      title: "Matematica della Scaled Dot-Product Attention",
      lead: "Come si calcola esattamente 'quanto una parola guarda un'altra' dentro un Transformer?",
      html: `
        <div class="card-box">
          <h3>Query (Q), Key (K), Value (V)</h3>
          <p>Da ogni token creiamo 3 vettori: <strong>Query</strong> (cosa cerco), <strong>Key</strong> (cosa offro come etichetta), <strong>Value</strong> (il mio contenuto informativo).</p>
          <div class="formula-box">Attention(Q, K, V) = softmax( (Q K^T) / &radic;d_k ) &middot; V</div>
          <div class="grid-2" style="margin-top:0.85rem">
            <div>
              <p><strong>1. Q K^T:</strong> prodotto scalare tra ogni Query e tutte le Key &rarr; matrice di compatibilità.</p>
              <p><strong>2. / &radic;d_k:</strong> evita che i numeri diventino enormi saturando la Softmax (gradienti a zero!).</p>
            </div>
            <div>
              <p><strong>3. Softmax:</strong> trasforma i punteggi in pesi tra 0 e 1 che sommano a 1.</p>
              <p><strong>4. &middot; V:</strong> media pesata dei Value di tutta la frase.</p>
            </div>
          </div>
        </div>`,
      tutorNote: "Domanda classica: perché dividiamo per radice di d_k? Perché se i vettori hanno varianza 1, il loro prodotto scalare ha varianza d_k: dividendo per sqrt(d_k) riportiamo la varianza a 1.",
    },
    {
      chapter: "Cap. 2 · Deep Learning & Transformer",
      title: "Encoder Bidirezionale vs. Decoder Causale",
      lead: "Due famiglie di Transformer che nel nostro progetto si comportano in modo opposto!",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Encoder-Only (es. DistilRoBERTa, 82M)</h3>
            <ul class="slide-list">
              <li><strong>Attention Bidirezionale:</strong> ogni parola vede sia ciò che viene prima sia ciò che viene dopo.</li>
              <li><strong>Obiettivo nativo:</strong> capire e rappresentare l'intera frase &rarr; perfetto per la classificazione con una testa lineare sopra.</li>
            </ul>
          </div>
          <div class="card-box dark">
            <h3>Decoder-Only (es. Qwen2.5-3B)</h3>
            <ul class="slide-list">
              <li><strong>Maschera Causale (&minus;&infin;):</strong> ogni token può guardare SOLO a sinistra (al passato), mai al futuro.</li>
              <li><strong>Obiettivo nativo:</strong> generare il token successivo uno alla volta.</li>
            </ul>
          </div>
        </div>
        <div class="takeaway-bar">
          <strong>Collegamento al progetto:</strong> ecco perché a parità di 300 esempi <code>DistilRoBERTa</code> batte <code>QLoRA 3B</code> (<code>0.6466</code> vs <code>0.3940</code>): è nato per leggere tutta la frase bidirezionalmente!
        </div>`,
      tutorNote: "Questa distinzione architetturale è uno dei punti più apprezzati all'orale perché spiega il risultato sperimentale di Fase 5 senza giri di parole.",
    },
    {
      chapter: "Cap. 2 · Deep Learning & Transformer",
      title: "Pre-Training & Transfer Learning: Come Nasce un LLM",
      lead: "Perché un modello sa già cosa significa 'gentle' o 'overwhelmed' prima ancora di vedere il nostro dataset?",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>1. Pre-Training</h3>
            <p>Addestrato su migliaia di miliardi di parole a predire il token successivo (o mascherato). Impara sintassi, semantica e conoscenza del mondo.</p>
          </div>
          <div class="card-box">
            <h3>2. Instruction Tuning</h3>
            <p>Allineato su istruzioni e risposte umane (es. <code>Qwen2.5-3B-Instruct</code>) per seguire comandi in linguaggio naturale.</p>
          </div>
          <div class="card-box">
            <h3>3. Adattamento a Valle</h3>
            <p>Possiamo adattarlo al nostro task in due modi: <strong>senza aggiornare pesi (ICL)</strong> oppure <strong>aggiornandoli (Transfer Learning)</strong>.</p>
          </div>
        </div>`,
      tutorNote: "Qui chiudiamo la parte introduttiva da zero: ora possiedi tutti gli strumenti matematici e concettuali per capire ogni dettaglio del progetto [LLM01].",
    },

    // ========================================================================
    // CAPITOLO 3: IL PROGETTO [LLM01] - SETUP, DATASET & BASELINES (SLIDE 18–22)
    // ========================================================================
    {
      chapter: "Cap. 3 · Setup & Baselines",
      title: "La Traccia 5 ([LLM01]) e le 3 Domande di Ricerca",
      lead: "Obiettivo: confrontare sullo stesso LLM Zero-Shot, One-Shot, Few-Shot e Transfer Learning sotto vincoli realistici di GPU.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>RQ1: Scaling ICL vs Retrieval</h3>
            <p>Aggiungere più esempi statici nel prompt migliora davvero un LLM 3B, oppure il <strong>retrieval semantico</strong> risolve la distrazione?</p>
          </div>
          <div class="card-box">
            <h3>RQ2: Calibrazione & Ordine</h3>
            <p>Quanto pesano il bias a priori sulle etichette e la permutazione dell'ordine delle dimostrazioni?</p>
          </div>
          <div class="card-box dark">
            <h3>RQ3: Parità Transfer Learning</h3>
            <p>A parità di 30–300 esempi etichettati, conviene <strong>QLoRA 4-bit</strong> su <code>Qwen2.5-3B</code> o fine-tuning di <code>DistilRoBERTa</code>?</p>
          </div>
        </div>
        <div class="takeaway-bar">
          <strong>Rigore metodologico:</strong> ogni esperimento few-shot è ripetuto su <strong>3 seed stratificati</strong> (<code>42, 123, 456</code>) e isolato dal Test set.
        </div>`,
      tutorNote: "Presentare il progetto per domande di ricerca (RQ1, RQ2, RQ3) mostra subito ai tutor che non hai fatto prove a caso, ma un'indagine scientifica controllata.",
    },
    {
      chapter: "Cap. 3 · Setup & Baselines",
      title: "Dataset dair-ai/emotion & Protocollo Anti-Leakage",
      lead: "Classificazione di tweet inglesi in 6 emozioni con forte sbilanciamento naturale delle classi.",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Pulizia e Numeri Esatti</h3>
              <ul class="slide-list">
                <li><strong>6 classi:</strong> <code>sadness</code>, <code>joy</code>, <code>love</code>, <code>anger</code>, <code>fear</code>, <code>surprise</code>.</li>
                <li><strong>Split verificati (0 overlap):</strong> Train <strong>15.953</strong> | Validation <strong>1.995</strong> | Test <strong>2.000</strong>.</li>
                <li><strong>Sbilanciamento (~9.3x):</strong> <code>joy</code> (33.5%) e <code>sadness</code> (29.2%) dominano; <code>surprise</code> pesa solo il <strong>3.3%</strong> sul test.</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig0_class_distribution.png" alt="Distribuzione delle 6 classi emotive su Train, Validation e Test">
          </div>
        </div>`,
      tutorNote: "Fai notare che Validation e Test rispecchiano le stesse proporzioni del Train (split stratificato), e che tutti i duplicati cross-split sono stati rimossi prima della Fase 2.",
    },
    {
      chapter: "Cap. 3 · Setup & Baselines",
      title: "Stack Hardware & Architetture Scelte",
      lead: "Tutto eseguito al 100% in locale su una singola GPU consumer con modelli open-weights non-gated.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Hardware & Software</h3>
            <ul class="slide-list">
              <li><strong>GPU:</strong> NVIDIA RTX 4070 Ti (<strong>12 GB VRAM</strong>).</li>
              <li><strong>Stack:</strong> Python 3.12, PyTorch 2.14.1+cu126, precisione <code>bfloat16</code>.</li>
              <li><strong>Riproducibilità:</strong> orchestratore <code>run_all.py</code> + suite <code>pytest</code> automatica.</li>
            </ul>
          </div>
          <div class="card-box">
            <h3>I 3 Modelli Neurali + Baseline ML</h3>
            <ul class="slide-list">
              <li><strong>LLM Decoder:</strong> <code>Qwen/Qwen2.5-3B-Instruct</code>.</li>
              <li><strong>Encoder Compatto:</strong> <code>distilroberta-base</code> (82M parametri).</li>
              <li><strong>Retrieval & Probe:</strong> <code>all-MiniLM-L6-v2</code> (384 dim).</li>
              <li><strong>Classiche:</strong> Dummy Majority, TF-IDF + Logistic Regression.</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Sottolinea il vincolo realistico dei 12 GB di VRAM: giustifica perfettamente la scelta di un LLM da 3B e dell'uso di QLoRA a 4 bit.",
    },
    {
      chapter: "Cap. 3 · Setup & Baselines",
      title: "Baseline Classiche: Perché TF-IDF + LogReg fa 0.8394",
      lead: "Prima di usare reti da miliardi di parametri, un informatico serio costruisce sempre baseline semplici e veloci.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>Dummy Majority</h3>
            <p>Predice sempre <code>joy</code>. Acc <code>0.347</code>, <strong>Macro-F1 <code>0.086</code></strong>, AUC <code>0.500</code>. È il nostro pavimento zero.</p>
          </div>
          <div class="card-box">
            <h3>MiniLM Linear Probe</h3>
            <p>Congela gli embedding di <code>all-MiniLM-L6-v2</code> e allena solo un classificatore lineare sopra: <strong>Macro-F1 <code>0.590</code></strong> (AUC <code>0.908</code>).</p>
          </div>
          <div class="card-box dark">
            <h3>TF-IDF + LogReg (Full)</h3>
            <p>Conta quanto ogni parola è rara e discriminante. Su 15.953 esempi raggiunge <strong><code>0.8394</code> Macro-F1</strong> (AUC <code>0.986</code>) a <code>&lt;0.01 ms/es</code>!</p>
          </div>
        </div>
        <div class="takeaway-bar">
          <strong>Attenzione al confronto equo:</strong> TF-IDF fa <code>0.8394</code> usando tutti i <strong>15.953</strong> esempi! Con soli 5 esempi/classe crolla a <code>0.161</code>.
        </div>`,
      tutorNote: "Questa slide ti protegge dalla domanda trabocchetto 'se TF-IDF fa 0.8394, perché usiamo gli LLM?'. Risposta: perché a 0–30 esempi TF-IDF crolla a 0.161!",
    },
    {
      chapter: "Cap. 3 · Setup & Baselines",
      title: "Scoring Deterministico su Log-Probabilità per gli LLM",
      lead: "Come valutiamo Qwen2.5-3B senza errori di parsing e ottenendo probabilità continue per la ROC-AUC?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Il trucco dei 6 Verbalizzatori</h3>
            <p>Invece di far generare testo libero al modello (che a volte scrive frasi extra o formati sbagliati), passiamo il prompt e leggiamo le <strong>log-probabilità del token successivo</strong> esattamente sui 6 nomi delle emozioni:</p>
            <div class="formula-box">p(y=c | x) = exp(&ell;_c(x)) / &sum;_j exp(&ell;_j(x))</div>
          </div>
          <div class="card-box dark">
            <h3>Validazione Sperimentale</h3>
            <ul class="slide-list">
              <li>Zero errori di formattazione.</li>
              <li>Genera probabilità continue &rarr; <strong>ROC-AUC nativa</strong>.</li>
              <li>Validato su 100 esempi di validation: <strong>96% di accordo esatto</strong> con la generazione greedy!</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Questo è un punto metodologico da ricercatore vero: spiega a Gurioli che hai verificato il 96% di accordo tra log-probabilità e generazione greedy.",
    },

    // ========================================================================
    // CAPITOLO 4: IN-CONTEXT LEARNING, RETRIEVAL & CALIBRAZIONE (SLIDE 23–27)
    // ========================================================================
    {
      chapter: "Cap. 4 · In-Context Learning",
      title: "In-Context Learning (Brown et al., 2020)",
      lead: "Adattare un LLM solo cambiando il testo del prompt, senza calcolare un solo gradiente né aggiornare pesi.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>Zero-Shot (0 demo)</h3>
            <p>Solo istruzione + lista delle 6 classi + tweet da classificare. Il modello usa solo la conoscenza pre-addestrata.</p>
            <p class="mono"><strong>Macro-F1: 0.4812</strong></p>
          </div>
          <div class="card-box">
            <h3>One-Shot (1 demo totale)</h3>
            <p>Aggiungiamo un singolo esempio <code>Text / Emotion</code> prima della domanda.</p>
            <p class="mono"><strong>Macro-F1: 0.4884 &plusmn; 0.0134</strong></p>
          </div>
          <div class="card-box">
            <h3>Few-Shot Statico (1/3/5 per classe)</h3>
            <p>Aggiungiamo 6, 18 oppure 30 esempi casuali bilanciati per classe presi dal training pool.</p>
            <p class="mono"><strong>Cosa succede? &rarr; Prossima slide!</strong></p>
          </div>
        </div>`,
      tutorNote: "Nota che nell'ICL i pesi della rete neurale sono completamente congelati: l'apprendimento avviene solo nelle attivazioni temporanee del contesto.",
    },
    {
      chapter: "Cap. 4 · In-Context Learning",
      title: "RQ1: Il Fenomeno dell'Over-Prompting nell'ICL Statico",
      lead: "Sorpresa sperimentale: più dimostrazioni casuali mettiamo nel prompt, più le prestazioni crollano!",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Degrado Monotonico (3 seed)</h3>
              <ul class="slide-list">
                <li><strong>Zero-Shot:</strong> <code>0.4812</code> (13.3 ms/es)</li>
                <li><strong>1-Shot totale:</strong> <code>0.4884</code> (11.2 ms/es)</li>
                <li><strong>1-Shot/classe (6 demo):</strong> <code>0.4397</code></li>
                <li><strong>3-Shot/classe (18 demo):</strong> <code>0.4331</code></li>
                <li><strong>5-Shot/classe (30 demo):</strong> <strong><code>0.3685</code></strong> (<strong>126.7 ms/es</strong>)</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig1_icl_ablation.png" alt="Ablazione ICL statico vs Retrieval semantico e sensibilità all'ordine">
          </div>
        </div>`,
      tutorNote: "Questo grafico (Figura 1) è il cuore della prima metà del progetto: mostra la curva rossa che scende da 0.488 a 0.368 mentre la curva verde del Retrieval sale a 0.600!",
    },
    {
      chapter: "Cap. 4 · In-Context Learning",
      title: "Perché l'ICL Statico Degrada a Scala 3B?",
      lead: "Tre meccanismi spiegano il crollo da 0.4884 a 0.3685 e l'esplosione della latenza a 126.7 ms/esempio.",
      html: `
        <div class="grid-3">
          <div class="card-box">
            <h3>1. Diluizione dell'Attenzione</h3>
            <p>Con 30 tweet casuali nel prompt, l'istruzione iniziale si allontana e il budget di attenzione si disperde su esempi non pertinenti.</p>
          </div>
          <div class="card-box">
            <h3>2. Recency Bias & Rumore</h3>
            <p>Il modello tende a imitare le ultime etichette viste nel prompt e viene confuso da sovrapposizioni lessicali spurie.</p>
          </div>
          <div class="card-box dark">
            <h3>3. Prefill Quadratico</h3>
            <p>La latenza passa da <code>13.3 ms</code> a <code>126.7 ms/es</code> (quasi <strong>10x più lento</strong>) perché l'attenzione elabora prefissi 10 volte più lunghi!</p>
          </div>
        </div>`,
      tutorNote: "Se ti chiedono perché aumenta la latenza: il modello ha sempre 3B parametri, ma la fase di prefill del prompt cresce con il numero di token di input.",
    },
    {
      chapter: "Cap. 4 · In-Context Learning",
      title: "KATE: Il Retrieval Semantico Risolve l'Over-Prompting",
      lead: "Invece di scegliere 6 o 12 esempi a caso, scegliamo gli esempi più simili al tweet che dobbiamo classificare!",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Come funziona (Liu et al., 2022)</h3>
            <ul class="slide-list">
              <li>Calcoliamo gli embedding <code>all-MiniLM-L6-v2</code> del training set (zero leakage!).</li>
              <li>Per ogni tweet di test, recuperiamo i <strong>k vicini più prossimi</strong> tramite similarità coseno.</li>
              <li>Inseriamo solo quei <code>k</code> esempi nel prompt.</li>
            </ul>
          </div>
          <div class="card-box dark">
            <h3>Risultati Straordinari (Zero Training)</h3>
            <ul class="slide-list">
              <li>Random-6: <code>0.4346 &plusmn; 0.0119</code></li>
              <li><strong>Retrieval-6:</strong> <code>0.5874</code> (<code>+0.1528</code> su Random-6!)</li>
              <li><strong>Retrieval-12:</strong> <strong><code>0.6002</code> Macro-F1</strong>, <code>0.697</code> Acc, <code>0.9012</code> ROC-AUC (43.4 ms/es).</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Retrieval-12 è il campione assoluto tra i metodi senza addestramento: supera lo Zero-Shot di +0.1190 punti di Macro-F1.",
    },
    {
      chapter: "Cap. 4 · In-Context Learning",
      title: "RQ2: Order Sensitivity & Contextual Calibration",
      lead: "Anche senza cambiare gli esempi, l'ordine e i bias intrinseci dell'LLM spostano le predizioni.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Prompt Order Sensitivity (Lu et al., 2022)</h3>
            <p>Abbiamo preso gli <strong>stessi identici 6 esempi</strong> (seed 42) e li abbiamo ordinati in 4 permutazioni diverse:</p>
            <ul class="slide-list">
              <li>Migliore (<code>reversed</code>): <code>0.458</code> Macro-F1</li>
              <li>Peggiore (<code>perm_b</code>): <code>0.423</code> Macro-F1</li>
              <li><strong>Spread = 0.0343 Macro-F1</strong> dovuto al solo ordine!</li>
            </ul>
          </div>
          <div class="card-box">
            <h3>Contextual Calibration (Zhao et al., 2021)</h3>
            <p>Interroghiamo il modello su un input vuoto/neutro (<code>"N/A"</code>) per misurare i suoi bias di base <code>p_cf(y)</code> e poi riscaliamo:</p>
            <div class="formula-box">p_hat(y|x) &prop; p(y|x) / p_cf(y)</div>
            <p>Zero-Shot sale da <code>0.4812</code> a <strong><code>0.5050</code> (+0.0238)</strong> a costo extra nullo per campione!</p>
          </div>
        </div>`,
      tutorNote: "Ricorda che l'input 'N/A' viene valutato una volta sola per il prompt template: quindi la calibrazione contestuale non aggiunge neanche 1 millisecondo per test sample.",
    },

    // ========================================================================
    // CAPITOLO 5: TRANSFER LEARNING FEW-SHOT (SLIDE 28–32)
    // ========================================================================
    {
      chapter: "Cap. 5 · Transfer Learning Few-Shot",
      title: "Fine-Tuning di un Encoder Compatto: DistilRoBERTa (82M)",
      lead: "Quando abbiamo da 30 a 300 esempi etichettati, possiamo aggiornare direttamente i pesi di un encoder leggero.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Architettura & Training</h3>
            <ul class="slide-list">
              <li>Modello: <code>distilbert/distilroberta-base</code> (82M parametri, attention bidirezionale).</li>
              <li>Aggiungiamo una testa lineare a 6 uscite sopra il token iniziale.</li>
              <li><code>AdamW (lr=3e-5)</code>, cosine warmup, <code>max_length=128</code>, Early Stopping (<code>patience=5</code>).</li>
            </ul>
          </div>
          <div class="card-box dark">
            <h3>Vantaggi Immediati</h3>
            <ul class="slide-list">
              <li>Occupa pochissima VRAM (&lt;2 GB in <code>bf16</code>).</li>
              <li>Inferenza fulminea: <strong>0.15 ms/esempio</strong> (6.600 tweet al secondo!).</li>
              <li>Upper bound Full Train (15.953 es.): <strong>0.8854 Macro-F1</strong>, <strong>0.9966 ROC-AUC</strong>.</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "DistilRoBERTa è una versione distillata (più piccola e veloce del 40%) di RoBERTa, che conserva oltre il 95% della comprensione linguistica.",
    },
    {
      chapter: "Cap. 5 · Transfer Learning Few-Shot",
      title: "LoRA & QLoRA da Zero: Adattare un 3B in 12 GB di VRAM",
      lead: "Come si fa fine-tuning su Qwen2.5-3B senza far esplodere la memoria della RTX 4070 Ti?",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>LoRA (Hu et al., 2022)</h3>
            <p>Congeliamo i pesi giganti <code>W_0</code> e aggiungiamo due matrici piccole di basso rango <code>B</code> e <code>A</code>:</p>
            <div class="formula-box">W = W_0 + (&alpha; / r) &middot; B A</div>
            <p>Nel progetto: rango <code>r=16</code>, <code>&alpha;=32</code>, dropout <code>0.05</code> su <code>q/k/v/o_proj</code> + testa <code>score</code>.</p>
          </div>
          <div class="card-box dark">
            <h3>QLoRA (Dettmers et al., 2023)</h3>
            <ul class="slide-list">
              <li>Comprimiamo i pesi congelati <code>W_0</code> da 16 bit a <strong>4-bit NormalFloat (NF4)</strong> con doppia quantizzazione.</li>
              <li>Eseguiamo i calcoli in <code>bfloat16</code>.</li>
              <li><strong>Parametri addestrabili:</strong> appena lo <strong>0.433%</strong> del totale!</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Fai attenzione a distinguere bene: i pesi base W_0 sono memorizzati a 4 bit NF4 per risparmiare VRAM, ma il calcolo forward/backward avviene in bfloat16!",
    },
    {
      chapter: "Cap. 5 · Transfer Learning Few-Shot",
      title: "RQ3: Curve Few-Shot (N=5..50) & Punto di Sorpasso",
      lead: "Confronto alla pari tra tutti i paradigmi da 30 (N=5) fino a 300 esempi totali (N=50) su 3 seed.",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>I Numeri del Confronto (Macro-F1)</h3>
              <ul class="slide-list">
                <li><strong>N=5 (30 es.):</strong> Retrieval-12 (<code>0.600</code>) domina; DistilRoBERTa <code>0.215</code>, QLoRA <code>0.169</code>.</li>
                <li><strong>N=10 / N=20:</strong> DistilRoBERTa sale <code>0.346 &rarr; 0.413</code>; QLoRA fatica (<code>0.191 &rarr; 0.198</code>).</li>
                <li><strong>N=50 (300 es.):</strong> <strong>DistilRoBERTa tocca <code>0.6466</code></strong> (sorpassa Retrieval-12!), mentre QLoRA si ferma a <code>0.3940</code>.</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig2_fewshot_vs_transfer.png" alt="Curve Few-Shot Scaling e trade-off accuratezza-latenza">
          </div>
        </div>`,
      tutorNote: "Nel pannello (a) vedi esattamente il punto di incrocio tra la curva blu di DistilRoBERTa e la linea verde tratteggiata di Retrieval-12 tra N=20 e N=50!",
    },
    {
      chapter: "Cap. 5 · Transfer Learning Few-Shot",
      title: "Frontiera di Pareto: Velocità 60x e 289x",
      lead: "Guardando il pannello (b) della Figura 2: in produzione non conta solo la Macro-F1, ma anche quanto costa ogni predizione.",
      html: `
        <div class="grid-3">
          <div class="card-box dark">
            <h3>DistilRoBERTa (N=50)</h3>
            <p class="mono"><strong>0.15 ms / esempio</strong></p>
            <p>Massima Macro-F1 few-shot (<code>0.6466</code>) e latenza minima: sta sulla frontiera di Pareto in alto a sinistra!</p>
          </div>
          <div class="card-box">
            <h3>QLoRA Qwen2.5-3B (N=50)</h3>
            <p class="mono"><strong>9.05 ms / esempio</strong></p>
            <p><strong>60 volte più lento</strong> di DistilRoBERTa e con 0.253 punti di Macro-F1 in meno (<code>0.3940</code>).</p>
          </div>
          <div class="card-box">
            <h3>Retrieval-12 ICL</h3>
            <p class="mono"><strong>43.4 ms / esempio</strong></p>
            <p><strong>289 volte più lento</strong> di DistilRoBERTa perché deve elaborare 12 esempi nel prefisso per ogni singolo test.</p>
          </div>
        </div>`,
      tutorNote: "Perché DistilRoBERTa batte QLoRA 3B? Architettura bidirezionale nativa per la classificazione + tutti gli 82M parametri adattabili vs solo lo 0.433% su decoder causale.",
    },
    {
      chapter: "Cap. 5 · Transfer Learning Few-Shot",
      title: "Sweep Learning Rate & Conferma Scaling (Figura 5)",
      lead: "Isoliamo una variabile alla volta (Lecture 2 Slide 92): come reagisce DistilRoBERTa N=50 a 4 diversi Learning Rate?",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Pannello (a): Sweep LR (10 epoche)</h3>
              <ul class="slide-list">
                <li><code>5e-6</code>: sotto-addestra (<strong>F1 0.164</strong>).</li>
                <li><code>3e-5</code>: convergenza liscia e stabile (<strong>F1 0.633</strong>).</li>
                <li><code>1e-4</code>: picco <strong>F1 0.685</strong> ma forte picco di instabilità all'epoca 5.</li>
                <li><code>5e-4</code>: diverge e collassa sulla classe maggioritaria (<strong>F1 0.086</strong>!).</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig5_training_dynamics_scaling.png" alt="Sweep Learning Rate su DistilRoBERTa e Feature Scaling GD">
          </div>
        </div>`,
      tutorNote: "Fai notare che nel pannello (b) ritrovi il confronto diretto del Feature Scaling GD (1497x): è una figura doppia che lega insieme Lecture 1 e Lecture 2.",
    },

    // ========================================================================
    // CAPITOLO 6: ERROR ANALYSIS, DECISIONI & PREPARAZIONE FINALE (SLIDE 33–38)
    // ========================================================================
    {
      chapter: "Cap. 6 · Error Analysis & Orale",
      title: "Error Analysis: Matrici di Confusione & Transizioni",
      lead: "Non basta dire 'il modello fa 0.600': dove sbaglia e quali errori vengono risolti passando da un paradigma all'altro?",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Transizioni su 2.000 Test</h3>
              <ul class="slide-list">
                <li><strong>302 errori</strong> dello Zero-Shot risolti da <code>Retrieval-12</code>.</li>
                <li><strong>228 ulteriori errori</strong> di Retrieval-12 risolti da <code>DistilRoBERTa (N=50)</code>.</li>
                <li>Solo <strong>51 esempi (2.55%)</strong> restano sbagliati da tutti i modelli.</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig3_confusion_matrices.png" alt="Matrici di confusione normalizzate per riga">
          </div>
        </div>`,
      tutorNote: "Osserva le diagonali che diventano sempre più blu scuro andando da sinistra (Zero-Shot) a destra (DistilRoBERTa Full), soprattutto su anger e love.",
    },
    {
      chapter: "Cap. 6 · Error Analysis & Orale",
      title: "Curve ROC-AUC: Separabilità Probabilistica (Figura 4)",
      lead: "Come si legge la Figura 4 davanti ai tutor in 20 secondi netti.",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>Lettura Guidata</h3>
              <ul class="slide-list">
                <li><strong>Pannello (a) Macro-Average:</strong> dal caso Dummy (diagonale <code>0.500</code>) saliamo a Zero-Shot (<code>0.804</code>), Retrieval-12 (<code>0.901</code>), DistilRoBERTa-50 (<code>0.927</code>), fino a DistilRoBERTa Full (<strong><code>0.997</code></strong>).</li>
                <li><strong>Pannello (b) Per-Classe (Ret-12):</strong> tutte le classi superano <code>0.86</code> AUC, con <code>surprise</code> (<code>0.863</code>) e <code>love</code> (<code>0.878</code>) più difficili.</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig4_roc_curves.png" alt="Curve ROC macro-mediate e per classe">
          </div>
        </div>`,
      tutorNote: "Più la curva spinge verso l'angolo in alto a sinistra (TPR=1, FPR=0), migliore è il modello. Pivi adora vedere questo grafico!",
    },
    {
      chapter: "Cap. 6 · Error Analysis & Orale",
      title: "F1 per Classe & 3 Casi Qualitativi Reali (Figura 6 + Tab. 3)",
      lead: "Le classi minoritarie (love 8.0%, surprise 3.3%) spiegano il divario tra ICL e Transfer Learning.",
      html: `
        <div class="split-figure">
          <div>
            <div class="card-box">
              <h3>3 Esempi Reali dal Test Set</h3>
              <ul class="slide-list">
                <li><strong>Risolto da Ret-12:</strong> <em>"i feel more gentle that way wth"</em> (Vero: <code>love</code>, ZS: <code>joy</code> &rarr; Ret-12: <strong><code>love</code></strong>).</li>
                <li><strong>Risolto da Transfer:</strong> <em>"i feel overwhelmed how about you"</em> (Vero: <code>surprise</code>, ZS: <code>sadness</code>, Ret-12: <code>fear</code> &rarr; Enc-50: <strong><code>surprise</code></strong>).</li>
                <li><strong>Tutti errati:</strong> <em>"i also do feel passionate about teaching"</em> (Vero: <code>love</code> &rarr; tutti predicono <code>joy</code> per ambiguità semantica).</li>
              </ul>
            </div>
          </div>
          <div class="figure-card">
            <img src="../report/figures/fig6_per_class_f1_breakdown.png" alt="Breakdown F1 per singola classe emotiva">
          </div>
        </div>`,
      tutorNote: "Portare un esempio concreto letto dal test set dimostra che hai davvero ispezionato i dati e non ti sei fermato ai numeri aggregati.",
    },
    {
      chapter: "Cap. 6 · Error Analysis & Orale",
      title: "Benchmark Completo & Linee Guida Decisionali",
      lead: "Tabella riepilogativa di tutti i modelli e albero decisionale per scegliere in azienda.",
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
            <h3>Regole Operative</h3>
            <ul class="slide-list">
              <li><strong>0–30 esempi (N&le;5):</strong> usa <strong>Retrieval-12 ICL</strong> (<code>0.600</code>) o Zero-Shot Calibrato (<code>0.505</code>).</li>
              <li><strong>N&ge;50 esempi/classe:</strong> fine-tuning di <strong>DistilRoBERTa</strong> (<code>0.647</code>, 289x più veloce).</li>
              <li><strong>N&gt;1000 o solo CPU:</strong> prova prima <strong>TF-IDF + LogReg</strong> (<code>0.8394</code>).</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Tieni questa slide aperta se i tutor ti chiedono un numero puntuale: ha tutto il riassunto del progetto in un colpo d'occhio.",
    },
    {
      chapter: "Cap. 6 · Error Analysis & Orale",
      title: "Limiti Onesti, Riproducibilità & 4 Trabocchetti",
      lead: "Come rispondere con sicurezza alle domande critiche di Pivi e Gurioli.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>Limiti Dichiarati & Riproducibilità</h3>
            <ul class="slide-list">
              <li><strong>Limiti:</strong> un solo dataset breve inglese e LLM 3B per il vincolo 12 GB VRAM (modelli &ge;70B o generativi scalano diversamente).</li>
              <li><strong>Riproducibilità:</strong> <code>run_all.py</code>, zero leakage, 3 seed, suite <code>pytest</code> automatica, 2 report NeurIPS 2026 (EN/IT).</li>
            </ul>
          </div>
          <div class="card-box dark">
            <h3>4 Trabocchetti Pronti</h3>
            <ul class="slide-list">
              <li><strong>TF-IDF 0.839 vs ICL?</strong> A N=5 TF-IDF fa 0.161! Confronto solo a parità di budget.</li>
              <li><strong>Perché 126.7 ms a 30 demo?</strong> Prefill quadratico sulla lunghezza del prompt.</li>
              <li><strong>Seed su Full &amp; Sweep?</strong> 3 seed su few-shot; seed 42 fisso su Full/LR per isolare 1 variabile.</li>
              <li><strong>Errori parsing LLM?</strong> Nessuno: log-probabilità con 96% accordo greedy.</li>
            </ul>
          </div>
        </div>`,
      tutorNote: "Questa slide è il tuo scudo anti-trabocchetti. Leggi le 4 domande prima dell'orale per avere risposte automatiche e precise.",
    },
    {
      chapter: "Cap. 6 · Error Analysis & Orale",
      title: "Mappa Finale Da Zero a 30L (Riepilogo in 60 Secondi)",
      lead: "Tutto il percorso in quattro blocchi mentali pronti per prendere il massimo dei voti.",
      html: `
        <div class="grid-2">
          <div class="card-box">
            <h3>1. Basi & Rigore (Pivi)</h3>
            <p>Dataset pulito senza leakage (<code>15.953/1.995/2.000</code>), Accuracy Paradox gestito con <code>Macro-F1</code> + <code>ROC-AUC</code>, Feature Scaling verificato (<code>1497.1x</code>).</p>
          </div>
          <div class="card-box">
            <h3>2. ICL & Calibrazione (Gurioli)</h3>
            <p>Scoring su log-prob (96% accordo), scoperto <em>over-prompting</em> statico (<code>0.488 &rarr; 0.368</code>), risolto con <strong>Retrieval-12</strong> (<code>0.6002</code>) + Calibrazione (<code>0.5050</code>).</p>
          </div>
          <div class="card-box">
            <h3>3. Transfer Learning (Pivi + Gurioli)</h3>
            <p>A <code>N=50</code>, <strong>DistilRoBERTa</strong> (<code>0.6466</code>, bidirezionale) batte QLoRA 4-bit (<code>0.3940</code>, 0.433% param.) ed è <code>60x/289x</code> più veloce.</p>
          </div>
          <div class="card-box dark">
            <h3>4. Prossimo Passo</h3>
            <p>Allenati sui 6 simulatori visivi e sulle 24 Q&amp;A nello <strong>Study Lab</strong>, poi ripassa il <strong>Copione da 12 minuti</strong> per la chiamata su Teams!</p>
          </div>
        </div>`,
      tutorNote: "Complimenti: hai coperto tutto dalla programmazione classica fino a QLoRA e all'Error Analysis. Sei pronto per esporre con sicurezza e prendere 30L!",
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
    const slide = SLIDES[currentIndex];
    const numStr = String(currentIndex + 1).padStart(2, "0");
    stageEl.innerHTML = `<article class="slide-canvas entering">${renderSlideHTML(slide, currentIndex)}</article>`;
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

  // Fallback light-dismiss for <dialog closedby="any">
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
    if (tocDialog.open) return;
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
