# Load test

`k6-api.js` puts read-only load on the busiest endpoints: health check, the shared job page,
a candidate's job list and the recruiter's candidate count. It never writes data.

**Only run it against a staging copy.** Never production (`backend.aligngrad.com`) and never
the shared dev database: the script refuses the known production and dev hosts, but check
`BASE_URL` yourself.

## Setup

1. Install k6: `brew install k6` (Mac) or see https://k6.io/docs/get-started/installation/.
2. Start the API against a copy of the data, for example the local database
   (`DB_TARGET=local`). Use the same settings you plan for production
   (`DB_CONNECTION_LIMIT`, `REDIS_URL`, the number of server processes).
3. Get the inputs:
   - `JOB_ID`: an open job's id.
   - `CANDIDATE_TOKEN` / `RECRUITER_TOKEN`: sign in as a test candidate / approved test recruiter
     and copy the token from the browser's localStorage.
     A load test with real accounts' tokens counts against their rate limits.

## Run

```bash
k6 run -e BASE_URL=http://localhost:5001 -e JOB_ID=<id> \
       -e CANDIDATE_TOKEN=<jwt> -e RECRUITER_TOKEN=<jwt> \
       -e VUS=50 -e HOLD=3m loadtest/k6-api.js
```

Raise `VUS` step by step (50, 100, 200…) until a threshold fails; that's the current limit.

## Reading the result

- `http_req_failed` must stay under 0.5% and `http_req_duration{kind:read}` p(95) under 300 ms
  (targets from `all_mds/systemdesign.md` §4.8); k6 marks a failed threshold with ✗.
- 429 responses mean the rate limit was reached (all virtual users share one address and, per
  scenario, one account). Raise `RATE_LIMIT_RELAXED_MAX_REQUESTS` on the staging server, not in
  production, if you want to measure past that.
- Watch the server too: CPU and memory per process, and database connections
  (`SELECT count(*) FROM pg_stat_activity;`) against `max_connections`.
