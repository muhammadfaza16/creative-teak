-- ============================================================================
-- Creative Teak — Optional Visitor Auth + Admin Guard Migration
-- Run this in Supabase Dashboard -> SQL Editor -> New Query
-- Replace 'your-admin@email.com' below with your Studio Admin email!
-- ============================================================================

-- 1. Track verified member comments & allow users to delete their own comments
alter table public.product_comments
  add column if not exists user_id uuid references auth.users(id) on delete set null,
  add column if not exists is_member boolean not null default false;

-- 2. Dedicated Studio Admins allowlist (separates Studio Admins from regular visitors)
create table if not exists public.studio_admins (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.studio_admins enable row level security;

-- Helper function checked by RLS policies
create or replace function public.is_studio_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.studio_admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Allow authenticated users to check if their own email is an admin
drop policy if exists "Users can check own admin status" on public.studio_admins;
create policy "Users can check own admin status"
  on public.studio_admins for select
  to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- 3. Update comments delete policy so members can delete their own comments & admins can moderate all
drop policy if exists "Admin can delete comments" on public.product_comments;
create policy "Owner or admin can delete comments"
  on public.product_comments for delete
  to authenticated
  using (auth.uid() = user_id or public.is_studio_admin());

drop policy if exists "Admin can reply to comments" on public.product_comments;
create policy "Admin can reply to comments"
  on public.product_comments for update
  to authenticated
  using (public.is_studio_admin())
  with check (public.is_studio_admin());

-- 4. Lock catalog & settings mutations strictly to studio_admins
drop policy if exists "Admin can manage categories" on public.categories;
create policy "Admin can manage categories"
  on public.categories for all
  to authenticated
  using (public.is_studio_admin())
  with check (public.is_studio_admin());

drop policy if exists "Admin can manage all products" on public.products;
create policy "Admin can manage all products"
  on public.products for all
  to authenticated
  using (public.is_studio_admin())
  with check (public.is_studio_admin());

drop policy if exists "Admin can manage site settings" on public.site_settings;
create policy "Admin can manage site settings"
  on public.site_settings for all
  to authenticated
  using (public.is_studio_admin())
  with check (public.is_studio_admin());

-- 5. Register your Studio Admin email (edit this email before running!)
-- insert into public.studio_admins (email) values ('scienfilixfz@gmail.com') on conflict do nothing;
