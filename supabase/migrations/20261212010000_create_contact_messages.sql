-- Contact form storage for the portfolio.
-- Visitors (through the portfolio's server route) may only INSERT. There are no SELECT/UPDATE/DELETE
-- policies, so messages can be read only from the Supabase dashboard or with the service role.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (char_length(subject) between 3 and 150),
  message text not null check (char_length(message) between 10 and 5000),
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  user_agent text check (user_agent is null or char_length(user_agent) <= 400)
);

alter table public.contact_messages enable row level security;

create policy "Anyone can submit a contact message"
  on public.contact_messages
  for insert
  to anon
  with check (status = 'new');

revoke all on public.contact_messages from anon, authenticated;
grant insert (full_name, email, subject, message, user_agent) on public.contact_messages to anon;

create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);

-- Keep-alive used by the daily Vercel cron so a free project is not paused for inactivity.
create or replace function public.portfolio_ping()
returns text
language sql
stable
security invoker
set search_path = ''
as $$ select 'ok'::text $$;

grant execute on function public.portfolio_ping() to anon;
