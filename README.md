# Campus Flow — Setup & Shared Core

This folder contains the project setup and shared/core code (ready to upload as a repo).

## Included

- **Vite + React setup:** `package.json`, `vite.config.js`, `index.html`, `.gitignore`, `.oxlintrc.json`, `public/`
- **Axios instance + base URL:** `src/api/axios.js` (and `src/api/client.js`)
- **Mock API (json-server):** `db.json` with `courses`, `tasks`, and `profile` data
- **React Router (all routes in `App.jsx`) + Not Found:** `src/App.jsx`, `src/main.jsx`, `src/pages/NotFoundPage.jsx`
- **Layout:** `src/components/layout/AppLayout.jsx` (Navbar/Topbar + `<Outlet />`), `src/components/layout/Sidebar.jsx`
- **Shared components:** `src/components/common/FeedbackStates.jsx` (Loader/ErrorMessage), `src/components/common/Button.jsx`, `src/components/common/Input.jsx`
- **Reusable confirmation modal (React Portal):** `src/components/common/ConfirmModal.jsx`, `src/components/common/Modal.jsx`
- **Supporting files:** `src/index.css`, `src/App.css`, `src/hooks/useFocusOnOpen.js`, `src/components/common/ToastContainer.jsx`

## Run locally

```bash
npm install
npm run dev
```

- `npm run api` runs json-server only on `http://localhost:3001`
- `npm run dev` runs both the API and Vite dev server
- Vite proxies `/api` to `http://localhost:3001` (see `vite.config.js`)

## Notes

- Axios base URL is configured in `src/api/axios.js` (`VITE_API_URL` or `/api` by default).
- `AppLayout.jsx` is the shared layout used by the full project; when integrating with the rest of the team code, keep the project’s final wired version.
