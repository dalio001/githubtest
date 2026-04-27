# githubtest

A small full-stack to-do app used as a learning sandbox for core web-dev skills:
project structure, Git workflow, REST APIs, frontend basics, automated tests, linting, and CI.

## Tech stack

- **Backend:** Node.js + Express
- **Frontend:** HTML, CSS, vanilla JavaScript (no framework)
- **Tests:** Jest + Supertest
- **Lint:** ESLint
- **CI:** GitHub Actions (Node 18 & 20)

## Project layout

```
.
├── src/
│   ├── app.js          # Express app factory (routes live here)
│   └── server.js       # Boot script
├── public/             # Static frontend (served by Express)
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── tests/
│   └── app.test.js     # API tests
├── .github/workflows/  # CI pipeline
├── .eslintrc.json
├── package.json
└── README.md
```

## Getting started

Requires Node.js 18+.

```bash
npm install
npm start          # http://localhost:3000
```

## Development scripts

| Command        | What it does                       |
| -------------- | ---------------------------------- |
| `npm start`    | Run the server                     |
| `npm test`     | Run Jest tests with coverage       |
| `npm run lint` | Run ESLint                         |

## API

| Method | Path              | Description           |
| ------ | ----------------- | --------------------- |
| GET    | `/api/health`     | Health check          |
| GET    | `/api/todos`      | List todos            |
| POST   | `/api/todos`      | Create a todo         |
| PATCH  | `/api/todos/:id`  | Update title or done  |
| DELETE | `/api/todos/:id`  | Delete a todo         |

> Storage is in-memory — todos reset when the server restarts. Swap in a DB
> (SQLite, Postgres) as a follow-up exercise.

## Skills this project teaches

- Git: feature branches, commits, push, PR workflow
- Project structure: `package.json`, `.gitignore`, `LICENSE`
- Backend: HTTP, REST, JSON, status codes, validation
- Frontend: DOM, `fetch`, forms, simple styling
- Testing: API tests with Supertest, coverage
- Tooling: ESLint
- CI: GitHub Actions running lint + tests on every push/PR

## Suggested next exercises

1. Persist todos to a SQLite database.
2. Add user accounts + auth (JWT or sessions).
3. Replace vanilla JS with React or Svelte.
4. Add Playwright end-to-end tests.
5. Containerize with Docker and add a deploy workflow.

## License

MIT — see [LICENSE](./LICENSE).
