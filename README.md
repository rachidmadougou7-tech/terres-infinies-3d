# Terres Infinies 3D

Projet récupéré depuis le Worker Cloudflare existant.

## Sauvegarde fidèle
- `worker.js` : source complète du Worker actuellement déployé. C'est le point d'entrée de déploiement.
- `index.html` : HTML extrait du Worker.
- `game.js` : moteur Three.js extrait du Worker.

Les fichiers `index.html` et `game.js` sont des copies de travail séparées. En production, le Worker d'origine assemble et sert ces contenus depuis `worker.js`.

## Développement
Prérequis : Node.js.

```bash
npm install
npm run dev
```

## Déploiement Cloudflare
Vérifier le compte Cloudflare connecté puis lancer :

```bash
npm run deploy
```

Ne pas remplacer le Worker de production avant d'avoir testé les changements sur un environnement de prévisualisation.

## Base technique
- Three.js 0.187.0 chargé par import map depuis jsDelivr.
- Terrain procédural et végétation instanciée.
- Cycle jour/nuit, ciel, éclairage et brouillard.
- Personnage, déplacement, gravité/saut, caméra et contrôles clavier/tactiles.
