<div align="center">

# 📜 "Great Quotes"

### _Alea iacta est._ ✨ A React Router quote app with Latin originals, springy animation and a glow that follows your cursor.

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-15-FFF312?style=for-the-badge&logo=framer&logoColor=black)
<br />
![Million](https://img.shields.io/badge/Million.js-⚡_compiler-FF6B6B?style=for-the-badge)
![Firebase](https://img.shields.io/badge/Firebase-Realtime_DB-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 🌟 Features

| | |
|---|---|
| 🏛️ **Latin & English** | Every quote can carry its Latin original above the English translation. |
| 🧭 **Nested routing** | Open a quote, then load its comments into a nested child route without leaving the page. |
| 🔤 **Alphabetical by author** | Quotes are listed A–Z by default. Flip to Z–A with `?sort=desc`, which you can bookmark and share. The arrow flips on a spring. |
| ✍️ **Add your own** | Add an author, the English text and optionally the Latin, saved straight to Firebase. |
| 💬 **Comments** | Every quote has its own comment thread. |
| 🔦 **Pointer glow** | A soft light follows your cursor across each card, trailing slightly behind on a spring. |
| 🎢 **Layout animation** | Cards ripple in one after another, slide into their new places when you re-sort, and the nav highlight glides between links. |
| 🎬 **Page transitions** | Pages fade in, then fade and lift away when you leave. The headline does a little bounce when you hover over it. |
| ♿ **Reduced motion** | Animation is toned down when your OS asks for reduced motion. |
| ⚡ **Million.js** | Simple components are compiled into fast static blocks. |

## 🛠️ Tech Stack

```text
⚛️  React 19            UI
🧭  React Router 7      Declarative routes with nested <Outlet />
⚡  Vite 8              Dev server and build
🎞️  Motion 15           Springs, layout animation, page transitions, stagger
🚀  Million.js          Compiler that speeds up rendering
🔥  Firebase            Realtime Database, called over REST
🎨  CSS Modules         Styles scoped to each component
🖼️  React Icons         Icons
```

## 🚀 Getting Started

```bash
# 1️⃣  Install dependencies
npm install

# 2️⃣  Point the app at your Firebase Realtime Database
echo "VITE_FIREBASE_DOMAIN=https://<your-project>.firebaseio.com" > .env

# 3️⃣  Start the dev server at http://localhost:3000
npm run dev
```

## 📦 Scripts

| Command | What it does |
|---|---|
| 🔥 `npm run dev` | Starts the Vite dev server on port **3000** |
| 🏗️ `npm run build` | Builds for production into `build/` |
| 👀 `npm run preview` | Serves the production build locally |

## 🗺️ Routes

```text
/                       ➜  redirects to /quotes
/quotes                 📋  all quotes, A–Z (?sort=desc for Z–A)
/quotes/:quoteId        🔍  one quote
   └── comments         💬  nested: its comments
/new-quote              ✍️  add a quote
*                       🤷  not found
```

## 🗂️ Project Structure

```text
src/
├── 🧩 components/
│   ├── comments/    💬 comment list, items and form
│   ├── layout/      🧭 layout shell and animated navigation
│   ├── quotes/      📜 quote list, cards, form and highlighted quote
│   └── UI/          🎨 Card and LoadingSpinner
├── 🪝 hooks/
│   ├── use-http.js           request state (pending / completed / error)
│   └── use-pointer-glow.jsx  ✨ the cursor-following glow
├── 📡 lib/api.js    Firebase REST calls
└── 📄 pages/        AllQuotes, QuoteDetail, NewQuote, NotFound
```

## ☁️ Deployment

The app is hosted on **Vercel** ▲. The repo also has a Firebase Hosting config (`firebase.json`) left over from before, which isn't used for deploys. Firebase is still the database.

🤖 Dependabot opens dependency updates every Saturday morning.

---

<div align="center">

### _Veni, vidi, codici._ 🏺

Made with ⚛️, 🎞️ and a little ☕

</div>
