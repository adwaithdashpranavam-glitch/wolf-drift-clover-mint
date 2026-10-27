alter table telegram_link add column if not exists window_from text;
alter table telegram_link add column if not exists window_to text;

create table if not exists board_memory (
  id integer primary key check (id = 1),
  snapshot jsonb not null,
  read_at timestamptz not null default now()
);
