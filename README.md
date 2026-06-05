# Order Management System — Frontend

A React + TypeScript frontend for the Order Management System, bootstrapped with Vite.

This repo implements the admin and user-facing UI for managing products and users (login/register), using modern React tooling and patterns.

**Key features:**
- Authentication (login/register)
- Product list, create/edit/delete flows
- Admin-only pages and protected routes
- Form validation using Zod and React Hook Form
- State management with Redux Toolkit

**Tech stack:**
- React 19 + TypeScript
- Vite
- Redux Toolkit, react-redux
- react-router-dom
- react-hook-form, zod
- axios for API calls
- Tailwind CSS (devDependency present)

**Quick Links**
- Source: [src](src)
- API helper: [src/api/productService.ts](src/api/productService.ts)
- Pages: [src/pages](src/pages)
- Routes: [src/router/ProtectedRoute.tsx](src/router/ProtectedRoute.tsx)
- Redux store: [src/store](src/store)

## Getting started

Prerequisites
- Node.js 18+ (or a recent LTS)
- npm or pnpm

Install dependencies:

```
npm install
```

Start the dev server:

```
npm run dev
```

Build for production:

```
npm run build
```

Preview a production build locally:

```
npm run preview
```

Lint the codebase:

```
npm run lint
```

## Environment / API

The frontend currently points to a local backend endpoint in [src/api/productService.ts](src/api/productService.ts). By default the file uses:

- `http://localhost:8000/api/products`

If your backend runs at a different host/port, update the `BASE_URL` in that file or switch to using a Vite environment variable (for example `VITE_API_BASE_URL`) and reference it with `import.meta.env.VITE_API_BASE_URL`.

## Project structure (high level)

- `src/api` — API helpers (axios instances, service functions)
- `src/components` — shared UI components (e.g., `AdminOnly.tsx`)
- `src/pages` — page-level components (dashboard, login, product form/list, register)
- `src/router` — route protection and routing helpers (`ProtectedRoute.tsx`)
- `src/schemas` — Zod schemas for form validation
- `src/store` — Redux slices and store setup (`authSlice.ts`, `productSlice.ts`)
- `src/types` — TypeScript types used across the app

## How to change backend URL

Edit [src/api/productService.ts](src/api/productService.ts) and change the `BASE_URL` constant, or change the code to read from an env variable if you prefer a configurable setup.

## Contributing

- Create a branch for your change
- Open a pull request with a concise description of the changes

If you want, I can:
- Add `.env`-based configuration and update `productService` to use `VITE_API_BASE_URL`.
- Add a small script or README section showing how to run the backend together with the frontend (proxy or CORS notes).

## License

This repository does not include a license file. Add one if you plan to publish the project.

---

Updated to reflect the current project layout and development scripts.
