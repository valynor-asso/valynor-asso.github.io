// Structures publiques et associatives de l'annuaire (page « Soigner près de chez soi »).
// Coordonnées vérifiées en décembre 2026 sur les sites officiels : à revérifier chaque année.
// Les professionnels de santé (kinés, orthophonistes, diététiciennes…) sont saisis dans
// l'onglet « Annuaire » de la feuille Google « Valynor – Contenu du site », uniquement
// avec leur accord.

export interface Fiche {
  categorie: string;
  nom: string;
  profession?: string;
  adresse?: string;
  commune?: string;
  telephone?: string;
  email?: string;
  site?: string;
  precisions?: string;
}

export const STRUCTURES: Fiche[] = [
  {
    categorie: 'Coordination et appui',
    nom: 'DAC 78 Nord',
    profession: "Dispositif d'appui à la coordination : accompagnement des parcours de santé complexes, tout âge, toute pathologie",
    adresse: '155 rue du Président Roosevelt',
    commune: '78100 Saint-Germain-en-Laye',
    telephone: '01 86 39 03 50',
    email: 'contact@dac78nord.fr',
    precisions: 'Équipe de soins palliatifs de Saint-Germain-en-Laye : 01 86 39 03 52.',
  },
  {
    categorie: 'Coordination et appui',
    nom: 'DAC 78 Sud – DACTYS',
    profession: "Dispositif d'appui à la coordination ; coordonne pour les Yvelines le parcours de soins après le traitement d'un cancer",
    adresse: '18 avenue Dutartre',
    commune: '78150 Le Chesnay-Rocquencourt',
    telephone: '01 30 24 62 12',
    email: 'aprescancer@dac78sud.fr',
    site: 'https://dactys.eu/dac-78-sud/',
    precisions: "Parcours après cancer : sur prescription, dans l'année qui suit la fin du traitement actif, pour les patients en ALD.",
  },
  {
    categorie: 'Associations',
    nom: 'Ligue contre le cancer – Comité des Yvelines',
    profession: 'Soins de support gratuits (soutien psychologique, activité physique, socio-esthétique, ateliers) et aide aux démarches',
    adresse: '80 bis avenue du Général Leclerc',
    commune: '78220 Viroflay',
    telephone: '01 39 50 83 50',
    email: 'ely@ligue-cancer.net',
    site: 'https://www.ligue-cancer.net/cd78',
    precisions: 'Activités dans plusieurs villes du département, sur inscription.',
  },
  {
    categorie: 'Handicap, autonomie et social',
    nom: 'MDPH des Yvelines',
    profession: 'Maison départementale des personnes handicapées : RQTH, prestations, cartes',
    adresse: 'MDPH 78, TSA 60100 (courrier)',
    commune: '78539 Buc Cedex',
    telephone: '0 801 801 100',
    email: 'autonomie78@yvelines.fr',
    site: 'https://mdphenligne.cnsa.fr/mdph/78',
    precisions: 'Les demandes peuvent être faites et suivies en ligne.',
  },
  {
    categorie: 'Handicap, autonomie et social',
    nom: 'Pôle autonomie territorial Boucle de Seine – antenne Ouest',
    profession: 'Accueil de proximité des personnes âgées ou handicapées et de leurs aidants',
    adresse: '9 rue Armagis',
    commune: '78100 Saint-Germain-en-Laye',
    telephone: '0 801 801 100',
    precisions: 'Numéro « Allô autonomie » du Département.',
  },
  {
    categorie: 'Handicap, autonomie et social',
    nom: 'CCAS de Saint-Germain-en-Laye',
    profession: "Centre communal d'action sociale : aides sociales, service autonomie à domicile",
    adresse: '16 rue de Pontoise',
    commune: '78100 Saint-Germain-en-Laye',
    telephone: '01 30 87 20 04',
  },
  {
    categorie: "Lignes d'information et d'écoute",
    nom: 'Cancer info (Institut national du cancer)',
    profession: 'Information sur les cancers, les traitements et les démarches',
    telephone: '0 805 123 124',
    site: 'https://www.cancer.fr',
    precisions: 'Service et appel gratuits.',
  },
  {
    categorie: "Lignes d'information et d'écoute",
    nom: 'Ligue contre le cancer – écoute et permanence socio-juridique',
    profession: 'Soutien psychologique et questions juridiques, sociales ou professionnelles',
    telephone: '0 800 940 939',
    site: 'https://www.ligue-cancer.net',
    precisions: 'Service et appel gratuits.',
  },
];
