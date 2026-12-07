// Contenu public de l'association (objet statutaire reformulé).
// Ne jamais ajouter ici : adresses personnelles, échanges avec les laboratoires,
// documents financiers internes.

// Les missions sont dans src/content/missions/ (une page fille par mission).

// Noms à confirmer avant publication (passer `publier` à true)
export const BUREAU = {
  publier: false,
  membres: [
    { role: 'Présidente', nom: 'Dr Oana Cojocariu', titre: 'Oncologue-radiothérapeute' },
    { role: 'Trésorier', nom: 'Dr Marc Laurans', titre: 'Oncologue-radiothérapeute' },
    { role: 'Secrétaire', nom: 'Marine Legrand', titre: 'Assistante médicale' },
  ],
};

// Une fiche par activité financée (à compléter avec la liste réelle et les intervenants).
// Chaque soin a sa page fille dans src/content/soins/<id>.md ; `href` mène à cette page.
export const SOINS = [
  { id: 'psychologie', href: '/soins-de-support/psychologie/', titre: 'Soutien psychologique', icone: '◐', texte: "Un espace d'écoute pour traverser la maladie, pour vous comme pour vos proches, y compris les enfants et adolescents." },
  { id: 'dietetique', href: '/soins-de-support/dietetique/', titre: 'Diététique', icone: '◒', texte: "Des conseils adaptés aux traitements pour garder l'appétit, l'énergie et le plaisir de manger." },
  { id: 'activite-physique', href: '/soins-de-support/activite-physique/', titre: 'Activité physique adaptée', icone: '◓', texte: 'Bouger à son rythme, avec un professionnel, pour réduire la fatigue et retrouver confiance en son corps.' },
  { id: 'art-therapie', href: '/soins-de-support/art-therapie/', titre: 'Art-thérapie', icone: '◑', texte: "Exprimer autrement ce que l'on vit, par la création, sans aucun prérequis artistique." },
  { id: 'socio-esthetique', href: '/soins-de-support/socio-esthetique/', titre: 'Socio-esthétique', icone: '○', texte: "Des soins du corps et de l'image de soi pendant et après les traitements." },
  { id: 'droits', href: '/association/preserver-la-vie-professionnelle/', titre: 'Droits et vie professionnelle', icone: '◇', texte: "Être orienté sur l'arrêt de travail, la reprise et l'aménagement de poste." },
];
