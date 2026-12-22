# INSUREitALL leadIN execution ledger

**Updated:** 2026-12-07  
**Main checkpoint:** PR [#167](https://github.com/copperlang2007/leadIN/pull/167) merged as dc12064b3d533e7b294050ebc824a579f45c696a.  
**Working branch:** fix/insureitall-leadin-dependency-repair; follow-up PR [#171](https://github.com/copperlang2007/leadIN/pull/171) carries the INSUREitALL entitlement changes and remains open as a draft.

## Recovered and merged implementation

- PR #167 repaired the Vitest/coverage dependency conflict and added the Vercel serverless runtime, ESM server bundle, explicit nested call/SMS functions, and execution ledger.
- The production Vercel deployment has not moved to the merged commit. The latest production deployment observed is still ERROR on main commit 529dece76049635a2115a44555edea362a6c44f5.
- Preview build for code commit 84768702942366147f1875d170577cf3b5d7afb5 completed READY. Unknown API path returned Express 404; nested /api/sms/send and /api/dialer/call returned JSON 503 with the serverless consumer-contact guard. No consumer contact was sent.
- Preview uses branch-scoped dummy auth/payment settings and a loopback database URL. It does not use production DB or live payment credentials.

## Neon verification (read-only)

- With approval, started the existing read-write endpoint for project leadin-prod, branch main. The branch became ready and the endpoint was suspended again at 2026-12-07 19:12 UTC to contain compute use.
- No database writes were made. Read-only checks found zero rows in organizations, users, org_members, leads, orders, lead_outcomes, crm_connections, and crm_sync_events.
- No application user matched the configured project-owner email, and there is no INSUREitALL organization row. Therefore the permanent free tenant and founder entitlement are not currently provisioned.
- The relevant application tables and billing columns exist. A search of information_schema.tables found no migration-named table; this does not by itself establish schema drift or prove how the schema was applied.
- The CRM table has access-token and refresh-token text columns without database-level encryption. Do not store GHL credentials there until an at-rest protection design is implemented and tested.

## New first-party entitlement code on the follow-up branch

- Added the fixed insureitall slug to the first-party Enterprise allowlist while retaining lead-connect-pro. Arbitrary customer slugs are excluded.
- Updated the operator-only provisioning script to allow only those two fixed slugs. It requires an existing signed-in owner account, then transactionally assigns active Enterprise, owner membership, and active-org context without a Stripe customer/subscription.
- Updated the provisioning documentation and added server/enterprisePlan.test.ts.
- Standalone Node checks against the entitlement helper passed 3/3. The project Vitest suite was not run for this latest change: Lang1 was offline and no GitHub Actions workflow run exists for the branch commit.
- The latest Vercel check on branch head a03a8be9fbc48dec8dc9a800854e973337a6c30c reports success. This confirms the configured Vercel check, not live application behavior or the project Vitest suite.

## Remaining launch gates

- Run the project Vitest suite and resolve the known server/storage.routing.test.ts PostgreSQL advisory-lock timeout (latest full run: 979 passed, 77 skipped, 1 failed; no local PostgreSQL was installed).
- Create/sign in to the founder’s Neon Auth account through a working production deployment, then run the operator-only provisioning script against the verified owner email. Production runtime readiness and required-variable completeness were not established in this checkpoint; do not treat the prior claim that required production secrets were missing as verified.
- The repository recognizes ghl as a CRM provider, but its adapter is a deterministic test stub. Webhook signatures are still TODO. No authorized GHL API credentials were available, and no usable connected GHL API integration was found in available tools.
- Implement production GHL integration only after token encryption, consent and non-consumer synthetic tests, and secure credential setup are in place.
- Lead recovery, persisted outcomes/attribution, compliance/security, live integration, and end-to-end acceptance are not verified.
- Keep production unchanged until runtime configuration, tests, identity, CRM security, and acceptance gates are verified.

## Status

PR #167 is merged. PR #171 is open as a draft and mergeable, with first-party entitlement changes plus the recovered Neon findings. The latest Vercel status check on its current head succeeded; the full project test suite and production functionality are not verified. Production has not been changed by this checkpoint.

## Latest checkpoint verification (2026-12-07)

- PR #171 is open, draft, and mergeable. Its latest head at the start of this verification was 43527fb85b311cb5e8b72151a360ae11f262e5a7.
- Vercel deployed that branch head to a READY preview. The root returned HTTP 200. GET requests to /api/sms/send and /api/dialer/call returned HTTP 503 with the configured preview consumer-contact guard; no outbound consumer contact occurred.
- GitHub reports no workflow runs for the branch. The standalone entitlement checks were 3/3, but the repository Vitest suite was not run. The Vercel status does not establish production runtime correctness.
- Production configuration was not fully verified. Treat any claim that a required production secret is missing as unverified.
- This checkpoint changed no production data, did not start a production deployment, and left the Neon endpoint suspended.

## Production recheck (2026-12-22)

- The latest production Vercel deployment is READY on main commit 507c84d7cfb65a5ac129433373c035265039076a. The public root returned HTTP 200.
- GET requests to /api/sms/send and /api/dialer/call returned HTTP 503. Vercel runtime logs confirm the serverless app rejects startup because seven required variables are absent: SESSION_SECRET, APP_URL, STRIPE_WEBHOOK_SECRET, CRM_WEBHOOK_SECRET, STRIPE_PRICE_STARTER, STRIPE_PRICE_GROWTH, and STRIPE_PRICE_SCALE.
- The same runtime log warns VITE_STACK_PROJECT_ID and VITE_STACK_PUBLISHABLE_CLIENT_KEY are unset. Neon Auth is therefore off and this deployment cannot authenticate users.
- No production environment values were read or changed. Missing signing secrets, Stripe webhook material, and price IDs must be sourced from their authorized providers. Do not invent or copy dummy preview values.
- The GitHub workflow query for the current main commit returned no workflow runs. Vercel's successful production build confirms install/build/deployment only, not unit, integration, or end-to-end tests.
- Production deployment is live but leadIN APIs and authentication are unavailable. No consumer calls or messages were sent during this recheck.
