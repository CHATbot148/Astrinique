# Astrinique website

The frontend is plain HTML, CSS, and JavaScript; it has no build step or frontend package manager requirement. The optional backend is in `server/`.

## Preview

Open `index.html` directly in a browser, or serve this directory with any static web server. Keep the HTML files, `app.js`, `styles.css`, `assets/`, and `public/` together when deploying.

## Pages

The root `index.html` is the home page. Other pages are standalone files such as `about.html`, `services.html`, `pricing.html`, `request.html`, `astraz.html`, `model.html`, and `docs.html`.

## Static export notes

- The project request form opens a prefilled email in the visitor's email app; it does not submit to or store data on a server.
- Founder photos were referenced through the original hosted Lovable asset route and were not included in the export. The home/about layouts use a designed placeholder in their place.
- Astraz and WishVerse links still point to their separately hosted products.

## Backend

The Node.js backend is in `server/`. Install its dependencies with `npm install` from that directory, then configure the variables listed in `server/.env.example` in the server process environment before starting it with `npm start`. Do not commit real credentials.
