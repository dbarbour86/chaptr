---
name: Chaptr
description: Minimal Carrd-inspired platform for creator book recommendations.
colors:
  primary: "#2B543A"
  neutral-bg-light: "#FAF9F6"
  neutral-bg-dark: "#0A0A0A"
  border-light: "#ECEAE4"
  border-dark: "#1C1C1C"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 900
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.01em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "16px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-bg-light}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
---

# Design System: Chaptr

## 1. Overview

**Creative North Star: "The Curator's Sanctuary"**

Chaptr is designed to feel like a high-end physical book publication combined with the utility of modern developer tools. It blends the spacious whitespace of Carrd, the tactical details of Raycast/Linear, the editorial quality of Apple Books, and the clean blocks of Notion. 

This design system rejects the typical high-contrast SaaS marketing templates characterized by neon colors, generic gradients, pill buttons, and low-contrast grey text. Instead, it relies on structured layouts, balanced typography, soft shadows, and paper-crease geometries to present books as prized collectible items.

**Key Characteristics:**
- Serif-first headlines to invoke library-like, authoritative quietness.
- Thin, understated borders separating clean sections.
- Tactile, physically reactive buttons with drop-shadow lifts.
- Generous breathing room and spacious margins.

## 2. Colors

The color palette is restrained and highly focused on structural neutral shades with a single committed accent.

### Primary
- **Forest Sage** (#2B543A): A dark, rich organic green used for primary action buttons, hover states, and active highlights. 

### Neutral
- **Off-White Paper** (#FAF9F6): The primary background color in light mode, simulating textured warm paper.
- **Midnight Charcoal** (#0A0A0A): The primary background color in dark mode, presenting deep ink contrast.
- **Ink Black** (#242422): Primary body text color in light mode.
- **Ivory White** (#F5F5F5): Primary body text color in dark mode.

### Named Rules
**The Accent Rarity Rule.** The Forest Sage accent color is limited to ≤10% of any page layout. Its visual authority is preserved by using it only for high-value targets (such as "Buy Book" and "Get started" buttons).

## 3. Typography

**Display Font:** Playfair Display (with Georgia, serif fallbacks)
**Body Font:** Inter (with system-ui, sans-serif fallbacks)

### Hierarchy
- **Display** (Bold 900, clamp(2.25rem, 5vw, 4rem), 1.08): Used for landing page hero headings only.
- **Headline** (Extrabold 800, 1.25rem sm:1.5rem, 1.2): Used for major sections and shelf headers.
- **Title** (Bold 700, 0.875rem sm:1rem, 1.2): Used for book titles.
- **Body** (Regular 400, 0.875rem, 1.6): Used for bios, book descriptions, and quote recommendation logs. Max line length is restricted to 65–75ch.
- **Label** (Bold 700, 10px, 0.2em, uppercase): Used for badges, kickers, and utility details.

### Named Rules
**The Balanced Headline Rule.** Display and Headline typography must always use `text-wrap: balance` to prevent awkward word wraps and orphaned headers.

## 4. Elevation

Depth is conveyed through a hybrid of thin borders and soft, diffused ambient shadows. We avoid heavy card wrappers and drop-shadow overlays.

### Shadow Vocabulary
- **Tactile Lift** (`box-shadow: 0 1px 3px rgba(0, 0, 0, 0.01), 0 1px 2px rgba(0, 0, 0, 0.02)`): Applied to action elements like primary buttons.
- **Premium Glow** (`box-shadow: 0 15px 35px -10px rgba(0, 0, 0, 0.03)`): Applied to large containers like the browser mockup container.

### Named Rules
**The Flat-At-Rest Rule.** Card containers are flat at rest. Subtle shadow expansions and lifts (translateY -1px) occur only in response to hover or active touch states.

## 5. Components

### Buttons
- **Shape:** Soft rectangular corners (8px radius).
- **Primary:** Forest Sage background, Off-White text, 10px 18px padding, active translation lift (`active:translate-y-[0.5px]`).
- **Secondary:** Off-White background (Midnight Charcoal in dark mode), thin grey border, dark text.

### Cards / Containers
- **Corner Style:** Rounded-2xl (16px radius).
- **Border:** Thin light-grey border (1px, #ECEAE4 in light mode, #1C1C1C in dark mode).
- **Shadow:** Premium ambient shadow (`.premium-shadow`).

### Book Cover Thumbnails
- **Collectible Style:** Left-border spine fold crease to simulate thickness, noise overlays, and title-case serif text inside.

## 6. Do's and Don'ts

### Do:
- **Do** wrap long prose in `max-w-xl` to enforce reading line length.
- **Do** render an initials badge (BK, etc.) if a creator has no avatar image URL.
- **Do** use responsive flex lists that wrap smoothly on mobile devices.

### Don't:
- **Don't** use neon gradients or background-clip text accents.
- **Don't** use side-stripe accent borders larger than 1px as a colored callout.
- **Don't** use fully pill-shaped round buttons for purchase links.
- **Don't** animate image overlays directly on hover.
