[SpendWise](../README.md) / Local setup

# Run SpendWise locally

Use **JDK 25**, **Node.js 24**, npm and **MySQL 8.4**. Run the commands from the cloned repository root unless a step specifies another directory. The frontend and API run in separate terminals.

## Prepare MySQL

Start MySQL, then use a local administrator session to create an empty database and an application account. Replace the example password in both places before you run anything.

```sql
CREATE DATABASE expense_tracker CHARACTER SET utf8mb4;
CREATE USER 'spendwise'@'localhost' IDENTIFIED BY 'replace-with-a-local-password';
GRANT ALL PRIVILEGES ON expense_tracker.* TO 'spendwise'@'localhost';
```

If you already have a database, use its existing account or create a separate development schema. Hibernate creates or updates tables at startup. It does not create the database itself.

Create `backend/application.properties` with your local values. This file is ignored by Git and excluded from the Docker build. Leave [the tracked defaults](../backend/src/main/resources/application.properties) unchanged.

```properties
spring.datasource.username=spendwise
spring.datasource.password=replace-with-a-local-password
```

The default URL is `jdbc:mysql://localhost:3306/expense_tracker`. To change the host, port or schema, set `spring.datasource.url` in the local file. Start Maven from the `backend` directory so Spring finds it.

## Start the API

**PowerShell**

```powershell
Set-Location backend
.\mvnw.cmd --version
.\mvnw.cmd spring-boot:run
```

**macOS or Linux**

```bash
cd backend
./mvnw --version
./mvnw spring-boot:run
```

Check that the wrapper reports Java 25. The first run downloads Maven and the project dependencies. When startup finishes, open [Swagger UI](http://localhost:8081/swagger-ui/index.html).

## Start the web app

Use a second terminal at the repository root. Skip the copy command if you have already configured `frontend/.env`.

**PowerShell**

```powershell
Set-Location frontend
Copy-Item .env.example .env
npm.cmd ci
npm.cmd run dev
```

**macOS or Linux**

```bash
cd frontend
cp .env.example .env
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). Create an account and a category before adding the first expense.

## Configuration

| Variable | Used by | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | Vite | Public API origin. The [example](../frontend/.env.example) uses `http://localhost:8081`. Restart Vite after changing it. |
| `PORT` | Spring Boot | HTTP port, default `8081`. |
| `SPRING_DATASOURCE_URL` | Spring Boot | MySQL JDBC URL. |
| `SPRING_DATASOURCE_USERNAME` | Spring Boot | Database account name. |
| `SPRING_DATASOURCE_PASSWORD` | Spring Boot | Database account password. |
| `JWT_SECRET` | Spring Boot | Private signing key. Use a randomly generated value of at least 32 bytes. Without one, local sessions expire on restart. |

Spring accepts database environment variables instead of the local properties file. The frontend reads only the public API origin. Never store a signing key or database credentials in a `VITE_` variable.

## Run the checks

Use an isolated development database for the backend tests. The application updates the schema at startup. The dashboard test rolls back its fixtures.

| Directory | Check | Command |
| --- | --- | --- |
| `backend/` | Compile, test and package | `./mvnw verify` or `.\mvnw.cmd verify` |
| `frontend/` | Lint | `npm run lint` |
| `frontend/` | Type-check and build | `npm run build` |

## Troubleshooting

- **Java release 25 unsupported** — Set `JAVA_HOME` to the JDK 25 installation and check the wrapper version in the same terminal.
- **Hibernate cannot determine the dialect** — Look for the earlier JDBC error. Confirm MySQL is running, the schema exists and the application account can connect.
- **Browser blocks API calls** — Use `http://localhost:5173` exactly. The [CORS configuration](../backend/src/main/java/com/bharath/expensetracker/config/SecurityConfig.java) matches origins including the port.
- **Sign-in stops working after an API restart** — Sign in again. Set a stable private `JWT_SECRET` to retain sessions across restarts.
