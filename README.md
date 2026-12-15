# Wordle

A responsive word game built with React, TypeScript, Vite, Tailwind CSS, and an
Express API. Choose a word length from 3 to 8 letters and solve the word in six
guesses. Light and dark themes are available, and game statistics are saved in
the browser.

## Repository layout

```text
api/
  src/
    features/       Feature-owned routes and handlers
    shared/         API configuration, auth, middleware, and HTTP helpers
frontend/
  src/
    app/            TanStack Router, Query, and app shell
    routes/         File-based TanStack Router route definitions
    features/       Game, home, instructions, and statistics
    shared/         Reusable UI, theme, and environment utilities
```

## Setup

Requires Node.js and pnpm. Install each application:

```sh
pnpm --dir api install
pnpm --dir frontend install
```

Create `api/.env` with:

```dotenv
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
WORD_SECRET=replace-with-a-local-word-secret
HMAC_SECRET=replace-with-a-local-hmac-secret
JWT_SECRET=replace-with-a-local-jwt-secret
AUTH_COOKIE_NAME=wordle-session
TRUSTED_CLIENT_ID=wordle-web
```

Create `frontend/.env.local` with:

```dotenv
VITE_API_URL=http://localhost:5000
VITE_WORD_SECRET=replace-with-the-same-local-word-secret
VITE_HMAC_SECRET=replace-with-the-same-local-hmac-secret
```

The `VITE_` values are included in browser assets. The current client-side
challenge decryption and HMAC flow is intended for casual play, not as a
server-side security boundary. Do not use production secrets in a public
frontend build.

Generate the word dictionary if it has not already been generated:

```sh
pnpm --dir api run generate:words
```

Run the API and frontend in separate terminals:

```sh
pnpm --dir api dev
pnpm --dir frontend dev
```

The Vite development server proxies `/api` requests to `http://localhost:5000`.
Set `API_PROXY_TARGET` if the API runs on a different local address.

## API

- `GET /api/v1/auth/init` initializes the HTTP-only session cookie and requires
  `x-signature` and `x-timestamp` headers.
- `GET /api/v1/word?length=5` returns an encrypted word challenge and hint for
  a requested length from 3 through 8. It requires the session cookie.
- Responses use `{ success, message, statusCode, data }`.

## Validation

```sh
pnpm --dir frontend run build
pnpm --dir frontend run lint
pnpm --dir api exec eslint src
pnpm --dir api exec tsc --noEmit -p tsconfig.json
```
