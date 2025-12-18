# 🎨 Charte Graphique - Liquid Terminal

## Vue d'ensemble

Liquid Terminal adopte un design **glassmorphism moderne** avec une esthétique **dark terminal financier**. L'interface combine transparence, profondeur et élégance pour créer une expérience immersive de trading/analyse blockchain.

---

## 🎨 Palette de Couleurs

### Couleurs Principales (Brand Colors)

| Couleur | Code Hex | Usage | Opacité typique |
|---------|----------|-------|-----------------|
| **Brand Main** | `#0B0E14` | Background principal de l'application | 100% |
| **Brand Secondary** | `#151A25` | Surfaces élevées (cards, panels) | 60-90% |
| **Brand Tertiary** | `#051728` | Background alternatif, zones profondes | 100% |
| **Brand Dark** | `#0A0D12` | Backgrounds très sombres, inputs | 100% |
| **Brand Accent** | `#83E9FF` | Couleur principale d'accentuation (cyan) | 100% |
| **Brand Gold** | `#f9e370` | Alerte, highlight, valeurs importantes | 100% |
| **Brand Success** | `#00ff88` | États positifs, gains, validations | 100% |

### Couleurs Sémantiques

| Usage | Couleur | Code | Opacité |
|-------|---------|------|---------|
| **Texte principal** | Blanc | `#FFFFFF` | 100% |
| **Texte secondaire** | Zinc 400 | `rgba(255,255,255,0.4)` | 40% |
| **Texte tertiaire** | Zinc 300 | `rgba(255,255,255,0.3)` | 30% |
| **Bordures** | Blanc transparent | `rgba(255,255,255,0.05-0.1)` | 5-10% |
| **Hover bordures** | Blanc transparent | `rgba(255,255,255,0.2)` | 20% |
| **Succès** | Vert cyan | `#4ade80` | 100% |
| **Erreur/Danger** | Rose | `#f87171` | 100% |
| **Alerte** | Or | `#f9e370` | 100% |

### Couleurs Dynamiques (État)

- **HYPE Price (Buy)**: `border-green-500` + `text-green-400` + `animate-pulse`
- **HYPE Price (Sell)**: `border-red-500` + `text-red-400` + `animate-pulse`
- **Buy Pressure (Positif)**: `border-green-500/50` + `text-green-400`
- **Buy Pressure (Négatif)**: `border-red-500/50` + `text-red-400`

---

## 🌈 Background & Gradients

### Background Principal

```css
background: radial-gradient(ellipse at top, var(--tw-gradient-stops))
from-[#1a2c38] via-brand-main to-[#050505]
```

- **Type**: Gradient radial elliptique depuis le haut
- **Couleurs**: 
  - Début: `#1a2c38` (bleu-gris foncé)
  - Milieu: `#0B0E14` (brand-main)
  - Fin: `#050505` (noir profond)

### Effets de Profondeur

- **Glassmorphism**: `backdrop-blur-md` (blur de 12px)
- **Ombres**: `shadow-xl shadow-black/20` (ombres profondes avec opacité 20%)
- **Surfaces**: Opacité variable selon l'élévation (40-90%)

---

## 📐 Typographie

### Polices

| Police | Usage | Taille typique | Weight |
|--------|-------|----------------|--------|
| **Inter** | Texte principal, UI | 14-16px | 400-500 |
| **Higuen Elegant Serif** | Titres, accents, brand | 18-24px | Normal |
| **Monospace** (JetBrains Mono) | Valeurs numériques, données | 12-14px | 400-600 |

### Hiérarchie Textuelle

#### Titres & Headers
- **H1**: `text-xl` (20px), `font-bold`, `text-white`
- **H2**: `text-lg` (18px), `font-semibold`, `text-white`
- **H3**: `text-sm` (14px), `font-medium`, `text-white/90`

#### Labels & Métadonnées
- **Labels**: `text-[11px]` ou `text-xs` (12px), `font-semibold`, `uppercase`, `tracking-wider`, `text-zinc-400`
- **Descriptions**: `text-sm` (14px), `text-zinc-400`
- **Micro-text**: `text-[10px]` ou `text-[9px]`, `text-zinc-500`

#### Valeurs Numériques
- **Grandes valeurs**: `text-xl` (20px) ou `text-2xl` (24px), `font-bold`, `text-white`, `tracking-tight`
- **Valeurs moyennes**: `text-sm` (14px), `font-medium`, `text-white`
- **Petites valeurs**: `text-xs` (12px), `font-mono`, `text-zinc-400`

### Letter Spacing

- **Uppercase labels**: `tracking-wider` (0.05em)
- **Valeurs numériques**: `tracking-tight` (-0.025em)
- **Texte normal**: Par défaut

---

## 🎭 Composants UI

### GlassPanel (Composant Principal)

```css
bg-brand-secondary/60 
backdrop-blur-md 
border border-white/5 
rounded-2xl 
shadow-xl shadow-black/20
```

- **Background**: `#151A25` à 60% d'opacité
- **Blur**: 12px (backdrop-blur-md)
- **Border**: Blanc à 5% d'opacité
- **Border-radius**: 16px (rounded-2xl)
- **Shadow**: Ombre profonde noire à 20%

### GlassCard (Variante)

```css
bg-[#151A25]/90 
backdrop-blur-md 
border border-white/5 
shadow-xl shadow-black/20
```

- Plus opaque (90%) pour les éléments importants
- Même structure que GlassPanel

### Boutons

#### Bouton Primaire
- **Background**: `bg-brand-accent` (`#83E9FF`)
- **Texte**: `text-brand-tertiary` (`#051728`)
- **Hover**: `hover:bg-brand-accent/90`
- **Border-radius**: `rounded-lg` (8px)
- **Font**: `font-bold`

#### Bouton Secondaire
- **Background**: `bg-transparent`
- **Border**: `border border-white/10`
- **Texte**: `text-white`
- **Hover**: `hover:bg-white/5`

#### Bouton Ghost
- **Background**: Transparent
- **Texte**: `text-zinc-400`
- **Hover**: `hover:text-white` + `hover:bg-white/5`

### Inputs

```css
glass-input = 
bg-black/20 
border border-white/10 
focus:border-brand-accent/50 
outline-none 
transition-colors
```

- **Placeholder**: `placeholder:text-zinc-500`
- **Texte**: `text-white`
- **Border-radius**: `rounded-xl` (12px)

### Tabs / Pills

#### Style Pill (PillTabs)
- **Container**: `bg-black/20` + `border border-white/5` + `rounded-lg`
- **Indicateur actif**: `bg-brand-accent` avec animation de transition
- **Tab actif**: `text-black` (sur fond cyan)
- **Tab inactif**: `text-zinc-400` + `hover:text-zinc-200`

#### Style Standard
- **Container**: `bg-brand-dark` + `border border-white/5` + `rounded-lg` + `p-1`
- **Tab actif**: `bg-brand-accent` + `text-brand-tertiary` + `font-bold`
- **Tab inactif**: `text-zinc-400` + `hover:text-zinc-200` + `hover:bg-white/5`

---

## 📊 Composants Spécifiques Dashboard

### StatsCard

**Structure**:
- Container: `GlassPanel` avec `p-4`
- Hover: `hover:border-white/10` + `transition-all` + `group`

**Contenu**:
- **Icône**: `w-8 h-8` + `rounded-xl` + `bg-brand-accent/10` + icône `text-brand-accent`
- **Titre**: `text-[11px]` + `font-semibold` + `uppercase` + `tracking-wider` + `text-zinc-400`
- **Valeur**: `text-xl` + `font-bold` + `text-white` + `tracking-tight`
- **Change badge**: 
  - Positif: `bg-brand-accent/10` + `text-brand-accent`
  - Négatif: `bg-rose-500/20` + `text-rose-400`

### Header Stats (HYPE, Fees, etc.)

**Structure par stat**:
- Container: `bg-[#151A25]/40` + `backdrop-blur-sm` + `border` + `rounded-lg` + `px-2 lg:px-3` + `py-1 lg:py-1.5`
- **Label**: `text-[10px]` + `font-medium` + `text-white`
- **Valeur**: `text-xs lg:text-sm` + `font-medium` + `text-white`
- **Hover**: `group-hover:text-brand-accent` + `transition-colors`

**Séparateurs**:
- `w-px` + `h-8` + `bg-white/10`

### Sidebar

**Background**: `bg-brand-main` (`#0B0E14`)
**Border**: `border-r border-white/5`

**Navigation**:
- **Item actif**: 
  - Background: `bg-brand-accent/10`
  - Texte: `text-brand-accent`
  - Barre verticale: `w-[2px]` + `h-5` + `bg-brand-accent` + `rounded-r`
- **Item inactif**: 
  - Texte: `text-zinc-300`
  - Hover: `hover:bg-white/5` + `hover:text-white`

**Groupes**:
- **Titre groupe**: `text-[10px]` + `font-semibold` + `uppercase` + `tracking-wider`
- **Premier mot**: `text-brand-accent` + `font-higuen`
- **Reste**: `text-zinc-400` + `font-inter`

---

## 🎯 États & Interactions

### Hover States

| Élément | État Normal | État Hover |
|---------|-------------|------------|
| **Cards** | `border-white/5` | `border-white/10` ou `hover:border-white/20` |
| **Boutons** | Background normal | `hover:bg-{color}/90` ou `hover:bg-white/5` |
| **Links** | `text-zinc-400` | `hover:text-white` ou `hover:text-brand-accent` |
| **Inputs** | `border-white/10` | `focus:border-brand-accent/50` |

### Transitions

- **Durée standard**: `transition-all` (150-300ms)
- **Transform**: `group-hover:scale-105` ou `group-hover:scale-110`
- **Couleurs**: `transition-colors` (200ms)

### Animations

- **Pulse**: `animate-pulse` (pour prix HYPE en mouvement)
- **Spin**: `animate-spin` (loaders)
- **Skeleton**: `animate-pulse` sur backgrounds

---

## 📏 Espacement (Spacing)

### Grille de Base

- **Base**: 4px (système Tailwind)
- **Gaps standards**: 
  - Petit: `gap-1.5` (6px) ou `gap-2` (8px)
  - Moyen: `gap-4` (16px) ou `gap-6` (24px)
  - Grand: `gap-8` (32px)

### Padding

- **Cards**: `p-4` (16px) standard, `p-6` (24px) pour grandes cards
- **Sections**: `px-6` + `py-8` (24px/32px)
- **Header**: `px-2 sm:px-4 lg:px-6 xl:px-12` + `py-3`
- **Sidebar**: `px-2` + `py-2`

### Margins

- **Sections**: `space-y-8` (32px entre sections)
- **Éléments internes**: `mb-2`, `mb-4`, `mt-3`

---

## 🔲 Border Radius

| Usage | Taille | Classe Tailwind |
|-------|--------|-----------------|
| **Cards principales** | 16px | `rounded-2xl` |
| **Boutons** | 8px | `rounded-lg` |
| **Inputs** | 12px | `rounded-xl` |
| **Badges/Tags** | 6px | `rounded-md` |
| **Icônes containers** | 12px | `rounded-xl` |
| **Petits éléments** | 4px | `rounded` |

---

## 🌟 Effets Visuels Spéciaux

### Glassmorphism

- **Backdrop blur**: `backdrop-blur-md` (12px) ou `backdrop-blur-xl` (24px)
- **Opacité variable**: 40-90% selon l'élévation
- **Layering**: Multiples couches avec opacités décroissantes

### Ombres

- **Cards**: `shadow-xl shadow-black/20`
- **Hover**: Pas d'ombre supplémentaire (rely sur border)
- **Modals**: `shadow-2xl shadow-black/40`

### Gradients

- **Background principal**: Radial gradient elliptique
- **Indicateurs de progression**: Linear gradients (ex: `from-[#F9E370] to-purple-500`)

---

## 📱 Responsive Design

### Breakpoints

- **Mobile**: `< 640px` (sm)
- **Tablet**: `640px - 1024px` (md, lg)
- **Desktop**: `>= 1024px` (lg)
- **Large Desktop**: `>= 1280px` (xl)
- **Custom**: `1227px` (custom breakpoint)

### Adaptations

- **Sidebar**: Fixe sur desktop, overlay sur mobile
- **Stats Grid**: 2 colonnes mobile → 3 tablet → 5 desktop
- **Layout**: Flex column mobile → Flex row desktop
- **Header**: Compact sur mobile, étendu sur desktop

---

## 🎨 Patterns de Design

### Cards Pattern

1. **Container**: GlassPanel
2. **Header**: Border bottom `border-white/5` + padding
3. **Content**: Padding interne `p-4` ou `p-6`
4. **Hover**: Border légèrement plus visible

### Table Pattern

- **Header**: `text-[10px]` + `font-semibold` + `uppercase` + `tracking-wider` + `text-zinc-400`
- **Rows**: `border-b border-white/5` + `hover:bg-white/[0.02]`
- **Cells**: Padding `p-3` ou `p-4`

### Badge/Tag Pattern

- **Background**: `bg-{color}/10` ou `bg-{color}/20`
- **Texte**: `text-{color}`
- **Border**: Optionnel `border border-{color}/20` ou `border-{color}/30`
- **Padding**: `px-1.5 py-0.5` ou `px-2 py-1`
- **Border-radius**: `rounded-md` (6px)

---

## 🔤 Icônes

### Taille Standard

- **Petites**: `w-4 h-4` (16px) ou `w-3.5 h-3.5` (14px)
- **Moyennes**: `w-5 h-5` (20px)
- **Grandes**: `w-6 h-6` (24px)

### Couleurs Icônes

- **Accent**: `text-brand-accent` (`#83E9FF`)
- **Gold**: `text-brand-gold` (`#f9e370`)
- **Success**: `text-brand-success` (`#00ff88`)
- **Neutre**: `text-zinc-400` ou `text-zinc-500`
- **Hover**: `group-hover:text-brand-accent`

---

## 🎭 États Visuels Spéciaux

### Loading States

- **Skeleton**: `bg-white/5` + `animate-pulse`
- **Spinner**: `Loader2` avec `animate-spin` + `text-white/20` ou `text-brand-accent`

### Error States

- **Container**: `bg-rose-500/5` + `border border-rose-500/20`
- **Texte**: `text-rose-400`

### Success States

- **Container**: `bg-emerald-500/10` + `border border-emerald-500/20`
- **Texte**: `text-emerald-300` ou `text-emerald-400`

---

## 📐 Layout Structure

### Page Dashboard

```
┌─────────────────────────────────────────┐
│ Header (sticky, glass effect)          │
├─────────────────────────────────────────┤
│ StatsGrid (5 cards)                     │
├─────────────────────────────────────────┤
│ ┌─────────────┬──────────────────────┐ │
│ │ Trending    │ Chart Section        │ │
│ │ Tokens      │                      │ │
│ │ (35%)       │ (65%)                │ │
│ └─────────────┴──────────────────────┘ │
├─────────────────────────────────────────┤
│ ┌─────────────┬──────────────────────┐ │
│ │ Vaults/     │ TWAP Section         │ │
│ │ Validators  │                      │ │
│ │ (35%)       │ (65%)                │ │
│ └─────────────┴──────────────────────┘ │
└─────────────────────────────────────────┘
```

### Max Width

- **Container principal**: `max-w-[1920px]` + `mx-auto`
- **Padding horizontal**: `px-6` (24px) standard, `xl:px-12` (48px) sur grand écran

---

## 🎨 Règles de Design

### 1. Contraste
- Texte principal toujours sur fond sombre avec opacité suffisante
- Minimum 4.5:1 pour accessibilité

### 2. Densité
- Haute densité d'information sans oppresser
- Espacement généreux entre sections (32px+)
- Espacement compact dans les composants (16px)

### 3. Hiérarchie
- Couleur cyan (`#83E9FF`) pour éléments actifs/importants
- Or (`#f9e370`) pour alertes/notifications
- Blanc pour texte principal
- Zinc 400 pour texte secondaire

### 4. Cohérence
- Tous les cards utilisent GlassPanel
- Tous les boutons suivent les mêmes patterns
- Transitions uniformes (200-300ms)

### 5. Feedback Visuel
- Hover states sur tous les éléments interactifs
- Transitions douces
- Animations subtiles (pulse pour données live)

---

## 📝 Notes Techniques

### Variables CSS Custom

Les couleurs brand sont définies dans `tailwind.config.ts`:
```typescript
brand: {
  main: '#0B0E14',
  secondary: '#151A25',
  tertiary: '#051728',
  dark: '#0A0D12',
  accent: '#83E9FF',
  gold: '#f9e370',
  success: '#00ff88',
}
```

### Classes Utilitaires

- `.glass-panel`: Container glassmorphism standard
- `.glass-card`: Card glassmorphism plus opaque
- `.glass-input`: Input avec style glass
- `.text-brand-gold`: Texte couleur or
- `.text-secondary`: Texte zinc-400

---

*Documentation générée le 07/12/2025*

