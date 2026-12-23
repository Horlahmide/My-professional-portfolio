import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sendMock = vi.fn();

vi.mock("resend", () => ({
  Resend: class MockResend {
    emails = {
      send: sendMock,
    };
  },
}));

import { POST } from "@/app/api/contact/route";

function makeRequest(
  body: string,
  options?: { contentType?: string; ip?: string },
) {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "content-type": options?.contentType ?? "application/json",
      "x-forwarded-for": options?.ip ?? "203.0.113.10",
    },
    body,
  });
}

const validPayload = () => ({
  name: "Jane Recruiter",
  email: "jane@company.com",
  subject: "Software Developer Role",
  message: "Hi Ayoola, we reviewed your portfolio and would love to chat!",
  website: "",
  startedAt: Date.now() - 5000,
});

describe("POST /api/contact", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    sendMock.mockReset();
    process.env.RESEND_API_KEY = "re_test_valid_key";
    process.env.CONTACT_TO_EMAIL = "owner@example.com";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("returns 415 for non-JSON Content-Type", async () => {
    const res = await POST(makeRequest("hello", { contentType: "text/plain" }));
    expect(res.status).toBe(415);
  });

  it("returns 400 for malformed JSON", async () => {
    const res = await POST(makeRequest("{broken"));
    expect(res.status).toBe(400);
  });

  it("returns 413 for payloads larger than 16 KB", async () => {
    const oversized = JSON.stringify({
      ...validPayload(),
      message: "x".repeat(17 * 1024),
    });
    const res = await POST(makeRequest(oversized));
    expect(res.status).toBe(413);
  });

  it("returns 400 with fieldErrors for invalid fields", async () => {
    const res = await POST(
      makeRequest(
        JSON.stringify({
          name: "A",
          email: "bad",
          subject: "<script>x</script>",
          message: "short",
        }),
      ),
    );
    expect(res.status).toBe(400);
    const json = (await res.json()) as { ok: boolean; fieldErrors?: Record<string, string> };
    expect(json.ok).toBe(false);
    expect(json.fieldErrors?.name).toBeDefined();
    expect(json.fieldErrors?.email).toBeDefined();
  });

  it("silently returns 200 without calling Resend when honeypot is filled", async () => {
    const res = await POST(
      makeRequest(
        JSON.stringify({ ...validPayload(), website: "https://spam.example" }),
        { ip: "198.51.100.1" },
      ),
    );
    expect(res.status).toBe(200);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("silently returns 200 without calling Resend when submitted too fast", async () => {
    const res = await POST(
      makeRequest(
        JSON.stringify({ ...validPayload(), startedAt: Date.now() - 200 }),
        { ip: "198.51.100.2" },
      ),
    );
    expect(res.status).toBe(200);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("returns 503 when RESEND_API_KEY is missing", async () => {
    delete process.env.RESEND_API_KEY;
    const res = await POST(
      makeRequest(JSON.stringify(validPayload()), { ip: "198.51.100.3" }),
    );
    expect(res.status).toBe(503);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("delivers via Resend with replyTo and returns 200 without leaking keys", async () => {
    sendMock.mockResolvedValueOnce({ data: { id: "email_123" }, error: null });

    const res = await POST(
      makeRequest(JSON.stringify(validPayload()), { ip: "198.51.100.4" }),
    );
    expect(res.status).toBe(200);
    const json = (await res.json()) as Record<string, unknown>;
    expect(json.ok).toBe(true);
    expect(json.dispatch).toBeUndefined();
    expect(sendMock).toHaveBeenCalledTimes(1);
    expect(sendMock).toHaveBeenCalledWith(
      expect.objectContaining({
        to: ["owner@example.com"],
        replyTo: "jane@company.com",
        subject: "[Portfolio] Software Developer Role",
      }),
    );
  });

  it("enforces rate limiting (429) after 5 requests from the same IP", async () => {
    sendMock.mockResolvedValue({ data: { id: "email_ok" }, error: null });
    const ip = "198.51.100.99";

    for (let i = 0; i < 5; i++) {
      const okRes = await POST(
        makeRequest(JSON.stringify(validPayload()), { ip }),
      );
      expect(okRes.status).toBe(200);
    }

    const blockedRes = await POST(
      makeRequest(JSON.stringify(validPayload()), { ip }),
    );
    expect(blockedRes.status).toBe(429);
    expect(blockedRes.headers.get("retry-after")).toBeTruthy();
  });
});