# INSUREitALL leadIN execution ledger

**Updated:** 2026-12-04  
**Repository checkpoint:** main `529dece76049635a2115a44555edea362a6c44f5`  
**Working branch:** `fix/insureitall-leadin-dependency-repair`  
**Pull request:** [#167](https://github.com/copperlang2007/leadIN/pull/167), draft; not merged.

## Recovered checkpoint

- Temporary checkout passed TypeScript, lint, production build, and predeploy checks.
- Recovered test run: 980 passed, 77 skipped; PostgreSQL integration tests were skipped.
- The dependency repair pins `vitest` and `@vitest/coverage-v8` to `4.1.7` with a matching lockfile, resolving the main-branch npm peer conflict that blocked Vercel production builds.

## New implementation and verification

- Added a Vercel Node Function catch-all that loads the Express application after its asynchronous startup is ready.
- Serverless route registration skips WebSockets and scheduled jobs, which require a persistent process. Serverless call and SMS send endpoints return 503.
- Added a separate ESM server bundle for Vercel while retaining the existing CommonJS bundle for the long-running server. This avoids Node ESM loading failures for the `jose` dependency.
- Local `npm run check`, `npm run lint`, and `npm run build` passed on the temporary checkout with the new runtime.
- Latest full local test run: 979 passed, 77 skipped, 1 failed. The failure is `server/storage.routing.test.ts` timing out while acquiring a PostgreSQL advisory lock because no local PostgreSQL server is installed or running. The CI workflow is the path to repeat this with its Postgres service.
- Vercel preview builds completed READY. Runtime probing first found ESM import failures, which led to the separate ESM bundle. The latest probe then returned 503 because the preview lacked seven production-required variables.
- Added branch-scoped preview-only dummy credentials and a loopback-only database URL so the production database and live payment credentials are not used by preview. A new preview deployment and runtime probe are pending.

## Production and integration blockers

- Main production Vercel deployment remains ERROR from the original Vitest 5.0.2 / coverage 4.1.7 peer conflict. The branch preview is not a production deployment.
- The current branch CI run exits within seconds, with no job steps returned and its log download unavailable. Its cause is unverified.
- The `leadin-prod` Neon project is HIPAA-enabled with an archived default branch of 38,649,856 bytes and a suspended, idle endpoint. No SQL was run and no production records were read. Starting compute may incur paid usage on the existing Scale plan; production DB wake-up is held for cost authorization.
- Existing reference entitlement code is scoped to `lead-connect-pro`; no permanent free Enterprise entitlement for INSUREitALL and the founder has been verified.
- The repository has no GoHighLevel/LeadConnector adapter or connection settings. Existing CRM support does not prove GHL connectivity.
- Lead recovery workflow, persisted outcomes, attribution, and ROI proof remain unverified.
- No consumer-facing call, SMS, or email action is authorized for this implementation. Serverless call/SMS sends are explicitly disabled.

## Acceptance criteria still open

1. Verify the isolated Vercel API function and contact-action block in preview using only non-production paths.
2. Restore database availability after approval for paid compute, then verify schema, migrations, tenant isolation, and production connectivity.
3. Implement and regression-test permanent free Enterprise access for the verified INSUREitALL tenant and founder; verify external customers still need Stripe billing.
4. Implement and test lead recovery with persisted outcomes and attribution, then connect GoHighLevel using authorized credentials and non-consumer test data.
5. Complete security, live integration, and end-to-end gates; deploy only after they pass; independently verify every production acceptance criterion.

Keep PR #167 draft and keep production deployment unchanged until those gates are complete.
