# Helix Protocol

Helix Protocol is a browser-first sci-fi action game built with Next.js, React, and TypeScript. The project delivers a complete vertical slice: a playable combat loop, progression system, three escalating stages, a final boss encounter, and an in-page game design document that explains the product direction.

## Highlights

- Fast top-down arena combat with keyboard controls
- Three playable phases with increasing difficulty
- Progression through XP shards, level-ups, and stat growth
- Boss fight with victory and defeat states
- HUD with health, energy, XP, score, and mission feedback
- Stylized placeholder visuals made entirely with CSS
- Production build validated with Next.js

## Gameplay

You control Lyra Voss, an orbital defense agent sent to retake the Helix energy districts after a central AI goes rogue.

Core loop:

1. Move through the arena and avoid enemy contact.
2. Fire pulse shots at the nearest threat.
3. Use the magnetic burst to clear pressure at short range.
4. Collect XP fragments dropped by enemies.
5. Level up and survive until the boss is defeated.

## Controls

| Action | Keys |
| --- | --- |
| Move | `WASD` or arrow keys |
| Shoot | `Space` |
| Magnetic pulse | `E` or `Shift` |
| Pause | `P` |
| Start / restart | `Enter` |

## Tech Stack

- Next.js 14
- React 18
- TypeScript 5
- PostCSS
- Tailwind CSS tooling for stylesheet pipeline compatibility

## Project Structure

```text
.
|-- pages/
|   |-- _app.tsx
|   `-- index.tsx
|-- styles/
|   `-- globals.css
|-- next.config.js
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
`-- tsconfig.json
```

## Local Development

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

## Scripts

- `npm run dev`: starts the local Next.js development server
- `npm run build`: creates the optimized production build
- `npm run start`: serves the production build
- `npm run lint`: runs the Next.js lint command

## Design Notes

- Genre: top-down action with light RPG progression
- Platform: web desktop
- Visual style: retro sci-fi neon with CSS-based placeholder art
- Audio direction: tense synthwave and mechanical combat effects
- Performance target: smooth play on modern Chromium-based browsers

## Versioning and Repository Hygiene

This repository was cleaned to focus only on the Helix Protocol game:

- removed legacy portfolio components and data files
- excluded local IDE and nested-project artifacts from version control
- preserved a minimal, game-focused structure
- updated metadata and dependency scope to match the current product

## Deployment

The project is ready for deployment on platforms that support Next.js, such as:

- Vercel
- Netlify

For Vercel, import the repository and keep the default Next.js settings.

## Future Improvements

- Add sound effects and music playback
- Introduce persistent upgrades and save data
- Replace CSS placeholders with sprite sheets
- Expand enemy behavior and boss patterns
- Add touch-friendly controls for mobile web
