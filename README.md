# Mes alias

Une page légère pour partager mes alias de paiement PI-SPI : la personne qui me paie choisit sa banque, copie l'alias et fait le virement.

- `index.html` : la page publique (le lien à partager).
- `admin.html` : la page pour ajouter, modifier, ordonner ou supprimer mes alias. Elle enregistre directement dans ce dépôt.
- `sw.js` : cache hors ligne, la page s'ouvre instantanément dès la 2e visite.

## Mise en ligne (une seule fois)

1. Dans ce dépôt : **Settings → Pages**.
2. Source : **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
3. Après 1 à 2 minutes, la page est en ligne sur `https://joel-cedrick.github.io/MesAlias/`.

## Gérer mes alias

1. Ouvre `https://joel-cedrick.github.io/MesAlias/admin.html`.
2. La première fois, crée un jeton GitHub (les étapes sont affichées sur la page) :
   accès limité à ce dépôt, permission **Contents : Read and write**.
3. Ajoute tes alias, choisis ta photo ou garde tes initiales, puis **Publier**.
   La page publique est à jour environ 1 minute plus tard.

Le jeton reste uniquement sur l'appareil où tu l'as saisi. Sans jeton, personne ne peut modifier la page.

## Logos des banques

Par défaut, chaque carte affiche les initiales de la banque dans ses couleurs.
Pour un vrai logo, ajoute une image (SVG ou PNG carré, petit poids) dans un dossier `logos/`
et ajoute `logo: "logos/wave.svg"` à la banque correspondante dans `BANKS` (fichier `index.html`).
