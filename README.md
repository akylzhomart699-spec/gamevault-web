# GameVault

GameVault is a video game catalog where players can search games by genre, read and write reviews, rate games and keep a personal "want to play" list.

This repository is the final project for the Server-Side Programming course (Astana IT University). **Assignment 2** rewrites the Assignment 1 server with **Express.js** and organizes it into routes, controllers and middleware (MVC-style structure).

## Team

| Full name | Group | Contribution |
| --- | --- | --- |
| Jomart Akylbek | IT-2507 |  routes, controllers, contact form handling and saving to JSON |
| Saitov Islambek | IT-2507 | HTML pages and form, CSS, logger middleware, app.js, testing and README |

## Install and run

Requirements: Node.js 18 or newer.

```bash
cd gamevault-web
npm install      # installs Express
npm start        # or: node app.js
```

Open http://localhost:3000 in the browser. Every request is logged to the console as `METHOD URL`.

## Routes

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
- `middleware/logger.js` logs the HTTP method and URL of every request
- `app.use()` at the end returns the 404 page for unknown routes; an error handler returns 500

## Project structure

```
gamevault-web/
├── public/style.css
├── views/index.html, about.html, contact.html, 404.html
├── routes/pageRoutes.js, contactRoutes.js
├── controllers/pageController.js, contactController.js
├── middleware/logger.js
├── utils/renderPage.js
├── data/messages.json
├── app.js
├── package.json
└── README.md
```

`app.js` only sets up the app; route definitions are in `routes/`, handler functions are in `controllers/`.

