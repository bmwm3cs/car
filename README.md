# Almaty Ride — car vote

A small Next.js app for picking our rental car for the Almaty trip (8–16 January).
Every friend rates each of the 5 cars from 1 to 5 stars; once everyone has rated all
cars, the results page reveals the winner (highest average rating, ties go to the
cheaper car).

## Run locally

Requires Node 20+.

```bash
npm install
cp .env.example .env.local   # edit TRIP_FRIENDS; Supabase keys are optional locally
npm run dev
```

Without Supabase keys, votes are stored in `.data/votes.json`.

## Deploy (Vercel + Supabase)

1. Create a free project at [supabase.com](https://supabase.com), open the **SQL editor**
   and run [`supabase/schema.sql`](supabase/schema.sql).
2. Push this repo to GitHub and import it at [vercel.com/new](https://vercel.com/new).
3. In Vercel → Project → Settings → Environment Variables, add:
   - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (Supabase → Project Settings → API)
   - `TRIP_FRIENDS` – e.g. `Ali,Omar,Sara,Lina`
   - `ADMIN_KEY` – any secret, used to reset votes
4. Deploy and share the link in the group chat.

To wipe all votes:

```bash
curl -X POST https://your-app.vercel.app/api/reset -H "Content-Type: application/json" -d '{"key":"<ADMIN_KEY>"}'
```

## Editing cars

All car data lives in [`src/lib/cars.ts`](src/lib/cars.ts); photos are in `public/cars/`.
