import type { TFunction } from "i18next";
import { z } from "zod";
import { formFields } from "../../../forms/fields";

// Matches ContactInquiryDto (back/src/inquiries/dto/inquiry.dto.ts).
// The phone field is called phoneNumber in the form texts (home.json).
export const contactUsFormSchema = (t: TFunction) => {
  const f = formFields(t);
  return z.object({
    firstName: f.requiredName,
    lastName: f.optionalName,
    email: f.email,
    phoneNumber: f.phone,
    address: f.optionalText(100),
    message: f.optionalText(1000),
  });
};
