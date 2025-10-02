# Movie Frontend (Next.js + App Router)

Frontend for Movie Search & Favorites application.  
Implements search (10 results/page), favorites (add/remove), responsive grid UI, and uses TanStack Query for data fetching/caching.

---

## Features
- `/search` — search movies and add/remove favorites from results.
- `/favorites` — list currently saved favorites.
- Responsive grid (mobile-first).
- Debounced search, skeleton loaders, optimistic updates for favorites.
- Uses backend API (`NEXT_PUBLIC_API_BASE_URL`) for movie data and favorites.

---

## Tech choices (short)
- **Next.js (App Router)** — routing, good DX for React apps.
- **TypeScript** — type safety.
- **TanStack Query** — caching + mutations + optimistic updates.
- **Axios** — HTTP client.
- **Tailwind CSS** (recommended) — fast utility styling. A plain-CSS fallback is included if Tailwind toolchain is not available.
- **Vitest + React Testing Library** — fast component tests.

---

## Rendering strategy — CSR (Client-Side Rendering) used
**Mode used:** Client-Side Rendering (CSR) for the interactive pages and components.

---

## Setup (local)
1. Clone / enter project:
```bash
cd movie-frontend
```

2. Copy env example and set backend URL:
```bash
cp .env.local.example .env.local
# Edit .env.local and set NEXT_PUBLIC_API_BASE_URL (default: http://localhost:3000)
```

3. Install dependencies:
```bash
npm install
```

> **Tailwind notes:** If you plan to use Tailwind:
> - We recommend pinning to Tailwind v3 for the provided PostCSS config:
>   ```bash
>   npm install -D tailwindcss@3.3.6 postcss@8 autoprefixer@10
>   ```
> - If you installed a newer Tailwind (v4+), update `postcss.config.js` to use `@tailwindcss/postcss` plugin:
>   ```js
>   module.exports = {
>     plugins: {
>       '@tailwindcss/postcss': {},
>       autoprefixer: {}
>     }
>   };
>   ```

4. Start dev server:
```bash
npm run dev
```
Default port set in `package.json` is `3001`. Open `http://localhost:3001`.

5. Build & start (production):
```bash
npm run build
npm run start
```

---

## API client
The frontend expects the backend to expose:
- `GET /movies?query=<q>&page=<n>`
- `GET /favorites`
- `POST /favorites` `{ "imdbID": "<id>" }`
- `DELETE /favorites/:imdbID`

Set `NEXT_PUBLIC_API_BASE_URL` to point to the backend (e.g. `http://localhost:3000`).

---

## Testing
Run unit tests:
```bash
npm test
```
Tests are implemented with Vitest + React Testing Library — e.g., `MovieCard` test exists as an example.

---

## Styling & Tailwind troubleshooting
If Tailwind classes are not applied (unstyled page), try the following:

1. Confirm `app/globals.css` starts with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

2. Check `postcss.config.js` matches your Tailwind version:
- For Tailwind v3:
```js
module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } };
```
- For Tailwind v4+:
```js
module.exports = { plugins: { '@tailwindcss/postcss': {}, autoprefixer: {} } };
```

3. If `npx tailwindcss` reports errors or `command not found`:
```bash
# ensure binary exists after install
ls -la node_modules/.bin | grep tailwind

# run the CLI to build a test css file
npx tailwindcss -i ./app/globals.css -o ./tmp.css --minify
```

4. If you prefer a quick workaround (dev-only): include the Tailwind CDN in `app/layout.tsx` `<head>`:
```html
<script src="https://cdn.tailwindcss.com"></script>
```
**Do not use CDN in production.**

5. Fallback: if Tailwind toolchain is problematic, a plain CSS fallback file is provided — replacing `app/globals.css` with the fallback will style the app without Tailwind.

---

## UX & behavior notes
- **10 results per page** (OMDb default) — pagination uses `Math.ceil(totalResults / 10)`.
- **Debounced search**: reduces number of requests while typing.
- **Optimistic favorites**: add/remove favorites update the UI immediately and rollback on error.
- **Skeleton loaders**: improve perceived performance during loading.
- **Image fallback**: poster fallback image used when OMDb poster is missing or fails.

---

## Deployment
- Recommended host: **Vercel** (first-class support for Next.js), or any Node host for SSR/Server-side.
- Ensure `NEXT_PUBLIC_API_BASE_URL` points to a reachable backend URL in production.
- For CI: run `npm test`, `npm run build`.

---

## Where to look in the code
- `app/` — route pages (`/search`, `/favorites`) and `layout.tsx`.
- `src/lib/api.ts` — API client.
- `src/hooks/` — `useSearchMovies`, `useFavorites`, `useDebouncedValue`.
- `src/components/` — `MovieCard`, `Pagination`, `SkeletonCard`.
- `public/poster-placeholder.png` — poster fallback.

---

## Next improvements (ideas)
- Per-user favorites with authentication.
- Persist favorites with SQLite + Prisma (backend).
- Add toasts for success/failure (react-hot-toast).
- Support infinite scrolling (useInfiniteQuery) if desired.
