# VCore_Labs Design System — Retro-Futurism

## Brand
- Name: VCore_Labs
- Pattern: Bento Grid + Atomic-age retro-futurism
- Mood: optimistic sci-fi, CRT, horizon grid, chrome corners

## Accents
**Locked default:** `sunset` (`#FF5C1A` / dark `#FF7A3D`)

| Preset | Light | Dark | Notes |
|--------|-------|------|-------|
| sunset (default) | #FF5C1A | #FF7A3D | Locked current brand accent |
| chrome | #0F9B9B | #3DE0E0 | Teal primary, orange as chrome |
| cobalt | #2F6FED | #6B9CFF | Signal blue |
| acid | #65A30D | #A3E635 | Terminal green-lime |
| signal | #E11D48 | #FB7185 | Alert / retro red |
| amber | #D97706 | #FBBF24 | Warm gold |
| aqua | #0891B2 | #22D3EE | Cyan water |
| mint | #059669 | #34D399 | Soft emerald |
| copper | #C26B2E | #E8A06A | Metal warm |
| volt | #A3B018 | #D9F03A | Chartreuse |
| frost | #0284C7 | #38BDF8 | Cold sky |

Switch via nav accent picker (`data-accent` on `<html>`). Storage key: `vcore-accent`.

## Colors
| Token | Light | Dark |
|-------|-------|------|
| background | #E7EEF6 | #071018 |
| tile | #F5F8FC | #0F1C2B |
| foreground | #10243A | #E6F2FF |
| muted | #4D6580 | #8EABC5 |
| accent (sunset) | #FF5C1A | #FF7A3D |
| chrome | #1AA8A8 | #3DE0E0 |
| border | #9BB4CC | #2F4B66 |

## Typography
- Display: Orbitron (wide, uppercase tech)
- Body: Exo 2 (readable, cyrillic)

## Effects
- Soft CRT scanlines (low opacity)
- Perspective horizon grid in hero
- Chrome/accent corner brackets on tiles
- Hard offset shadows (print/tech poster feel)
- No purple neon, no heavy glow bloom

## Layout
- Hero: brand-first, centered, sun + horizon visual
- Products / Craft: angular bento tiles
- Light + dark themes via `next-themes`
- Locales: en, ru, uk, fr, it, es, de
