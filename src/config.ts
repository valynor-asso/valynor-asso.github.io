// ─────────────────────────────────────────────────────────────
//  RÉGLAGES DU SITE — c'est le seul fichier à modifier au quotidien
//  (hors articles et vidéos). Laissez une valeur vide ('') tant
//  qu'elle n'est pas prête : le site affiche alors un message d'attente.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  nom: 'Valynor',
  slogan: 'Prendre soin de la personne, au-delà de la maladie',
  description:
    "Valynor, association de soins de support du Centre de cancérologie des Yvelines Anne d'Autriche à Saint-Germain-en-Laye : accompagnement des patients et de leurs proches.",

  // Lieu des ateliers et consultations (adresse publique du centre)
  lieu: {
    nom: "Centre de cancérologie des Yvelines – Anne d'Autriche",
    adresse: '1B rue du Docteur Maurice Larget',
    ville: '78100 Saint-Germain-en-Laye',
  },

  // Adresse de contact publique (À CONFIRMER avant mise en ligne)
  email: 'infirmierert.sgl@gmail.com',

  // Téléphone public de l'association ou du centre (À CONFIRMER), ex. '01 23 45 67 89'
  telephone: '',

  // Lien vers l'outil de prise de rendez-vous (Doctolib, Calendly…)
  lienReservation: '',

  // Identifiant de la feuille Google Sheets « Valynor – Contenu du site »
  // (la partie entre /d/ et /edit dans son adresse). La feuille doit être
  // partagée en lecture à « toute personne disposant du lien ».
  // Onglets lus par le site : Planning, Vidéos, Infos.
  feuilleGoogle: '1jJET4oe2IU-PU0oi65l7-x04PcRxZQBqJWiVs5ly5yQ',

  // Page de dons HelloAsso de l'association
  // ex. 'https://www.helloasso.com/associations/valynor/formulaires/1'
  helloasso: '',

  // Adresse du script Google Apps Script qui reçoit, de façon anonyme, les
  // réponses au quiz patients (se termine par /exec). Vide = aucun envoi.
  // Mode d'emploi : fichier valynor-quiz-collecte.gs (feuille privée dédiée,
  // jamais la feuille « Contenu du site »).
  quizCollecte: 'https://script.google.com/macros/s/AKfycbytZB63LtD1yKIqwkes6-fOo5x04EikctgmiPNC5WXvXfGJhDO6-L2UAgiQaosGy6Be/exec',
};

export const NAV = [
  { href: '/', label: 'Accueil' },
  { href: '/association/', label: "L'association" },
  { href: '/soins-de-support/', label: 'Soins de support' },
  { href: '/conferences/', label: 'Conférences' },
  { href: '/actualites/', label: 'Actualités' },
  { href: '/quiz/', label: 'Quiz patients' },
  { href: '/rendez-vous/', label: 'Rendez-vous' },
];
