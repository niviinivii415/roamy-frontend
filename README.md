# Roamy Vibes - Frontend (React + Vite)

    npm install
    cp .env.example .env      # set VITE_API_BASE_URL
    npm run dev               # http://localhost:5173

## API configuration (single source of truth)
- The backend URL lives ONLY in `.env` as `VITE_API_BASE_URL`.
- `src/config/api.js` reads it. `src/services/api.js` builds the one shared Axios client from it.
- Every service file (`auth.service.js`, `package.service.js`, ...) uses that client. No URL is hard-coded anywhere.
- Switching Development / Staging / Production = change `.env` (or the Docker build argument). No code change.

## Folders
assets, components (common, layout, ui, forms), pages, layouts, routes, services, hooks, context, store, utils, styles.
