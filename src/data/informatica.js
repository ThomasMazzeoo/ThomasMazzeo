import { createSicurezzaChapter, createWebDesignChapter, createFogliGoogleChapter } from './shared/informatica-chapters.js';

export const informaticaMateria = {
  "id": "informatica",
  "label": "Informatica",
  "icon": "💻",
  "color": "var(--color-cyan)",
  "colorRgb": "0, 245, 255",
  "desc": "Materiali didattici, lezioni ed esercitazioni per le classi.",
  sections: [
    {
      "id": "3l-relazioni-internazionali",
      "title": "3°L Relazioni Internazionali",
      "icon": "🌐",
      "desc": "Materiali didattici, lezioni ed esercitazioni per la classe 3°L RIM.",
      "bonusUrl": "/informatica/bonus/punti-bonus.html?classe=3l",
      chapters: [
        createSicurezzaChapter('3l'),
        createWebDesignChapter('3l'),
        createFogliGoogleChapter('3l')
      ]
    },
    {
      "id": "2h-finanza-marketing",
      "title": "2H Finanza & Marketing",
      "icon": "📈",
      "desc": "Materiali didattici, lezioni ed esercitazioni per la classe 2H AFM.",
      "bonusUrl": "/informatica/bonus/punti-bonus.html?classe=2h",
      chapters: [
        createSicurezzaChapter('2h'),
        createWebDesignChapter('2h'),
        createFogliGoogleChapter('2h')
      ]
    },
    {
      "id": "2g-finanza-marketing",
      "title": "2G Finanza & Marketing",
      "icon": "💼",
      "desc": "Materiali didattici, lezioni ed esercitazioni per la classe 2G AFM.",
      "bonusUrl": "/informatica/bonus/punti-bonus.html?classe=2g",
      chapters: [
        createSicurezzaChapter('2g'),
        createWebDesignChapter('2g'),
        createFogliGoogleChapter('2g')
      ]
    }
  ]
};
