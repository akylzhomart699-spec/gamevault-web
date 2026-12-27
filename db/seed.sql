-- Starting data. Each INSERT runs only if its table is empty.
INSERT INTO genres (name, description)
SELECT * FROM (VALUES
  ('RPG',     'Role-playing games with a story and character progression'),
  ('Action',  'Games focused on combat and fast reactions'),
  ('Sandbox', 'Open worlds where players build and explore freely'),
  ('Shooter', 'Games based on aiming and shooting')
) AS new_genres
WHERE NOT EXISTS (SELECT 1 FROM genres);

INSERT INTO games (title, description, release_year, rating, genre_id)
SELECT new_games.title, new_games.description, new_games.release_year, new_games.rating, genres.id
FROM (VALUES
  (1, 'The Witcher 3: Wild Hunt', 'Open-world RPG about a monster hunter searching for his adopted daughter.', 2015, 4.9, 'RPG'),
  (2, 'God of War', 'Kratos and his son Atreus travel through the world of Norse mythology.', 2018, 4.8, 'Action'),
  (3, 'Minecraft', 'Build, explore and survive in an endless world made of blocks.', 2011, 4.7, 'Sandbox'),
  (4, 'Counter-Strike 2', 'Competitive team-based tactical shooter.', 2023, 4.5, 'Shooter')
) AS new_games (position, title, description, release_year, rating, genre_name)
JOIN genres ON genres.name = new_games.genre_name
WHERE NOT EXISTS (SELECT 1 FROM games)
ORDER BY new_games.position;
