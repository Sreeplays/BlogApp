# BlogApp Backend

REST API for **BlogApp**, built with **Express 5**, **MongoDB / Mongoose**, **JWT authentication**, and **Multer**.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your credentials (never commit `.env`):
   ```bash
   cp .env.example .env
   ```
3. Run the server:
   - Development: `npm run dev`
   - Production: `npm start`

## API Endpoints

### Health (`/api/health`)
- `GET /api/health` — Returns API status and MongoDB connection state (`200` when connected, `503` when degraded)

### Users (`/api/users`)
- `POST /api/users/register` — Register a new user (rate-limited)
- `POST /api/users/login` — Log in and receive JWT (rate-limited)
- `GET /api/users/profile` — Get logged-in user profile (Bearer token)
- `PUT /api/users/profile/update` — Update name, email, or password (Bearer token)
- `PUT /api/users/profile/update/picture` — Upload or remove profile avatar (`multipart/form-data`, Bearer token)

### Posts (`/api/posts`)
- `GET /api/posts` — List posts (supports `?limit=`, `?page=`, `?search=`, `?category=`, `?tag=`; exposes `x-total-count` and `x-total-pages` headers)
- `GET /api/posts/tags` — List distinct tags with post counts
- `GET /api/posts/:slug` — Get single post with populated author, categories, comments, and replies
- `POST /api/posts` — Create draft post (admin only)
- `PUT /api/posts/:slug` — Update post & optional cover image (admin only; validates slug format and rejects reserved slugs `allposts`, `admin`, `tags`)
- `DELETE /api/posts/:slug` — Delete post, cover image, and related comments (admin only)

### Categories (`/api/categories`)
- `GET /api/categories` — List all categories (public)
- `POST /api/categories` — Create a category (admin only)
- `PUT /api/categories/:id` — Rename a category (admin only)
- `DELETE /api/categories/:id` — Delete a category and remove references from posts (admin only)

### Comments (`/api/comments`)
- `GET /api/comments/:slug` — List approved comments and replies for a post
- `POST /api/comments` — Create comment or reply (Bearer token; validates `parent` belongs to same post and is top-level, validates `replyOnUser`)
- `PATCH /api/comments/:commentId/approve` — Approve or unapprove a comment (admin only; accepts optional `{ "check": true | false }`)
- `PUT /api/comments/:commentId` — Edit own comment (or admin)
- `DELETE /api/comments/:commentId` — Delete own comment and its replies (or admin)
