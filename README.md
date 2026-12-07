# SpendSmart

SpendSmart is a personal finance workspace for people who want a simpler way to understand where their money goes. It helps users record income and expenses, organize activity by category, set monthly spending limits, and review how their plan compares with actual spending.

## Intended users and value

SpendSmart is designed for everyday earners, students, and households who want a practical monthly view of their finances without needing a complex accounting system. Its core value is a clear routine: record transactions, set category limits, and review the month.

## Team members

- Herwin Vincent Gaela

## Features

- Email/password sign-up and login using Auth.js v5 Credentials.
- Protected dashboard, transactions, budgets, and profile workspace.
- User-owned transaction Create, Read, Update, and Delete.
- User-owned monthly budget Create, Read, Update, and Delete.
- Monthly dashboard selector with income, expenses, net balance, recent activity, and budget progress.
- Search and type filtering for transactions.
- Profile name update.
- Field validation, loading states, empty states, and accessible feedback.

## Technology

- Next.js App Router and React
- TypeScript
- Tailwind CSS
- Auth.js v5 Credentials with JWT sessions
- Neon PostgreSQL using `@neondatabase/serverless`
- Vercel deployment

## Local setup

1. Install Node.js 20 or newer.
2. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/ghrwn/spendsmart.git
   cd spendsmart
   npm install
   ```

3. Create a Neon PostgreSQL database and copy its connection string.
4. Copy `.env.example` to `.env.local` and set:

   ```env
   DATABASE_URL=your_neon_connection_string
   AUTH_SECRET=your_random_auth_secret
   AUTH_TRUST_HOST=true
   ```

   Generate an Auth.js secret with `npx auth secret`. Never commit `.env.local`.

5. Apply the database schema with `npm run db:setup`. The script reads `DATABASE_URL` from `.env.local` or the Vercel environment and applies `db/schema.sql`.
6. Start the app:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000, create an account, and sign in.

## Deployment

Connect `ghrwn/spendsmart` to Vercel. From the repository folder, link the Vercel project and provision the Neon Marketplace resource on the free tier:

```bash
vercel login
vercel link --project spendsmart --scope pack-go
vercel integration add neon --name spendsmart-db --meta region=sin1 --billing-plan free
```

The integration connects Neon to the linked SpendSmart Vercel project and adds the database connection environment variables. Ensure `DATABASE_URL`, `AUTH_SECRET`, and `AUTH_TRUST_HOST=true` are present for Development, Preview, and Production. For local setup, pull the linked environment with `vercel env pull .env.local`. After the database is connected, apply the schema with `npm run db:setup`. Preview deployments are created for feature branches; merge reviewed work to `main` for production. The current production application is available at https://spendsmart-pack-go.vercel.app.

## Grader access

SpendSmart uses Auth.js v5 Credentials with email and password. No shared test account is required because public registration is available:

1. Open the production application URL provided with the Canvas submission.
2. Select **Create free account**, register with an email address, and sign in.
3. Add or edit transactions from **Transactions**.
4. Create a monthly category limit from **Budgets** and check the spending and remaining amounts.
5. Review the monthly totals on **Dashboard** and update the display name from **Profile**.

## Route map

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Product overview and entry point |
| `/register` | Public | Create an account |
| `/login` | Public | Authenticate with email/password |
| `/dashboard` | Signed in | Monthly summary, activity, and budget progress |
| `/transactions` | Signed in | Transaction CRUD, search, and filtering |
| `/budgets` | Signed in | Monthly category budget CRUD |
| `/profile` | Signed in | View and update account name |

## API documentation

All private endpoints require a valid Auth.js session. Each query scopes records by the authenticated user ID.

| Method | Endpoint | Operation |
|---|---|---|
| POST | `/api/register` | Create a user account |
| GET, POST | `/api/transactions` | List and create transactions; optional `?month=YYYY-MM` |
| PUT, DELETE | `/api/transactions/:id` | Update or delete an owned transaction |
| GET, POST | `/api/budgets` | List and create budgets; optional `?month=YYYY-MM` |
| PUT, DELETE | `/api/budgets/:id` | Update or delete an owned budget |
| GET, PUT | `/api/profile` | Read and update the signed-in profile |
| GET | `/api/health` | Check database connectivity |

Amounts are represented in minor currency units (centavos) as integers. The API validates request bodies with Zod and returns appropriate 400, 401, 404, 409, or 500 responses.

## Data model

- `users`: email identity, display name, password hash, timestamps.
- `transactions`: user owner, description, positive amount in centavos, income/expense type, category, date.
- `budgets`: user owner, category, month, positive limit in centavos. One budget per user/category/month.

See `db/schema.sql` for the complete PostgreSQL schema and indexes. The schema has been applied to the project's connected Neon database. A fresh environment must run `npm run db:setup` after setting `DATABASE_URL`.

## Quality checks

The following checks have passed on the feature branch:

- `npm ci` completed with zero reported vulnerabilities.
- `npm run db:setup` applied the schema successfully.
- `/api/health` returned `status: ok` and `database: connected`.
- `npm run lint` passed.
- `npm run build` passed.
- Registration, login, sign-out, and protected-route redirect were verified.
- Transaction create, read, update, and delete were verified against Neon.
- Budget create, read, update, and delete were verified; spending and remaining totals recalculated from transactions.
- Profile load and update were verified locally and on the hosted preview.

Mobile Lighthouse results from the hosted preview only (these must not be reported as production results):

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Public landing page | 99 | 100 | 100 | 60 |
| Protected dashboard | 96 | 100 | 100 | 60 |

The preview's SEO audit reports `X-Robots-Tag: noindex`, which is expected for a preview deployment. These are preview measurements and must not be presented as production Lighthouse results. After the color adjustments, Chrome DevTools CSS Overview was rechecked on the landing page, Dashboard, Transactions, Budgets, and Profile, with no remaining Contrast issues reported.

Production mobile Lighthouse results for the public landing page at https://spendsmart-pack-go.vercel.app:

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Production landing page | 99 | 100 | 100 | 60 |

Accessibility and Best Practices were the strongest categories at 100 each; SEO was the weakest at 60, while Performance scored 99.

## Known issues and opportunities

- Automated integration tests for authentication and user-ownership boundaries have not yet been added.
- The production release is live at https://spendsmart-pack-go.vercel.app. Production smoke checks confirmed the homepage, registration, and login pages load; `/api/health` reports `status: ok` and `database: connected`; signed-out users see the sign-in screen on protected pages; and private transaction/budget APIs return 401 without a session.
- The production mobile Lighthouse audit is recorded above. SEO scored 60 and should be investigated as a possible improvement; the available screenshot showed category scores but not the individual failed SEO audits.
- Add CSV export, recurring transactions, and more detailed spending trends as future enhancements.
