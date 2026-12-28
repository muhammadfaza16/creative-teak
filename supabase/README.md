# Creative Teak — Supabase Setup Guide

Connect this project to your Supabase project in 3 quick steps:

## 1. Run the SQL Schema & Storage Policies
1. Open your Supabase Dashboard → **SQL Editor** → **New query**.
2. Paste the full contents of `supabase/schema.sql` and click **Run**.
   - Creates `categories`, `products`, and `site_settings` tables.
   - Enables Row Level Security (public read on published pieces; authenticated admin full CRUD).
   - Creates public Storage bucket `media` for HD furniture photos and ambient `.mp4`/`.webm` reels.
   - Seeds the initial 4 categories, 4 starter pieces, hero banner, and studio profile.

## 2. Create Your Studio Admin Login
1. Go to **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter your studio email & password (check **Auto Confirm User**).

## 3. Add Your `.env` Keys
1. Copy `.env.example` to `.env` in the project root:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
   ```
   *(Legacy `VITE_SUPABASE_ANON_KEY` is also supported automatically.)*
2. Restart `npm run dev`.
3. Open `/admin` and sign in with your Supabase admin email & password — all edits, uploads, and drafts now sync live to Postgres & Storage.
