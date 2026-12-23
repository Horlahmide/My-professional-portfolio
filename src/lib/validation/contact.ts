import { z } from "zod";

const NAME_PATTERN = /^[\p{L}\p{M}\s.'-]+$/u;
const HTML_TAG_PATTERN = /<\/?[a-z][^>]*>/i;
const HEADER_INJECTION_PATTERN = /[\r\n]/;

function stripNullBytes(value: string): string {
  return value.replace(/\0/g, "");
}

function normalizeInlineText(value: string): string {
  return stripNullBytes(value).trim().replace(/\s+/g, " ");
}

export const contactSchema = z.object({
  name: z
    .string()
    .transform(normalizeInlineText)
    .pipe(
      z
        .string()
        .min(2, "Please enter your name (at least 2 characters).")
        .max(80, "Name must be 80 characters or fewer.")
        .refine(
          (val) => NAME_PATTERN.test(val),
          "Name may only contain letters, spaces, hyphens, apostrophes, and periods.",
        ),
    ),
  email: z
    .string()
    .transform((val) => stripNullBytes(val).trim())
    .pipe(
      z
        .string()
        .max(120, "Email must be 120 characters or fewer.")
        .refine(
          (val) => !HEADER_INJECTION_PATTERN.test(val),
          "Email contains invalid characters.",
        )
        .email("Please enter a valid email address."),
    ),
  subject: z
    .string()
    .transform(normalizeInlineText)
    .pipe(
      z
        .string()
        .min(3, "Subject must be at least 3 characters.")
        .max(120, "Subject must be 120 characters or fewer.")
        .refine(
          (val) => !HEADER_INJECTION_PATTERN.test(val),
          "Subject contains invalid line breaks.",
        )
        .refine(
          (val) => !HTML_TAG_PATTERN.test(val),
          "Subject cannot contain HTML tags.",
        ),
    ),
  message: z
    .string()
    .transform((val) => stripNullBytes(val).trim())
    .pipe(
      z
        .string()
        .min(10, "Message must be at least 10 characters.")
        .max(2000, "Message must be 2000 characters or fewer.")
        .refine(
          (val) => !HTML_TAG_PATTERN.test(val),
          "Message cannot contain raw HTML or script tags.",
        ),
    ),
  website: z.string().max(200).optional().default(""),
  startedAt: z.number().int().positive().optional(),
});

export type ContactFormInput = z.input<typeof contactSchema>;
export type ContactPayload = z.output<typeof contactSchema>;
