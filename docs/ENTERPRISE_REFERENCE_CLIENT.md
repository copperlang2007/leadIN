# First-Party Enterprise Reference Tenants

## Purpose

This operator-run provisioning flow grants permanent Enterprise access to the explicitly designated first-party organizations:

- INSUREitALL uses the slug insureitall.
- The existing Lead Connect Pro reference tenant uses the slug lead-connect-pro.

This is a first-party entitlement, not a public coupon, discount code, or client-controlled billing bypass. The script only accepts those fixed organization slugs.

## Commercial Enterprise Plan

Default list price: **$2,500/month** (ENTERPRISE_MONTHLY_PRICE_CENTS=250000).

Enterprise includes:

- Unlimited agents
- Lead Recovery Engine
- Canonical lead intelligence
- Autonomous follow-up workflows
- Advanced analytics and ROI reporting
- Priority support
- Custom integrations
- Enterprise onboarding

External enterprise customers continue through the standard Stripe checkout and subscription webhook flow.

## Provision INSUREitALL and the founder account

First, the owner must sign in through Neon Auth once so the verified account is upserted into the users table. Then run the operator-only script with the owner's account email in the local environment:

~~~bash
export ENTERPRISE_REFERENCE_OWNER_EMAIL="owner@example.com"
npx tsx scripts/provision-enterprise-reference-client.ts
~~~

The default organization slug is insureitall. The script requires the owner user to exist, creates or updates the organization to active Enterprise, adds the owner membership, and makes it the owner's active organization. It deliberately writes no Stripe customer or subscription ID.

To provision the pre-existing Lead Connect Pro reference tenant instead:

~~~bash
ENTERPRISE_REFERENCE_ORG_SLUG=lead-connect-pro npx tsx scripts/provision-enterprise-reference-client.ts
~~~

The database operations run in one transaction. The script is not exposed as an HTTP endpoint and never accepts a tenant slug from a web request.

## Stripe product

From a trusted machine with STRIPE_SECRET_KEY configured:

~~~bash
ENTERPRISE_MONTHLY_PRICE_CENTS=250000 npx tsx scripts/setup-enterprise-stripe.ts
~~~

The script creates the commercial Stripe product and recurring price. Store the resulting STRIPE_PRICE_ENTERPRISE in deployment secrets; never commit it or the secret key.

## Lead recovery product evidence

Use the internal reference tenant to validate:

1. Lead inventory and ownership
2. Neglected or stale lead detection
3. High-value opportunity ranking
4. Recommended recovery actions
5. Consent-controlled follow-up
6. Persisted outcomes, attribution, and recovered-revenue reporting

An internal entitlement does not establish that these capabilities or live integrations are ready. Verify the service and compliance gates before production use.
