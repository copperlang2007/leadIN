# INSUREitALL leadIN execution ledger

**Updated:** 2026-12-04  
**Repository checkpoint:** main `529dece76049635a2115a44555edea362a6c44f5`  
**Working branch:** `fix/insureitall-leadin-dependency-repair`  
**Pull request:** [#167](https://github.com/copperlang2007/leadIN/pull/167), draft; not merged.

## Recovered checkpoint

- The prior temporary checkout passed TypeScript, lint, production build, and predeploy checks.
- Recovered baseline test run: 980 passed, 77 skipped; PostgreSQL integration tests were skipped.
- The dependency repair aligns `vitest` and `@vitest/coverage-v8` at `4.1.7` with a matching lockfile, resolving the install conflict that blocked the original Vercel build.

## New implementation and verification

- Added a Vercel Node Function catch-all and explicit nested functions for `/api/sms/send` and `/api/dialer/call`.
- Added a separate ESM server bundle for Vercel while retaining the CommonJS bundle for the persistent server.
- Serverless route registration skips WebSockets and scheduled jobs. Call and SMS send routes fail closed with HTTP 503.
- Vercel preview build for commit `84768702942366147f1875d170577cf3b5d7afb5` completed successfully. Its TypeScript check reported no generated-bundle import errors after switching those imports to dynamic module variables.
- Preview probes to both nested endpoints returned JSON HTTP 503 with `Consumer contact is disabled in this runtime`. An unknown API path returned Express HTTP 404. These verify function routing and fail-closed contact behavior only.
- Branch-scoped preview variables use dummy auth/payment credentials and a loopback database URL. Production database and live payment credentials are not used by preview.
- Latest full local test run: 979 passed, 77 skipped, 1 failed. The failure is `server/storage.routing.test.ts` timing out while acquiring a PostgreSQL advisory lock; no local PostgreSQL server is installed or running.
- Local `npm run check`, `npm run lint`, and `npm run build` passed on the temporary checkout before the two simple Vercel route wrappers were added. Vercel's build TypeScript phase and production build passed afterward.
- GitHub Actions still exits before returning job steps or downloadable logs; its cause is unverified.

## Production and integration blockers

- Production Vercel remains unchanged and was previously ERROR from the main-branch Vitest/coverage peer conflict. The preview is not a production deployment.
- The HIPAA-enabled `leadin-prod` Neon project has an archived default branch (38,649,856 bytes) and suspended idle endpoint. No SQL was run and no production records were read. Waking compute may incur paid usage on the existing Scale plan; database access is paused pending cost authorization.
- No permanent free Enterprise entitlement for the verified INSUREitALL tenant and founder has been established. Existing reference entitlement code is scoped to `lead-connect-pro`.
- The repository has no GoHighLevel/LeadConnector adapter or connection settings. Existing generic CRM support does not establish GHL connectivity.
- Lead recovery, persisted outcomes, attribution, ROI proof, and end-to-end delivery remain unverified.
- No consumer-facing call, SMS, or email action is authorized. Preview call/SMS routes explicitly return 503.

## Acceptance criteria still open

1. Restore database availability after approval for paid compute; verify schema, migrations, tenant isolation, and production connectivity.
2. Implement and regression-test permanent free Enterprise access for the verified INSUREitALL tenant and founder; verify external customers still require Stripe billing.
3. Implement and test lead recovery with persisted outcomes and attribution, then connect GoHighLevel using authorized credentials and synthetic/non-consumer test data.
4. Complete security, live integration, and end-to-end gates; deploy only after they pass; independently verify production acceptance criteria.

Keep PR #167 draft and production unchanged until those gates are complete.
