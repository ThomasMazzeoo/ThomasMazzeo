# Memoria Tecnica: Automazione Google Sites & Google Workspace nel Browser

Note operative sui bug incontrati durante la costruzione automatica dei laboratori (EcoPack S.p.A.) su **Google Sites**, **Google Moduli** e **Google Fogli**, e sulle soluzioni verificate che li risolvono.

---

## 1. Testo che scompare al cambio di focus (Editor `contenteditable`)
- **Sintomo:** scrivendo o modificando testo tramite DOM (`textContent`, `innerText`, `innerHTML`), il testo appare a schermo ma sparisce non appena si esce dal blocco o si apre l'Anteprima.
- **Causa:** Google Sites mantiene uno stato interno separato dal DOM e sincronizza su Drive solo quando riceve eventi nativi di input da tastiera dentro il nodo `[contenteditable="true"]` attivo.
- **Soluzione verificata:**
  1. Cliccare direttamente dentro il blocco visibile per attivare `[contenteditable="true"]` (attendere ~400 ms).
  2. Selezionare e svuotare con `Control+a` + `Backspace`.
  3. Inserire il testo con `page.keyboard.insertText(testo)` (seguito eventualmente da `Space` + `Backspace` per forzare il dirty-state).
  4. Cliccare su un'area neutra (es. margine sinistro vuoto `x=15, y=300`) e attendere la conferma `"Tutte le modifiche sono state salvate in Drive"`.

## 2. Caratteri duplicati durante la digitazione rapida (`keyboard.type`)
- **Sintomo:** usando `page.keyboard.type(...)` subito dopo il focus su un nuovo blocco compaiono prefissi duplicati (es. `PriPrima...`).
- **Causa:** race condition tra il montaggio/re-render del `contenteditable` al primo tasto e la coda veloce di eventi `keydown`/`keyup`.
- **Soluzione verificata:** usare `page.keyboard.insertText(...)` al posto di `keyboard.type(...)` dopo aver atteso ~400 ms dal click di attivazione.

## 3. Gruppi Comprimibili (`Gruppo comprimibile`): la barra flottante copre il Titolo
- **Sintomo:** compilando prima il corpo (`c1`) di un Gruppo Comprimibile e poi cliccando il titolo (`c0`), il click finisce sul menu a tendina *"Stili"* della barra di formattazione flottante, mandando in loop l'editor.
- **Causa:** quando la cella del corpo è a fuoco, Google Sites posiziona la barra flottante proprio sopra la cella del titolo dello stesso blocco.
- **Soluzione verificata:**
  1. Prima di **ogni** cella, premere `Escape` e cliccare il margine sinistro vuoto (`x=15, y=300`) + attendere ~300 ms per chiudere qualsiasi barra flottante.
  2. Compilare **sempre prima il Titolo (`c0`)**, poi cliccare fuori per chiudere la barra e salvare, e **solo dopo** cliccare e compilare il **Corpo (`c1`)**.

## 4. Selettore Immagini (`OnePick` / `docs.google.com/picker`) con errore 401
- **Sintomo:** cliccando *Immagini → Seleziona* in Google Sites, l'iframe `docs.google.com/picker/v2/home` restituisce `HTTP 401` o apre un popup `OnePick` bloccato/non utilizzabile nel browser integrato anche se `sites.google.com` è autenticato.
- **Causa:** mismatch di sessione multi-account (`/u/1/` vs `/u/2/`) o restrizioni di cross-origin popup/auth di `OnePick` nel webview.
- **Soluzione verificata:**
  - Non bloccarsi sul popup `OnePick` se non è strettamente necessario: se l'iframe Picker dà 401, procedere con i testi/layout/pulsanti/footer/pagine su Sites e far caricare eventuali immagini Google Immagini dall'utente (oppure usare immagini già presenti in Drive se il pannello laterale Drive è autenticato sullo stesso account).

## 5. Multi-account Google (`/u/1/` vs `/u/2/`) tra Sites e Moduli/Fogli
- **Sintomo:** `sites.google.com/u/2/` è già loggato, ma aprendo `docs.google.com/forms/` si finisce su `/u/1/` o su `accounts.google.com`.
- **Soluzione verificata:** verificare sempre l'indice utente nell'URL (`/u/2/` per l'account del sito EcoPack) e chiedere il login dell'utente nel browser integrato prima di operare su Moduli e Fogli.
