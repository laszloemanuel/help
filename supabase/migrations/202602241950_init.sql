create extension if not exists "pgcrypto";

create table if not exists workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  timezone text not null default 'Europe/Budapest',
  created_by uuid not null,
  created_at timestamptz not null default now()
);

create table if not exists workspace_members (
  workspace_id uuid not null references workspaces(id) on delete cascade,
  user_id uuid not null,
  role text not null check(role in ('owner','editor','viewer')),
  created_at timestamptz not null default now(),
  primary key(workspace_id, user_id)
);

create table if not exists workspace_invites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  email text not null,
  role text not null check(role in ('owner','editor','viewer')),
  token text not null unique,
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  title text not null,
  description text,
  due_at timestamptz,
  priority text not null default 'P2' check(priority in ('P1','P2','P3')),
  labels text[] not null default '{}',
  completed_at timestamptz,
  linked_google_event_id text,
  created_by uuid not null,
  created_at timestamptz not null default now()
);

create table if not exists calendar_sync_settings (
  user_id uuid not null,
  workspace_id uuid not null references workspaces(id) on delete cascade,
  google_calendar_id text not null,
  enabled boolean not null default true,
  primary key(user_id, workspace_id, google_calendar_id)
);

create table if not exists ai_action_logs (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  actor_user_id uuid not null,
  prompt text not null,
  result_json jsonb not null,
  status text not null,
  created_at timestamptz not null default now()
);

alter table workspaces enable row level security;
alter table workspace_members enable row level security;
alter table workspace_invites enable row level security;
alter table tasks enable row level security;
alter table calendar_sync_settings enable row level security;
alter table ai_action_logs enable row level security;

create policy "members can read workspace" on workspaces
for select using (
  exists(select 1 from workspace_members m where m.workspace_id = id and m.user_id = auth.uid())
);

create policy "owners can update workspace" on workspaces
for update using (
  exists(select 1 from workspace_members m where m.workspace_id = id and m.user_id = auth.uid() and m.role = 'owner')
);

create policy "members read tasks" on tasks
for select using (
  exists(select 1 from workspace_members m where m.workspace_id = tasks.workspace_id and m.user_id = auth.uid())
);

create policy "editors write tasks" on tasks
for all using (
  exists(select 1 from workspace_members m where m.workspace_id = tasks.workspace_id and m.user_id = auth.uid() and m.role in ('owner','editor'))
)
with check (
  exists(select 1 from workspace_members m where m.workspace_id = tasks.workspace_id and m.user_id = auth.uid() and m.role in ('owner','editor'))
);
