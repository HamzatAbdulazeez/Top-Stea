# TOP-STEA website (React + Tailwind CSS)

    npm install
    cp .env.example .env     # then put your Cloudinary cloud name in .env
    npm run dev

## Structure
- `src/routes/index.js` -> `export const routes = [...landingRoutes]`
- `src/routes/landingRoute.jsx` -> all pages (lazy loaded) under `LandingLayout`
- `src/routes/paths.js` -> every URL in one place
- `src/pages/` Home, About, Services, ServiceDetail (/services/:slug), Methodology, Engagement, QualityHse, Contact, NotFound
- `src/sections/` big page blocks (hero slider, stats, fast-track, ...)
- `src/data/site.js` all copy from the TOP-STEA document

## Cloudinary images
1. Put your cloud name in `.env` (`VITE_CLOUDINARY_CLOUD_NAME`).
2. Upload photos to Cloudinary and set each public ID in `src/data/images.js`.
Until then every picture shows a gold placeholder (in dev it prints the public ID it expects).

## Brand colours (from the logo)
gold `#B88F50`, charcoal `#373435` (see `tailwind.config.js`).

## To fill in
- Contact form: set `VITE_FORM_ENDPOINT` in `.env` (Formspree, Getform or your API). Without it the form opens WhatsApp with the message prefilled.
- Social links in `company.socials` (`src/data/site.js`) are placeholders until confirmed.

## Services menu
Services -> **MEP Installations** (15 services) and **Maintenance** (11 services).

## Projects
`src/data/projects.js` holds all 44 projects (installation, facility management, selected). Photos: `PROJECT_IMAGES` and `PROJECT_GALLERY` in `src/data/images.js`. Pages: `/projects`, `/projects/:slug`.

## Deploying
`npm run build` then upload `dist/`. `public/_redirects` (Netlify) and `vercel.json` make deep links like `/projects/...` work on refresh. `public/sitemap.xml` lists every page: regenerate it when you add services or projects.
- URLs: `/services`, `/services/construction`, `/services/construction/:slug`, `/services/maintenance`, `/services/maintenance/:slug`
- Add a maintenance service: copy the House Keeping entry in `maintenanceServices` (`src/data/site.js`). It appears in the menu, the Maintenance page, the sidebar and the footer automatically.

## Changing the hero banner images
Edit `src/data/hero.js`. Each slide has an `image` that can be a Cloudinary public ID, a full https:// URL, or a local file in `public/images/` (e.g. `/images/hero-1.jpg`). Add or remove slides freely; thumbnails, dots and counter adapt.
