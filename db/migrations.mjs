// Ordered, idempotent migrations. Each migration runs inside a transaction and
// is recorded in the _migrations table, so re-running is safe.
//
// Kept as an `.mjs` module (not `.sql`) so both the Next.js app and the
// standalone scripts can import the same definitions without file IO.

export const migrations = [
  {
    id: "0001_init",
    statements: [
      `create table if not exists users (
        id serial primary key,
        email text not null,
        name text,
        password_hash text not null,
        created_at timestamptz not null default now()
      )`,
      `create unique index if not exists users_email_lower_idx on users (lower(email))`,

      `create table if not exists sessions (
        token_hash text primary key,
        user_id integer not null references users(id) on delete cascade,
        expires_at timestamptz not null,
        created_at timestamptz not null default now()
      )`,
      `create index if not exists sessions_user_idx on sessions (user_id)`,

      `create table if not exists inquiries (
        id serial primary key,
        name text not null,
        email text not null,
        phone text,
        topic text,
        message text not null,
        consent boolean not null default false,
        status text not null default 'new',
        note text,
        ip text,
        user_agent text,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
      `create index if not exists inquiries_status_idx on inquiries (status)`,
      `create index if not exists inquiries_created_idx on inquiries (created_at desc)`,

      `create table if not exists faqs (
        id serial primary key,
        question text not null,
        answer text not null,
        position integer not null default 0,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,

      `create table if not exists site_settings (
        key text primary key,
        value text not null default '',
        updated_at timestamptz not null default now()
      )`,
    ],
  },
  {
    id: "0002_species",
    statements: [
      `create table if not exists species (
        id serial primary key,
        common_name text not null,
        scientific_name text,
        status_tag text,
        description text,
        categories text[] not null default '{}',
        photo_path text,
        photo_alt text,
        position integer not null default 0,
        published boolean not null default true,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
      `create index if not exists species_position_idx on species (position, id)`,
    ],
  },
  {
    id: "0003_rentals",
    statements: [
      `create table if not exists rentals (
        id serial primary key,
        title text not null,
        category text not null,
        description text,
        capacity text,
        rate text,
        position integer not null default 0,
        published boolean not null default true,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
      `create index if not exists rentals_position_idx on rentals (position, id)`,

      `create table if not exists rental_photos (
        id serial primary key,
        rental_id integer not null references rentals(id) on delete cascade,
        path text not null,
        alt text,
        position integer not null default 0,
        created_at timestamptz not null default now()
      )`,
      `create index if not exists rental_photos_rental_idx on rental_photos (rental_id, position, id)`,
    ],
  },
  {
    id: "0004_nearby",
    statements: [
      `create table if not exists nearby_places (
        id serial primary key,
        title text not null,
        tag text,
        category text not null,
        description text,
        distance text,
        travel_time text,
        position integer not null default 0,
        published boolean not null default true,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
      `create index if not exists nearby_places_position_idx on nearby_places (position, id)`,

      `create table if not exists place_photos (
        id serial primary key,
        place_id integer not null references nearby_places(id) on delete cascade,
        path text not null,
        alt text,
        position integer not null default 0,
        created_at timestamptz not null default now()
      )`,
      `create index if not exists place_photos_place_idx on place_photos (place_id, position, id)`,
    ],
  },
  {
    id: "0005_bookings",
    statements: [
      `create table if not exists booking_types (
        id serial primary key,
        name text not null,
        description text,
        min_guests integer not null default 1,
        max_guests integer not null default 50,
        position integer not null default 0,
        active boolean not null default true,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
      `create index if not exists booking_types_position_idx on booking_types (position, id)`,

      `create table if not exists time_slots (
        id serial primary key,
        label text not null,
        position integer not null default 0,
        active boolean not null default true,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
      `create index if not exists time_slots_position_idx on time_slots (position, id)`,

      `create table if not exists blocked_dates (
        id serial primary key,
        date date not null,
        note text,
        created_at timestamptz not null default now()
      )`,
      `create unique index if not exists blocked_dates_date_idx on blocked_dates (date)`,

      `create table if not exists bookings (
        id serial primary key,
        visit_type_id integer references booking_types(id) on delete set null,
        visit_type text not null,
        date date not null,
        time text not null,
        guests integer not null,
        name text not null,
        email text not null,
        mobile text,
        requests text,
        status text not null default 'new',
        note text,
        ip text,
        user_agent text,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
      `create index if not exists bookings_status_idx on bookings (status)`,
      `create index if not exists bookings_created_idx on bookings (created_at desc)`,
      `create index if not exists bookings_date_idx on bookings (date)`,
    ],
  },
];
