import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  subject: "Internship opportunity",
  message: "Hello Mamatha, we would like to talk to you.",
};

describe("contact form rules", () => {
  it("accepts a complete message and trims spaces", () => {
    const result = contactSchema.safeParse({ ...valid, name: "  Asha Rao  " });
    expect(result.success).toBe(true);
    expect(result.data?.name).toBe("Asha Rao");
  });

  it("requires every field", () => {
    for (const key of ["name", "email", "subject", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [key]: "   " }).success).toBe(false);
    }
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "asha@" }).success).toBe(false);
  });

  it("rejects messages that are too short or too long", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Hi" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(2001) }).success).toBe(false);
  });
});
