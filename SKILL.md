---
name: lovelace-photo-design
description: Use this skill to generate well-branded interfaces and assets for Lovelace Photo Co. (a Los Angeles film-inspired wedding photography studio), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick reference

- **Brand:** Lovelace Photo Co. — LA wedding photography. Cinematic, candid, honest. Warm, direct, editorial voice (first-person from Brian, speaking to "you"). LGBTQ+ owned & affirming. No emoji.
- **Color:** Page = Warm Cream `#FAF7F2` (never pure white). Alt sections = Warm Linen `#EDE0D0`. Dark = Espresso `#2C231E`. **Terracotta `#AF4D02` is the only saturated color** (CTAs, display). **Antique Gold `#7A5E2A` always supports** (eyebrows, rules, attribution) — never a headline/button. Body `#453C34`, muted `#8C7B6A`.
- **Type:** Odibee Sans (display, ≥18px, 0.95 line-height) · Mr Dafoe (script accent only, lowercase, never standalone) · Overpass (body/UI/forms, body line-height 1.75). Eyebrows & nav are UPPERCASE, wide-tracked, gold.
- **Section rhythm:** eyebrow → 28px gold rule → Odibee headline → Mr Dafoe script → body → CTA.
- **Layout:** layered, not boxy. Ghost text behind content, staggered work grids, color-shift section transitions, asymmetric splits. Tight radii (3/6/10/20px), warm soft shadows used sparingly.
- **Iconography:** near-iconless. Gold ✦ markers, → on CTAs, status dots. The cursive logo is the brand art.

## Files
- `styles.css` — link this one file for all tokens + fonts.
- `tokens/` — colors, typography, spacing, effects, fonts.
- `components/` — React primitives (`window.LovelacePhotoCoDesign_8aad7d.*`): Button, Tag, Eyebrow, ScriptAccent, SectionHeader, Field, PackageOption, WorkCard, VenueCard, DarkCard, PricingCard, Quote, StatBar.
- `ui_kits/website/` — full marketing-site recreation (Home, Services, About, Contact).
- `assets/` — logo in dark / cream / terracotta.
- `guidelines/` — foundation specimen cards.
