# WP Accounting Site

React frontend built with Vite, following the standard project structure.

## Structure

- **frontend/** – Vite + React app
  - `src/components/Layout/` – Navbar, etc.
  - `src/components/Sections/` – Hero and other sections
  - `src/pages/` – HomePage and route-level components
  - `src/config/` – API and app config
  - `src/styles/` – Global CSS (`globals.css`)
- **backend/** – Optional; add later for form/API endpoints.

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown in the terminal (e.g. http://localhost:5173).

## Stack

- **Vite** – Build tool
- **React** (JSX)
- **Tailwind CSS** – Via CDN (see `frontend/index.html`)
- **Global CSS** – `index.css`, `App.css`, `styles/globals.css` (no CSS modules)
