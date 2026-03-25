# E-Summit 2026 Website

## Project Overview
Static single-page website for E-Summit 2026 (BITS Pilani entrepreneurship summit, April 2026). Retro pixel-art / 8-bit arcade aesthetic.

## Tech Stack
- Pure vanilla HTML/CSS/JavaScript — no framework, no build tools
- Zero dependencies (fonts loaded from Google Fonts CDN)
- Open `index.html` directly in a browser to run locally

## File Structure
```
index.html   — full page markup (~464 lines), 6 main sections
styles.css   — all styling and animations (~48K)
script.js    — interactivity and effects (~423 lines)
```

## Page Sections
| Section | Theme | Key Content |
|---------|-------|-------------|
| `#home` | Space shooter / invaders | Hero, typewriter tagline |
| `#about` | Pac-Man maze | E-Summit overview |
| Bits Pilani | Tetris | Institute info |
| `#events` | RPG treasure chests | Event cards |
| `#pieds` | Space station | PIEDS org info |
| `#contact` | Arcade cabinet | Registration |

## JavaScript Features
- Parallax star field (200+ stars, multiple depth layers)
- Typewriter effect, counter animations, scroll-triggered reveals
- Interactive question blocks with score popups
- 8-bit audio effects, cursor trail, Konami code easter egg (↑↑↓↓←→←→BA)
- Hamburger mobile menu, navbar active state tracking

## Conventions
- CSS custom properties for color palette (`--ghost-*`, `--arcade-*`)
- Google Fonts: `Press Start 2P` (headings/UI) and `VT323` (body text)
- Animations defined in `styles.css` and triggered via JS class toggling
- No bundler — edit files directly, no compilation step

## Development
No build step needed. Run a local server if you need to avoid CORS issues with assets:
```bash
python3 -m http.server 8080
```
