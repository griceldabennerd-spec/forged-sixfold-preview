import { describe, expect, it } from "vitest";

import { earlyAccessSchema, toLeadPayload } from "@/lib/early-access";

const valid = { firstName: "Sam", email: "sam@example.com", preferredFlavour: "" };

describe("early-access signup rules", () => {
  it("requires a first name", () => {
    expect(earlyAccessSchema.safeParse({ ...valid, firstName: "   " }).success).toBe(false);
  });

  it("requires a valid email address", () => {
    expect(earlyAccessSchema.safeParse({ ...valid, email: "" }).success).toBe(false);
    expect(earlyAccessSchema.safeParse({ ...valid, email: "sam@" }).success).toBe(false);
    expect(earlyAccessSchema.safeParse(valid).success).toBe(true);
  });

  it("keeps the flavour optional but only accepts the listed choices", () => {
    expect(earlyAccessSchema.safeParse({ ...valid, preferredFlavour: "Peach Mango" }).success).toBe(true);
    expect(
      earlyAccessSchema.safeParse({ ...valid, preferredFlavour: "I haven't decided yet" }).success,
    ).toBe(true);
    expect(earlyAccessSchema.safeParse({ ...valid, preferredFlavour: "Cola" }).success).toBe(false);
  });

  it("sends the flavour, consent and submission time with each lead", () => {
    const now = new Date("2026-12-20T17:00:00.000Z");
    const payload = toLeadPayload({ ...valid, preferredFlavour: "Blue Raspberry" }, now);
    expect(payload).toMatchObject({
      first_name: "Sam",
      email: "sam@example.com",
      preferred_flavour: "Blue Raspberry",
      marketing_consent: true,
      created_at: "2026-12-20T17:00:00.000Z",
    });
  });
});
