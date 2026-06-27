# Lovelace Photo Co. — Design System

A film-inspired brand system for **Lovelace Photo Co.**, a Los Angeles wedding
photography studio owned by photographer **Brian Lovelace**. Warm neutrals,
terracotta as the only saturated color, editorial layered layouts. The product
is the photography; the brand is the frame around it.

> **Tagline:** Cinematic, candid, honest
> **Voice:** Warm, direct, editorial — never precious or overwrought
> **Audience:** SoCal couples, all orientations & identities (LGBTQ+ owned and affirming)

---

## Sources

This system was built from a written brand brief and token sheet provided with the project:

- `LovelacePhotoCo/lovelace-design-system.md` — full brand brief (colors, type, components, page inventory, layout principles)
- `LovelacePhotoCo/lovelace-tokens.css` — locked ACSS/Automatic-CSS token sheet
- `uploads/lovelace-photo-cursive-dark.svg` — the cursive wordmark logo (→ `assets/lovelace-logo-*.svg`)

There was **no application/marketing codebase** — only the brief and tokens. The
single product is the **marketing website**, recreated as the `ui_kits/website`
kit. Hex values and type rules below are taken verbatim from the brief and must
not drift.

**Font note:** Odibee Sans, Mr Dafoe, and Overpass are all Google Fonts and are
loaded live from the Google Fonts API (`tokens/fonts.css`) — no substitutions
were needed. If you need self-hosted binaries, drop them in `assets/fonts/` and
swap the `@import` for local `@font-face` rules.

**Imagery note:** The UI kit uses Unsplash photographs as realistic stand-ins
for Brian's galleries. Replace them with real client work in production.

---

## Content fundamentals

How Lovelace writes. The copy is **warm, direct, and editorial** — it sounds like
a real photographer talking, not a brand.

- **Person & address.** First-person singular from Brian ("**I** shoot the
  in-between," "**my** job is to be invisible"), speaking directly to "**you**"
  and "**your day**." Intimate, never corporate "we."
- **Tone.** Confident and plainspoken with a romantic undercurrent. Short
  declaratives next to a single soft line. *"Real, not posed." "No mystery, no
  games — just honest numbers."*
- **Casing.** Display headlines are set in Odibee and often render uppercase by
  form, but copy itself is **sentence case**. Eyebrows, nav, and labels are
  **UPPERCASE with wide tracking**. Script lines are always lowercase
  (*"captured honestly," "talk soon," "nice to meet you"*).
- **The script line.** Nearly every section pairs a structural headline with a
  lowercase Mr Dafoe sub-line — a whispered aside under a clear statement. This
  push-pull (structured + romantic) is the core copy rhythm.
- **Honesty as a theme.** "Honest," "real," "candid," "in-between" recur
  deliberately. Pricing is "transparent"; the studio is "LGBTQ+ owned."
- **No emoji.** Ever. The only typographic ornaments are the gold **✦** checklist
  marker and the **→** arrow on CTAs.
- **CTAs** are short and active, usually arrow-suffixed: *"Book a date," "Send
  inquiry →," "Select this package →," "View portfolio."*

---

## Visual foundations

**Palette.** Warm neutrals + a single saturated accent. Page is **Warm Cream
`#FAF7F2`** — *never pure white*. Alternating sections use **Warm Linen
`#EDE0D0`**. Dark sections use **Espresso `#2C231E`**. **Terracotta `#AF4D02`**
is the only saturated color (CTAs, display, brand). **Antique Gold `#7A5E2A`**
always supports — eyebrows, rules, attribution — and is never a headline or
button fill. Body text is Warm Brown `#453C34`; muted is Warm Gray `#8C7B6A`.

**Type.** Three families, strict roles: **Odibee Sans** (display/stats, tight
0.95 line-height, never < 18px), **Mr Dafoe** (script accent only, never
standalone), **Overpass** (everything else, body line-height 1.75, weights
300–600). Display headlines sometimes use an outline-stroke variant
(`-webkit-text-stroke: 1.5px terracotta; color: transparent`) for a dimensional
word.

**Backgrounds & imagery.** Photography is the hero — large, warm, cinematic,
slightly grainy/filmic. Sections transition by **shifting background color**
(cream → linen → espresso → terracotta) rather than drawing card borders. No
gradients as decoration (only subtle image-cover treatments). Warm color temp
throughout.

**Layering (the signature move).** The site is deliberately *not* boxy.
Headlines bleed across section seams; the "captured honestly" script straddles
the hero/linen boundary; pull-quotes float over image edges with negative
margins; **ghost text** (oversized Odibee in `#F0EBE4` / low-opacity gold or
terracotta) sits behind content as depth. Work grids are **staggered heights**,
never a flat row.

**Borders, radii, shadows.** Corners are tight: **3px** buttons/inputs, **6px**
cards, **10px** modals, **20px** pills. Borders are hairline (`0.5px` linen or
gold). Shadows are **warm espresso-tinted and soft** (`rgba(44,35,30,…)`), used
sparingly — featured cards and floating overlaps only. Most cards have *no*
shadow, just a hairline or a color shift.

**Cards.** Work card = full-bleed image + Odibee name + gold meta, slow zoom on
hover. Dark card = espresso fill with a 3px terracotta top accent. Pricing card
= transparent, the featured one gaining a terracotta header band + full border +
soft shadow. Venue card = horizontal, image-left.

**Motion.** Restrained and warm. `0.2s ease` default, `0.35s` slow. Image zoom
on work cards (~0.6s). Hero gallery cross-fades (~1.1s). No bounces, no springs,
no infinite decorative loops.

**States.** Hover = darker terracotta (`#8A3F09`) on primary, tint fills on
outline/ghost, slow image zoom on cards, headline → terracotta on work cards.
Pressed terracotta = `#8A3F09`. Focus = terracotta border + soft
`rgba(175,77,2,0.1)` 3px ring (never a default blue outline).

**Transparency & blur.** Used lightly. The dark nav over the hero uses
`rgba(44,35,30,0.82)` + `blur(8px)`. Muted text on dark is `rgba(250,247,242,…)`
at 0.4–0.7. No frosted-glass overuse.

**Layout.** 12-column feel, max content ~1200px, 24px gutters. Asymmetric splits
preferred: 38/62 hero, 52/48 about, 0.85/1.15 contact. Section rhythm is always:
eyebrow → gold rule → Odibee headline → Mr Dafoe script → body → CTA.

**This brand is NOT:** all-white minimalism; blush/sage/dusty-rose wedding
clichés; corporate grid-lock; bluish-purple gradients; over-designed preciousness.

---

## Iconography

Lovelace is **near-iconless by design** — type and photography carry the
interface. There is no icon font or SVG icon set in the brand.

- **Typographic marks only.** The gold **✦** (U+2726) is the checklist/feature
  marker on pricing cards. The **→** arrow suffixes CTAs. Simple filled **dots**
  signal availability status (open / few-left / booked) on the contact calendar.
- **No emoji, no Unicode pictographs** beyond the marks above.
- **The logo is the one piece of brand art** — the cursive "Lovelace Photo"
  wordmark, supplied as `assets/lovelace-logo-{dark,cream,terracotta}.svg`
  (dark on light, cream on espresso, terracotta as accent on linen).
- If a future surface genuinely needs UI glyphs (e.g. a gallery lightbox), use a
  **thin-stroke, minimal** set (Lucide at ~1.5px stroke is the closest match to
  the editorial feel) and keep them gold or muted-brown — **flag any such
  addition**, as it is an extension beyond the documented brand.

---

## Index

**Foundations**
- `styles.css` — entry point (imports only); consumers link this one file
- `tokens/fonts.css` · `colors.css` · `typography.css` · `spacing.css` · `effects.css`
- `guidelines/*.card.html` — foundation specimen cards (Colors, Type, Spacing, Brand)

**Assets**
- `assets/lovelace-logo-dark.svg` · `-cream.svg` · `-terracotta.svg`

**Components** (`window.LovelacePhotoCoDesign_8aad7d.*`)
- `components/core/` — **Button, Tag, Eyebrow, ScriptAccent, SectionHeader**
- `components/forms/` — **Field, PackageOption**
- `components/cards/` — **WorkCard, VenueCard, DarkCard, PricingCard**
- `components/feedback/` — **Quote, StatBar**
- `components/media/` — **InstaxStrip** (drag-to-scroll instant photos)

**UI kit**
- `ui_kits/website/` — marketing site: Home, Services, About, Contact
  (`index.html` is the interactive click-through; screens are factored JSX files)

**Meta**
- `SKILL.md` — Agent-Skills-compatible entry point
- `readme.md` — this guide
