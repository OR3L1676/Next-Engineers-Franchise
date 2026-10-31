import { useMutation } from "@tanstack/react-query";
import apiClient from "./api-client";
import i18n from "../i18n/i18n";
import { useSite } from "../sites/useSite";

// Mirrors back/src/inquiries/dto/inquiry.dto.ts. Every form posts to
// /api/inquiries/<type>; the backend stores it and emails the site + HQ.

type Person = {
  firstName: string;
  lastName?: string;
  email: string;
  phone: string;
};

export type ContactInquiry = Person & { address?: string; message?: string };

export type RegistrationInquiry = Person & {
  kind: "program" | "workshop";
  itemKey: string;
  groupId?: number;
  // Workshops: YYYY-MM-DD
  preferredDate?: string;
  participantName: string;
  participantAge: number;
  heardFrom?: string;
  notes?: string;
  consent: boolean;
};

export type FranchiseInquiry = Person & {
  countryOfInterest: string;
  cityOfInterest: string;
  background?: string;
  message?: string;
  consent: boolean;
};

export type InstitutionInquiry = Person & {
  institutionName: string;
  institutionType: "school" | "kindergarten" | "municipality" | "other";
  contactRole?: string;
  city: string;
  childrenCount?: number;
  message?: string;
  consent: boolean;
};

type InquiryTypes = {
  contact: ContactInquiry;
  registration: RegistrationInquiry;
  franchise: FranchiseInquiry;
  institution: InstitutionInquiry;
};

// Adds the sending site (country/franchise) and the visitor's language
export const useInquiry = <T extends keyof InquiryTypes>(type: T) => {
  const { country, franchise } = useSite();

  return useMutation({
    mutationFn: async (body: InquiryTypes[T]) => {
      await apiClient.post(`inquiries/${type}`, {
        ...body,
        country: country?.code,
        franchise: franchise?.slug,
        language: i18n.language,
      });
    },
  });
};
