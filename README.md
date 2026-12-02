# Astrinique website

The frontend is plain HTML, CSS, and JavaScript; it has no build step or frontend package manager requirement. Authentication and the project request form require the API backend in `server/`.

## Preview

Open `index.html` directly in a browser, or serve this directory with any static web server. Keep the HTML files, `app.js`, `styles.css`, `assets/`, and `public/` together when deploying.

## Pages

The root `index.html` is the home page. Other pages are standalone files such as `about.html`, `services.html`, `pricing.html`, `request.html`, `astraz.html`, `model.html`, and `docs.html`.

## Static export notes

- The project request form posts to `/api/contact`, stores submissions in PostgreSQL, and sends notifications through Brevo. It requires the deployed API backend.
- Founder photos were referenced through the original hosted Lovable asset route and were not included in the export. The home/about layouts use a designed placeholder in their place.
- Astraz and WishVerse links still point to their separately hosted products.

## Backend

The Node.js backend is in `server/` and uses PostgreSQL. For local startup, use Node 22 from `server/`, install dependencies with `npm install`, copy `.env.example` to `.env`, set `DATABASE_URL` to the limited `astrinique_app` connection and `DATABASE_MIGRATION_URL` to the database-owner connection, then run `npm run db:migrate` followed by `npm start`. The migration command applies versioned SQL files from `server/migrations/`; the app itself does not run schema changes on startup. Render only needs the limited app-role `DATABASE_URL`. The backend loads `server/.env`; it is ignored by Git and must never be committed.

### Free Render deployment

The root `render.yaml` configures the API as a free Render web service. Create a Neon Free PostgreSQL project and use its pooled connection string as `DATABASE_URL` in Render; keep the connection string private. Render's free Postgres expires after 30 days, so it is not used here. On Neon, the free database sleeps after inactivity; Render's free web service also sleeps after 15 minutes and its first request can take about a minute. Render's 750 free instance-hours are shared across your workspace, including LocoVend.

1. Push the project to GitHub and create a Render Blueprint from the repository using `render.yaml`.
2. Set the prompted secret environment variables in Render. For `DATABASE_URL`, use a pooled Neon connection string for the `astrinique_app` role. Do not put secret values in Git or send them in chat.
3. Add `api.astrinique.com.ng` as a custom domain on the Render service and create the DNS record Render specifies.
4. In Google Cloud OAuth settings, add `https://api.astrinique.com.ng/api/auth/google/callback` as an authorized redirect URI. Keep `https://astrinique.com.ng` and `https://www.astrinique.com.ng` as authorized JavaScript origins.
5. After Render deploys and Neon initializes, verify `https://api.astrinique.com.ng/api/health` returns `{"status":"ok",...}`.

The Neon production branch is provisioned separately from code deployments. Its initial schema is in `server/migrations/001_initial_schema.sql`. To import the local SQLite database before launch, put the Neon `astrinique_app` connection string in the root `.env.local` as `DATABASE_URL`, then run `npm run db:import-sqlite` from `server/`. The import refuses to run if the target data tables are non-empty, preserves user profiles/password hashes and contact submissions, copies only unexpired verification/reset codes, and intentionally does not copy sessions (users must sign in again).
