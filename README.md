# PayAPI

The site of a payments company, with a real API behind it: make a key, send a request, watch the usage.

**Live:** https://payapi-lyart.vercel.app

## What it does

- Four pages from a design by Frontend Mentor, matched at three sizes, in English and Arabic, light and dark
- A real API at `/api/v1/…`: seven products, plans that hold what the pricing page says, and a free limit of 100 requests a month
- Documentation that sends the request for you, in curl, JavaScript and Python
- A dashboard: keys that are shown once, two weeks of usage, and the latest requests as they arrive
- No account needed: a visitor becomes a guest, and keeps the keys if they sign up later

## How it is built

- Next.js 16 (App Router): pages are Server Components, changes are server actions, and forms work before the scripts arrive
- Supabase for accounts and data, reached only from the server. The key in `.env.production` is the project's public one, made to be seen: Row Level Security is what protects the data.
- Tailwind CSS 4, Radix UI, Zod
- English and Arabic, light and dark, each language with its own addresses
- A key is never stored: only its SHA-256, which the browser can’t read either
- `call_api()` locks the account while it counts, so two requests at once can’t both be the hundredth
- The design is a Frontend Mentor challenge; its files are not in this repository

## Run it

```bash
pnpm install
cp .env.example .env.local   # your Supabase project's URL and publishable key
pnpm dev
```

Run `supabase/migrations` on the project, add the `payapi` schema under **Settings → Data API → Exposed schemas**, and turn on **Authentication → Sign In / Up → Allow anonymous sign-ins**.

`pnpm check` runs the formatting, lint, type and test checks.

The code uses Next.js, React, Tailwind and Supabase.
