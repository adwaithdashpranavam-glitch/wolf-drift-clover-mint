create table if not exists telegram_link (
  id integer primary key check (id = 1),
  token text not null,
  secret text not null,
  chat_id text not null,
  updated_at timestamptz not null default now()
);
