# Terres Infinies 3D

Sauvegarde récupérée depuis le Worker Cloudflare d'origine.

## Fichiers
- `worker.js` : sauvegarde exacte du Worker de production au moment de la récupération. Ne pas l'écraser.
- `game.js` et `index.html` : sources extraites pour inspection et édition.
- `worker-pwa.js` : variante candidate qui sert le jeu et ajoute les fichiers PWA (manifest, service worker et icône).
- `sw.js`, `manifest.webmanifest`, `icon.svg` : éléments PWA de la prévisualisation.

## Prévisualisation
Cette branche est une base de test. Elle ne remplace pas le Worker déjà en ligne.

```bash
npm install
npm run dev
```

Pour déployer uniquement après validation :
```bash
npm run deploy
```

## PWA et mode hors ligne
La variante ajoute le manifeste, l'installation et la mise à jour du service worker. Le cache conserve la coque de l'application et le fichier du jeu. Three.js et ses modules sont chargés depuis jsDelivr : une connexion Internet reste nécessaire pour ces modules lors du premier chargement et n'est pas garantie hors ligne.

## Jeu
Le moteur existant comprend un terrain procédural, des biomes, des arbres et cristaux instanciés, un cycle jour/nuit, un personnage, des ennemis et des commandes tactiles/clavier.
