# 🦉 Brainy Zoo

A colourful, animation-heavy focus and brain game for kids and teens.
Built with React + TypeScript + Vite + Framer Motion. Everything runs in the browser;
scores are saved only in the player's own browser (localStorage). No backend, no accounts,
no external images or sounds (pictures are emoji/SVG, sounds are synthesised with Web Audio).

## What's inside

- **Landing page**: bouncing logo, Professor Owl, animal parade, optional player name.
- **Home**: pick **Focus Jungle** or **Mind Quest**, plus a **Trophy Room** with your scores.
- **Focus Jungle (7 levels)**
  1. **Picture Memory**: 15 random pictures (from a pool of 75) flash by, 1 second each. Then match each shadow to its name.
  2. **Seen Before?**: 20 random pictures flash by, 1 second each. Then 20 rounds of 4 pictures: tap the one you saw.
  3. **Golden Ball**: 4 balls in a circle, one is golden. 10 seconds of shuffling, then tap it. 3 rounds, faster each time.
  4. **Bunny Hide & Seek**: the bunny hides under one of 5 buckets, the buckets swap, find the bunny. 3 rounds.
  5. **Word Hunt**: 9×9 letter grid, 5 words (across, down, diagonal). Each word is longer and gets less time (10s → 6s). Drag across a word, or tap its first and last letter.
  6. **Spinning Numbers**: 40 balls on 4 rings (4, 6, 12, 18). Ring 1 holds the number 1. Rings 1 and 4 spin clockwise, rings 2 and 3 counter-clockwise. Tap 1 → 40 in order within 1:10.
  7. **Bird Race**: 12 identical birds in a 3×4 grid. Your bird is shown, then they race and swap places for 30 seconds. Tap your bird.
- **Mind Quest**: a pool of 46 original puzzles (17 drawn at random each play) (patterns, number series, odd-one-out, analogies, riddles, logic, a number grid), 20 seconds each, with a fun rank at the end. It's a brain game, not an official IQ test.
- Stars (0–3) per level, best/last score, play count and recent history in the Trophy Room.

## English / Bangla and music

The 🌐 button switches the whole game between English and Bangla (it remembers your choice; the Word Hunt letter grid stays English). Soft lullaby-style background music is generated live in the browser; it starts after the first tap and the 🎵 button turns it off. Edit text in `src/lib/i18n.tsx`, `src/levels/index.ts`, `src/levels/pictures.ts` and `src/iq/questions.ts`.

The creator credit and photo are in `src/components/Footer.tsx` and `public/author.jpg`.

## Phone + PC

One build works on both. Levels fit a portrait phone screen with no scrolling, controls are big touch targets, zoom and pull-to-refresh are off, and sound starts after the first tap. It is also an installable PWA: open the hosted link on the phone and choose **Add to Home Screen** (works offline after the first load; needs HTTPS, which Netlify/Vercel/GitHub Pages give you).

## Run it locally

Needs Node.js 18+.

```bash
npm install
npm run dev        # open the printed http://localhost:5173 link
```

Production build:

```bash
npm run build      # outputs static files to dist/
npm run preview    # serve the build locally
```

## Deploy for free

The build is plain static files and uses relative paths, so it works on any static host.

- **Netlify**: drag the `dist/` folder onto https://app.netlify.com/drop, or connect the repo with build command `npm run build` and publish directory `dist`.
- **Vercel**: import the repo; Vercel detects Vite automatically (build `npm run build`, output `dist`).
- **GitHub Pages**: run `npm run build` and publish the `dist/` folder (for example with the `peaceiris/actions-gh-pages` action, or by pushing `dist/` to a `gh-pages` branch).

## Project layout

```
src/
  App.tsx              screen switching + page transitions
  screens/             Landing, Home, FocusMap, Trophies
  levels/              Level1Pictures … Level6Birds, pictures.ts (75 pictures), index.ts (level list)
  iq/                  IQTest.tsx, questions.ts (edit or add puzzles here)
  components/          Background, Button, TopBar, LevelFrame (intro → countdown → play → result), Stars, TimerBar, confetti
  lib/                 storage.ts (localStorage scores), sound.ts (Web Audio effects), utils.ts
```
