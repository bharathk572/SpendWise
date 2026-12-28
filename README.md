<div align="center">
  <img src="frontend/public/favicon.svg" width="64" height="64" alt="">

  <h1>SpendWise</h1>

  <p>Record everyday expenses in rupees, see what you spent this month, and find any purchase by date, amount or category.</p>

  <p>
    <a href="https://spend-wise-sooty-nine.vercel.app/"><strong>Open SpendWise</strong></a> &nbsp; · &nbsp;
    <a href="https://spendwise-backend-6fq7.onrender.com/swagger-ui/index.html">Explore the API</a> &nbsp; · &nbsp;
    <a href="docs/local-setup.md">Run locally</a>
  </p>

  <a href="https://github.com/bharathk572/SpendWise/actions/workflows/ci.yml"><img src="https://github.com/bharathk572/SpendWise/actions/workflows/ci.yml/badge.svg?branch=main" alt="Frontend and backend checks"></a>
</div>

![SpendWise overview showing total expenses, monthly spending, transaction and category counts, and the five most recent purchases](screenshots/dashboard.png)

## Try the demo

Create a demo account, add a category such as **Transport**, then record a ₹500 metro card top-up. Open **Overview** to see the updated totals, or filter **Expenses** by Transport to find the entry.

Use fictional data and a unique password. The demo stores entries in a shared hosting environment. After inactivity, the free backend can take a minute or more to start. Opening the sign-in page starts that process while you fill in the form.

## Screenshots

The examples use fictional account and expense data. Select an image to view it at full size.

| Search and filter expenses | Record a purchase |
| --- | --- |
| [![Expense list with title, category, amount and date filters](screenshots/expenses.png)](screenshots/expenses.png) | [![Expense form with title, amount, date, category and description](screenshots/add-expense.png)](screenshots/add-expense.png) |

<details>
<summary>Categories, sign-in and registration</summary>

![Create, search, sort and manage categories](screenshots/categories.png)

| Sign in | Create an account |
| --- | --- |
| [![SpendWise sign-in page](screenshots/login.png)](screenshots/login.png) | [![Account registration form](screenshots/register.png)](screenshots/register.png) |

</details>

## How it works

| Layer | Implementation | Live hosting |
| --- | --- | --- |
| [Web app](frontend/src) | React 19, TypeScript 6, Vite 8, Tailwind CSS 4 | Vercel |
| [REST API](backend/src/main/java/com/bharath/expensetracker) | Java 25, Spring Boot 4, Spring Security, Spring Data JPA and JDBC | Render · Docker |
| Database | MySQL 8.4 with a certificate-verified connection from the API | Filess.io |

- **Account access.** Spring Security checks BCrypt password hashes at sign-in and validates a signed JWT on protected requests. The API uses the authenticated account to scope database queries.
- **Dashboard.** One API request returns all-time and current-month spending, transaction and category counts, and the five most recent expenses. The [SQL query](backend/src/main/java/com/bharath/expensetracker/service/impl/DashboardServiceImpl.java) calculates totals before joining the recent rows, so the five-item limit never truncates the totals.
- **Expense history.** Combine title search, category, date range and amount limits. Sort the paginated results by date, amount or title. Edit or delete an expense directly from the list.

### Performance

The [dashboard and startup changes](https://github.com/bharathk572/SpendWise/commit/865f10d4e927e161b5d5e0cd37bdb33bfee32456) reduced the number of dashboard requests from two to one and tuned JVM startup for the free Render instance.

| Measurement | Before | After |
| --- | ---: | ---: |
| Dashboard data, median of three loads per version | 1.44 s | 0.65 s |
| Spring Boot startup reported in deployment logs | 137.4 s | 64.9 s |

The dashboard check timed all API calls needed for the overview using the same test account and expense. Startup figures come from one deployment per version. Browser rendering and wake-up after inactivity were outside these measurements.

## Run locally

You’ll need JDK 25, Node.js 24, npm and MySQL 8.4. The repository includes the Maven wrapper.

```bash
git clone https://github.com/bharathk572/SpendWise.git
cd SpendWise
```

1. [Create the local database and configure credentials](docs/local-setup.md#prepare-mysql).
2. In `backend/`, run `./mvnw spring-boot:run` or `.\mvnw.cmd spring-boot:run` in PowerShell.
3. In `frontend/`, copy `.env.example` to `.env`, then run `npm ci` and `npm run dev`.
4. Open [SpendWise locally](http://localhost:5173) or [local Swagger UI](http://localhost:8081/swagger-ui/index.html).

## Developer guides

| Guide | What it covers |
| --- | --- |
| [Local setup](docs/local-setup.md) | Windows and Unix commands, environment variables, tests and troubleshooting |
| [API reference](docs/api.md) | Authentication, request examples, endpoints and filter parameters |
| [Deployment](docs/deployment.md) | Vercel routing, Render configuration, MySQL TLS and release checks |
| [Contributing](CONTRIBUTING.md) | Branches, code checks and pull requests |

[GitHub Actions](.github/workflows/ci.yml) runs frontend linting and a production build alongside backend tests against a temporary MySQL database. The [dashboard integration test](backend/src/test/java/com/bharath/expensetracker/DashboardIntegrationTests.java) covers account isolation, empty results, monthly totals and recent-expense ordering.

---

Built by [Bharath K](https://github.com/bharathk572) · Computer Science and Engineering, SSN College of Engineering
