/** Enterprise commercial plan + first-party reference entitlements. */

export const ENTERPRISE_PLAN = {
  id: "enterprise",
  name: "Enterprise",
  monthlyPriceCents: Number(process.env.ENTERPRISE_MONTHLY_PRICE_CENTS || 250000),
  stripePriceId: process.env.STRIPE_PRICE_ENTERPRISE || "",
  features: [
    "Unlimited agents",
    "Lead Recovery Engine",
    "Canonical lead intelligence",
    "Autonomous follow-up workflows",
    "Advanced analytics and ROI reporting",
    "Priority support",
    "Custom integrations",
    "Enterprise onboarding",
  ],
} as const;

/**
 * These first-party tenants are provisioned explicitly by the operator-only
 * script. This is not a public coupon or a client-controlled billing flag.
 */
export const INTERNAL_REFERENCE_ORG_SLUG = "lead-connect-pro";
export const INSUREITALL_REFERENCE_ORG_SLUG = "insureitall";
export const INTERNAL_REFERENCE_ORG_SLUGS = [
  INTERNAL_REFERENCE_ORG_SLUG,
  INSUREITALL_REFERENCE_ORG_SLUG,
] as const;

const internalReferenceOrgSlugs: ReadonlySet<string> = new Set(INTERNAL_REFERENCE_ORG_SLUGS);

export function isInternalReferenceOrganization(slug: string | null | undefined): boolean {
  return slug != null && internalReferenceOrgSlugs.has(slug);
}

export function getEnterpriseStripePriceId(): string | undefined {
  return ENTERPRISE_PLAN.stripePriceId || undefined;
}
