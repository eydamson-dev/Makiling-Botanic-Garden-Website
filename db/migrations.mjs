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
  {
    id: "0006_map2",
    statements: [
      // Optional profile + 3D fields on species (used by Map2, ignored elsewhere).
      `alter table species add column if not exists bloom_season text`,
      `alter table species add column if not exists conservation_status text`,
      `alter table species add column if not exists model_path text`,
      `alter table species add column if not exists model_poster_path text`,
      `alter table species add column if not exists model_scale numeric(7,4) not null default 1`,
      `alter table species add column if not exists model_rotation_y numeric(7,2) not null default 0`,
      `alter table species add column if not exists model_camera_distance numeric(7,4) not null default 2.4`,

      `create table if not exists map2_stations (
        id serial primary key,
        title text not null,
        eyebrow text,
        description text,
        photo_path text,
        photo_alt text,
        map_x numeric(7,6) not null default 0.5 check (map_x >= 0 and map_x <= 1),
        map_y numeric(7,6) not null default 0.5 check (map_y >= 0 and map_y <= 1),
        model_path text,
        model_poster_path text,
        model_scale numeric(7,4) not null default 1,
        model_rotation_y numeric(7,2) not null default 0,
        model_camera_distance numeric(7,4) not null default 2.4,
        position integer not null default 0,
        published boolean not null default true,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )`,
      `create index if not exists map2_stations_position_idx on map2_stations (position, id)`,

      `create table if not exists map2_station_species (
        station_id integer not null references map2_stations(id) on delete cascade,
        species_id integer not null references species(id) on delete cascade,
        position integer not null default 0,
        is_featured boolean not null default false,
        primary key (station_id, species_id)
      )`,
      `create index if not exists map2_station_species_station_idx
        on map2_station_species (station_id, position)`,

      // Hotspots belong to exactly one owner: a station model or a species model.
      `create table if not exists map2_hotspots (
        id serial primary key,
        station_id integer references map2_stations(id) on delete cascade,
        species_id integer references species(id) on delete cascade,
        label text not null,
        description text,
        x numeric(7,6) not null check (x >= 0 and x <= 1),
        y numeric(7,6) not null check (y >= 0 and y <= 1),
        z numeric(7,6) not null check (z >= 0 and z <= 1),
        position integer not null default 0,
        created_at timestamptz not null default now(),
        check ((station_id is not null) <> (species_id is not null))
      )`,
      `create index if not exists map2_hotspots_station_idx
        on map2_hotspots (station_id, position, id)`,
      `create index if not exists map2_hotspots_species_idx
        on map2_hotspots (species_id, position, id)`,
    ],
  },
  {
    id: "0007_station_models_removed",
    statements: [
      // Stations no longer own 3D models; all models belong to plants. Clear the
      // temporary station model test data and its hotspots (columns stay dormant).
      `update map2_stations
        set model_path = null, model_poster_path = null
        where model_path is not null or model_poster_path is not null`,
      `delete from map2_hotspots where station_id is not null`,
    ],
  },
  {
    id: "0008_faq_redesign",
    statements: [
      // R5 (docs/redesign/R5-faq.md): the inquiry form, its API and the admin inbox are
      // gone; the table is dropped without export (REDESIGN_PLAN *Inquiries*).
      `drop table if exists inquiries`,
      // "Response time" only described replies to inquiries.
      `delete from site_settings where key = 'response_time'`,
      // Contact values still at their old shipped placeholders take the Figma values
      // (R5 D2); a value MBG has edited is left alone.
      `update site_settings set value = 'https://web.facebook.com/makilingbotanicgardens', updated_at = now()
        where key = 'contact_facebook' and value = '[Official MBG page]'`,
      `update site_settings set value = 'mcme.uplb@up.edu.ph', updated_at = now()
        where key = 'contact_email' and value = '[official email address]'`,
      `update site_settings set value = '09399845991- Viber calls only', updated_at = now()
        where key = 'contact_phone' and value = '[contact number]'`,
      `update site_settings set value = 'Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays', updated_at = now()
        where key = 'office_hours' and value = 'Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays'`,
    ],
  },
  {
    id: "0009_species_profile",
    statements: [
      // R2 (docs/redesign/R2-species.md): the plant pop-up (Figma 648:6114) shows family,
      // origin, uses, trivia and references; uses and plant_references hold one item per line.
      `alter table species add column if not exists family text`,
      `alter table species add column if not exists origin text`,
      `alter table species add column if not exists uses text`,
      `alter table species add column if not exists trivia text`,
      `alter table species add column if not exists plant_references text`,
      // Photo gallery (R2 D9): ordered photos per plant; the first is the cover.
      `create table if not exists species_photos (
        id serial primary key,
        species_id integer not null references species(id) on delete cascade,
        path text not null,
        alt text,
        position integer not null default 0,
        created_at timestamptz not null default now()
      )`,
      `create index if not exists species_photos_species_idx
        on species_photos (species_id, position, id)`,
      // Existing single photos become each plant's first gallery photo. photo_path and
      // photo_alt stay (unused by the app) so older code still works on this database.
      `insert into species_photos (species_id, path, alt, position)
        select sp.id, sp.photo_path, sp.photo_alt, 0
        from species sp
        where sp.photo_path is not null
          and not exists (select 1 from species_photos p where p.species_id = sp.id)`,
    ],
  },
  {
    id: "0010_places",
    statements: [
      // R1 (docs/redesign/R1-map-3d.md): places are numbered (unique) and a plant is at most at
      // one place. The old stations sit at 2D-picture coordinates, so they are deleted with their
      // links (D2; station hotspots went in 0007). scripts/seed.mjs adds the 30 legend places.
      `delete from map2_stations`,
      `alter table map2_stations add column if not exists number integer`,
      `alter table map2_stations alter column number set not null`,
      `alter table map2_stations add constraint map2_stations_number_key unique (number)`,
      `alter table map2_stations add constraint map2_stations_number_check
        check (number between 1 and 999)`,
      `create unique index if not exists map2_station_species_species_key
        on map2_station_species (species_id)`,
      // R1 D6: the sample Rafflesia and Mucuna models replace the seeded ones. Only rows that
      // still point at the seeded files change; a model uploaded in the admin is kept.
      `update species set model_path = '/models/plants/rafflesia.glb',
        model_poster_path = '/models/plants/rafflesia-poster.webp'
        where model_path = '/models/map2/rafflesia.glb'`,
      `update species set model_path = '/models/plants/red-jade-vine.glb',
        model_poster_path = '/models/plants/red-jade-vine-poster.webp'
        where model_path = '/models/map2/red-bloom.glb'`,
    ],
  },
];
