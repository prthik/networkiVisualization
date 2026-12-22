# Studio Atlas

Studio Atlas is an interactive Hollywood collaboration map built with Next.js. People appear as nodes, and the thickness of each connection represents how many projects they have worked on together.

## Features

- Interactive person and project network
- Pan by dragging the map background
- Zoom with the mouse wheel, trackpad, pinch gesture, or on-screen controls
- Person portraits and biographies on hover
- Shared project posters when hovering collaboration lines
- Project-title fallback when artwork is unavailable
- Search and keyboard-accessible graph nodes
- Responsive mobile layout

## Technology

- Next.js App Router
- React
- TypeScript
- SVG visualization
- Tailwind CSS

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

The project can be deployed to Vercel or any platform that supports standard Next.js applications.

## Main files

- `app/map/page.tsx` — graph data and interactions
- `app/globals.css` — visual design and responsive styles
- `app/api/media/route.ts` — same-origin portrait and poster proxy
- `app/layout.tsx` — metadata and application shell


## Discovery

The home page searches the curated catalog in app/catalog.ts. The map and shortest-path finder use those same selected credits. Paths represent this collection only. Watchlists use browser storage by default. See the optional database setup below.

For optional additional movie results, set TMDB_READ_TOKEN in .env.local to your TMDB API Read Access Token and restart Next. Keep it server-side. Extra results link to TMDB and do not join the local graph. Artwork uses remote TMDB and Wikipedia services. Review data and artwork permissions before public launch.

This product uses the TMDB API but is not endorsed or certified by TMDB.

## Supabase secret key setup

In Supabase → Settings → API Keys, copy a secret key beginning with `sb_secret_`. Store the raw key in `SUPABASE_SECRET_KEY` in .env.local and in your deployment environment. Remove the previous `SUPABASE_SERVICE_ROLE_KEY` variable from this app after switching. Restart Next.js or redeploy. Keep SUPABASE_URL and TMDB_READ_TOKEN unchanged. No schema changes are required.

Both server paths send the secret only in the apikey header. Never use a NEXT_PUBLIC_ prefix or commit credentials. The database role named service_role in SQL remains required.

## Ranked watchlist

Without database variables the app stores an ordered list in this browser. To enable PostgreSQL persistence on Supabase, run db/watchlist.sql once, then configure SUPABASE_URL (project root URL) and SUPABASE_SECRET_KEY (server-only sb_secret_ key) in .env.local or the hosting environment. Restart or redeploy. Never expose these variables to the client. Use HTTPS in production.

The first visit imports a valid local list if the browser session has no server row. A random HTTP-only cookie identifies the session. The database stores its hash and ordered catalog IDs. The cookie lasts one year. Clearing cookies breaks the association. This is anonymous browser storage, without account recovery or cross-device sync. The browser keeps a local copy. Stale writes are rejected until reload. Restrict request volume and define retention before public rollout.

Run db/watchlist.test.sql after the migration in a disposable Supabase database. For a UI check, save two films, open Watchlist in two tabs, reorder in one, try removing in the other, then reload. Verify the newer order survives and matches Export CSV.

## Feature workflow

Adapted from [Polar Edge picklists](https://github.com/yeti-robotics/polar-edge/tree/main/apps/scouting/src/features/picklist). Each feature owns its input rules, server queries, mutations and UI. Use the feature issue template for one independently testable change. GitHub shows templates from the default branch once merged.

| Polar Edge issue | Studio Atlas adaptation |
| --- | --- |
| [401](https://github.com/yeti-robotics/polar-edge/issues/401) | One ordered watchlist per browser session |
| [402](https://github.com/yeti-robotics/polar-edge/issues/402) | Drag ranking plus accessible move buttons |
| [403](https://github.com/yeti-robotics/polar-edge/issues/403) | Quick save and featured credit counts |
| [404](https://github.com/yeti-robotics/polar-edge/issues/404) | Export the current order as CSV |

### Next issues

1. P0 Account ownership. Sign in, explicitly claim an anonymous list and verify that a second account cannot read it.
2. P0 Catalog and credits. Import a title twice by provider ID without duplicate credits. Preserve distinct roles and disambiguate people with identical names.
3. P1 Connection search. Read imported credits, return a shortest path with film IDs and handle disconnected people. Depends on catalog and credits.
4. P1 Named lists and notes. Create, rename and delete private collections, then verify that each maintains an independent order. Depends on account ownership.

## Imported catalog (issues #1, #3, #4, #5)

Open Browse → Catalog or /catalog. Without database settings the page uses curated entries. Imported credits currently appear here only. The existing map, watchlist and search still use the curated IDs.

1. In a new Supabase project run db/watchlist.sql and db/catalog.sql once, in that order. Skip the first if already applied.
2. Configure SUPABASE_URL, SUPABASE_SECRET_KEY and TMDB_READ_TOKEN in an untracked .env.local. Keep the secret key on the server. Restart Next.js.
3. From the repository root run the following examples with Node 20.9 or newer.

```sh
node --env-file=.env.local scripts/import.mjs movie 872585
node --env-file=.env.local scripts/import.mjs tv 60574
node --test scripts/import.test.mjs
```

Each CLI invocation refreshes one title and replaces its credits atomically. TV credits reflect the series credits endpoint, without episode history. Retry a rate-limited request only after the suggested delay. Run db/watchlist.test.sql and db/catalog.test.sql on a disposable migrated database. Both roll back the test data.
