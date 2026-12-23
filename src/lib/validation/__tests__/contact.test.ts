import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/validation/contact";

describe("contactSchema", () => {
  it("accepts valid input and normalizes whitespace", () => {
    const result = contactSchema.safeParse({
      name: "  Ayoola   O'Connor-Sam.  ",
      email: "  recruiter@company.com ",
      subject: "  Senior   Frontend   Role  ",
      message: "Hello! We would love to discuss an engineering role with you.",
      startedAt: Date.now() - 5000,
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Ayoola O'Connor-Sam.");
      expect(result.data.email).toBe("recruiter@company.com");
      expect(result.data.subject).toBe("Senior Frontend Role");
      expect(result.data.website).toBe("");
    }
  });

  it("supports Unicode letters in names", () => {
    const result = contactSchema.safeParse({
      name: "Chloé José-María",
      email: "chloe@example.com",
      subject: "Opportunity",
      message: "Interested in collaborating on a full-stack web product.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects raw HTML/script tags in subject and message", () => {
    const result = contactSchema.safeParse({
      name: "Jane Doe",
      email: "jane@example.com",
      subject: "<script>alert(1)</script>",
      message: "Check out <b>this link</b> right now!",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("subject");
      expect(fields).toContain("message");
    }
  });

  it("rejects header injection line breaks in email", () => {
    const result = contactSchema.safeParse({
      name: "Jane Doe",
      email: "jane@example.com\r\nBcc:victim@example.com",
      subject: "Hello",
      message: "Valid length message body without HTML tags.",
    });

    expect(result.success).toBe(false);
  });

  it("rejects short fields and invalid email", () => {
    const result = contactSchema.safeParse({
      name: "A",
      email: "not-an-email",
      subject: "Hi",
      message: "Too short",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = new Set(result.error.issues.map((i) => i.path[0]));
      expect(fields.has("name")).toBe(true);
      expect(fields.has("email")).toBe(true);
      expect(fields.has("subject")).toBe(true);
      expect(fields.has("message")).toBe(true);
    }
  });
});