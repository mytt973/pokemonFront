# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and type-aware lint rules into your project.

## Tests (Jasmine)

Les tests unitaires sont dans `spec/` et couvrent :

- `spec/chatStream.spec.js` : parsing des trames SSE et décodage des sources ;
- `spec/pagination.spec.js` : libellés, bornes et calcul d'offset de la pagination ;
- `spec/pokemon.spec.js` : URL des sprites, route de détail et numérotation des Pokémon ;
- `spec/rendering.spec.js` : montage réel des composants dans un DOM jsdom (Accueil, Chat, carte Pokémon, pagination) ;
- `spec/chat.spec.js` : test d'intégration du formulaire du Chat (saisie, clic, réponse et source affichées).

```powershell
npm.cmd test
```

## Déploiement Vercel

Les tests passent **avant** la construction du site, que ce soit en local ou sur Vercel :

- `npm run build` déclenche automatiquement le script `prebuild` (`npm test`), grâce au cycle de vie npm ;
- `vercel.json` force `npm test && vite build` comme commande de build, donc un test en échec bloque le déploiement ;
- le workflow GitHub Actions (`.github/workflows/deploy.yml`) exécute aussi `npm test` explicitement avant les commandes `vercel`.

