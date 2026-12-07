import { describe, expect, it } from "vitest";
import {
  INSUREITALL_REFERENCE_ORG_SLUG,
  INTERNAL_REFERENCE_ORG_SLUG,
  isInternalReferenceOrganization,
} from "./enterprisePlan";

describe("first-party enterprise organizations", () => {
  it("recognizes INSUREitALL", () => {
    expect(isInternalReferenceOrganization(INSUREITALL_REFERENCE_ORG_SLUG)).toBe(true);
  });

  it("preserves the Lead Connect Pro reference tenant", () => {
    expect(isInternalReferenceOrganization(INTERNAL_REFERENCE_ORG_SLUG)).toBe(true);
  });

  it("does not grant the internal entitlement to arbitrary or empty slugs", () => {
    expect(isInternalReferenceOrganization("external-customer")).toBe(false);
    expect(isInternalReferenceOrganization("Insureitall")).toBe(false);
    expect(isInternalReferenceOrganization(undefined)).toBe(false);
    expect(isInternalReferenceOrganization(null)).toBe(false);
  });
});
