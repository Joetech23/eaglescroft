-- DCLM Present (eaglescroft.com.ng/dclmpresents/feedback): one row per feedback message.
-- Written only by the server (service role). Team members can read it.
create table public.dclm_present_feedback (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('praise', 'problem', 'idea', 'question')),
  message text not null check (char_length(message) <= 3000),
  name text check (char_length(name) <= 80),
  church text check (char_length(church) <= 120),
  contact text check (char_length(contact) <= 200),
  app_version text check (char_length(app_version) <= 20),
  ip_hash text,
  created_at timestamptz not null default now()
);
create index dclm_present_feedback_ip_idx on public.dclm_present_feedback (ip_hash, created_at desc);

alter table public.dclm_present_feedback enable row level security;
revoke all on public.dclm_present_feedback from anon;
create policy "Team can read DCLM Present feedback" on public.dclm_present_feedback
  for select to authenticated using (public.is_team());
