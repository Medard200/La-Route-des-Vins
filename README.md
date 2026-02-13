# La Route des Vins - Site Web

Restaurant français & bar à vins premium à Lomé, Togo.

## 🎨 Améliorations Apportées

### 1. **Correction du Problème d'Icônes**
- ✅ Correction de l'icône Material Symbols qui affichait "wine_bar" en texte
- Changement de `wine_bar` vers `local_bar` qui fonctionne mieux
- Ajout de la configuration CSS pour les icônes Material Symbols
- Mise à jour du lien CDN pour les icônes

### 2. **Ajout d'Images de Haute Qualité**

#### Page Menu (menu.html)
- **Entrées** : Images de foie gras, carpaccio, velouté, escargots
- **Plats Principaux** : Images de bœuf, gambas, canard, poisson, veau, bouillabaisse
- **Desserts** : Images de fromages, crème brûlée, fondant, tarte tatin, profiteroles, millefeuille

#### Page Vins (vins.html)
- **Bordeaux** : Images de bouteilles de vin rouge premium
- **Bourgogne** : Images de vins blanc et rouge prestigieux
- **Italie** : Images de vins italiens d'exception

#### Page Accueil (index.html)
- Hero avec image de cave à vin professionnelle

#### Page Contact (contact.html)
- Image de salle de restaurant élégante

### 3. **Animations Améliorées**

#### Effets sur les Cartes
- Effet de zoom et rotation sur les images au survol
- Overlay dégradé pour meilleur contraste
- Animations de shimmer pour effet premium

#### Animations d'Apparition
- Animation `fadeInUp` pour le hero
- Animation `scaleIn` pour les cartes
- Animation `float` pour les icônes
- Révélation progressive des éléments au scroll

#### Transitions Fluides
- Transformation des images : 0.6-0.8s avec courbe cubic-bezier
- Effets de hover sophistiqués
- Animations décalées (stagger) pour effet dynamique

### 4. **Optimisations CSS**

#### Nouvelle Structure
```css
- Animations keyframes professionnelles
- Système de grille responsive amélioré
- Effets de parallaxe et overlay
- Badges animés pour les vins
- Shimmer effect pour effet premium
```

#### Palette de Couleurs
- Primary: #8B1538 (Bordeaux)
- Accent: #D4AF37 (Or)
- Background: #0F0A0C (Noir profond)
- Text: #F5F1ED (Crème)

### 5. **Améliorations JavaScript**

#### Nouvelles Fonctionnalités
- Observer pour révélation progressive des sections
- Système de notifications élégant
- Animation ripple sur les boutons
- Gestion améliorée du menu mobile
- Lazy loading des images (optionnel)

#### Performance
- Intersection Observer pour animations au scroll
- Debouncing pour scroll events
- Animation stagger pour cartes

## 📁 Structure des Fichiers

```
la-route-des-vins/
├── index.html          # Page d'accueil
├── menu.html           # Page menu avec images
├── vins.html           # Page vins avec images
├── contact.html        # Page contact
├── styles.css          # Styles principaux
├── style.css           # Styles additionnels
├── script.js           # JavaScript
└── README.md           # Documentation
```

## 🖼️ Sources des Images

Toutes les images proviennent d'Unsplash (libres de droits) :
- Images haute qualité (800px-1920px)
- Optimisées avec paramètre `?w=800&q=80`
- Pertinentes pour chaque plat/vin

## 🚀 Utilisation

1. Télécharger tous les fichiers
2. Ouvrir `index.html` dans un navigateur
3. Les images se chargent depuis Unsplash via CDN

## 📱 Responsive Design

- **Desktop** : Layout optimal avec 3 colonnes
- **Tablet** : Layout 2 colonnes
- **Mobile** : Layout 1 colonne avec menu hamburger

## ✨ Fonctionnalités Principales

- ✅ Navigation sticky avec effet au scroll
- ✅ Menu mobile fonctionnel
- ✅ Formulaire de réservation interactif
- ✅ Animations fluides et professionnelles
- ✅ Images haute qualité avec effets hover
- ✅ Bouton WhatsApp flottant
- ✅ Design élégant et premium
- ✅ Performance optimisée

## 🎯 Points Clés

1. **Icônes Material Symbols** : Correctement configurées
2. **Images** : Toutes les cartes ont des images pertinentes
3. **Animations** : Professionnelles et fluides
4. **Responsive** : Fonctionne sur tous les appareils
5. **Performance** : Optimisé avec Intersection Observer

## 🔧 Personnalisation

Pour personnaliser :
- Couleurs : Modifier les variables CSS dans `:root`
- Images : Remplacer les URLs Unsplash
- Contenu : Modifier le HTML directement
- Animations : Ajuster les durées dans les keyframes

## 📞 Contact

Restaurant : La Route des Vins
Téléphone : +228 22 20 85 15
Adresse : 100 Boulevard du 13 Janvier, Lomé, Togo

---

**Développé avec** ❤️ **pour La Route des Vins**