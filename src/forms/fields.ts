import type { TFunction } from "i18next";
import { z } from "zod";

// The same rules as the backend (back/src/common/validation.ts), with
// translated messages from sections.json → forms.errors

// Letters of any alphabet (ă/ș/ț, Hebrew…), spaces, apostrophes, dots, hyphens
const PERSON_NAME = /^[\p{L}\p{M}][\p{L}\p{M}' .-]*$/u;
// Local or international: "0712345678", "+40 712 345 678"
const PHONE = /^\+?[\d\s().-]{7,20}$/;
// Anything except HTML angle brackets
const SAFE_TEXT = /^[^<>]*$/;

export const formFields = (t: TFunction) => {
  const error = (key: string) => t(`sections:forms.errors.${key}`);

  const requiredText = (max: number) =>
    z
      .string()
      .trim()
      .min(1, error("required"))
      .max(max)
      .regex(SAFE_TEXT, error("text"));

  return {
    requiredName: z
      .string()
      .trim()
      .min(1, error("required"))
      .max(60)
      .regex(PERSON_NAME, error("name")),
    optionalName: z
      .string()
      .trim()
      .max(60)
      .refine((value) => value === "" || PERSON_NAME.test(value), error("name")),
    email: z.string().trim().email(error("email")),
    phone: z.string().trim().regex(PHONE, error("phone")),
    requiredText,
    optionalText: (max: number) =>
      z.string().trim().max(max).regex(SAFE_TEXT, error("text")),
    // Number fields are kept as strings in the form, converted on submit
    optionalNumber: z
      .string()
      .trim()
      .refine((value) => value === "" || /^\d{1,6}$/.test(value), error("number")),
    age: z
      .string()
      .trim()
      .refine((value) => /^\d{1,3}$/.test(value) && +value >= 1 && +value <= 120, error("age")),
    consent: z.boolean().refine((value) => value, error("consent")),
  };
};

// "" → undefined, so optional fields are left out of the request
export const emptyToUndefined = (value: string) => value.trim() || undefined;
