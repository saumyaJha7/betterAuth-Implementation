# Better Auth + Next.js

A small authentication starter built with **Next.js 16 (App Router)**, **Better Auth**, **Prisma**, and **PostgreSQL**. It supports social sign-in (GitHub and Google) plus email/password auth, and includes a minimal protected home page and dashboard with sign-out.

## Tech Stack

- **Next.js 16.2** (App Router, JavaScript)
- **React 19**
- **Better Auth 1.5** (Prisma adapter, social providers)
- **Prisma 6** with PostgreSQL
- **Tailwind CSS 4**
- **shadcn/ui** components (Radix Vega style, JSX variants)
- **Lucide React** / **React Icons**

## Features

- GitHub and Google OAuth sign-in
- Email/password authentication enabled
- Server-side session checks with `auth.api.getSession()` in Server Components
- Client-side session hook (`authClient.useSession()`)
- Protected routes that redirect unauthenticated users
- Sign-out from the dashboard
- Prisma schema containing the Better Auth tables (`user`, `session`, `account`, `verification`)

## Project Structure

```
prisma/
  schema.prisma              # Prisma schema (Better Auth models)
  migrations/                # Database migrations
prisma.config.ts             # Prisma CLI config (loads .env)
src/
  app/
    api/auth/[...all]/route.js   # Better Auth API handler (GET/POST)
    login/page.jsx               # Login page (redirects if already signed in)
    dashboard/page.jsx           # Authenticated dashboard + sign out
    page.js                      # Protected home page
    layout.js                    # Root layout and fonts
    globals.css                  # Tailwind and theme styles
  components/
    login-form.jsx               # OAuth sign-in buttons
    ui/                          # shadcn/ui components
  hooks/                         # UI hooks
  lib/
    auth.js                      # Better Auth server config
    auth-client.js               # Better Auth React client
    db.js                        # Prisma client singleton
    utils.js                     # shadcn class helpers
  generated/prisma/              # Generated Prisma client (do not edit)
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"

BETTER_AUTH_URL="http://localhost:3000"
BETTER_AUTH_SECRET="your-random-secret"

GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""

GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

- Generate a secret with: `npx @better-auth/cli secret` (or any strong random string).
- GitHub OAuth callback URL: `http://localhost:3000/api/auth/callback/github`
- Google OAuth redirect URI: `http://localhost:3000/api/auth/callback/google`

### 3. Set up the database

```bash
npx prisma migrate dev
npx prisma generate
```

If you already have the migrations applied, `npx prisma generate` is enough to create the client under `src/generated/prisma`.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Unauthenticated users are redirected to `/login`.

## How It Works

1. `src/lib/auth.js` initializes Better Auth with the Prisma adapter and configures the GitHub/Google providers from env vars.
2. `src/app/api/auth/[...all]/route.js` exposes the auth API using `toNextJsHandler(auth)`.
3. Server Components call `auth.api.getSession({ headers: await headers() })` to read the session and redirect when needed (`/` requires auth, `/login` redirects signed-in users away).
4. The client form uses `authClient.signIn.social()` with `callbackURL: "/dashboard"`.
5. The dashboard uses `authClient.useSession()` and `authClient.signOut()`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Notes

- The project uses JavaScript (`.js/.jsx`), not TypeScript.
- Add shadcn/ui components with `npx shadcn@latest add <component>`.
- `BETTER_AUTH_URL` should match the app origin; update it for deployments.
