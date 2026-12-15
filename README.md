# Album Journal

![CI](https://github.com/johnnnys3/album-journal/actions/workflows/ci.yml/badge.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

A small web app for logging the albums you have listened to. Each entry shows the cover, artist, release year, a star rating and genre tags, and you can search the collection by title or artist.

## Features

- Responsive grid of album cards (cover, title, artist, year, rating, tags)
- Live, case-insensitive search by title or artist
- Running count of the albums that match the search
- UI built from [shadcn/ui](https://ui.shadcn.com) components on Base UI and Tailwind CSS 4

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui, lucide-react |
| Quality | ESLint, Vitest, GitHub Actions |

## Getting started

Requires Node.js 22 or newer.

```bash
git clone https://github.com/johnnnys3/album-journal.git
cd album-journal
npm ci
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Lint with ESLint |
| `npm test` | Run the unit tests once |
| `npm run test:watch` | Run the tests in watch mode |

## Testing

Unit tests use [Vitest](https://vitest.dev) and live next to the code (`lib/album.test.ts`). They cover the album data (unique ids, valid ratings and tags) and the `filterAlbums` search function. CI runs lint, tests and a production build on every push and pull request.

## Project structure

```text
album-journal/
├── app/                 # Next.js App Router (layout, home page, global styles)
├── components/ui/       # shadcn/ui components (badge, button, card, input)
├── lib/
│   ├── album.ts         # Album type, sample data and filterAlbums()
│   ├── album.test.ts    # Unit tests
│   └── utils.ts         # Class name helper
├── public/              # Static assets
└── .github/             # CI workflow, issue and PR templates
```

## Data

Albums are currently a hard-coded list in `lib/album.ts`. To add one, append an object with an `id`, `title`, `artist`, `year`, `coverUrl`, `rating` (1-5), `notes` and `tags`. Cover images are loaded from Unsplash, so new hosts must be allowed in `next.config.ts`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow, commit style and checks to run before opening a pull request.
