# Site web de l'association Valynor

Site statique construit avec [Astro](https://astro.build), publié automatiquement sur GitHub Pages.
Aucun cookie, aucun traceur, aucune base de données.

## 1. Mise en ligne (une seule fois)

1. **Créer l'organisation GitHub** : sur github.com, cliquer sur votre avatar → *Your organizations* → *New organization* → offre *Free*. Nom suggéré : `valynor-asso`.
2. **Masquer votre appartenance** : dans l'organisation → *People* → à côté de votre nom, régler la visibilité sur *Private*.
3. **Créer le dépôt** `valynor-asso.github.io` dans l'organisation (public), puis y déposer le contenu de ce dossier (bouton *uploading an existing file* ou `git push`).
4. **Activer Pages** : *Settings* → *Pages* → *Source* : **GitHub Actions**. Le site se construit à chaque modification (onglet *Actions*, environ 1 minute).
5. **Nom de domaine** : acheter `valynor.fr` (ou autre) chez un registraire (OVH, Gandi…), puis :
   - chez le registraire, ajouter les enregistrements DNS indiqués par GitHub (4 enregistrements `A` vers les IP de GitHub Pages, ou un `CNAME` `www` vers `valynor-asso.github.io`) ; ;
   - dans *Settings* → *Pages* → *Custom domain*, saisir le domaine et cocher **Enforce HTTPS**.
   - Remplacer `site` dans `astro.config.mjs` par l'adresse du domaine.

## 2. Réglages à compléter — `src/config.ts`

| Réglage | Quoi mettre |
|---|---|
| `email` | Adresse de contact publique (à confirmer) |
| `telephone` | Numéro de téléphone public (page « Accompagner les patients ») |
| `lienReservation` | Lien de l'outil de prise de rendez-vous |
| `feuilleGoogle` | Identifiant de la feuille Google Sheets (voir § 3) |
| `helloasso` | Adresse du formulaire de don HelloAsso |

Tant qu'un réglage est vide, le site affiche un message d'attente à la place.

## 3. La feuille Google Sheets « Valynor – Contenu du site »

Le site lit en direct une feuille Google Sheets (identifiant dans `feuilleGoogle`, `src/config.ts`), partagée en lecture à « toute personne disposant du lien ». Toute modification de la feuille apparaît sur le site en quelques minutes, sans republier le site.

| Onglet | Ce qu'il alimente |
|---|---|
| Planning | Le planning de la page Rendez-vous (Date, Horaire, Activité, Intervenant, Places restantes) |
| Vidéos | La page Conférences (Date, Titre, Intervenants, Lien YouTube, Résumé) |
| Infos | « Planning mis à jour le », et le bandeau d'annonce affiché en haut de toutes les pages |
| Annuaire | Les professionnels de santé de l'annuaire, page « Soigner près de chez soi » (Catégorie, Nom, Profession ou spécialité, Adresse, Commune, Téléphone, Courriel, Site web, Précisions). Uniquement des professionnels qui ont donné leur accord. |

Ne pas renommer les onglets ni les titres de colonnes. ⚠️ La feuille est lisible par toute personne qui a son lien : **jamais de nom de patient, d'information médicale ni de liste d'inscrits.**

## 4. Publier du contenu

- **Un article** : dupliquer un fichier de `src/content/actualites/`, changer le nom, le titre, la date et le résumé, écrire le texte (format Markdown). `brouillon: true` pour ne pas le publier.
- **Une vidéo** : la mettre sur YouTube (éventuellement en « non répertoriée »), puis ajouter une ligne dans l'onglet Vidéos de la feuille avec son adresse. Les vidéos ne se chargent qu'au clic, sans cookie.
- **Les missions** : une page par mission (`/association/<nom-du-fichier>/`), texte dans `src/content/missions/`. Modifier le titre, le texte court (carte de la page L'association), le chapeau, les liens « Pour aller plus loin » et le corps de la page (Markdown). Le champ `numero` fixe l'ordre ; le nom du fichier donne l'adresse de la page. Le champ facultatif `bloc` ajoute un bloc à la page : `contact` (les façons de nous joindre) ou `annuaire`. Les questions fréquentes s'écrivent avec `<details><summary>Question</summary>…</details>`, les encadrés avec `<div class="astuce">…</div>`.
- **Les soins de support** : une page par soin (`/soins-de-support/<id>/`), texte dans `src/content/soins/<id>.md`, où `<id>` est l'identifiant du soin dans `SOINS` (`src/data/association.ts`, qui fixe aussi l'ordre, le titre et le texte des cartes). Champs : titre, chapeau, `benefices` (encadré « Les bénéfices attendus »), `preuve` (niveau `élevé`, `modéré` ou `limité`, et une phrase), liens. Corps : rationnel scientifique, ce que montrent les études, déroulement, questions fréquentes, références.
- **L'annuaire** : les structures (DAC, Ligue, MDPH…) sont dans `src/data/annuaire.ts` (coordonnées à revérifier chaque année) ; les professionnels de santé dans l'onglet Annuaire de la feuille.
- **Les soins de support** : `src/data/association.ts` (liste `SOINS`), à aligner sur les activités réellement financées.
- **Le bureau** : `src/data/association.ts`, passer `publier: true` une fois les noms validés.
- **Le logo** : `public/logo.webp` (emblème rond détouré) et `public/logo-complet.jpg` (avec le nom, utilisé pour les partages sur les réseaux sociaux).

Toutes ces modifications peuvent se faire directement sur github.com (icône crayon sur chaque fichier).

## 5. Règles de confidentialité

Ce dépôt est public. **N'y déposer que du contenu publiable** : missions, logo, activités, articles.
Jamais d'appels d'offres, d'échanges avec les laboratoires, de documents financiers, d'adresses personnelles.
Le `.gitignore` bloque déjà les PDF, Word, Excel et ZIP par précaution.

## 6. À vérifier avant ouverture

- [ ] Mentions légales : siège, numéro RNA, directrice de la publication
- [ ] Adresse de contact publique
- [ ] Liste réelle des soins financés
- [ ] Montants d'exemple de la page Dons
- [ ] Mention éventuelle de la déductibilité fiscale des dons (uniquement si l'association est d'intérêt général)

## Travailler en local (facultatif)

```bash
npm install
npm run dev      # aperçu sur http://localhost:4321
npm run build    # génère le site dans dist/
```

## Quiz patients

- Page : `/quiz/` ; questions dans `src/data/quiz.ts` (garder les identifiants g1, s1… stables : les statistiques s'appuient dessus).
- Réponses enregistrées de façon anonyme dans une feuille Google **privée** dédiée, via le script `outils/valynor-quiz-collecte-autonome.gs` (projet Apps Script « Valynor – collecte quiz » du compte de Kevin, feuille « Valynor – Résultats quiz ») (mode d'emploi en tête du fichier). Coller l'adresse du script déployé (…/exec) dans `quizCollecte` de `src/config.ts`. Tant que ce champ est vide, rien n'est envoyé.
