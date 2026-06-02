-- =====================================================================
--  UNICLASS ACADEMY — Thiết lập cơ sở dữ liệu Supabase
--  Cách dùng: mở Supabase Dashboard -> SQL Editor -> dán toàn bộ file này -> Run.
--  ⚠️ TRƯỚC KHI CHẠY: ở phần cuối, đổi email admin thành ĐÚNG email Google
--     mà bạn sẽ dùng để đăng nhập (xem mục "SEED").
-- =====================================================================

-- 1) BẢNG WHITELIST: ai được phép truy cập + vai trò + quyền admin
create table if not exists public.whitelist (
  email     text primary key,
  name      text,
  role      text not null default 'manager',   -- 'manager' hoặc 'sale'
  is_admin  boolean not null default false,
  created_at timestamptz default now()
);

-- 2) BẢNG PROGRESS: tiến độ học của từng người
create table if not exists public.progress (
  email        text primary key,
  role         text,
  completed    jsonb default '[]'::jsonb,   -- [0,1,2...] các tuần đã đạt
  scores       jsonb default '{}'::jsonb,   -- {"0":9,"1":8...} điểm từng tuần
  cert_issued  boolean default false,
  cert_date    timestamptz,
  updated_at   timestamptz default now()
);

-- 3) HÀM KIỂM TRA ADMIN (security definer để không bị vướng RLS đệ quy)
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select coalesce(
    (select is_admin from public.whitelist
     where email = lower(auth.jwt() ->> 'email')), false);
$$;

-- 4) BẬT BẢO MẬT CẤP DÒNG (Row Level Security)
alter table public.whitelist enable row level security;
alter table public.progress  enable row level security;

-- --- WHITELIST policies ---
drop policy if exists wl_read on public.whitelist;
create policy wl_read on public.whitelist
  for select to authenticated using (true);

drop policy if exists wl_admin_write on public.whitelist;
create policy wl_admin_write on public.whitelist
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- --- PROGRESS policies ---
drop policy if exists pr_read on public.progress;
create policy pr_read on public.progress
  for select to authenticated
  using (email = lower(auth.jwt() ->> 'email') or public.is_admin());

drop policy if exists pr_insert on public.progress;
create policy pr_insert on public.progress
  for insert to authenticated
  with check (email = lower(auth.jwt() ->> 'email'));

drop policy if exists pr_update on public.progress;
create policy pr_update on public.progress
  for update to authenticated
  using (email = lower(auth.jwt() ->> 'email'))
  with check (email = lower(auth.jwt() ->> 'email'));

drop policy if exists pr_delete on public.progress;
create policy pr_delete on public.progress
  for delete to authenticated
  using (email = lower(auth.jwt() ->> 'email') or public.is_admin());

-- =====================================================================
-- 5) SEED — tạo tài khoản Admin đầu tiên.
--    👉 ĐỔI email bên dưới thành email Google THẬT của bạn (chữ thường).
--    Sau khi đăng nhập, bạn có thể thêm các thành viên khác ngay trong app.
-- =====================================================================
insert into public.whitelist (email, name, role, is_admin) values
  ('ngantran3991@gmail.com', 'Phongdaotao', 'manager', true)
on conflict (email) do update set is_admin = true, name = excluded.name;

-- (Tùy chọn) thêm sẵn vài thành viên mẫu:
-- insert into public.whitelist (email, name, role, is_admin) values
--   ('ngantran@uniclass.edu.vn', 'Thanh Ngan', 'manager', false),
--   ('sale01@uniclass.edu.vn', 'Nhân viên Sale 01', 'sale', false)
-- on conflict (email) do nothing;
