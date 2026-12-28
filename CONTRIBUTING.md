# Contributing to SpendWise

Start with the [local setup guide](docs/local-setup.md). Use a development database and fictional expense data. Never run integration tests against the hosted demo.

## Before opening a pull request

1. Branch from the current `main` and keep the change focused on one behavior.
2. Run `npm ci`, `npm run lint` and `npm run build` in `frontend/` for web changes.
3. Run `./mvnw verify` or `.\mvnw.cmd verify` in `backend/` for API changes. Add a regression test for changes to totals, filters or account access.
4. Update the [API reference](docs/api.md) if a request or response changes. For a new page, check both client navigation and a direct browser refresh.
5. Review the diff for secrets, database exports, private information and generated files.

Describe the problem, what changed and how you tested it. For visual changes, include desktop and mobile screenshots with fictional data.

## Reporting problems

For a reproducible bug, include the page or endpoint, steps, expected result and actual result. Remove tokens, cookies, connection strings and personal records from logs and screenshots.

For security concerns, use GitHub's private vulnerability reporting option if enabled. Avoid posting credentials, private account data or exploit details in public issues.
