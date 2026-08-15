-- Football Analysis Studio: estado compartilhado do MVP
-- Execute este arquivo no SQL Editor do projeto Supabase.

create table if not exists public.app_state (
  id text primary key check (id = 'default'),
  data jsonb not null default '{"projects": [], "players": [], "clips": [], "cards": []}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.app_state enable row level security;

-- Não há políticas públicas: somente a Vercel Function, com a chave de serviço
-- guardada como variável de ambiente, pode ler e gravar os dados.
revoke all on table public.app_state from anon, authenticated;
grant select, insert, update, delete on table public.app_state to service_role;
