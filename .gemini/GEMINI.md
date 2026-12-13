# Regole Progetto ThomasMazzeo — Risparmio Token e Qualità

## 1. Esplorazione con Graphify
- PRIMA di usare grep, cercare file o aprire pagine in `public/`, consulta obbligatoriamente la skill graphify o leggi solo le sezioni rilevanti di `graphify-out/GRAPH_REPORT.md`.
- Questo progetto contiene oltre 150 pagine HTML didattiche autonome: non leggere mai più file simili per confrontarli; aprine al massimo UNO (il più recente o nella stessa cartella) come template di riferimento.
- Ignora sempre `scratch/` e `Old Slides/` salvo richiesta esplicita.
- Esegui `graphify update` solo quando crei, rinomini o elimini file nel repository, prima di chiudere il task.

## 2. Editing Chirurgico e Memoria (STATE.md)
- Quando modifichi file esistenti, usa sempre sostituzioni mirate (patch/diff) sulle sole righe interessate; non riscrivere mai interi file già esistenti se non strettamente necessario.
- Nella stessa chat, non rileggere file appena creati o modificati nei turni precedenti.
- Durante sessioni multi-step, mantieni aggiornato `.gemini/STATE.md` (massimo 40 righe, sovrascrivendo e compattando i punti già completati) con: obiettivo della sessione, file creati/modificati e prossimi passaggi.
- Quando `.gemini/STATE.md` supera le 35 righe o completi un blocco logico di lavoro, aggiungi a fine risposta: "Consiglio di aprire una nuova chat e scrivere 'Continua da STATE.md' per azzerare il peso della cronologia."

## 3. Output Compatto Selettivo
- Conferme esecutive: Quando crei o modifichi file su istruzioni chiare, rispondi in chat in modo telegrafico (max 2-3 righe con i file toccati e l'esito). Non stampare mai in chat il codice completo già scritto nei file.
- Eccezioni a qualità piena: Disattiva lo stile telegrafico e rispondi in modo completo quando analizzi un bug, progetti l'architettura o scrivi contenuti didattici/lezioni/consegne per gli studenti (nei file HTML usa sempre un italiano chiaro, completo e ben strutturato).
