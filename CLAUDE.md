# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Vite dev server on port 3000 (opens a browser).
- `npm run build`: production build to `build/` (not `dist/`).
- `npm run preview`: serve the production build.

There is no test runner, linter or TypeScript setup.

If `npm run dev` fails in Claude's shell with "'vite' is not recognized", run `node node_modules/vite/bin/vite.js --no-open` instead. Check whether something is already listening on port 3000 first, and reuse it.

## Deployment

The site is deployed on Vercel. `firebase.json` and `.firebaserc` are left over from earlier Firebase Hosting (`firebase deploy --only hosting`) and are not used for deploys. Firebase is still the backend (see below). Dependabot opens weekly npm updates, and the "chore: Bulk update dependencies" commits come from those.

## Architecture

This is a React 19 + Vite SPA in plain JSX. Routing uses React Router v7 in declarative mode: `<BrowserRouter>` in `src/index.jsx` and `<Routes>` in `src/App.jsx`. It uses no data routers, loaders or actions.

- **Routes:** `/` redirects to `/quotes`. `/quotes/:quoteId` renders `QuoteDetail`, which has nested child routes in its `<Outlet />`: the index child shows a "Load Comments" link, and `comments` renders `<Comments />`. There are also `/new-quote` and a `*` NotFound route.
- **Data:** `src/lib/api.js` calls the Firebase Realtime Database REST API (`${VITE_FIREBASE_DOMAIN}/quotes.json`, `/comments/{quoteId}.json`) and turns Firebase's keyed objects into arrays that carry an `id`. `VITE_FIREBASE_DOMAIN` comes from `.env`.
- **Request state:** components never call `fetch` directly. They wrap an api function with `useHttp(fn, startWithPending)` from `src/hooks/use-http.js`, a reducer giving `{ sendRequest, status: null|'pending'|'completed', data, error }`, and call `sendRequest` from a `useEffect`.
- **Sort order is URL state:** quotes are alphabetical by author, A–Z by default (no param); `?sort=desc` gives Z–A. `MainNavigation` writes it (the sort toggle only appears on `/quotes`) and `QuoteList` reads it.
- **Styling:** each component has its own `*.module.css`. The global utility classes `.btn`, `.btn--flat`, `.btn-icon` and `.centered` live in `src/index.css`, so inside a module file they must be written `:global(.btn)` or the rule silently never matches. `body` has a 3s fade-in, so wait about 3s after navigating before taking a screenshot.
- **Animation:** uses the `motion` package; import from `motion/react`, not `framer-motion`. `Layout` wraps the app in `<MotionConfig reducedMotion="user">` with a default spring, so components don't check reduced motion themselves or pass a `transition` unless they need a different one. `App.jsx` wraps `<Routes location={location}>` in `AnimatePresence mode="wait"`, keyed by `pageKey()` (first two path segments), so nested routes like `comments` don't trigger a page transition. Lists stagger in via parent `variants` with `delayChildren: stagger(…)`; items only define `hidden`/`show`. The nav highlight's `layoutId` is scoped by `<LayoutGroup id="nav">`. `src/hooks/use-pointer-glow.jsx` returns `glowHandlers` to spread onto a card and `glowLayer` to render inside it. The host element needs `position: relative; isolation: isolate`. Light cards pass `LIGHT_CARD_GLOW`.

## Gotchas

- **Million compiler** (`million.vite({ auto: true })` in `vite.config.js`) turns simple components into static blocks and silently drops spread event handlers. Put a `// million-ignore` comment above any plain-element component that spreads `glowHandlers` (see `Card` and `HighlightedQuote`).
- **Live database:** the quote and comment forms POST to the real Firebase DB. When testing, stub `window.fetch` for POSTs rather than submitting for real.
- The Vite `/api` proxy to `localhost:5000` and `define: { 'process.env': {} }` are unused scaffolding.
- **Length limits:** `src/lib/limits.js` mirrors the Firebase security rules (author ≤ 100, quote/Latin/comment text ≤ 500) and feeds the forms' `maxLength`. The rules live in the Firebase console, not this repo: change both together. The database is shared with other apps and is add-only for the public, so REST edits and deletes are refused (401). Fix data in the Firebase console.
- **Touch screens:** put `:hover` styles inside `@media (hover: hover)`, or they stick after a tap. The nav highlight only follows `pointerType === 'mouse'` for the same reason. Phone layout starts at `max-width: 650px`: the header stacks the title above the nav, and quote cards keep the expand button beside the text.
- **Installable app:** `public/favicon/site.webmanifest`, linked from the root `index.html`. Icon paths must include `/favicon/`. The 192, 512, maskable and apple-touch PNGs were rendered from `safari-pinned-tab.svg` with headless Chrome. That SVG is a negative (the square minus the bolt), so fill the square blue and the path navy (`#000e2b`).
- `public/index.html` is a CRA-era leftover. The real entry is the root `index.html`, which loads `/src/index.jsx`.
