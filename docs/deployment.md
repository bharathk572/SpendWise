[SpendWise](../README.md) / Deployment

# Deployment guide

The browser loads the React build from Vercel and makes HTTPS requests to the Render API. Only the API connects to MySQL. The database is hosted on Filess.io.

```mermaid
flowchart LR
    V[Vercel] -->|Static files| B[Browser]
    B -->|HTTPS and JSON| R[Render · Spring Boot]
    R -->|JDBC over TLS| M[(Filess.io · MySQL 8.4)]
```

## 1. Prepare MySQL

Create a MySQL 8.4 database with remote access. Keep the host, port, schema name, username and password in the hosting provider's private settings. Verify that the server certificate is trusted and matches the database hostname.

Use an empty database for a fresh installation. Hibernate runs schema updates on startup. It cannot recover data from a previous host. To move existing records, take a backup, restore it to the destination and verify row counts before switching traffic.

## 2. Configure Render

Use the `backend` directory as the Docker build context with its [Dockerfile](../backend/Dockerfile). The build uses JDK 25 and the Maven wrapper. The runtime image starts the packaged JAR and listens on Render's `PORT`.

Configure these variables in the web service's **Environment** settings. Replace the placeholders and keep credentials out of the JDBC URL.

| Name | Value |
| --- | --- |
| `SPRING_DATASOURCE_URL` | `jdbc:mysql://HOST:PORT/DATABASE?sslMode=VERIFY_IDENTITY` |
| `SPRING_DATASOURCE_USERNAME` | MySQL application username |
| `SPRING_DATASOURCE_PASSWORD` | MySQL application password |
| `JWT_SECRET` | Stable, randomly generated secret of at least 32 bytes |

Use a separate signing secret for each environment. Changing it invalidates existing sessions. If certificate verification fails, check the hostname and trusted CA before deploying.

[HikariCP settings](../backend/src/main/resources/application.properties) cap each instance at two connections. During a rolling deployment, the old and new instances can use four connections in total. Allow room for administration when sizing the pool.

## 3. Configure Vercel

| Setting | Value |
| --- | --- |
| Root directory | `frontend` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| `VITE_API_URL` | Public HTTPS origin of the Render service, without a trailing slash |

Vite embeds the API origin at build time. Rebuild the frontend after changing it. Add the exact frontend origin to [SecurityConfig](../backend/src/main/java/com/bharath/expensetracker/config/SecurityConfig.java) when deploying to a different domain. Keep [Vercel rewrites](../frontend/vercel.json) in sync with [React routes](../frontend/src/routes/AppRoutes.tsx) so direct links and refreshes load the app.

## 4. Verify the release

1. Check [CI](https://github.com/bharathk572/SpendWise/actions/workflows/ci.yml) and confirm the expected commit is live on each affected host.
2. Request [GET /ready](https://spendwise-backend-6fq7.onrender.com/ready). HTTP 204 with no body means the API process is responding. This endpoint does not query MySQL.
3. Check that [OpenAPI JSON](https://spendwise-backend-6fq7.onrender.com/v3/api-docs) loads and the [sign-in route](https://spend-wise-sooty-nine.vercel.app/login) survives a browser refresh.
4. In a demo account, create a category and record an expense. Confirm the dashboard total changes, search for the entry, edit it, then remove the test expense and category.

## Startup and recovery

The frontend sends one request to `/ready` when a signed-out visitor loads the app. That gives a sleeping service time to start while the visitor enters their credentials. It does not run a background timer. The JVM flags in the Dockerfile prioritize startup over peak throughput.

If startup fails, inspect the first database error in the runtime logs. Check whether the database is online, whether the JDBC endpoint matches the provider, and whether connections are available. A later Hibernate dialect error can be a consequence of failed connectivity.

Keep independent exports of any data you need to retain. Review the current [Filess MySQL limits](https://filess.io/free-mysql-hosting/) and [Render free service limits](https://render.com/docs/free) before relying on the demo for long-term storage.
