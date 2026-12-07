# PrompterMind: landing page for an AI course for teens

**Live demo (Ukrainian UI):** https://veronikameln-prog.github.io/promptermind-new/ · [event page](https://veronikameln-prog.github.io/promptermind-new/intensive.html) · [read-only admin demo](https://veronikameln-prog.github.io/promptermind-new/admin.html?demo)<br>
**Backend:** [promptermind-api](https://github.com/veronikameln-prog/promptermind-api) · [API docs (Swagger)](https://promptermind-api.onrender.com/api/docs/)

A portfolio project. The school, prices and reviews are fictional. The forms are real: requests go to the project's own API and are stored in PostgreSQL.

## What to try

- **Price calculator:** modules, pace, number of students, extras and promo codes (`START10`, `FRIEND15`, `DUO20`, `MINUS500`).
- **Forms:** live validation, phone number auto-fix, accessible error messages. The server validates everything again.
- **Event page:** countdown, seat counter from the server, weather forecast with a fallback source.
- **Admin page:** leads, statuses and registrations. The public demo is read-only and the server masks personal data.

The API runs on a free plan and sleeps when idle, so the first request can take up to a minute.

## Stack

- **Frontend:** HTML, Tailwind CSS 3 (CLI build), vanilla JavaScript with ES modules, a small custom store, no framework.
- **Backend:** Node.js, TypeScript, Express 5, Prisma, PostgreSQL, Zod.
- **Quality:** unit tests (`node:test`), browser tests of the forms (Playwright), GitHub Actions on every pull request.

## Run locally

```
npm ci
npm test
npm run test:e2e
```

`npm run test:e2e` needs Google Chrome installed.

## Working with AI

A large part of the code was written together with Claude Code. Those commits carry a `Co-Authored-By: Claude` line. The idea, the requirements, the decisions about how the site looks and behaves, and the acceptance of the result are mine.

## Author

**Veronika Melnychuk** · [GitHub](https://github.com/veronikameln-prog)
