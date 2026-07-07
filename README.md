# Zahra Portfolio — Next.js

Projet Next.js prêt pour le déploiement sur Vercel.

## Structure

```
app/
  layout.js      → HTML de base + Google Fonts
  page.js        → Votre site (composant React avec "use client")
  globals.css    → Animations, keyframes et classes utilitaires
next.config.js   → Configuration export statique
package.json
```

## Déploiement sur Vercel

### Option 1 : Interface Vercel (recommandé)

1. Poussez ce dossier sur un **nouveau repo GitHub** (par exemple `zahra-portfolio`)
2. Allez sur [vercel.com](https://vercel.com) → "Add New Project"
3. Importez votre repo
4. Vercel détecte automatiquement Next.js → cliquez **Deploy**
5. Votre site est en ligne en 1-2 minutes !

### Option 2 : CLI Vercel

```bash
npm i -g vercel
vercel
```

### Option 3 : Build local

```bash
npm install
npm run build
# Le dossier /out/ contient le site statique
```

## Modifier le contenu

Tout le contenu est dans `app/page.js` :
- Traductions EN/FR : objet `T`
- Couleurs : objet `C`
- SVG décoratifs : composants Daisy, Shell, Pearl, etc.

## Important

- Ce projet utilise `"use client"` car il gère la navigation avec `useState` (SPA interne).
- Les images/photos placeholders sont à remplacer par vos propres fichiers dans le dossier `public/`.
