# Short Link

A small URL shortener built with Next.js, MongoDB, and Mongoose. Create a short link from the home page, then use **Tracker** to look up its destination and click count.

## Run locally

1. Install dependencies with `npm install`.
2. Create `.env.local` with the MongoDB connection string:

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/short-link
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

   `NEXT_PUBLIC_BASE_URL` is optional. Set it to the public site origin when deploying behind a proxy or custom domain.
3. Start the development server with `npm run dev` and open <http://localhost:3000>.

## Features

- Creates random 10-character tokens for valid HTTP and HTTPS destinations.
- Redirects short links at `/api/re/{token}` and counts each redirect.
- Looks up a token or short link at `/track`.
- Exposes `POST /api/re` for creating a short link. Send JSON such as `{"destination":"https://example.com"}`.

## Commands

- `npm run dev` starts the development server.
- `npm run lint` runs ESLint.
- `npm run build` creates a production build.
