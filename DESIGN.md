# Design Brief

## Purpose & Tone
Professional IT services business website for KR Solutions, Tirupati. Tone: confident, trustworthy, modern, approachable tech authority. Position as reliable partner for commercial clients.

## Color Palette
| Token | OKLCH | Purpose |
| --- | --- | --- |
| Primary (Blue) | `0.39 0.15 255` | Brand, navigation, primary CTAs |
| Accent (Red) | `0.56 0.24 22` | Urgent actions, secondary CTAs, alerts |
| Background | `0.97 0 0` | Page background, light mode |
| Card | `1.0 0 0` | White elevation for service cards |
| Muted | `0.92 0.01 0` | Secondary backgrounds, disabled states |
| Foreground | `0.2 0 0` | Primary text, dark slate |

## Typography
| Layer | Font | Scale | Use |
| --- | --- | --- | --- |
| Display | Plus Jakarta Sans | 2xl–6xl, 700–900 | Headlines, hero, brand |
| Body | Nunito | base–lg, 400–600 | Content, descriptions, UI copy |
| Mono | JetBrains Mono | sm, 400 | Technical details, codes |

## Structural Zones
| Zone | Background | Border | Purpose |
| --- | --- | --- | --- |
| Header | `oklch(0.2 0 0)` (dark blue) | `border-border` | Navigation, logo, sticky top |
| Hero | `oklch(0.39 0.15 255)` gradient to `0.97 0 0` | None | Main headline, value prop |
| Content Sections | `oklch(0.97 0 0)` / `oklch(0.92 0.01 0)` alternating | `border-border` subtle | Service cards, features, form |
| Card Grid | White cards `oklch(1.0 0 0)` | `border-border` | Service offerings, elevation shadow |
| Footer | `oklch(0.2 0 0)` dark | `border-t` | Contact, hours, links |

## Shape Language
- Radius: `10px` (0.625rem) default for cards, buttons
- Buttons: rounded-lg with `shadow-elevated` on hover
- Service cards: rounded-2xl (24px) with subtle elevation
- Borders: 1px, subtle grey (`border-border`)

## Spacing & Rhythm
- Section vertical: 20–24px padding (py-20)
- Card padding: 32px (p-8)
- Grid gap: 32px (gap-8)
- Typography: generous line-height (1.6) for legibility

## Component Patterns
- Primary buttons: `bg-primary text-primary-foreground` with hover scale
- Secondary buttons: `bg-card border-border border` with hover background
- Service cards: hover state lifts shadow, scales icon, transitions smooth
- Form inputs: `bg-input border-border focus:ring-primary`
- Navigation: sticky, white background with shadow-subtle

## Motion & Interaction
- Base transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1) smooth
- Hover states: scale icon (110%), lift shadow
- Loading: spinner on AI diagnosis button
- Form success: green checkmark overlay fade-in

## Constraints
- No decorative gradients outside hero section
- Shadows use semantic tokens (shadow-elevated, shadow-subtle)
- Red accent used only for urgent CTAs and destructive actions
- Blue primary for all trust/security signaling
- Light mode optimized; dark mode available

## Signature Detail
AI-powered diagnosis card with blue-tinted badge, glowing border accent, auto-fill magic on booking form. Differentiates from standard service forms via intelligence narrative.
