# Site Vitrine - L'Obsidienne

Site web du restaurant gastronomique L'Obsidienne, réalisé avec **Astro** et **Tailwind CSS**.

## Structure du Projet

```
website/
├── src/
│   ├── components/
│   │   ├── ui/              # Composants UI réutilisables (atomes)
│   │   │   ├── Button.astro
│   │   │   ├── Heading.astro
│   │   │   ├── Text.astro
│   │   │   ├── Card.astro
│   │   │   └── Image.astro
│   │   ├── layout/          # Composants de structure
│   │   │   ├── Header.astro
│   │   │   └── Footer.astro
│   │   ├── Hero.astro       # Section Hero
│   │   ├── Menu.astro       # Section Carte
│   │   ├── Chef.astro       # Section Chef
│   │   └── InfosPratiques.astro
│   ├── layouts/
│   │   └── MainLayout.astro # Layout principal
│   ├── pages/
│   │   └── index.astro      # Page d'accueil
│   └── styles/
│       └── global.css       # Styles globaux + Tailwind
├── public/                  # Assets statiques
├── astro.config.mjs         # Configuration Astro
├── tailwind.config.mjs      # Configuration Tailwind
└── package.json
```

## Atomic Design

Le projet suit l'approche **Atomic Design** :

- **Atomes (UI)** : Composants de base indivisibles (Button, Heading, Text, etc.)
- **Molécules (Components)** : Assemblage d'atomes (Hero, Menu, Chef, etc.)
- **Organismes (Layout)** : Assemblage de molécules (Header, Footer)
- **Pages** : Le résultat final assemblant tous les composants

## Technologies

- **Astro 5.x** : Framework web moderne pour sites statiques
- **Tailwind CSS 3.x** : Framework CSS utility-first
- **TypeScript** : Type safety
- **Google Fonts** : Playfair Display, Inter, Cormorant Garamond

## Charte Graphique

Tous les éléments visuels respectent la charte graphique définie dans `/charte-graphique.html` et `/charte-graphique.md` à la racine du projet.

### Palette de Couleurs

- **Charbon Profond** : `#1A1614` (fond principal)
- **Pierre Mouillée** : `#2B2623` (fond secondaire)
- **Laiton Doré** : `#B8935E` (accent principal)
- **Or Vieilli** : `#D4B896` (accent clair)
- **Blanc Cassé** : `#F5F1ED` (texte)

### Typographie

- **Titres** : Playfair Display (luxe ancien)
- **Accents** : Cormorant Garamond (élégance)
- **Corps** : Inter (modernité et lisibilité)

## Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour production
npm run build

# Prévisualiser le build
npm run preview
```

## Développement

Le serveur de développement démarre sur `http://localhost:4321`

### Commandes Disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Build le site pour production dans `/dist` |
| `npm run preview` | Prévisualise le build de production |

## Responsive Design

Le site est entièrement responsive et optimisé pour :

- **Mobile** : Portrait et paysage (320px - 767px)
- **Tablette** : Portrait et paysage (768px - 1023px)
- **Desktop** : (1024px et plus)

## SEO

Le site est optimisé pour le référencement :

- Meta tags (title, description, keywords)
- Open Graph pour les réseaux sociaux
- Twitter Cards
- Balises sémantiques HTML5
- URLs canoniques
- Structure de contenu hiérarchisée
- Alt text sur toutes les images
- Linking interne

### Mots-clés Principaux

- restaurant gastronomique Paris
- cuisine feu de bois
- Adrien Sauvage
- L'Obsidienne
- restaurant Paris 1er
- cuisine tellurique

## Performance

- Images optimisées avec lazy loading
- Code splitting automatique avec Astro
- CSS purgé en production
- Fonts préchargées
- Build statique ultra-rapide

## Déploiement

Le site peut être déployé sur :

- **Vercel** (recommandé)
- **Netlify**
- **Cloudflare Pages**
- Tout hébergeur supportant les sites statiques

```bash
# Build puis upload du dossier /dist
npm run build
```

## Notes Importantes

1. **Images** : Actuellement, les images proviennent d'Unsplash (placeholders). Remplacer par les vraies photos du restaurant avant la mise en production.

2. **Informations de Contact** : Vérifier et mettre à jour :
   - Numéro de téléphone
   - Adresse email
   - Horaires d'ouverture

3. **Logo** : Générer le logo avec le prompt disponible dans `/logo-prompt.md`

4. **Favicon** : Créer et ajouter les favicons dans `/public`

## Licence

© 2025 L'Obsidienne. Tous droits réservés.
