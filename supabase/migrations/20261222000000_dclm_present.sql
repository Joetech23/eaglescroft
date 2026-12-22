-- DCLM Present (eaglescroft.com.ng/dclmpresents): one row per download-link request.
-- Written only by the server (service role). Team members can read it in the admin area.
create table public.dclm_present_requests (
  id bigint generated always as identity primary key,
  email text not null check (char_length(email) <= 200),
  wants_updates boolean not null default false,
  ip_hash text,
  sent boolean not null default false,
  created_at timestamptz not null default now()
);
create index dclm_present_requests_ip_idx on public.dclm_present_requests (ip_hash, created_at desc);
create index dclm_present_requests_email_idx on public.dclm_present_requests (email, created_at desc);

alter table public.dclm_present_requests enable row level security;
revoke all on public.dclm_present_requests from anon;
create policy "Team can read DCLM Present requests" on public.dclm_present_requests
  for select to authenticated using (public.is_team());
