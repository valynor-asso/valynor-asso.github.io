/**
 * VALYNOR — collecte anonyme des réponses au quiz patients
 * Version « projet autonome » : à créer depuis script.google.com (Nouveau projet).
 * Elle écrit dans la feuille privée « Valynor – Résultats quiz » (ID ci-dessous).
 *
 * Installation (5 minutes, une seule fois) :
 * 1. Créer une NOUVELLE feuille Google Sheets privée, par exemple « Valynor – Résultats quiz ».
 *    Ne pas utiliser la feuille « Contenu du site », qui est lisible par tous.
 * 2. Dans cette feuille : Extensions → Apps Script. Effacer le contenu et coller ce fichier.
 * 3. Choisir la fonction « installer » dans la liste et cliquer sur Exécuter (accepter les autorisations).
 *    Elle crée les onglets Réponses, Par question, Par choix et Audience.
 * 4. Déployer → Nouveau déploiement → type « Application Web » :
 *      Exécuter en tant que : Moi    |    Qui a accès : Tout le monde
 * 5. Copier l'URL obtenue (…/exec) dans la constante ENDPOINT du quiz.
 *
 * Ce qui est enregistré : date et heure, type d'événement, un numéro de partie tiré au hasard
 * (non conservé par le navigateur), le quiz, la question, les choix et le résultat.
 * Aucun nom, aucune adresse IP, aucun cookie.
 */

const FEUILLE_ID = '1HCA77-D5Bv-hmmKEOUwdag_sWGVZolGh2jyn8y1zyvs';
const QUIZ = ['general','sein','prostate','orl','poumon','cerveau','digestif','rectum','gyneco','vessie','peau','os','lymphome'];
const EVENTS = ['start','answer','finish'];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (!EVENTS.includes(d.ev) || !QUIZ.includes(d.quiz)) return ok_();
    const cut = (v, n) => String(v == null ? '' : v).slice(0, n);
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    SpreadsheetApp.openById(FEUILLE_ID).getSheetByName('Réponses').appendRow([
      new Date(), d.ev, cut(d.sid, 12), d.quiz, cut(d.q, 8), cut(d.qtext, 300),
      cut(d.sel, 5), cut(d.seltext, 600),
      d.ev === 'answer' ? (d.ok ? 1 : 0) : '',
      d.ev === 'finish' ? Number(d.score) || 0 : '',
      d.ev === 'finish' ? Number(d.total) || 0 : ''
    ]);
    lock.releaseLock();
  } catch (err) { /* requête invalide : ignorée */ }
  return ok_();
}

function ok_() { return ContentService.createTextOutput('ok'); }

function installer() {
  const ss = SpreadsheetApp.openById(FEUILLE_ID);
  const make = (name) => ss.getSheetByName(name) || ss.insertSheet(name);

  const r = make('Réponses');
  r.getRange(1, 1, 1, 11).setValues([['Date','Événement','Partie','Quiz','Question','Intitulé','Choix (lettres)','Choix (texte)','Juste','Score','Sur']]).setFontWeight('bold');
  r.setFrozenRows(1);

  const q = make('Par question');
  q.getRange('A1').setFormula(
    "=QUERY(Réponses!A:K;\"select D, E, F, count(I), avg(I) where B = 'answer' group by D, E, F order by avg(I) label D 'Quiz', E 'Question', F 'Intitulé', count(I) 'Réponses', avg(I) 'Taux de bonnes réponses'\",1)");
  q.getRange('E:E').setNumberFormat('0%');

  const c = make('Par choix');
  c.getRange('A1').setFormula(
    "=QUERY(Réponses!A:K;\"select E, H, count(H) where B = 'answer' group by E, H order by E, count(H) desc label E 'Question', H 'Choix', count(H) 'Nombre'\",1)");

  const a = make('Audience');
  a.getRange('A1').setFormula(
    "=QUERY(Réponses!A:K;\"select D, count(C) where B = 'start' group by D label D 'Quiz', count(C) 'Quiz commencés'\",1)");
  a.getRange('D1').setFormula(
    "=QUERY(Réponses!A:K;\"select D, count(C), avg(J) where B = 'finish' group by D label D 'Quiz', count(C) 'Quiz terminés', avg(J) 'Score moyen'\",1)");
  a.getRange('H1').setFormula(
    "=QUERY(Réponses!A:K;\"select toDate(A), count(C) where B = 'start' group by toDate(A) order by toDate(A) desc label toDate(A) 'Jour', count(C) 'Quiz commencés'\",1)");

  const s1 = ss.getSheetByName('Feuille 1') || ss.getSheetByName('Sheet1');
  if (s1 && s1.getLastRow() === 0) ss.deleteSheet(s1);
}
