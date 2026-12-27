-- Table 1: game genres
CREATE TABLE IF NOT EXISTS genres (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(50) NOT NULL UNIQUE,
  description TEXT NOT NULL
);

-- Table 2: games. Each game belongs to one genre (one genre -> many games)
CREATE TABLE IF NOT EXISTS games (
  id           SERIAL PRIMARY KEY,
  title        VARCHAR(100) NOT NULL,
  description  TEXT NOT NULL DEFAULT '',
  release_year INTEGER NOT NULL,
  rating       NUMERIC(2, 1) CHECK (rating BETWEEN 0 AND 5),
  genre_id     INTEGER NOT NULL REFERENCES genres(id) ON DELETE RESTRICT
);
