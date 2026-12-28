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

### Users (`/api/users`)
- `POST /api/users/register` — Register a new user (rate-limited)
- `POST /api/users/login` — Log in and receive JWT (rate-limited)
- `GET /api/users/profile` — Get logged-in user profile (Bearer token)
- `PUT /api/users/profile/update` — Update name, email, or password (Bearer token)
- `PUT /api/users/profile/update/picture` — Upload or remove profile avatar (`multipart/form-data`, Bearer token)

### Posts (`/api/posts`)
- `GET /api/posts` — List posts (supports `?limit=`, `?page=`, `?search=`, `?category=`, `?tag=`)
- `GET /api/posts/:slug` — Get single post with populated author, categories, comments, and replies
- `POST /api/posts` — Create draft post (admin only)
- `PUT /api/posts/:slug` — Update post & optional cover image (admin only)
- `DELETE /api/posts/:slug` — Delete post, cover image, and related comments (admin only)

### Comments (`/api/comments`)
- `GET /api/comments/:slug` — List comments and replies for a post
- `POST /api/comments` — Create comment or reply (Bearer token)
- `PUT /api/comments/:commentId` — Edit own comment (or admin)
- `DELETE /api/comments/:commentId` — Delete own comment and its replies (or admin)
