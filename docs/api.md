[SpendWise](../README.md) / API

# REST API

[Interactive Swagger UI](https://spendwise-backend-6fq7.onrender.com/swagger-ui/index.html) · [OpenAPI JSON](https://spendwise-backend-6fq7.onrender.com/v3/api-docs) · [Controllers](../backend/src/main/java/com/bharath/expensetracker/controller)

The examples use a [local backend](local-setup.md) at `http://localhost:8081`. The demo API uses `https://spendwise-backend-6fq7.onrender.com`. Send JSON request bodies with `Content-Type: application/json`.

## Sign in

1. Send `POST /auth/register` with `fullName`, `email` and `password`. Success returns HTTP 201 and a text message.
2. Send `POST /auth/login` with the same email and password. The JSON response contains `token`, `fullName` and `email`.
3. Set `Authorization: Bearer <token>` on each protected request. Tokens expire after 24 hours. Keep tokens out of screenshots, issue reports and logs.

Example registration body for a disposable local account

```json
{
  "fullName": "Demo User",
  "email": "demo@example.invalid",
  "password": "replace-with-a-unique-password"
}
```

## Record your first expense

Send `POST /categories` with `{"name":"Transport"}`. Use the returned category ID in `POST /expenses`. The ID below is illustrative.

```json
{
  "title": "Metro card top-up",
  "amount": 500,
  "expenseDate": "2026-12-14",
  "categoryId": 1,
  "description": "Commute"
}
```

The amount must be positive. Dates use `YYYY-MM-DD`. An expense can only reference a category belonging to the signed-in account.

## Endpoints

Registration, login and `GET /ready` are public. All routes below require a bearer token.

| Method | Path | Result |
| --- | --- | --- |
| GET | `/dashboard` | Totals and up to five recent expenses |
| GET | `/categories` | Account categories |
| POST | `/categories` | Create a category |
| PUT | `/categories/{id}` | Rename a category |
| DELETE | `/categories/{id}` | Remove a category |
| GET | `/expenses` | Page of expenses |
| POST | `/expenses` | Create an expense |
| GET | `/expenses/{id}` | One expense |
| PUT | `/expenses/{id}` | Update an expense using the full request body |
| DELETE | `/expenses/{id}` | Remove an expense |
| GET | `/expenses/search` | Page of matching expenses |
| GET | `/expenses/filter` | List between required `startDate` and `endDate` values |

### Search and pagination

```http
GET /expenses/search?category=Transport&minAmount=100&startDate=2026-12-01&endDate=2026-12-31&page=0&size=10&sortBy=amount&direction=desc
Authorization: Bearer <token>
```

- `keyword` matches part of the expense title. `category` matches a category name. Both comparisons ignore case.
- `minAmount`, `maxAmount`, `startDate` and `endDate` are inclusive. Each search filter is optional.
- Both paged routes default to `page=0`, `size=10`, `sortBy=expenseDate` and `direction=desc`. The web app also supports sorting by `title` or `amount` and ascending order.
- Results are in `content`. Use `number`, `totalPages` and `totalElements` for pagination.

### Dashboard

`GET /dashboard` returns `totalExpense`, `monthlyExpense`, `totalTransactions`, `totalCategories` and `recentExpenses`. Monthly spending follows the database's current calendar month. Recent entries sort by expense date descending, then ID descending. Empty accounts receive zero totals and an empty list.
