import { z } from "zod";

import { FLAVOUR_OPTIONS } from "./flavours";

/** The owner's Formspree form: every early-access signup is delivered there. */
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mppryprq";

export const earlyAccessSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, { message: "Please enter your first name." })
    .max(80, { message: "First name must be under 80 characters." }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Please enter your email address." })
    .max(255, { message: "Email must be under 255 characters." })
    .email({ message: "Please enter a valid email address." }),
  preferredFlavour: z
    .string()
    .refine((v) => v === "" || FLAVOUR_OPTIONS.includes(v), { message: "Choose a listed flavour." }),
});

export type EarlyAccessInput = z.infer<typeof earlyAccessSchema>;

/** Field names match the lead columns the owner asked for. */
export function toLeadPayload(input: EarlyAccessInput, now: Date = new Date()) {
  return {
    first_name: input.firstName,
    email: input.email.toLowerCase(),
    preferred_flavour: input.preferredFlavour || "Not specified",
    marketing_consent: true,
    created_at: now.toISOString(),
    _subject: "New FORGED early-access signup",
  };
}

/** Sends one signup to Formspree. Throws when it was not accepted, so the form never claims a lead was saved when it was not. */
export async function submitEarlyAccess(input: EarlyAccessInput): Promise<void> {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(toLeadPayload(input)),
  });
  if (!response.ok) {
    throw new Error(`Signup was not accepted (${response.status})`);
  }
}
