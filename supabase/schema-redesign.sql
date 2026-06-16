-- Tabla de Artistas
CREATE TABLE artists (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  name text NOT NULL,
  photo_url text,
  bio text,
  specialty text,
  instagram text,
  facebook text,
  email text,
  status text DEFAULT 'active',
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabla de Colecciones
CREATE TABLE collections (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  name text NOT NULL,
  description text,
  cover_url text,
  collection_date date,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Relaciones opcionales (ajustar según tabla gallery_items existente)
ALTER TABLE gallery_items ADD COLUMN artist_id uuid REFERENCES artists(id);
ALTER TABLE gallery_items ADD COLUMN collection_id uuid REFERENCES collections(id);