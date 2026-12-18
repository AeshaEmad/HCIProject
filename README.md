# Campus Flow — Student Productivity Platform

A React.js course project inspired by **MyStudyLife**, **Trello**, **Todoist**, and **Notion** that helps university students organize courses, manage academic tasks, track deadlines, and monitor progress.

## Features

- **Dashboard (`/`)**: Total courses & tasks, task statistics by status (`To Do`, `In Progress`, `Completed`), upcoming deadlines, recently updated tasks, and quick navigation/creation triggers.
- **Courses Management (`/courses`, `/courses/:id`)**: View all courses, add/edit/delete courses (with `name`, `code`, `instructor`, `description`, and accent color), view individual course details and associated tasks, and cascade-delete associated tasks consistently.
- **Tasks Management (`/tasks`, `/tasks/:id`)**: List view (Todoist-style) and Kanban Board view (Trello-style), add/edit/delete tasks, quick status updates (`PATCH`), and individual task detail views.
- **Search, Filtering & Sorting**: Search tasks by title (press `/` to focus), combine filters by status, priority (`Low`, `Medium`, `High`), and course, and sort by due date or priority.
- **User Profile & Settings (`/profile`)**: Display and edit student profile info, plus theme selection (`Light` / `Dark`) and default task layout preferences persisted via the REST API.
- **Routing & Error Handling**: React Router (`BrowserRouter`, nested `AppLayout`, dynamic `/courses/:id` and `/tasks/:id` routes, and a `*` 404 Not Found page), plus loading, error, and toast success/error states.
- **Bonus Implementations**:
  - **React Portals (`createPortal`)**: Reusable `ConfirmModal`, `Modal`, and `ToastContainer` rendered into `document.body`.
  - **Refs (`useRef`)**: `useFocusOnOpen` hook automatically focuses the primary input when opening Course/Task modals or entering Profile edit mode, plus `/` shortcut to focus the task search input.

## Tech Stack

- React 19 + Vite
- React Router v7 (`react-router-dom`)
- Axios (`src/api/client.js` & resource APIs using `GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
- `json-server` local REST API (`db.json` on port `3001`, proxied via `/api` in `vite.config.js`)
- `lucide-react` icons

## Getting Started

```bash
npm install
npm run dev
```

`npm run dev` starts both:
- `json-server` API on `http://localhost:3001`
- Vite dev server on `http://localhost:5173` (proxying `/api` to `http://localhost:3001`)

### Other Scripts

- `npm run api`: Run only `json-server --port 3001 db.json`
- `npm run build`: Production build (`dist/`)
- `npm run lint`: Run `oxlint`

## Contributing

Branch naming, pull-request rules and the PR template live in
`.github/CONTRIBUTING.md` and `.github/pull_request_template.md`.
`main` is protected: create a feature branch, run `npm run lint` and
`npm run build`, then open a pull request for review.
