# GameVault

GameVault is a video game catalog where players can search games by genre, read and write reviews, rate games and keep a personal "want to play" list.

This repository is the final project for the Server-Side Programming course (Astana IT University). **Assignment 3** extends the Express.js app from Assignment 2 with a **PostgreSQL** database, a JSON CRUD API and data from an external public API.

## Team

| Full name | Group | Assignment 2 | Assignment 3 |
| --- | --- | --- | --- |
| Jomart Akylbek | IT-2507 | routes, controllers, contact form handling and saving to JSON | PostgreSQL database (schema, seed, connection pool, ER diagram) and the JSON API (CRUD, validation, external API) |
| Saitov Islambek | IT-2507 | HTML pages and form, CSS, logger middleware, app.js, testing and README | Postman collection (all endpoints and error cases) and README |

## Install and run

Requirements: Node.js 18 or newer and PostgreSQL.

1. Install the packages:

   ```bash
   npm install
   ```

2. Create the database (in pgAdmin or `psql`):

   ```sql
   CREATE DATABASE gamevault;
   ```

3. Copy `.env.example` to `.env` and replace `your_password` with your PostgreSQL password. Special characters in the password must be URL-encoded (for example `@` is `%40`).

   ```
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/gamevault
   ```

4. Start the server:

   ```bash
   npm start
   ```

Open http://localhost:3000. The tables are created automatically from `db/schema.sql`, and empty tables are filled from `db/seed.sql`.

## Database

One genre has many games; every game belongs to one genre (`games.genre_id` → `genres.id`). A genre that has games cannot be deleted.

![ER diagram](docs/er-diagram.png)

**genres**

| Column | Type | Notes |
| --- | --- | --- |
| id | SERIAL | primary key |
| name | VARCHAR(50) | required, unique |
| description | TEXT | required |

**games**

| Column | Type | Notes |
| --- | --- | --- |
| id | SERIAL | primary key |
| title | VARCHAR(100) | required |
| description | TEXT | empty by default |
| release_year | INTEGER | required |
| rating | NUMERIC(2,1) | from 0 to 5, optional |
| genre_id | INTEGER | required, foreign key to `genres.id` |

## API routes

| Method | Route | Description | Status codes |
| --- | --- | --- | --- |
| GET | `/api/games` | All games sorted by id, with the genre name (JOIN) | 200, 500 |
| GET | `/api/games/:id` | One game | 200, 400, 404, 500 |
| POST | `/api/games` | Create a game | 201, 400, 500 |
| PUT | `/api/games/:id` | Update a game (send all fields) | 200, 400, 404, 500 |
| DELETE | `/api/games/:id` | Delete a game | 200, 400, 404, 500 |
| GET | `/api/genres` | All genres | 200, 500 |
| GET | `/api/info` | Project name, team, version | 200 |
| GET | `/api/external` | Five free games from FreeToGame | 200, 502 |

Example body for POST and PUT (`title`, `release_year` and `genre_id` are required):

```json
{
  "title": "Hades",
  "description": "Escape from the underworld of Greek myths.",
  "release_year": 2020,
  "rating": 4.8,
  "genre_id": 2
}
```

All API errors have the form `{ "error": "..." }`. Unknown `/api/...` routes return JSON 404.

## External API

`/api/external` uses the public [FreeToGame API](https://www.freetogame.com/api-doc) (no key needed). It returns the title, genre, platform, release date and link of five games. If FreeToGame does not answer, the route returns 502. To test this, add `EXTERNAL_API_URL=http://localhost:1` to `.env` and restart the server.

## Testing

Import `postman_collection.json` into Postman and run the whole collection while the server is running. It includes successful requests and error cases.

## Page routes

| Method | Route | Response |
| --- | --- | --- |
| GET | `/` | Home page: project description, search form, catalog preview, team |
| GET | `/about` | About the project and the team |
| GET | `/contact` | Contact form (name, email, message) and team contacts |
| POST | `/contact` | Validates the form; saves the message to `data/messages.json` (200) or returns 400 if a field is missing |
| GET | `/search?q=...` | Shows the value of `q`; 400 if `q` is missing or empty |
| GET | `/item/:id` | Shows the value of the route parameter `id` |
| any | any other URL | 404 page |

## Middleware

- `express.static()` serves files from `public/` (style.css)
- `express.urlencoded({ extended: true })` parses form data into `req.body`
- `express.json()` parses JSON bodies of API requests
- `middleware/validateId.js` returns 400 if `:id` is not a positive whole number
- `middleware/logger.js` logs the HTTP method and URL of every request
- `app.use()` at the end returns the 404 page for unknown routes; an error handler returns 500

## Project structure

```
project-root/
├── controllers/   page, contact, game, genre, info, external
├── routes/        pageRoutes.js, contactRoutes.js, apiRoutes.js
├── middleware/    logger.js, validateId.js
├── db/            index.js, schema.sql, seed.sql
├── docs/          er-diagram.png
├── public/        style.css
├── views/         index.html, about.html, contact.html, 404.html
├── utils/         renderPage.js
├── data/          messages.json
├── .env.example
├── postman_collection.json
├── app.js
├── server.js      old Assignment 1 server, not used
├── package.json
└── README.md
```

## Use of AI tools

Claude Code (Anthropic) was used in Assignment 3 to write the database and API code, the ER diagram, the Postman collection and this README, and to test the endpoints.
