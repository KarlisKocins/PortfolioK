# Portfolio Website

Portfolio of Kārlis Kociņš — full-stack developer in Mārupe, Latvia.

## Design

The site is built around a *josta* — a Latvian woven belt. In folk weaving every person is said
to have their own sign hidden in the belt, so the red band at the top of the page is generated
from the letters of my name: each letter's code point is hashed into a 7×7 grid and mirrored
four ways, like the signs in a Lielvārde belt (`app/lib/weave.ts`). Hover a letter of the name
to find its signs. The footer band is woven from *paldies* (thank you).

- Palette: linen `#F2EBDD`, madder red `#A8221A`, ink `#1C1915` — all text pairs pass WCAG AA.
- Type: Gloock (display), Newsreader (text), IBM Plex Mono (labels), all with Latvian diacritics.
- Static export, no images; the band, section signs and favicon are SVG generated from text.
- Respects `prefers-reduced-motion`.

## Tech Stack

- [Next.js](https://nextjs.org/) (static export to GitHub Pages)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for scroll reveals

## 🛠️ Getting Started

1. Clone the repository:

```bash
git clone https://github.com/KarlisKocins/PortfolioK
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Project Structure

```
portfolio/
├── app/
│   ├── components/     # React components
│   ├── lib/           # Utility functions
│   └── page.tsx       # Main page
├── public/            # Static assets
└── styles/           # Global styles
```