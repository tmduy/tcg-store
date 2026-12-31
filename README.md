# TCG Store — Full-Stack Project

A generic Vietnamese-first Pokémon TCG storefront and inventory admin project. This repo intentionally contains no real brand branding, real social links, real phone number, production secrets, or production database data.

## Tech stack

- Next.js App Router + React + TypeScript
- Server Components, Server Actions, Route Handlers
- Prisma ORM + PostgreSQL
- Argon2id password hashing
- HTTP-only session cookies + SHA-256 session token hashes
- Vercel Blob direct image upload
- Upstash Redis distributed login rate limiter
- EN/VI locale switch
- Open Graph/Twitter social preview metadata
- Responsive storefront/admin UI

## Architecture

```mermaid
flowchart LR
  Browser[Customer or admin browser]
  App[Vercel-hosted Next.js App Router]
  Auth[Server auth and route handlers]
  Prisma[Prisma ORM]
  Neon[("<YOUR_PRODUCTION_DB> PostgreSQL")]
  LocalDB[(Local PostgreSQL development)]
  Blob[("<YOUR_BLOB_STORE> public product images")]
  GitHub["<YOUR_GITHUB_REPO> main branch"]

  Browser -->|Pages and forms| App
  App --> Auth
  Auth --> Prisma
  Prisma --> Neon
  Prisma -. local development .-> LocalDB
  Browser -->|Request short-lived upload permission| Auth
  Browser -->|Upload image bytes directly| Blob
  Browser -->|Save returned image URL| App
  App -->|Product row with image URL| Prisma
  GitHub -. source and deploy .-> App
```

### What each service does

- **Next.js App Router / React / TypeScript:** renders storefront/admin pages. Server Components read catalog data; Client Components handle interactions such as galleries, uploads, language switch, and mobile navigation.
- **Server Actions / Route Handlers:** perform product/inventory mutations and authenticated image-upload permission requests.
- **Prisma:** maps TypeScript data operations to PostgreSQL and applies committed migrations.
- **Neon / managed PostgreSQL:** production database for products, users, sessions, categories, inventory movements, and PSA grades. Replace `<YOUR_PRODUCTION_DB>` with your own database/project name.
- **Local PostgreSQL:** development database. Local and production databases are separate and do not sync automatically.
- **Vercel:** builds/runs Next.js, serves `<YOUR_PRODUCTION_ALIAS>`, and provides environment variables. Replace with your own Vercel project/domain.
- **Vercel Blob:** stores public product image bytes outside PostgreSQL. Replace `<YOUR_BLOB_STORE>` with your own public Blob store name. Upload writes require short-lived server-issued permission.
- **GitHub:** source repository. Replace `<YOUR_GITHUB_REPO>` with your repo name. GitHub auto-deploy or Vercel CLI deploy can be used.
- **Upstash Redis:** optional shared login rate limiter. If omitted, the app uses an in-process limiter suitable only for a single process.

The app stores image URLs in PostgreSQL, not image bytes. The browser uploads image bytes directly to Blob, receives a public URL, then saves that URL with the product row.

## Local setup

1. Install Node.js 20.9+ and PostgreSQL 15+.
2. Clone/fork this repo.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Set local `DATABASE_URL` to your local PostgreSQL database.
6. Set `ADMIN_EMAIL` and `ADMIN_INITIAL_PASSWORD` for your local admin account.
7. Run `npm run db:migrate` to apply committed Prisma migrations.
8. Run `npm run admin:bootstrap` to create the local admin account.
9. Run `npm run dev`.
10. Open `http://127.0.0.1:3000/` and `/admin/login`.

The bootstrap script hashes the password with Argon2id and creates a `User` row with role `ADMIN`. It refuses to overwrite an existing account with the same email. Remove `ADMIN_INITIAL_PASSWORD` from `.env` after setup.

## Optional local services

- Upstash Redis: set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared login rate limiting. If omitted, the app uses a small in-process limiter.
- Vercel Blob: set `BLOB_READ_WRITE_TOKEN` for image upload. For local development, connect a Vercel project and run `vercel env pull` to receive Development environment values.

## Deploy to your own third-party services

### GitHub

Fork or clone this repo to your own GitHub account. Keep secrets out of Git.

### Neon / PostgreSQL

1. Create a Neon project/database or another managed PostgreSQL database.
2. Copy the production connection string.
3. Set `DATABASE_URL` in Vercel Production environment variables.
4. Run `npm run db:migrate` with production `DATABASE_URL` to apply migrations.
5. Run `npm run admin:bootstrap` with production `DATABASE_URL`, `ADMIN_EMAIL`, and `ADMIN_INITIAL_PASSWORD` to create the first production admin.
6. Remove `ADMIN_INITIAL_PASSWORD` after bootstrap.

### Vercel

1. Import the GitHub repo into Vercel.
2. Set `DATABASE_URL` in Production environment.
3. Set `BLOB_READ_WRITE_TOKEN` in Production/Development.
4. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` if using shared login rate limiting.
5. Deploy with `vercel deploy --prod --yes` or connect GitHub auto-deploy.

### Vercel Blob

1. Create a public Blob store in Vercel Storage.
2. Set `BLOB_READ_WRITE_TOKEN` in Vercel environment variables.
3. The upload route issues short-lived upload permission only to authenticated staff.

### Upstash Redis

1. Create an Upstash Redis database.
2. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
3. Production login limiter becomes shared across serverless instances.

## Security notes

- Never commit `.env`, `.env.local`, `.env.production.local`, `.vercel`, `.neon`, database URLs, tokens, passwords, or OIDC tokens.
- Passwords are hashed with Argon2id; plaintext passwords are not stored.
- Session cookies are HTTP-only and SameSite Lax.
- Staff server actions/routes call `requireStaff`.
- Use strong unique passwords and 2FA for GitHub/Vercel/Neon/Upstash accounts.
- Public repo source is visible; secrets must remain in environment variables.

## Current scope

Public catalog/search/filter/detail pages, admin login/logout, product create/edit/archive, category persistence, inventory adjustments/history, PSA grade field, English/Vietnamese UI, social preview metadata, and direct Vercel Blob uploads. Cart, checkout, payments, customer accounts, and order management are future work.