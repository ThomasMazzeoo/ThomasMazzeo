/**
 * ============================================================================
 * VERIFICA PRATICA BLINDATA SU FOGLI GOOGLE — GOOGLE APPS SCRIPT (Codice.gs)
 * Livello: 3ª Superiore | Docente: Thomas Mazzeo
 * ============================================================================
 * ISTRUZIONI RAPIDE:
 * 1. Inserisci qui sotto gli ID reali dei 3 elementi su Google Drive:
 *    - TEMPLATE_ID: ID del Foglio Google modello con la traccia della verifica
 *    - CARTELLA_CONSEGNE_ID: ID della cartella Drive dove salvare le copie
 *    - LOG_SPREADSHEET_ID: ID del Foglio Google di log del docente
 * 2. Incolla Index.html in un secondo file HTML chiamato esattamente "Index".
 * 3. Pubblica -> Distribuisci -> Nuova distribuzione -> App web:
 *    - Esegui come: Me (account docente)
 *    - Chi ha accesso: Chiunque
 * ============================================================================
 */

// --- CONFIGURAZIONE DOCENTE (SOSTITUISCI CON I TUOI ID REALI) ---
const TEMPLATE_ID = 'INSERISCI_QUI_ID_FOGLIO_MODELLO';
const CARTELLA_CONSEGNE_ID = 'INSERISCI_QUI_ID_CARTELLA_CONSEGNE';
const LOG_SPREADSHEET_ID = 'INSERISCI_QUI_ID_FOGLIO_LOG_DOCENTE';
// Opzionale: inserisci l'ID di un Google Doc con la traccia della verifica (se vuoto usa la traccia integrata in Index.html)
const TRACCIA_DOC_ID = '';

// Impostazioni verifica
const EXAM_DURATION_MINUTES = 50;
const MAX_WARNINGS = 3;
// Se true: dopo la consegna imposta sola lettura (VIEW); se false: revoca del tutto la condivisione (PRIVATE)
const LOCK_TO_VIEW_ONLY = false;

/**
 * Entry point della Web App: serve l'interfaccia blindata Index.html
 */
function doGet() {
  const template = HtmlService.createTemplateFromFile('Index');
  template.EXAM_DURATION_MINUTES = EXAM_DURATION_MINUTES;
  template.MAX_WARNINGS = MAX_WARNINGS;

  return template
    .evaluate()
    .setTitle('Verifica Pratica Fogli Google — Ambiente Blindato')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Avvia la verifica per uno studente:
 * 1) Duplica il file TEMPLATE_ID dentro CARTELLA_CONSEGNE_ID
 * 2) Imposta permessi di modifica pubblica (ANYONE_WITH_LINK + EDIT) per l'iframe
 * 3) Registra l'inizio nel foglio di log del docente
 * 4) Restituisce fileId e URL di modifica con ?rm=minimal
 */
function iniziaVerifica(nome, cognome, classe) {
  const cleanNome = sanitizeSegment_(nome);
  const cleanCognome = sanitizeSegment_(cognome);
  const cleanClasse = sanitizeSegment_(classe);

  if (!cleanNome || !cleanCognome || !cleanClasse) {
    throw new Error('Compila correttamente Nome, Cognome e Classe prima di iniziare.');
  }

  validateConfig_();

  const templateFile = DriveApp.getFileById(TEMPLATE_ID);
  const folder = DriveApp.getFolderById(CARTELLA_CONSEGNE_ID);

  const fileName = 'Verifica_Excel_' + cleanClasse + '_' + cleanCognome + '_' + cleanNome;
  const studentFile = templateFile.makeCopy(fileName, folder);

  // Permessi necessari affinché lo studente lavori dentro l'iframe senza blocchi di login
  studentFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.EDIT);
  // Impedisce agli editor di condividere il foglio o modificare i permessi
  studentFile.setShareableByEditors(false);

  const fileId = studentFile.getId();
  const editUrl = 'https://docs.google.com/spreadsheets/d/' + fileId + '/edit';
  const fullStudentName = (cognome.trim() + ' ' + nome.trim()).trim();
  const nowStr = formatTimestamp_(new Date());

  appendLogRow_([
    nowStr,
    'INIZIO_VERIFICA',
    cleanClasse,
    fullStudentName,
    fileId,
    fileName,
    'Copia creata e permessi EDIT attivati',
    'https://docs.google.com/spreadsheets/d/' + fileId + '/edit'
  ]);

  const tracciaParagraphs = loadTracciaParagraphs_();

  return {
    ok: true,
    fileId: fileId,
    fileName: fileName,
    studente: fullStudentName,
    classe: cleanClasse,
    oraInizio: nowStr,
    editUrl: editUrl,
    tracciaParagraphs: tracciaParagraphs
  };
}

function loadTracciaParagraphs_() {
  if (!TRACCIA_DOC_ID) return null;
  try {
    const doc = DocumentApp.openById(TRACCIA_DOC_ID);
    const paras = doc.getBody().getParagraphs()
      .map(function (p) { return p.getText().trim(); })
      .filter(function (t) { return t.length > 0; });
    return paras.length > 0 ? paras : null;
  } catch (e) {
    return null;
  }
}

/**
 * Registra un'infrazione anti-cheating (uscita fullscreen, cambio scheda, cambio finestra)
 */
function registraInfrazione(fileId, studente, tipoInfrazione, conteggio) {
  if (!fileId) return { ok: false, error: 'fileId mancante' };

  const nowStr = formatTimestamp_(new Date());
  const details = (tipoInfrazione || 'Uscita focus/fullscreen') +
    (conteggio ? ' (' + conteggio + '/' + MAX_WARNINGS + ')' : '');

  appendLogRow_([
    nowStr,
    'INFRAZIONE',
    '',
    studente || 'Sconosciuto',
    fileId,
    '',
    details,
    'https://docs.google.com/spreadsheets/d/' + fileId + '/edit'
  ]);

  return { ok: true, timestamp: nowStr };
}

/**
 * Consegna e blocca immediatamente il file dello studente:
 * 1) Rimuove i permessi di scrittura (PRIVATE/NONE o VIEW)
 * 2) Registra l'orario e il motivo di consegna nel foglio di log del docente
 */
function consegnaVerifica(fileId, studente, motivo) {
  if (!fileId) {
    throw new Error('ID file non valido per la consegna.');
  }

  const studentFile = DriveApp.getFileById(fileId);

  if (LOCK_TO_VIEW_ONLY) {
    studentFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } else {
    studentFile.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  }

  const nowStr = formatTimestamp_(new Date());
  const reasonText = motivo || 'Consegna manuale dello studente';
  const lockDesc = LOCK_TO_VIEW_ONLY ? 'Bloccato in sola lettura (VIEW)' : 'Condivisione pubblica revocata (PRIVATE)';

  appendLogRow_([
    nowStr,
    'CONSEGNA',
    '',
    studente || 'Sconosciuto',
    fileId,
    studentFile.getName(),
    reasonText + ' — ' + lockDesc,
    'https://docs.google.com/spreadsheets/d/' + fileId + '/edit'
  ]);

  return {
    ok: true,
    oraConsegna: nowStr,
    statoBlocco: lockDesc
  };
}

/* ============================================================================
 * FUNZIONI DI UTILITÀ INTERNE (LOCK CONCORRENZA & LOG DOCENTE)
 * ============================================================================ */

function appendLogRow_(rowValues) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.openById(LOG_SPREADSHEET_ID);
    let sheet = ss.getSheetByName('Log_Verifica');
    if (!sheet) {
      sheet = ss.insertSheet('Log_Verifica');
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Evento',
        'Classe',
        'Studente',
        'ID File',
        'Nome File',
        'Dettagli',
        'Link Foglio Docente'
      ]);
      sheet.getRange(1, 1, 1, 8).setFontWeight('bold').setBackground('#e0f2fe');
      sheet.setFrozenRows(1);
    }
    sheet.appendRow(rowValues);
  } finally {
    lock.releaseLock();
  }
}

function validateConfig_() {
  if (
    !TEMPLATE_ID || TEMPLATE_ID.indexOf('INSERISCI_QUI') === 0 ||
    !CARTELLA_CONSEGNE_ID || CARTELLA_CONSEGNE_ID.indexOf('INSERISCI_QUI') === 0 ||
    !LOG_SPREADSHEET_ID || LOG_SPREADSHEET_ID.indexOf('INSERISCI_QUI') === 0
  ) {
    throw new Error(
      'Configurazione incompleta in Codice.gs: sostituisci TEMPLATE_ID, CARTELLA_CONSEGNE_ID e LOG_SPREADSHEET_ID.'
    );
  }
}

function sanitizeSegment_(str) {
  return String(str || '')
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-zA-Z0-9À-ÿ_-]/g, '');
}

function formatTimestamp_(date) {
  return Utilities.formatDate(date, Session.getScriptTimeZone() || 'Europe/Rome', 'dd/MM/yyyy HH:mm:ss');
}
