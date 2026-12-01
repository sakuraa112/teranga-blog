# Teranga Blog — projet de départ

Projet du cours React (chapitres 0 à 5). Le cahier des charges complet est dans le document
`Projet Mini-blog.docx` : lis-le d'abord, ce dépôt ne le remplace pas.



## Démarrer

```bash
npm install
npm run dev
```

Ouvre l'adresse affichée dans le terminal. L'accueil présente les articles sourcés de Teranga Blog ; la page Articles permet de les rechercher et de consulter chaque article avec sa source et sa date.

## Publier avec GitHub Pages

Le workflow `.github/workflows/pages.yml` construit le site avec GitHub Actions et publie le dossier `dist` à chaque push sur `main`. Dans les paramètres du dépôt, ouvre **Pages** et choisis **GitHub Actions** comme source de déploiement. Pour un dépôt public sur un compte GitHub Free, le site publié est public.

## Installer l'extension Todo Tree (VS Code)

Ouvre le dossier dans VS Code : une fenêtre propose d'installer l'extension recommandée. Accepte, ou cherche
**Todo Tree** (éditeur Gruntfuggly, identifiant `Gruntfuggly.todo-tree`) dans l'onglet Extensions. Une icône en forme
d'arbre apparaît dans la barre latérale et liste tous les marqueurs `TODO(Pxxx)` du projet, fichier par fichier :
c'est ta liste de tâches. Un marqueur disparaît de la liste quand tu supprimes son commentaire, une fois le travail fini.

## Où écrire quoi

Chaque fichier à compléter porte un marqueur `TODO(Pxxx)`. Le numéro renvoie à l'étape du cahier des charges.

```
src/
  components/   briques réutilisables (cartes, formulaires, listes)
  pages/        une page par route
  layouts/      mise en page partagée (barre de navigation + Outlet)
  router.jsx    table des routes
  main.jsx      fourni, ne pas modifier
  constants.js  adresse de l'API (fourni)
  donnees-test.js  données pour les étapes 1 à 3 (fourni)
  public/       logo-teranga-blog.png : le logo, à afficher dans la barre de navigation (étape 5)
  index.css     styles de départ (tu peux les faire réécrire par une IA)
```

Retrouve tous les marqueurs dans la vue Todo Tree (ou avec la recherche globale : `TODO(P`).

## Classes CSS fournies

`conteneur`, `barre-nav` (les liens `a.active` sont mis en valeur), `grille`, `carte`, `bouton`,
`bouton secondaire`, `champ`, `message-erreur`, `etat-chargement`, `etat-erreur`, `discret`.

## Rendu

Lien vers ton dépôt GitHub personnel (pas de pull request sur le dépôt du cours) et, pour les niveaux
Argent et Or, l'adresse de ton site en ligne. Détails dans le cahier des charges.
