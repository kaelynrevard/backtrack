# BackTrack — Music Discovery & Track Catalog

BackTrack is a full-stack Express and EJS web application built to showcase curated tracks, highlight essential albums, and collect community song recommendations.

## Live Website
- **Public URL:** *(Add your Render URL here after deploying)*

## Main Features
- **Dynamic Track Catalog (`/songs` & `/`):** Renders featured tracks and the full music catalog dynamically from structured JavaScript song data using EJS loops.
- **Shared EJS Architecture:** Uses reusable `header.ejs` and `footer.ejs` partials with active-page navigation highlighting.
- **Global Middleware & Request Logging:** Logs incoming requests with timestamps and displays a site-wide announcement banner across all pages using `res.locals`.
- **Community Recommendation Form (`/recommend`):** Accepts, validates, and HTML-escapes listener track recommendations via `POST` requests.
- **JSON API Endpoint (`/api/songs`):** Serves the structured song catalog as JSON.
- **Custom Error Handling:** Provides branded `404` and `500` EJS error pages.

## Technologies Used
- Node.js & Express.js
- EJS (Embedded JavaScript Templates)
- HTML5 & CSS3
- Git, GitHub & Render

## Running Locally
1. Clone the repository:
   ```bash
   git clone [https://github.com/kaelynrevard/backtrack.git](https://github.com/kaelynrevard/backtrack.git)
