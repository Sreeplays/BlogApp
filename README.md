# BlogApp

Frontend blogging web app built with **React 18**, **Vite**, **Tailwind CSS v3**, **Redux Toolkit**, **TanStack React Query v5**, **React Hook Form**, and **Tiptap**.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the example environment file (optional in local dev since Vite proxies `/api` to `http://localhost:5000`):
   ```bash
   cp .env.example .env
   ```
3. Configure variables in `.env` when deploying:
   - `VITE_API_URL` — Backend API origin (e.g., `https://api.example.com`)
   - `VITE_PROFILE_PIC_URL` — Base URL for profile avatars
   - `VITE_POST_PIC_URL` — Base URL for post cover images

## Scripts

- `npm run dev` (or `npm start`) — Start the Vite dev server on `http://localhost:3000`
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Expected Backend Endpoints

- `POST /api/users/register`
- `POST /api/users/login`
- `GET /api/users/profile` (Bearer token)
- `PUT /api/users/profile/update` (Bearer token)
- `PUT /api/users/profile/update/picture` (Bearer token, `multipart/form-data`)
- `GET /api/posts?limit=<N>`
- `GET /api/posts/:slug`
