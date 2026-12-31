-- Run once in Supabase > SQL Editor.
create table courses (
  id bigint generated always as identity primary key,
  slug text unique not null,
  title text not null,
  category text not null,
  level text not null,
  price_inr int not null check (price_inr >= 0),
  summary text not null,
  description text not null,
  outcomes jsonb not null,
  syllabus jsonb not null,          -- module and lesson titles only (public)
  published boolean not null default true
);

create table lessons (
  id bigint generated always as identity primary key,
  course_id bigint not null references courses on delete cascade,
  module_no int not null,
  lesson_no int not null,
  module_title text not null,
  title text not null,
  body text not null,
  is_free boolean not null default false,
  unique (course_id, module_no, lesson_no)
);

create table quizzes (              -- answers: server access only
  course_id bigint primary key references courses on delete cascade,
  questions jsonb not null
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users,
  kind text not null check (kind in ('course','bundle','pass')),
  item text not null,               -- course slug, category, or 'annual'
  amount_paise int not null,
  razorpay_order_id text unique not null,
  razorpay_payment_id text,
  status text not null default 'created',
  created_at timestamptz not null default now()
);

create table enrollments (
  user_id uuid not null references auth.users,
  course_id bigint not null references courses on delete cascade,
  order_id uuid references orders on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table passes (
  order_id uuid primary key references orders on delete cascade,
  user_id uuid not null references auth.users,
  expires_at timestamptz not null
);

create table progress (
  user_id uuid not null references auth.users,
  course_id bigint not null references courses on delete cascade,
  module_no int not null,
  lesson_no int not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_id, module_no, lesson_no)
);

create table certificates (
  code uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users,
  course_id bigint not null references courses,
  name text not null,
  score int not null,
  issued_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create table leads (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  phone text,
  interest text,
  message text,
  created_at timestamptz not null default now()
);

alter table courses enable row level security;
alter table lessons enable row level security;
alter table quizzes enable row level security;
alter table orders enable row level security;
alter table enrollments enable row level security;
alter table passes enable row level security;
alter table certificates enable row level security;
alter table progress enable row level security;
alter table leads enable row level security;

create policy "public courses" on courses for select using (published);

create policy "read lessons" on lessons for select using (
  is_free
  or exists (select 1 from enrollments e where e.course_id = lessons.course_id and e.user_id = auth.uid())
  or exists (select 1 from passes p where p.user_id = auth.uid() and p.expires_at > now())
);

create policy "own orders" on orders for select using (user_id = auth.uid());
create policy "own enrollments" on enrollments for select using (user_id = auth.uid());
create policy "own passes" on passes for select using (user_id = auth.uid());
create policy "own progress" on progress for select using (user_id = auth.uid());
create policy "own certificates" on certificates for select using (user_id = auth.uid());
-- quizzes and leads have no policies: only the service role can use them.

-- Data API access. Newer Supabase projects do not grant this automatically.
grant usage on schema public to anon, authenticated, service_role;
grant all on courses, lessons, quizzes, orders, enrollments, passes, progress, certificates, leads to service_role;
-- Visitors need select on enrollments and passes because the lesson policy reads them; RLS returns them no rows.
grant select on courses, lessons, enrollments, passes to anon, authenticated;
grant select on orders, progress, certificates to authenticated;
