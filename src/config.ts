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

  // Lien vers l'outil de prise de rendez-vous (Doctolib, Calendly…)
  lienReservation: '',

  // Lien CSV de la feuille Google Sheets du planning
  // (Fichier → Partager → Publier sur le web → format CSV)
  planningCsv: '',

  // Page de dons HelloAsso de l'association
  // ex. 'https://www.helloasso.com/associations/valynor/formulaires/1'
  helloasso: '',
};

export const NAV = [
  { href: '/', label: 'Accueil' },
  { href: '/association/', label: "L'association" },
  { href: '/soins-de-support/', label: 'Soins de support' },
  { href: '/conferences/', label: 'Conférences' },
  { href: '/actualites/', label: 'Actualités' },
  { href: '/rendez-vous/', label: 'Rendez-vous' },
];
