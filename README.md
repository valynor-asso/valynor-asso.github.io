# Site web de l'association Valynor

Site statique construit avec [Astro](https://astro.build), publié automatiquement sur GitHub Pages.
Aucun cookie, aucun traceur, aucune base de données.

## 1. Mise en ligne (une seule fois)

1. **Créer l'organisation GitHub** : sur github.com, cliquer sur votre avatar → *Your organizations* → *New organization* → offre *Free*. Nom suggéré : `valynor-asso`.
2. **Masquer votre appartenance** : dans l'organisation → *People* → à côté de votre nom, régler la visibilité sur *Private*.
3. **Créer le dépôt** `site` dans l'organisation (public), puis y déposer le contenu de ce dossier (bouton *uploading an existing file* ou `git push`).
4. **Activer Pages** : *Settings* → *Pages* → *Source* : **GitHub Actions**. Le site se construit à chaque modification (onglet *Actions*, environ 1 minute).
5. **Nom de domaine** : acheter `valynor.fr` (ou autre) chez un registraire (OVH, Gandi…), puis :
   - chez le registraire, ajouter les enregistrements DNS indiqués par GitHub (4 enregistrements `A` vers les IP de GitHub Pages, ou un `CNAME` `www` vers `valynor-asso.github.io`) ;
   - dans *Settings* → *Pages* → *Custom domain*, saisir le domaine et cocher **Enforce HTTPS**.
   - Si vous choisissez un autre domaine, modifier `public/CNAME` et `site` dans `astro.config.mjs`.

## 2. Réglages à compléter — `src/config.ts`

| Réglage | Quoi mettre |
|---|---|
| `email` | Adresse de contact publique (à confirmer) |
| `lienReservation` | Lien de l'outil de prise de rendez-vous |
| `planningCsv` | Lien CSV de la feuille Google Sheets (voir § 3) |
| `helloasso` | Adresse du formulaire de don HelloAsso |

Tant qu'un réglage est vide, le site affiche un message d'attente à la place.

## 3. Le planning des rendez-vous (Google Sheets)

1. Créer une feuille Google Sheets **dédiée uniquement à l'affichage** avec ces colonnes :

   | Date | Horaire | Activité | Intervenant | Places restantes |
   |---|---|---|---|---|
   | Mise à jour | 02/12/2026 08:00 | | | |
   | 03/12/2026 | 17:00 - 19:30 | Atelier « Fatigue et cancer » | Psychologue et diététicien | 6 |

   La ligne **Mise à jour** (facultative) affiche « Planning mis à jour le … » en haut du planning.
   Les dates passées sont masquées automatiquement. `0` place affiche « Complet ».
2. *Fichier* → *Partager* → *Publier sur le web* → choisir la feuille → format **CSV** → *Publier*.
3. Copier le lien obtenu dans `planningCsv`.
4. Ensuite, chaque matin : modifier simplement la feuille. Le site se met à jour seul (délai de quelques minutes côté Google).

⚠️ La feuille publiée est lisible par tous : **jamais de nom de patient, de commentaire ni d'onglet caché** contenant des réservations.

## 4. Publier du contenu

- **Un article** : dupliquer un fichier de `src/content/actualites/`, changer le nom, le titre, la date et le résumé, écrire le texte (format Markdown). `brouillon: true` pour ne pas le publier.
- **Une vidéo** : la mettre sur YouTube (éventuellement en « non répertoriée »), puis ajouter une entrée dans `src/data/conferences.ts` avec son identifiant (ce qui suit `v=` dans l'adresse). Les vidéos ne se chargent qu'au clic, sans cookie.
- **Les soins de support** : `src/data/association.ts` (liste `SOINS`), à aligner sur les activités réellement financées.
- **Le bureau** : `src/data/association.ts`, passer `publier: true` une fois les noms validés.
- **Le logo** : déposer le vrai logo dans `public/logo.png` et remplacer le contenu de `src/components/Logo.astro` par `<img src="/logo.png" alt="Valynor" width={Astro.props.taille ?? 52} />`.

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
- [ ] Vrai logo

## Travailler en local (facultatif)

```bash
npm install
npm run dev      # aperçu sur http://localhost:4321
npm run build    # génère le site dans dist/
```
