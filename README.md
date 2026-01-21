# MaydayMayday

> Gagnez du temps. Sauvez des vies.

Site web institutionnel pour MaydayMayday, la solution d'orientation en temps réel vers les services d'urgence les moins saturés.

## 🎯 Objectif

MaydayMayday est un service d'orientation en temps réel vers les services d'urgence hospitalières les moins encombrés. Ce site présente la solution aux hôpitaux, institutions et partenaires potentiels.

## 🛠 Stack Technique

- **Framework** : Next.js 16 (App Router)
- **Styling** : Tailwind CSS
- **Animations** : Framer Motion
- **Langage** : TypeScript
- **Déploiement** : Compatible Vercel / Netlify

## 🚀 Installation

```bash
# Cloner le repository
git clone https://github.com/Lomig22/maydaymayday.git
cd maydaymayday

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📄 Pages

Le site est structuré en plusieurs pages :

| Page | URL | Description |
|------|-----|-------------|
| **Accueil** | `/` | Page principale avec hero, problématique, solution, bénéfices |
| **Solution** | `/solution` | Présentation détaillée de l'application et de son fonctionnement |
| **Avantages** | `/avantages` | Bénéfices pour chaque type d'utilisateur |
| **Acteurs** | `/acteurs` | Présentation ciblée par profil (patients, médecins, ambulanciers, hôpitaux) |
| **À propos** | `/a-propos` | Histoire, valeurs et partenaires de MaydayMayday |
| **Contact** | `/contact` | Formulaire de contact et FAQ |

## 📁 Structure du projet

```
src/
├── app/
│   ├── globals.css           # Variables CSS et styles globaux
│   ├── layout.tsx            # Layout principal avec fonts et metadata
│   ├── page.tsx              # Page d'accueil
│   ├── solution/
│   │   ├── page.tsx          # Page Solution
│   │   └── SolutionContent.tsx
│   ├── avantages/
│   │   ├── page.tsx          # Page Avantages
│   │   └── AvantagesContent.tsx
│   ├── acteurs/
│   │   ├── page.tsx          # Page Acteurs
│   │   └── ActeursContent.tsx
│   ├── a-propos/
│   │   ├── page.tsx          # Page À propos
│   │   └── AProposContent.tsx
│   └── contact/
│       ├── page.tsx          # Page Contact
│       └── ContactContent.tsx
├── components/
│   ├── AnimatedSection.tsx   # Wrapper d'animation au scroll
│   ├── Button.tsx            # Composant bouton réutilisable
│   ├── Navigation.tsx        # Barre de navigation responsive multi-page
│   ├── PageHeader.tsx        # En-tête de page réutilisable
│   ├── Hero.tsx              # Section héros avec CTA
│   ├── Problem.tsx           # Section problématique
│   ├── Stats.tsx             # Chiffres clés animés
│   ├── Solution.tsx          # Présentation de la solution (3 étapes)
│   ├── Video.tsx             # Intégration vidéo Vimeo
│   ├── Benefits.tsx          # Bénéfices par cible
│   ├── Trust.tsx             # Logos partenaires
│   ├── AppSection.tsx        # Présentation de l'application
│   ├── CTA.tsx               # Call-to-action final
│   └── Footer.tsx            # Pied de page
```

## 🎨 Direction artistique

### Palette de couleurs

- **Primaire** : Bleu institutionnel (#0c2340 → #3b82c4)
- **Gris bleutés** : (#1e2a3b → #f7f9fb)
- **Status** :
  - Disponible : Vert (#22c55e)
  - Modéré : Orange (#f59e0b)
  - Saturé : Rouge (#ef4444)
  - Critique : Noir (#1f2937)

### Typographie

- **Titres** : Plus Jakarta Sans
- **Corps** : DM Sans

### Design System

- Design épuré et institutionnel
- Animations subtiles au scroll
- Responsive mobile-first
- Accessibilité (WCAG)

## 📱 Fonctionnalités

- ✅ Navigation multi-page responsive avec menu hamburger mobile
- ✅ Sous-menus déroulants (À propos)
- ✅ Animations douces au scroll (Framer Motion)
- ✅ Compteurs animés pour les statistiques
- ✅ Intégration vidéo Vimeo
- ✅ Code couleur universel pour les urgences
- ✅ Mockups d'application mobile (main tenant le téléphone)
- ✅ Formulaire de contact avec validation
- ✅ FAQ interactive (accordéon)
- ✅ Tabs interactives (page Acteurs)
- ✅ Timeline animée (page À propos)
- ✅ SEO optimisé (metadata, Open Graph)
- ✅ Performance optimale

## 🔧 Scripts disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Build de production
npm run start    # Serveur de production
npm run lint     # Vérification ESLint
```

## 📄 Licence

© 2026 MaydayMayday. Tous droits réservés.

---

Made with ❤️ in France
