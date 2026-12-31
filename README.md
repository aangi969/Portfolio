# Aangi Shah — Product Designer Portfolio

Personal portfolio website for **Aangi Shah** (Product Designer, Anand, Gujarat), built with Next.js App Router, React, and TypeScript.

## Overview

- **Hero & Buddy Avatar:** Custom high-resolution 2D designer mascot (`BuddyAvatar`), idle by default, with nearby-only 16-direction head/eye tracking. Hover on Buddy for a wave; click or tap for a jump. She stays centered (no running or cursor-driven translation). The Animation menu retains idle, wave, jump, waiting, laptop work, review, and oops poses, plus Pause / still. Reduced-motion preferences display still poses. The transparent 384 × 416 frame artwork is rebuilt from the original high-resolution sources rather than upscaled from the small pet atlas.
- **Selected Work & Case Studies:** Project index and dedicated case studies for *Scholarflex*, *VezGo app*, *Product system*, *VezGo Admin*, *Exotic website*, *ExoStock redesign*, *Branding*, and *Arunika Studio*.
- **Interactive Modules:** Intro tabs (`InteractiveIntroTabs`), AI prompt input component lab (`PromptLab`), visual design archive (`VisualArchiveGrid`), interactive contact composer (`ContactComposer`), and keyboard navigation (`KeyboardNav`).

## Tech Stack

- **Framework:** Next.js `^15.3.0` (App Router)
- **UI & Language:** React `^19.0.0`, TypeScript `^5.8.0`
- **Icons & 3D:** `lucide-react`, `three`
- **Typography (`next/font/google`):** `Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`

## Routes

| Route | Description | Source |
| --- | --- | --- |
| `/` | Home hero, selected work, and component lab | `src/app/page.tsx` |
| `/work` | Full project list and portfolio sitemap | `src/app/work/page.tsx` |
| `/work/scholarflex` | Scholarflex case study | `src/app/work/scholarflex/page.tsx` |
| `/work/arunika` | Arunika Studio case study | `src/app/work/arunika/page.tsx` |
| `/work/[slug]` | Dynamic case study route | `src/app/work/[slug]/page.tsx` |
| `/about` | Background and design approach | `src/app/about/page.tsx` |
| `/experience` | Experience timeline | `src/app/experience/page.tsx` |
| `/visual-design` | Visual design archive | `src/app/visual-design/page.tsx` |
| `/contact` | Contact details and message composer | `src/app/contact/page.tsx` |

## Project Structure

```text
├── public/
│   └── avatar/              # Buddy sprite sheet and legacy avatar videos
├── src/
│   ├── app/                 # App Router pages, layout, and global styles
│   ├── components/          # UI, navigation, interactive, and visual components
│   └── data/
│       └── projects.ts      # Portfolio project catalog and metadata
├── next.config.mjs
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start the production server
npm start

# Test Buddy’s sprite mappings
npm run test:buddy

# Run ESLint
npm run lint
```

### Editorial portfolio design

The shared editorial theme in `src/app/portfolio-redesign.css` uses warm ivory, Galaxy Blue, and aqua, with responsive project cards, accessible filters and navigation, and labeled SVG project illustrations. The existing Buddy sprite and interaction logic are preserved. Run `npm run test:buddy`, `npx tsc --noEmit`, and `npm run build` to verify changes.
