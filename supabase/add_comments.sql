-- ============================================================================
-- Creative Teak — Product Comments & Studio Replies Migration
-- Run this in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

create table if not exists public.product_comments (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  author_name text not null check (char_length(trim(author_name)) between 1 and 80),
  author_role text not null default 'Question',
  body text not null check (char_length(trim(body)) between 2 and 1200),
  studio_reply text not null default '',
  replied_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_product_comments_product_id
  on public.product_comments (product_id, created_at desc);

alter table public.product_comments enable row level security;

-- Everyone can read comments on published products
drop policy if exists "Public can read comments" on public.product_comments;
create policy "Public can read comments"
  on public.product_comments for select
  to anon, authenticated
  using (true);

-- Visitors can post new comments, but cannot forge studio_reply
drop policy if exists "Public can post comments" on public.product_comments;
create policy "Public can post comments"
  on public.product_comments for insert
  to anon, authenticated
  with check (studio_reply = '' and replied_at is null);

-- Authenticated studio admins can reply (update) or moderate (delete)
drop policy if exists "Admin can reply to comments" on public.product_comments;
create policy "Admin can reply to comments"
  on public.product_comments for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin can delete comments" on public.product_comments;
create policy "Admin can delete comments"
  on public.product_comments for delete
  to authenticated
  using (true);
