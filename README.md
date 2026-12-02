# Digital Preservation Services website

An Express + Handlebars website for Digital Preservation Services, focused on born-digital research data.

## Run locally

1. Install Node.js (LTS).
2. From this project directory, run `npm install`.
3. Run `npm run dev` for development or `npm start` to start the server.
4. Open `http://localhost:3000`.

## Main routes

- `/` — Home
- `/about-us` — About the service
- `/services` — Services overview
- `/resources` — Resources and presentations
- `/practices` — Preservation practices
- `/policies` — Policies and strategies
- `/news` — News and events

The previous `/activities` route redirects to `/practices`.

## Project structure

- `views/` — Handlebars page templates
- `views/partials/` — Shared page components
- `routes/` — Express routes and page data
- `policies/`, `services/`, `activities/` — Markdown source content
- `public/css/` — Site styles
- `public/js/` — Browser-side enhancements
- `public/assets/` — Existing images and other assets

## Notes

- Existing Markdown policy and service documents are retained.
- The visual redesign does not rewrite or approve policy content. Review document names and language for organizational fit before publication.
- The News & Events page is a starter page and does not invent event listings.
- Bootstrap 5 and Bootstrap Icons are loaded from their CDNs.
