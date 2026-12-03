# AlignGrad

AlignGrad is a hiring platform with two separate applications, each made of its own frontend and backend:

- **Main website** (`main_website/`): candidates, recruiters, jobs, gigs, community, courses, skill tests and payments.
- **Admin portal** (`admin_ws/`): the admin console for recruiter approvals, jobs, candidates, courses, pricing, support and analytics.

The two apps share one PostgreSQL database and one S3 bucket. They never import each other's code.

| App | Folder | Stack | Local port |
|---|---|---|---|
| Main backend (API) | `main_website/backend` | Node.js, Express, Prisma, PostgreSQL (CommonJS) | 5001 |
| Main frontend | `main_website/frontend` | React 19, Vite, Tailwind CSS v4 (JavaScript) | 5173 |
| Admin backend (API) | `admin_ws/backend` | Node.js, Express, `pg` (raw SQL, CommonJS) | 5002 |
| Admin frontend | `admin_ws/frontend` | React 19, Vite, Tailwind CSS v4 (JavaScript) | 5174 |

---

## Project files

```
.
├── main_website/
│   ├── backend/          Main API
│   └── frontend/         Main website (candidate, recruiter and landing pages)
├── admin_ws/
│   ├── backend/          Admin API
│   ├── frontend/         Admin portal
│   └── package.json      Runs both admin apps together
├── all_mds/              Project notes (index, issue audit, system design)
├── .gitignore
└── runcomment.txt        Production database commands (migrate, seed the question bank)
```

There is no `package.json` at the repository root. Each of the four apps has its own `package.json` and `node_modules`.

### `main_website/backend`

| Path | What it is |
|---|---|
| `src/index.js` | Server entry point: Express app, Socket.IO (gig chat), background job timers |
| `src/routes/index.js` | Mounts every module's routes (at `/api` and `/`) |
| `src/modules/auth/` | Sign-up, sign-in, Google sign-in, password reset |
| `src/modules/students/` | Candidate profile, job list, applying, skill tests, intro video, public profile, badges |
| `src/modules/recruiters/` | Company profile and verification, jobs, candidate search, hiring rounds, profile allowance, candidate export |
| `src/modules/jobs/` | Job lifecycle (expiry, archiving), "Is this job still open?" confirmation |
| `src/modules/applications/` | Placeholder only (application logic is in `students` and `recruiters`) |
| `src/modules/gigs/` | Freelance gigs: apply, hire, chat, submissions, reviews |
| `src/modules/community/` | Communities, feed, posts, comments, reactions, bookmarks, invites |
| `src/modules/courses/` | Courses, progress, CloudFront-signed lesson video |
| `src/modules/payments/` | Razorpay orders and verification, packages, coupons |
| `src/modules/support/` | Help and support tickets |
| `src/modules/uploads/` | File uploads to S3 (server-checked uploads and direct video uploads) |
| `src/modules/skills/` | Skill registry, skill matching, recommendations |
| `src/modules/assessments/` | Skill registry cache used at boot and for matching |
| `src/services/questionBank/` | The live question bank: question selection and test scoring |
| `src/infrastructure/` | Database (Prisma client and the test-only in-memory store), S3 storage, email (SMTP), Redis, logging |
| `src/middleware/` | Auth (JWT), request validation, rate limits, error handler |
| `src/config/` | Environment settings, database URL builder, CORS, upload limits, rate limits |
| `src/shared/` | Cache, HTTP error helpers, small utilities |
| `src/cli/` | Question bank command-line tool (`npm run bank`) |
| `src/controllers/`, `src/validators/`, `src/routes/api.js`, `src/constants/`, `src/utils/` | Short re-export files kept for older imports |
| `prisma/schema.prisma` | Database schema (all tables) |
| `prisma/migrations/` | Database migrations, applied in date order |
| `scripts/db/` | `migrateAll.js` (apply migrations) and `prisma.js` (run the Prisma CLI with the `.env` database settings) |
| `scripts/seedQuestionBank.js` | Loads the question bank into the database |
| `scripts/verifyQuestionBank.js` | Integrity report on the question bank |
| `scripts/loadTestQuestionBank.js` | Question bank load test on the in-memory store |
| `scripts/migrate/importMongoExport.js` | One-off import of the old MongoDB export |
| `scripts/output/` | The pre-generated question bank, its source files and the skill roadmaps (JSON) |
| `scripts/clearGigs.js`, `scripts/clearGigData.js` | Delete gig data (no safety check: do not run against a real database) |
| `tests/` | Backend tests (`node:test`), grouped by area |
| `loadtest/` | k6 load test for the API (read-only) and its instructions |
| `nodemon.json` | Development auto-restart settings |

### `main_website/frontend`

| Path | What it is |
|---|---|
| `index.html`, `src/main.jsx` | Page shell and React entry point |
| `src/app/App.jsx` | Sign-in state, page routing and the candidate/recruiter layouts |
| `src/app/tabRoutes.js` | The address of every signed-in page (`/jobs`, `/profile`, `/billing`, …) |
| `src/app/lazyPage.js` | Loads pages on demand |
| `src/features/Auth/` | Sign-up, sign-in, password reset |
| `src/features/Student/` | Candidate pages: home, profile, jobs, applications, gigs, skill tests, learning, referrals |
| `src/features/Recruiter/` | Recruiter pages: dashboard, company profile, job posting, jobs and applications, candidates, gigs, billing |
| `src/features/Gigs/` | Gig pages |
| `src/features/Community/` | Community pages |
| `src/features/Support/` | Help and support |
| `src/features/CommonLanding/`, `src/features/RecruiterLanding/` | Public landing pages |
| `src/features/legal/` | Terms and privacy pages |
| `src/components/` | Shared components (`ui/` building blocks, landing parts, payment modal, resume PDF layout, profile badges) |
| `src/services/` | API client, uploads, payments, resume PDF, realtime chat |
| `src/constants/` | Skill lists, industries, states, screening questions |
| `src/utils/` | Formatting and helper functions |
| `src/styles/index.css` | Design tokens and global styles |
| `public/` | Static files served as they are |
| `vite.config.js`, `eslint.config.js`, `postcss.config.js`, `tailwind.config.js` | Build and lint settings |

### `admin_ws/backend`

| Path | What it is |
|---|---|
| `server.js`, `app.js` | Server entry point and Express app |
| `src/modules/auth/` | Admin sign-in (credentials from `.env`) |
| `src/modules/dashboard/` | Dashboard numbers |
| `src/modules/recruiters/` | Companies and recruiter approval (with decision emails) |
| `src/modules/students/` | Candidates |
| `src/modules/jobs/` | Jobs |
| `src/modules/courses/` | Course management |
| `src/modules/pricing/` | Packages and coupons |
| `src/modules/support/` | Answering support tickets |
| `src/modules/storage/` | S3 storage overview |
| `src/modules/analytics/` | Analytics |
| `src/config/` | Environment settings, database pool, database URL builder, mailer, S3, Redis, rate limits |
| `src/middleware/` | Auth, validation, rate limits, error handler |
| `src/utils/` | Small helpers |

### `admin_ws/frontend`

| Path | What it is |
|---|---|
| `src/main.jsx`, `src/app/` | Entry point, app shell, sidebar, navigation, admin sign-in state |
| `src/features/` | One folder per screen: dashboard, companies, candidates, jobs, courses, pricing, support, storage, analytics, auth |
| `src/components/ui/`, `src/components/charts/` | Shared UI parts and charts |
| `src/api/adminApi.js` | Calls to the admin API |
| `src/hooks/` | Data loading and auto-refresh hooks |
| `src/utils/` | Helper functions, with their unit tests (`*.test.js`) |
| `src/styles/admin.css` | Design tokens and global styles |

`admin_ws/docker-compose.yml` is from the old MongoDB setup and is not used.

### Environment files

Each app reads its own `.env` file. These files hold keys and passwords, so they are not in git. Ask a team member for them.

| File | Read by |
|---|---|
| `main_website/backend/.env` | Main API (database, JWT secret, S3, CloudFront, SMTP, Razorpay, Google sign-in, optional Redis) |
| `main_website/frontend/.env` | Main website build (`VITE_API_BASE_URL`, `VITE_GOOGLE_CLIENT_ID`, site URLs) |
| `admin_ws/backend/.env` | Admin API (database, admin sign-in, JWT secret, S3, SMTP) |
| `admin_ws/frontend/.env` | Admin portal build (`VITE_ADMIN_API_BASE_URL`) |
| `.env.prod` (in each of the four folders) | Production settings, also not in git |

The database is set in each backend's `.env` as `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` and `DB_SCHEMA`. A `DATABASE_URL` set in the shell overrides them.

> Every command below that starts a backend, runs migrations, seeds data or runs database tests uses the database named in that backend's `.env`. Check which database it points to before running anything.

---

## Run commands

### Prerequisites

- Node.js 22 or newer, with npm
- Access to a PostgreSQL database (the schema is created by the migrations)

### Install dependencies

```bash
cd main_website/backend && npm install
cd main_website/frontend && npm install
cd admin_ws && npm run install-all      # installs admin_ws/frontend and admin_ws/backend
```

### Main backend (`main_website/backend`)

Run these from inside `main_website/backend`, because the `.env` file is read from the current folder.

```bash
npm run dev            # start with auto-restart (nodemon), http://localhost:5001
npm start              # start without auto-restart
npm test               # run all backend tests
```

After `npx prisma generate` or a `.env` change, restart the server (type `rs` in the nodemon terminal).

### Main frontend (`main_website/frontend`)

```bash
npm run dev              # development server, http://localhost:5173
npm run build            # production build into dist/
npx vite build --mode prod   # production build using .env.prod
npm run preview          # serve the dist/ build locally
npm run lint             # ESLint
```

### Admin portal (`admin_ws`)

```bash
npm run dev            # admin frontend and backend together
npm run backend        # admin backend only, http://localhost:5002
npm run frontend       # admin frontend only, http://localhost:5174
npm test --prefix backend    # admin backend unit tests (no database needed)
npm test --prefix frontend   # admin frontend unit tests
```

Inside `admin_ws/backend`: `npm start` starts the admin API without auto-restart.
Inside `admin_ws/frontend`: `npm run build` builds the portal into `dist/` (`npx vite build --mode prod` uses `.env.prod`), and `npm run preview` serves that build on port 5174.

### Database (run in `main_website/backend`)

```bash
npm run db:migrate                     # apply all migrations (prisma migrate deploy)
npm run db:migrate -- --server-only    # only the database built from the DB_* keys
npm run db:migrate -- --local-only     # only LOCAL_DATABASE_URL
npm run prisma -- migrate status       # which migrations are applied
npm run prisma -- <any prisma command> # Prisma CLI with the .env database settings
npx prisma generate                    # regenerate the Prisma client after a schema change
```

To change the schema: edit `prisma/schema.prisma`, run `npm run prisma -- migrate dev --create-only`, review the new file in `prisma/migrations/`, then run `npm run db:migrate`. Do not use `prisma db push` on a shared database.

### Question bank (run in `main_website/backend`)

Commands that write are dry runs unless you add `--commit`.

```bash
npm run bank:seed                      # check every question, write nothing
npm run bank:seed -- --commit          # load the questions into the database
npm run bank:verify                    # integrity report
npm run bank -- seed-skills [--commit]        # skill registry
npm run bank -- normalize-skills [--commit]   # rename stored skills to their canonical names
npm run bank -- health-review [--commit]      # flag weak questions for review
npm run bank:loadtest                  # load test on the in-memory store
```

### Other scripts (run in `main_website/backend`)

```bash
npm run db:import-mongo-export -- --verify   # compare the old MongoDB export with the database
npm run db:import-mongo-export -- --commit   # import it (keeps the original ids)
```

### Tests

```bash
cd main_website/backend && npm test          # backend tests
cd admin_ws && npm test --prefix backend     # admin backend tests
cd admin_ws && npm test --prefix frontend    # admin frontend tests
```

Most backend tests run on an in-memory store. These backend test files use the real database from `.env`: `tests/questionBank/assessmentRepository.test.js`, `tests/questionBank/questionRepository.test.js`, `tests/questionBank/maintenance.test.js` and `tests/skills/projectRelevance.test.js`. Run `npm test` only when `.env` points at a test database.

The main frontend has no test suite.

### Load test

See `main_website/backend/loadtest/README.md`. Example:

```bash
cd main_website/backend
k6 run -e BASE_URL=http://localhost:5001 -e JOB_ID=<job id> \
       -e CANDIDATE_TOKEN=<jwt> -e RECRUITER_TOKEN=<jwt> \
       -e VUS=50 -e HOLD=3m loadtest/k6-api.js
```
