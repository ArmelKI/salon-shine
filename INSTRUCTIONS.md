# 🇧🇫 CoiffureBF — Template Salon de Coiffure

## 📋 Instructions complètes pour déployer un nouveau salon

---

## 1. INSTALLATION

```bash
git clone <URL_DU_REPO>
cd coiffure-bf
npm install
npm run dev
```

Prérequis : Node.js 18+, npm 9+

---

## 2. PERSONNALISATION DU SALON

### 2.1 Données du salon

Modifier le fichier `src/lib/demo-data.ts` :

```ts
export const demoSalon: Salon = {
  id: "1",
  name: "Nom du Salon",          // Nom affiché partout
  slug: "nom-du-salon",          // URL-friendly
  slogan: "Votre slogan ici",    // Sous le logo dans le footer
  whatsapp: "+226XXXXXXXX",      // Numéro WhatsApp pour RDV
  phone: "+226 XX XX XX XX",     // Numéro affiché
  instagram: "https://instagram.com/votre_compte",
  google_calendar: "",           // ID Google Calendar (optionnel)
  horaires: "Lun-Sam 8h-20h",   // Texte libre
  quartiers: ["Quartier1", "Quartier2"], // Zones desservies
  colors: {
    primary: "#4A2C17",
    secondary: "#FFD700",
    accent: "#C2185B",
  },
};
```

### 2.2 Services

Dans le même fichier `demo-data.ts`, ajouter les services :

```ts
export const demoServices: Service[] = [
  {
    id: "s1",
    salon_id: "1",
    name: "Coupe Femme",
    price: 5000,              // En XOF
    duration_minutes: 45,
    description: "Coupe tendance avec brushing",
    image_url: "https://...", // URL image carrée 400x400
    tags: ["femme", "coupe"],
  },
  // ... autres services
];
```

### 2.3 Transformations (Avant/Après)

```ts
export const demoTransformations: Transformation[] = [
  {
    id: "t1",
    salon_id: "1",
    avant_image: "https://...",  // Photo avant
    apres_image: "https://...",  // Photo après
    title: "Box Braids Transformation",
    service_id: "s1",
  },
];
```

### 2.4 Avis clients

```ts
export const demoReviews: Review[] = [
  {
    id: "r1",
    name: "Prénom N.",
    avatar: "https://...",       // Photo profil
    rating: 5,                   // 1 à 5
    text: "Texte de l'avis...",
    service: "Coupe Femme",
    date: "Mars 2026",
  },
];
```

### 2.5 Galerie photos

```ts
export const demoGalleryImages: GalleryImage[] = [
  { id: "g1", url: "https://...", caption: "Description photo" },
];
```

### 2.6 Posts Instagram

```ts
export const demoInstagramPosts: InstagramPost[] = [
  { id: "i1", image: "https://...", likes: 42 },
];
```

---

## 3. DONNÉES SEED

Le fichier `src/lib/seed-data.ts` contient des données de démonstration complètes (salon fictif "Beauté Divine" à Ouagadougou).

Pour pré-remplir le site avec ces données de démo :
1. Copier le contenu de `seed-data.ts` dans `demo-data.ts`
2. Ou importer depuis seed-data :

```ts
// Dans demo-data.ts
export { seedSalon as demoSalon, seedServices as demoServices, ... } from './seed-data';
```

---

## 4. PERSONNALISATION DU DESIGN

### 4.1 Couleurs (src/index.css)

Les couleurs sont définies en HSL dans `:root` :

```css
:root {
  --primary: 28 75% 30%;        /* Marron chaud — boutons, liens */
  --secondary: 51 100% 50%;     /* Or/Jaune — accents, prix */
  --accent: 322 80% 44%;        /* Rose — Instagram, badges */
  --background: 16 100% 97%;    /* Fond clair */
  --foreground: 20 30% 12%;     /* Texte principal */
}
```

### 4.2 Polices (src/index.css)

Modifier la ligne d'import Google Fonts en haut du fichier :
```css
@import url('https://fonts.googleapis.com/css2?family=VotrePolice...');
```

Puis mettre à jour `tailwind.config.ts` :
```ts
fontFamily: {
  cinzel: ["NouvellePolice", "serif"],     // Titres
  poppins: ["NouvellePolice2", "sans-serif"], // Corps
},
```

### 4.3 Images

- **Hero** : Modifier l'URL dans `src/pages/Index.tsx` (section Hero)
- **Services** : URLs dans `demo-data.ts` → `image_url`
- **Favicon** : Remplacer `public/favicon.ico`

---

## 5. STRUCTURE DES PAGES

| Route | Page | Fichier |
|-------|------|---------|
| `/` | Accueil | `src/pages/Index.tsx` |
| `/services` | Services & Tarifs | `src/pages/ServicesPage.tsx` |
| `/avant-apres` | Avant/Après | `src/pages/AvantApresPage.tsx` |
| `/galerie` | Galerie photos | `src/pages/GalleryPage.tsx` |
| `/rdv` | Prise de RDV | `src/pages/RdvPage.tsx` |
| `/avis` | Avis clients | `src/pages/AvisPage.tsx` |
| `/contact` | Contact | `src/pages/ContactPage.tsx` |
| `/admin` | Dashboard admin | `src/pages/admin/AdminDashboard.tsx` |
| `/admin/services` | Gérer services | `src/pages/admin/AdminServices.tsx` |
| `/admin/avant-apres` | Gérer transformations | `src/pages/admin/AdminAvantApres.tsx` |
| `/admin/galerie` | Gérer galerie | `src/pages/admin/AdminGallery.tsx` |
| `/admin/rdv` | Config RDV | `src/pages/admin/AdminRdv.tsx` |
| `/admin/design` | Design & branding | `src/pages/admin/AdminDesign.tsx` |

---

## 6. COMPOSANTS RÉUTILISABLES

| Composant | Usage |
|-----------|-------|
| `AnimatedSection` | Wrapper d'animation scroll (fadeUp, fadeIn, scaleIn, slideLeft, slideRight) |
| `StaggerContainer` + `StaggerItem` | Grille animée avec effet cascade |
| `BeforeAfterSlider` | Slider avant/après avec drag |
| `ServiceCard` | Carte service avec hover animé + effet 3D tilt |
| `TestimonialCard` | Carte avis client |
| `WhatsAppButton` | Bouton CTA WhatsApp |
| `SEOHead` | Meta tags + JSON-LD automatique |
| `SiteHeader` | Header fixe avec nav animée + smart hide on scroll |
| `SiteFooter` | Footer avec infos salon |
| `CustomCursor` | Curseur personnalisé animé (desktop uniquement) |
| `TiltCard` | Effet 3D tilt sur cartes au hover |
| `GradientBlob` | Blobs animés morphing en arrière-plan |
| `SplitText` | Animation de texte lettre par lettre |
| `AnimatedBackground` | Fond animé avec shapes morphing |
| `PageTransition` | Transitions fluides entre pages |

---

## 7. ANIMATIONS

Le template utilise **Framer Motion** pour toutes les animations :

### Animations de base
- **fadeUp** : Entrée par le bas avec fade
- **fadeIn** : Simple fade
- **scaleIn** : Zoom avec fade
- **slideLeft/slideRight** : Entrée latérale

### Animations avancées
- **Curseur personnalisé** : Curseur animé qui suit la souris (desktop)
- **3D Tilt** : Cartes qui suivent le mouvement de la souris
- **Gradient animé** : Dégradés qui changent de couleur en boucle
- **Morphing blobs** : Formes organiques animées en arrière-plan
- **Split text** : Texte qui s'anime lettre par lettre
- **Scroll reveals** : Éléments qui apparaissent au scroll
- **Magnetic buttons** : Boutons qui suivent la souris
- **Smart header** : Header qui se cache au scroll down, réapparaît au scroll up

### Usage dans les pages
```tsx
import AnimatedSection from "@/components/AnimatedSection";
import TiltCard from "@/components/TiltCard";
import SplitText from "@/components/SplitText";

// Animation simple
<AnimatedSection variant="fadeUp" delay={0.2}>
  <h2>Mon titre</h2>
</AnimatedSection>

// Carte 3D tilt
<TiltCard tiltAmount={10}>
  <div className="card-content">...</div>
</TiltCard>

// Texte animé
<h1>
  <SplitText text="Bienvenue" animation="wave" />
</h1>
```

---

## 8. SEO

Le composant `SEOHead` génère automatiquement :
- `<title>` et `<meta description>` par page
- JSON-LD `HairSalon` + `OfferCatalog`
- Open Graph tags

Modifier les textes SEO dans `src/components/SEOHead.tsx`.

---

## 9. DÉPLOIEMENT

### Option A : Vercel / Netlify
```bash
npm run build
# Déployer le dossier `dist/`
```

### Option B : VPS (Nginx)
```bash
npm run build
# Copier dist/ vers /var/www/votre-site/
# Config Nginx avec try_files $uri /index.html
```

### Option C : Lovable Publish
Cliquer sur "Publish" dans l'interface Lovable.

---

## 10. POUR ALLER PLUS LOIN

### Base de données
Pour persister les données (au lieu du state local) :
- Connecter Supabase ou tout autre backend
- Tables nécessaires : `salons`, `services`, `transformations`, `reviews`, `gallery_images`, `appointments`

### Authentification admin
- Ajouter un login email/mot de passe pour `/admin`
- Protéger les routes admin avec un guard

### Google Calendar
- Intégrer l'API Google Calendar pour les disponibilités réelles
- Remplacer les créneaux simulés dans `RdvPage.tsx`

### Notifications WhatsApp
- Utiliser l'API WhatsApp Business pour des confirmations automatiques
- Webhook sur nouvelle réservation

---

## 11. TYPES (src/lib/types.ts)

```ts
interface Salon {
  id: string;
  name: string;
  slug: string;
  slogan: string;
  whatsapp: string;
  phone: string;
  instagram: string;
  google_calendar: string;
  horaires: string;
  quartiers: string[];
  colors: { primary: string; secondary: string; accent: string };
}

interface Service {
  id: string;
  salon_id: string;
  name: string;
  price: number;
  duration_minutes: number;
  description: string;
  image_url: string;
  tags: string[];
}

interface Transformation {
  id: string;
  salon_id: string;
  avant_image: string;
  apres_image: string;
  title: string;
  service_id: string;
}
```

---

## 12. CHECKLIST NOUVEAU CLIENT

- [ ] Cloner le repo
- [ ] Modifier `demoSalon` dans `demo-data.ts` (nom, téléphone, WhatsApp, horaires)
- [ ] Ajouter les services avec photos et prix
- [ ] Ajouter 3-6 transformations avant/après
- [ ] Ajouter 4-8 avis clients
- [ ] Ajouter 6-12 photos galerie
- [ ] Personnaliser les couleurs dans `index.css`
- [ ] Changer l'image hero dans `Index.tsx`
- [ ] Remplacer le favicon
- [ ] Mettre à jour les textes SEO dans `SEOHead.tsx`
- [ ] Tester sur mobile
- [ ] Tester toutes les animations (scroll, hover, transitions)
- [ ] Déployer

---

## 13. PERFORMANCES & OPTIMISATIONS

### Animations
- Les animations sont optimisées avec `framer-motion`
- Le curseur personnalisé est désactivé sur mobile
- Les blobs utilisent `transform` pour de meilleures performances
- `viewport={{ once: true }}` évite les re-renders inutiles

### Images
- Lazy loading activé sur toutes les images
- Format WebP recommandé pour les photos
- Tailles recommandées :
  - Hero : 1920x1080
  - Services : 400x400
  - Galerie : max 1200px de large
  - Avatars : 100x100

### Bundle
- Code splitting automatique par route
- Composants chargés de manière asynchrone
- CSS inline pour le critical path

---

*Template par Axiane Agency — CoiffureBF v2.0*
