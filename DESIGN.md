# Design Brief

## Direction
Premium e-commerce for PureEssence — natural oils and FMCG products with editorial, conversion-optimized aesthetic.

## Tone
Light, serene, and trustworthy — cool cream backgrounds with ocean blue primary convey quality and wellness without clinical coldness.

## Differentiation
Layered card surfaces with alternating muted backgrounds + warm terracotta accent borders create visual rhythm and guide user focus to featured products.

## Color Palette

| Token      | OKLCH          | Role                              |
| ---------- | -------------- | --------------------------------- |
| background | 0.98 0.008 230 | Cool off-white, light & airy      |
| foreground | 0.18 0.015 230 | Deep cool grey for text           |
| card       | 1.0 0.004 230  | Pure white for product cards      |
| primary    | 0.42 0.14 240  | Deep ocean blue for CTAs & trust  |
| secondary  | 0.5 0.1 160    | Muted sage for wellness feel      |
| accent     | 0.5 0.18 25    | Warm terracotta for products      |
| muted      | 0.94 0.01 230  | Light grey for dividers & borders |

## Typography

- Display: Space Grotesk — hero headlines, product titles, section leads
- Body: General Sans — product descriptions, form labels, body copy
- Scale: hero `text-6xl font-bold tracking-tight`, h2 `text-4xl font-bold`, label `text-sm font-semibold uppercase`, body `text-base`

## Elevation & Depth

Minimal shadow hierarchy: subtle elevation on cards (2px offset), elevated on interactive states (4px), flat navigation.

## Structural Zones

| Zone    | Background         | Border                | Notes                                  |
| ------- | ------------------ | --------------------- | -------------------------------------- |
| Header  | bg-card            | border-b border-muted | White with subtle bottom divider       |
| Content | bg-background      | —                     | Cool cream, alternating card surfaces |
| Footer  | bg-muted/20        | border-t border-muted | Light grey with top divider            |
| Product | bg-white or muted  | accent border (left)  | Cards feature warm accent on premium   |

## Spacing & Rhythm

Spacious layout (32px section gaps, 16px content padding) with consistent rhythm; products breathe with 24px gaps and alternating row backgrounds for visual pacing.

## Component Patterns

- Buttons: solid primary blue, rounded 8px, hover darkens (0.35 → 0.38 L)
- Cards: white (card) or muted (0.94), rounded 8px, subtle shadow on hover, accent left border for featured
- Badges: muted background, secondary text, rounded full

## Motion

- Entrance: fade-in 300ms on page load
- Hover: buttons scale 102%, cards lift shadow (+2px), all 150ms ease-out
- Decorative: none (conversion-focused, minimal distraction)

## Constraints

- No gradients or decorative blobs
- No dark mode toggle (light only)
- All shadows use cool undertones (rgba with blue tint, not pure black)
- Product images have subtle border to frame them against white cards

## Signature Detail

Warm terracotta accent border on featured/premium products against cool ocean blue primary — natural warmth within modern minimalism.
