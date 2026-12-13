# GameVault

GameVault is a video game catalog where players can search games by genre, read and write reviews, rate games and keep a personal "want to play" list.

This repository is Assignment 1 of the final project for the Server-Side Programming course (Astana IT University): a basic web server built only with Node.js core modules (`http`, `fs`, `path`), without Express.

## Team

| Full name | Group |
| --- | --- |
| Jomart Akylbek | IT-2507 |
| Saitov Islambek | IT-2507 |

## Install and run

Requirements: Node.js 18 or newer.

```bash
cd gamevault-web
npm start        # or: node server.js
```

Open http://localhost:3000 in the browser. Every request is logged to the console as `METHOD URL`.

## Routes

| Method | Route | Response |
| --- | --- | --- |
| GET | `/` | Home page: project name, description, team (200) |
| GET | `/about` | About the project and the team (200) |
| GET | `/contact` | Team contacts: emails and GitHub links (200) |
| GET | `/style.css` | Shared stylesheet, `text/css` (200) |
| GET | any other URL | 404 page (404) |
| POST, PUT, DELETE, ... | any URL | `405 Method Not Allowed` |

If an HTML or CSS file cannot be read, the server returns `500 Internal Server Error`.

## Project structure

```
gamevault-web/
├── public/style.css
├── views/index.html, about.html, contact.html, 404.html
├── server.js
├── package.json
└── README.md
```

## Use of AI tools

Claude (Anthropic) was used only at the planning stage: to brainstorm the project idea and to personalize it (name, theme and descriptive texts). And claude generated report.
